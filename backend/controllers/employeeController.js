const pool = require('../config/database');
const { wrap, where, mustFind } = require('./helpers');

// GET /api/employees?q=&role=
exports.list = wrap(async (req, res) => {
    const { q, role } = req.query;
    const cond = [], params = [];
    if (q)    { cond.push('(full_name LIKE ? OR email LIKE ? OR phone LIKE ?)'); params.push(...Array(3).fill(`%${q}%`)); }
    if (role) { cond.push('role = ?'); params.push(role); }
    const [rows] = await pool.query(
        `SELECT employee_id, full_name, role, phone, email, hire_date
         FROM employees ${where(cond)} ORDER BY full_name`, params);
    res.json({ success: true, data: rows });
});

exports.create = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        'INSERT INTO employees (full_name, role, phone, email, hire_date) VALUES (?,?,?,?,COALESCE(?, CURRENT_DATE))',
        [b.full_name, b.role, b.phone, b.email, b.hire_date || null]);
    res.status(201).json({ success: true, message: 'Employee added successfully.', id: result.insertId });
});

exports.update = wrap(async (req, res) => {
    const b = req.body;
    const [result] = await pool.query(
        'UPDATE employees SET full_name=?, role=?, phone=?, email=?, hire_date=COALESCE(?, hire_date) WHERE employee_id=?',
        [b.full_name, b.role, b.phone, b.email, b.hire_date || null, req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Employee');
    res.json({ success: true, message: 'Employee updated successfully.' });
});

exports.remove = wrap(async (req, res) => {
    const [result] = await pool.query('DELETE FROM employees WHERE employee_id = ?', [req.params.id]);
    mustFind(result.affectedRows ? true : null, 'Employee');
    res.json({ success: true, message: 'Employee deleted successfully.' });
});
