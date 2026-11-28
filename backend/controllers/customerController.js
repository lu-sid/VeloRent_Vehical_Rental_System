const pool = require('../config/database');
const { wrap, where, mustFind } = require('./helpers');

// GET /api/customers?q=&city=
exports.list = wrap(async (req, res) => {
    const { q, city } = req.query;
    const cond = [], params = [];
    if (q)    { cond.push('(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR license_no LIKE ?)'); params.push(...Array(4).fill(`%${q}%`)); }
    if (city && city.trim()) { cond.push('city LIKE ?'); params.push(`%${city.trim()}%`); }
    const [rows] = await pool.query(
        `SELECT customer_id, full_name, email, phone, license_no, address, city, created_at
         FROM customers ${where(cond)} ORDER BY full_name`, params);
    res.json({ success: true, data: rows });
});

exports.get = wrap(async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM customers WHERE customer_id = ?', [req.params.id]);
    res.json({ success: true, data: mustFind(rows[0], 'Customer') });
});

exports.create = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        'INSERT INTO customers (full_name, email, phone, license_no, address, city) VALUES (?,?,?,?,?,?)',
        [b.full_name, b.email, b.phone, b.license_no, b.address || null, b.city || 'Goa']);
    res.status(201).json({ success: true, message: 'Customer added successfully.', id: result.insertId });
});

exports.update = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        'UPDATE customers SET full_name=?, email=?, phone=?, license_no=?, address=?, city=? WHERE customer_id=?',
        [b.full_name, b.email, b.phone, b.license_no, b.address || null, b.city || 'Goa', req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Customer');
    res.json({ success: true, message: 'Customer updated successfully.' });
});

exports.remove = wrap(async (req, res) => {
    const [result] = await pool.query('DELETE FROM customers WHERE customer_id = ?', [req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Customer');
    res.json({ success: true, message: 'Customer deleted successfully.' });
});
