// VeloRent backend: Express + MySQL REST API (also serves the frontend pages)
require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');
const cors = require('cors');
const pool = require('./config/database');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;
const FRONTEND_DIR = path.join(__dirname, '..');

app.use(cors());
app.use(express.json());

// ---------- REST API ----------
app.get('/api/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({ success: true, message: 'VeloRent API and MySQL are running.' });
    } catch (err) {
        res.status(503).json({ success: false, message: 'MySQL connection failed: ' + err.code });
    }
});
app.use('/api/dashboard',   require('./routes/dashboardRoutes'));
app.use('/api/customers',   require('./routes/customerRoutes'));
app.use('/api/vehicles',    require('./routes/vehicleRoutes'));
app.use('/api/employees',   require('./routes/employeeRoutes'));
app.use('/api/rentals',     require('./routes/rentalRoutes'));
app.use('/api/returns',     require('./routes/returnRoutes'));
app.use('/api/payments',    require('./routes/paymentRoutes'));
app.use('/api/maintenance', require('./routes/maintenanceRoutes'));
app.use('/api/reports',     require('./routes/reportRoutes'));
app.use('/api', notFound);

// ---------- Frontend (open http://localhost:5000) ----------
// never expose server code, SQL files or .env through the static server
app.use(['/backend', '/database', '/.git'], (req, res) => res.status(404).send('Not found'));
app.use(express.static(FRONTEND_DIR, { dotfiles: 'deny' }));

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`VeloRent running on http://localhost:${PORT}`);
    pool.query('SELECT 1')
        .then(() => console.log('MySQL connected.'))
        .catch(err => console.error(`MySQL NOT connected (${err.code}). Check backend/.env and run "npm run setup-db".`));
});
