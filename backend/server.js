const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// API route to get all pokemon
app.get('/api/pokemon', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM pokemon ORDER BY id ASC');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching pokemon:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// API route to get a specific pokemon by ID
app.get('/api/pokemon/:id', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM pokemon WHERE id = ?', [req.params.id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Pokemon not found' });
        }
        res.json(rows[0]);
    } catch (error) {
        console.error('Error fetching pokemon:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(port, () => {
    console.log(`Pokedex Backend API running at http://localhost:${port}`);
});
