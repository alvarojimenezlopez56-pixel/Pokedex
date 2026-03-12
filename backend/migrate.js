const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function migrate() {
    try {
        // Connect without a specific db selected initially
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || '127.0.0.1',
            port: process.env.DB_PORT || 8080,
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || 'root',
            multipleStatements: true
        });

        console.log('Connected to MySQL server...');
        const sqlPath = path.join(__dirname, '..', 'database.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');

        console.log('Executing database script...');
        await connection.query(sql);

        console.log('Database pokedex_2026 created and populated successfully!');
        await connection.end();
        process.exit(0);

    } catch (error) {
        console.error('Error during migration:', error);
        process.exit(1);
    }
}

migrate();
