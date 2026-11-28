const pool = require('../config/database');
const { wrap } = require('./helpers');

// GET /api/dashboard  - all numbers shown on the dashboard in one call
exports.summary = wrap(async (req, res) => {
    const [[counts]] = await pool.query(
        `SELECT (SELECT COUNT(*) FROM customers)                              AS customers,
                (SELECT COUNT(*) FROM vehicles)                               AS vehicles,
                (SELECT COUNT(*) FROM rentals WHERE status = 'Active')        AS active_rentals,
                (SELECT COALESCE(SUM(amount),0) FROM payments WHERE status = 'Completed') AS revenue,
                (SELECT COALESCE(SUM(balance_due),0) FROM vw_payment_summary) AS balance_due`);
    const [fleet] = await pool.query('SELECT status, COUNT(*) AS total FROM vehicles GROUP BY status');
    const [recent] = await pool.query(
        `SELECT rental_id, customer_name, vehicle_name, rental_date, status
         FROM vw_rental_details ORDER BY rental_date DESC, rental_id DESC LIMIT 5`);
    res.json({ success: true, data: { ...counts, fleet, recent } });
});
