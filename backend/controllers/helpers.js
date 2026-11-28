// Small helpers shared by the controllers
const { HttpError } = require('../middleware/errorHandler');

// Wrap async route handlers so errors reach the error middleware
const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

// Build a "WHERE ..." string from optional conditions
function where(conditions) {
    return conditions.length ? 'WHERE ' + conditions.join(' AND ') : '';
}

// Days between two YYYY-MM-DD strings (at least 1 day is charged)
function rentalDays(start, end) {
    const ms = new Date(end + 'T00:00:00Z') - new Date(start + 'T00:00:00Z');
    return Math.max(1, Math.round(ms / 86400000));
}

// Keep vehicles.status in step with rentals / maintenance.
// Inactive vehicles are never changed automatically.
async function syncVehicleStatus(conn, vehicleId) {
    const [[vehicle]] = await conn.query('SELECT status FROM vehicles WHERE vehicle_id = ?', [vehicleId]);
    if (!vehicle || vehicle.status === 'Inactive') return;
    const [[active]] = await conn.query(
        "SELECT COUNT(*) AS n FROM rentals WHERE vehicle_id = ? AND status = 'Active'", [vehicleId]);
    const [[service]] = await conn.query(
        "SELECT COUNT(*) AS n FROM maintenance WHERE vehicle_id = ? AND status = 'In Progress'", [vehicleId]);
    const next = active.n > 0 ? 'Rented' : service.n > 0 ? 'Maintenance' : 'Available';
    if (next !== vehicle.status) {
        await conn.query('UPDATE vehicles SET status = ? WHERE vehicle_id = ?', [next, vehicleId]);
    }
}

// Run a function inside a transaction
async function inTransaction(pool, work) {
    const conn = await pool.getConnection();
    try {
        await conn.beginTransaction();
        const result = await work(conn);
        await conn.commit();
        return result;
    } catch (err) {
        await conn.rollback();
        throw err;
    } finally {
        conn.release();
    }
}

function mustFind(row, what) {
    if (!row) throw new HttpError(404, `${what} not found.`);
    return row;
}

module.exports = { wrap, where, rentalDays, syncVehicleStatus, inTransaction, mustFind };
