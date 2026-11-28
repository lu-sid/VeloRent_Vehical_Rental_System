const pool = require('../config/database');
const { wrap, where, mustFind } = require('./helpers');

// GET /api/vehicles?q=&status=&category=&minRate=&maxRate=
exports.list = wrap(async (req, res) => {
    const { q, status, category, minRate, maxRate } = req.query;
    const cond = [], params = [];
    if (q)        { cond.push('(registration_no LIKE ? OR brand LIKE ? OR model LIKE ?)'); params.push(...Array(3).fill(`%${q}%`)); }
    if (status)   { cond.push('status = ?');      params.push(status); }
    if (category) { cond.push('category = ?');    params.push(category); }
    if (minRate)  { cond.push('daily_rate >= ?'); params.push(Number(minRate)); }
    if (maxRate)  { cond.push('daily_rate <= ?'); params.push(Number(maxRate)); }
    const [rows] = await pool.query(
        `SELECT vehicle_id, registration_no, brand, model, category, manufacture_year, daily_rate, status
         FROM vehicles ${where(cond)} ORDER BY brand, model`, params);
    res.json({ success: true, data: rows });
});

exports.get = wrap(async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM vehicles WHERE vehicle_id = ?', [req.params.id]);
    res.json({ success: true, data: mustFind(rows[0], 'Vehicle') });
});

exports.create = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        'INSERT INTO vehicles (registration_no, brand, model, category, manufacture_year, daily_rate, status) VALUES (?,?,?,?,?,?,?)',
        [b.registration_no.toUpperCase(), b.brand, b.model, b.category, b.manufacture_year, b.daily_rate, b.status || 'Available']);
    res.status(201).json({ success: true, message: 'Vehicle added successfully.', id: result.insertId });
});

exports.update = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        `UPDATE vehicles SET registration_no=?, brand=?, model=?, category=?, manufacture_year=?, daily_rate=?, status=?
         WHERE vehicle_id=?`,
        [b.registration_no.toUpperCase(), b.brand, b.model, b.category, b.manufacture_year, b.daily_rate, b.status || 'Available', req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Vehicle');
    res.json({ success: true, message: 'Vehicle updated successfully.' });
});

exports.remove = wrap(async (req, res) => {
    const [result] = await pool.query('DELETE FROM vehicles WHERE vehicle_id = ?', [req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Vehicle');
    res.json({ success: true, message: 'Vehicle deleted successfully.' });
});
