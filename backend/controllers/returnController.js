const pool = require('../config/database');
const { HttpError } = require('../middleware/errorHandler');
const { wrap, where, syncVehicleStatus, inTransaction, mustFind } = require('./helpers');

const LATE_FEE_PERCENT_OF_RATE = 0.5;   // late fee = 50% of daily rate per late day

// GET /api/returns?q=&from=&to=
exports.list = wrap(async (req, res) => {
    const { q, from, to } = req.query;
    const cond = [], params = [];
    if (q)    { cond.push('(c.full_name LIKE ? OR v.registration_no LIKE ? OR rt.remarks LIKE ?)'); params.push(...Array(3).fill(`%${q}%`)); }
    if (from) { cond.push('rt.return_date >= ?'); params.push(from); }
    if (to)   { cond.push('rt.return_date <= ?'); params.push(to); }
    const [rows] = await pool.query(
        `SELECT rt.return_id, rt.rental_id, c.full_name AS customer_name, v.registration_no,
                CONCAT(v.brand,' ',v.model) AS vehicle_name, r.expected_return_date,
                rt.return_date, rt.late_fee, rt.damage_fee, rt.late_fee + rt.damage_fee AS total_fees, rt.remarks
         FROM returns rt
         JOIN rentals   r ON r.rental_id   = rt.rental_id
         JOIN customers c ON c.customer_id = r.customer_id
         JOIN vehicles  v ON v.vehicle_id  = r.vehicle_id
         ${where(cond)} ORDER BY rt.return_date DESC, rt.return_id DESC`, params);
    res.json({ success: true, data: rows });
});

exports.create = wrap(async (req, res) => {
    const b = req.body;
    const id = await inTransaction(pool, async conn => {
        const [[rental]] = await conn.query(
            `SELECT r.rental_id, r.vehicle_id, r.rental_date, r.expected_return_date, r.status, v.daily_rate
             FROM rentals r JOIN vehicles v ON v.vehicle_id = r.vehicle_id
             WHERE r.rental_id = ? FOR UPDATE`, [b.rental_id]);
        if (!rental) throw new HttpError(400, 'Selected rental does not exist.');
        if (rental.status !== 'Active') throw new HttpError(409, `Only Active rentals can be returned (this rental is ${rental.status}).`);
        if (b.return_date < rental.rental_date) throw new HttpError(400, 'Return date cannot be before the rental date.');

        // automatic late fee when not typed in
        let lateFee = b.late_fee;
        if (lateFee === undefined) {
            const lateDays = Math.max(0, Math.round((new Date(b.return_date) - new Date(rental.expected_return_date)) / 86400000));
            lateFee = Math.round(lateDays * rental.daily_rate * LATE_FEE_PERCENT_OF_RATE);
        }
        const [result] = await conn.query(
            'INSERT INTO returns (rental_id, return_date, late_fee, damage_fee, remarks) VALUES (?,?,?,?,?)',
            [b.rental_id, b.return_date, lateFee, b.damage_fee ?? 0, b.remarks || null]);
        await conn.query("UPDATE rentals SET status = 'Completed' WHERE rental_id = ?", [b.rental_id]);
        await syncVehicleStatus(conn, rental.vehicle_id);
        return result.insertId;
    });
    res.status(201).json({ success: true, message: 'Return recorded. Rental marked Completed and vehicle released.', id });
});

exports.update = wrap(async (req, res) => {
    const b = req.body;
    await inTransaction(pool, async conn => {
        const [[old]] = await conn.query('SELECT rental_id FROM returns WHERE return_id = ?', [req.params.id]);
        mustFind(old, 'Return');
        if (old.rental_id !== b.rental_id) throw new HttpError(400, 'The rental of an existing return cannot be changed. Delete and re-create the return instead.');
        await conn.query(
            'UPDATE returns SET return_date=?, late_fee=?, damage_fee=?, remarks=? WHERE return_id=?',
            [b.return_date, b.late_fee ?? 0, b.damage_fee ?? 0, b.remarks || null, req.params.id]);
    });
    res.json({ success: true, message: 'Return updated successfully.' });
});

exports.remove = wrap(async (req, res) => {
    await inTransaction(pool, async conn => {
        const [[old]] = await conn.query(
            'SELECT rt.rental_id, r.vehicle_id FROM returns rt JOIN rentals r ON r.rental_id = rt.rental_id WHERE rt.return_id = ?', [req.params.id]);
        mustFind(old, 'Return');
        await conn.query('DELETE FROM returns WHERE return_id = ?', [req.params.id]);
        await conn.query("UPDATE rentals SET status = 'Active' WHERE rental_id = ?", [old.rental_id]);
        await syncVehicleStatus(conn, old.vehicle_id);
    });
    res.json({ success: true, message: 'Return deleted. The rental is Active again.' });
});
