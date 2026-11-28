const pool = require('../config/database');
const { HttpError } = require('../middleware/errorHandler');
const { wrap, where, rentalDays, syncVehicleStatus, inTransaction, mustFind } = require('./helpers');

// GET /api/rentals?q=&status=&from=&to=&customer_id=&vehicle_id=
exports.list = wrap(async (req, res) => {
    const { q, status, from, to, customer_id, vehicle_id } = req.query;
    const cond = [], params = [];
    if (q)           { cond.push('(c.full_name LIKE ? OR v.registration_no LIKE ? OR v.brand LIKE ? OR v.model LIKE ?)'); params.push(...Array(4).fill(`%${q}%`)); }
    if (status)      { cond.push('r.status = ?');       params.push(status); }
    if (from)        { cond.push('r.rental_date >= ?'); params.push(from); }
    if (to)          { cond.push('r.rental_date <= ?'); params.push(to); }
    if (customer_id) { cond.push('r.customer_id = ?');  params.push(Number(customer_id)); }
    if (vehicle_id)  { cond.push('r.vehicle_id = ?');   params.push(Number(vehicle_id)); }
    const [rows] = await pool.query(
        `SELECT r.rental_id, r.customer_id, r.vehicle_id, r.employee_id,
                c.full_name AS customer_name, v.registration_no, CONCAT(v.brand,' ',v.model) AS vehicle_name,
                e.full_name AS employee_name,
                r.rental_date, r.expected_return_date, r.total_amount, r.status
         FROM rentals r
         JOIN customers c ON c.customer_id = r.customer_id
         JOIN vehicles  v ON v.vehicle_id  = r.vehicle_id
         JOIN employees e ON e.employee_id = r.employee_id
         ${where(cond)} ORDER BY r.rental_date DESC, r.rental_id DESC`, params);
    res.json({ success: true, data: rows });
});

// A vehicle cannot be booked for overlapping dates while another rental is Active
async function assertVehicleFree(conn, b, ignoreRentalId = 0) {
    const [[vehicle]] = await conn.query('SELECT status, daily_rate FROM vehicles WHERE vehicle_id = ? FOR UPDATE', [b.vehicle_id]);
    if (!vehicle) throw new HttpError(400, 'Selected vehicle does not exist.');
    if (vehicle.status === 'Inactive') throw new HttpError(409, 'This vehicle is inactive and cannot be rented.');
    if (b.status === 'Active') {
        const [[clash]] = await conn.query(
            `SELECT COUNT(*) AS n FROM rentals
             WHERE vehicle_id = ? AND status = 'Active' AND rental_id <> ?
               AND rental_date <= ? AND expected_return_date >= ?`,
            [b.vehicle_id, ignoreRentalId, b.expected_return_date, b.rental_date]);
        if (clash.n > 0) throw new HttpError(409, 'This vehicle is already booked for the selected dates.');
        const [[service]] = await conn.query(
            "SELECT COUNT(*) AS n FROM maintenance WHERE vehicle_id = ? AND status = 'In Progress'", [b.vehicle_id]);
        if (service.n > 0) throw new HttpError(409, 'This vehicle is currently under maintenance.');
    }
    return vehicle;
}

function checkDates(b) {
    if (b.expected_return_date < b.rental_date) {
        throw new HttpError(400, 'Expected return date cannot be before the rental date.');
    }
}

exports.create = wrap(async (req, res) => {
    const b = { status: 'Active', ...req.body };
    checkDates(b);
    const id = await inTransaction(pool, async conn => {
        const vehicle = await assertVehicleFree(conn, b);
        const amount = b.total_amount ?? rentalDays(b.rental_date, b.expected_return_date) * vehicle.daily_rate;
        const [result] = await conn.query(
            `INSERT INTO rentals (customer_id, vehicle_id, employee_id, rental_date, expected_return_date, total_amount, status)
             VALUES (?,?,?,?,?,?,?)`,
            [b.customer_id, b.vehicle_id, b.employee_id, b.rental_date, b.expected_return_date, amount, b.status]);
        await syncVehicleStatus(conn, b.vehicle_id);
        return result.insertId;
    });
    res.status(201).json({ success: true, message: 'Rental created successfully.', id });
});

exports.update = wrap(async (req, res) => {
    const b = { status: 'Active', ...req.body };
    checkDates(b);
    await inTransaction(pool, async conn => {
        const [[old]] = await conn.query('SELECT vehicle_id FROM rentals WHERE rental_id = ? FOR UPDATE', [req.params.id]);
        mustFind(old, 'Rental');
        const vehicle = await assertVehicleFree(conn, b, req.params.id);
        const amount = b.total_amount ?? rentalDays(b.rental_date, b.expected_return_date) * vehicle.daily_rate;
        await conn.query(
            `UPDATE rentals SET customer_id=?, vehicle_id=?, employee_id=?, rental_date=?, expected_return_date=?,
                    total_amount=?, status=? WHERE rental_id=?`,
            [b.customer_id, b.vehicle_id, b.employee_id, b.rental_date, b.expected_return_date, amount, b.status, req.params.id]);
        await syncVehicleStatus(conn, old.vehicle_id);
        if (old.vehicle_id !== b.vehicle_id) await syncVehicleStatus(conn, b.vehicle_id);
    });
    res.json({ success: true, message: 'Rental updated successfully.' });
});

exports.remove = wrap(async (req, res) => {
    await inTransaction(pool, async conn => {
        const [[old]] = await conn.query('SELECT vehicle_id FROM rentals WHERE rental_id = ?', [req.params.id]);
        mustFind(old, 'Rental');
        await conn.query('DELETE FROM rentals WHERE rental_id = ?', [req.params.id]);   // returns & payments cascade
        await syncVehicleStatus(conn, old.vehicle_id);
    });
    res.json({ success: true, message: 'Rental deleted successfully (its return and payment records were removed too).' });
});
