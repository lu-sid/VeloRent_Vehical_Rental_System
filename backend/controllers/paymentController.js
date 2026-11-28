const pool = require('../config/database');
const { wrap, where, mustFind } = require('./helpers');

// GET /api/payments?q=&status=&method=&from=&to=
exports.list = wrap(async (req, res) => {
    const { q, status, method, from, to } = req.query;
    const cond = [], params = [];
    if (q)      { cond.push('(c.full_name LIKE ? OR CAST(p.rental_id AS CHAR) = ?)'); params.push(`%${q}%`, q); }
    if (status) { cond.push('p.status = ?');         params.push(status); }
    if (method) { cond.push('p.method = ?');         params.push(method); }
    if (from)   { cond.push('p.payment_date >= ?');  params.push(from); }
    if (to)     { cond.push('p.payment_date <= ?');  params.push(to); }
    const [rows] = await pool.query(
        `SELECT p.payment_id, p.rental_id, c.full_name AS customer_name,
                p.amount, p.payment_date, p.method, p.status
         FROM payments p
         JOIN rentals   r ON r.rental_id   = p.rental_id
         JOIN customers c ON c.customer_id = r.customer_id
         ${where(cond)} ORDER BY p.payment_date DESC, p.payment_id DESC`, params);
    res.json({ success: true, data: rows });
});

exports.create = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        'INSERT INTO payments (rental_id, amount, payment_date, method, status) VALUES (?,?,?,?,?)',
        [b.rental_id, b.amount, b.payment_date, b.method, b.status]);
    res.status(201).json({ success: true, message: 'Payment recorded successfully.', id: result.insertId });
});

exports.update = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        'UPDATE payments SET rental_id=?, amount=?, payment_date=?, method=?, status=? WHERE payment_id=?',
        [b.rental_id, b.amount, b.payment_date, b.method, b.status, req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Payment');
    res.json({ success: true, message: 'Payment updated successfully.' });
});

exports.remove = wrap(async (req, res) => {
    const [result] = await pool.query('DELETE FROM payments WHERE payment_id = ?', [req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Payment');
    res.json({ success: true, message: 'Payment deleted successfully.' });
});
