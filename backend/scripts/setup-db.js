// Creates the database, tables, sample data and views:  npm run setup-db
// Works on any OS - you do not need the "mysql" command in your PATH.
require('dotenv').config({ quiet: true });
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2/promise');

(async () => {
    const conn = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        port: Number(process.env.DB_PORT) || 3306,
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        multipleStatements: true
    });
    for (const file of ['schema.sql', 'seed.sql', 'views.sql']) {
        const sql = fs.readFileSync(path.join(__dirname, '..', '..', 'database', file), 'utf8');
        await conn.query(sql);
        console.log(`✔ ${file} executed`);
    }
    const [rows] = await conn.query(
        `SELECT 'customers' t, COUNT(*) n FROM velorent_db.customers UNION ALL
         SELECT 'vehicles', COUNT(*) FROM velorent_db.vehicles UNION ALL
         SELECT 'employees', COUNT(*) FROM velorent_db.employees UNION ALL
         SELECT 'rentals', COUNT(*) FROM velorent_db.rentals UNION ALL
         SELECT 'returns', COUNT(*) FROM velorent_db.returns UNION ALL
         SELECT 'payments', COUNT(*) FROM velorent_db.payments UNION ALL
         SELECT 'maintenance', COUNT(*) FROM velorent_db.maintenance`);
    console.table(rows);
    await conn.end();
    console.log('Database ready. Start the server with: npm start');
})().catch(err => {
    console.error('Setup failed:', err.code || '', err.message);
    console.error('Check DB_USER / DB_PASSWORD in backend/.env and that MySQL is running.');
    process.exit(1);
});
