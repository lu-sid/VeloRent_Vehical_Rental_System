const pool = require('../config/database');
const { HttpError } = require('../middleware/errorHandler');

async function validateMaintenance(conn, body) {

    const [[vehicle]] = await conn.query(
        "SELECT status FROM vehicles WHERE vehicle_id = ? FOR UPDATE",
        [body.vehicle_id]
    );

    if (!vehicle) {
        throw new HttpError(400, "Selected vehicle does not exist.");
    }

    if (body.status !== "In Progress") return;

    if (vehicle.status === "Inactive") {
        throw new HttpError(409, "Vehicle is inactive.");
    }

    const [[active]] = await conn.query(
        "SELECT COUNT(*) AS n FROM rentals WHERE vehicle_id = ? AND status = 'Active'",
        [body.vehicle_id]
    );

    if (active.n > 0) {
        throw new HttpError(
            409,
            "Cannot start maintenance while the vehicle has an active rental."
        );
    }
}
const { wrap, where, syncVehicleStatus, inTransaction, mustFind } = require('./helpers');

// GET /api/maintenance?q=&status=&from=&to=
exports.list = wrap(async (req, res) => {
    const { q, status, from, to } = req.query;
    const cond = [], params = [];
    if (q)      { cond.push('(v.registration_no LIKE ? OR v.brand LIKE ? OR v.model LIKE ? OR m.description LIKE ?)'); params.push(...Array(4).fill(`%${q}%`)); }
    if (status) { cond.push('m.status = ?');        params.push(status); }
    if (from)   { cond.push('m.service_date >= ?'); params.push(from); }
    if (to)     { cond.push('m.service_date <= ?'); params.push(to); }
    const [rows] = await pool.query(
        `SELECT m.maintenance_id, m.vehicle_id, v.registration_no, CONCAT(v.brand,' ',v.model) AS vehicle_name,
                m.service_date, m.description, m.cost, m.status
         FROM maintenance m JOIN vehicles v ON v.vehicle_id = m.vehicle_id
         ${where(cond)} ORDER BY m.service_date DESC, m.maintenance_id DESC`, params);
    res.json({ success: true, data: rows });
});

exports.create = wrap(async (req, res) => {
    const b = req.body;
    const id = await inTransaction(pool, async conn => {
        await validateMaintenance(conn, b);
        const [result] = await conn.query(
            'INSERT INTO maintenance (vehicle_id, service_date, description, cost, status) VALUES (?,?,?,?,?)',
            [b.vehicle_id, b.service_date, b.description, b.cost ?? 0, b.status]);
        await syncVehicleStatus(conn, b.vehicle_id);
        return result.insertId;
    });
    res.status(201).json({ success: true, message: 'Maintenance record added successfully.', id });
});

exports.update = wrap(async (req, res) => {
    const b = req.body;
    await inTransaction(pool, async conn => {
        const [[old]] = await conn.query('SELECT vehicle_id FROM maintenance WHERE maintenance_id = ?', [req.params.id]);
        mustFind(old, 'Maintenance record');
        await validateMaintenance(conn, b);
        await conn.query(
            'UPDATE maintenance SET vehicle_id=?, service_date=?, description=?, cost=?, status=? WHERE maintenance_id=?',
            [b.vehicle_id, b.service_date, b.description, b.cost ?? 0, b.status, req.params.id]);
        await syncVehicleStatus(conn, old.vehicle_id);
        if (old.vehicle_id !== b.vehicle_id) await syncVehicleStatus(conn, b.vehicle_id);
    });
    res.json({ success: true, message: 'Maintenance record updated successfully.' });
});

exports.remove = wrap(async (req, res) => {
    await inTransaction(pool, async conn => {
        const [[old]] = await conn.query('SELECT vehicle_id FROM maintenance WHERE maintenance_id = ?', [req.params.id]);
        mustFind(old, 'Maintenance record');
        await conn.query('DELETE FROM maintenance WHERE maintenance_id = ?', [req.params.id]);
        await syncVehicleStatus(conn, old.vehicle_id);
    });
    res.json({ success: true, message: 'Maintenance record deleted successfully.' });
});
