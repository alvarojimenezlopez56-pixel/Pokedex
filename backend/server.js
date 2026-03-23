const express = require('express');
const cors = require('cors');
const pool = require('./db');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Evolution Mapping (Sample for testing)
const evolutions = {
    'Bulbasaur': { evolution: 'Ivysaur', level: 16 },
    'Ivysaur': { evolution: 'Venusaur', level: 32 },
    'Charmander': { evolution: 'Charmeleon', level: 16 },
    'Charmeleon': { evolution: 'Charizard', level: 36 },
    'Squirtle': { evolution: 'Wartortle', level: 16 },
    'Wartortle': { evolution: 'Blastoise', level: 36 },
    'Pidgey': { evolution: 'Pidgeotto', level: 18 },
    'Pidgeotto': { evolution: 'Pidgeot', level: 36 },
    'Caterpie': { evolution: 'Metapod', level: 7 },
    'Metapod': { evolution: 'Butterfree', level: 10 },
    'Weedle': { evolution: 'Kakuna', level: 7 },
    'Kakuna': { evolution: 'Beedrill', level: 10 }
};

// API route to get TOP 10 competitive pokemon from the View (Hall of Fame)
app.get('/api/pokemon/hall-of-fame', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM vista_top_competitivo');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching hall of fame:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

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

// API route to get all trainers
app.get('/api/entrenadores', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM entrenadores ORDER BY id ASC');
        res.json(rows);
    } catch (error) {
        console.error('Error fetching entrenadores:', error);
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

// CREATE: API route to capture (insert) a new pokemon
app.post('/api/pokemon/capture', async (req, res) => {
    try {
        const { nombre, tipo_principal, nivel, ataque, defensa, velocidad } = req.body;
        
        if (!nombre || !tipo_principal) {
            return res.status(400).json({ error: 'Missing required fields: nombre, tipo_principal' });
        }

        const query = `
            INSERT INTO pokemon (nombre, tipo_principal, nivel, ataque, defensa, velocidad)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        const values = [
            nombre, 
            tipo_principal, 
            nivel || 1, 
            ataque || Math.floor(Math.random() * 50) + 10, 
            defensa || Math.floor(Math.random() * 50) + 10, 
            velocidad || Math.floor(Math.random() * 50) + 10
        ];

        const [result] = await pool.query(query, values);
        
        // Fetch the created pokemon to return it
        const [newPokemon] = await pool.query('SELECT * FROM pokemon WHERE id = ?', [result.insertId]);
        
        res.status(201).json(newPokemon[0]);
    } catch (error) {
        console.error('Error capturing pokemon:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// UPDATE: API route to train a pokemon (increases level and stats, handles evolution)
app.put('/api/pokemon/:id/train', async (req, res) => {
    try {
        const id = req.params.id;
        
        // Fetch current pokemon
        const [rows] = await pool.query('SELECT * FROM pokemon WHERE id = ?', [id]);
        
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Pokemon not found' });
        }
        
        const pokemon = rows[0];
        
        // Increase stats
        let newNivel = pokemon.nivel + 1;
        let newAtaque = pokemon.ataque + Math.floor(Math.random() * 5) + 2; // +2 to +6
        let newDefensa = pokemon.defensa + Math.floor(Math.random() * 5) + 2;
        let newVelocidad = pokemon.velocidad + Math.floor(Math.random() * 5) + 2;
        let newNombre = pokemon.nombre;

        // Check for evolution
        let evolved = false;
        const evolutionData = evolutions[pokemon.nombre];
        if (evolutionData && newNivel >= evolutionData.level) {
            newNombre = evolutionData.evolution;
            evolved = true;
            // Evolution stat bonus
            newAtaque += 15;
            newDefensa += 15;
            newVelocidad += 15;
        }

        // Update database
        const updateQuery = `
            UPDATE pokemon 
            SET nombre = ?, nivel = ?, ataque = ?, defensa = ?, velocidad = ?
            WHERE id = ?
        `;
        await pool.query(updateQuery, [newNombre, newNivel, newAtaque, newDefensa, newVelocidad, id]);

        // Return updated pokemon
        const [updatedRows] = await pool.query('SELECT * FROM pokemon WHERE id = ?', [id]);
        res.json({ 
            pokemon: updatedRows[0], 
            evolved: evolved, 
            message: evolved ? `¡Tu Pokémon evolucionó a ${newNombre}!` : `¡${newNombre} ha subido al nivel ${newNivel}!` 
        });

    } catch (error) {
        console.error('Error training pokemon:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// DELETE: API route to release a pokemon
app.delete('/api/pokemon/:id/release', async (req, res) => {
    try {
        const id = req.params.id;
        
        const [result] = await pool.query('DELETE FROM pokemon WHERE id = ?', [id]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Pokemon not found' });
        }
        
        res.json({ message: 'Pokemon released successfully' });
    } catch (error) {
        console.error('Error releasing pokemon:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// INTERCAMBIO: API route to exchange pokemon between two trainers
// This implements a single logical operation with a transaction
app.post('/api/exchange', async (req, res) => {
    const connection = await pool.getConnection();
    try {
        const { trainer1Id, pokemon1Id, trainer2Id, pokemon2Id } = req.body;

        if (!trainer1Id || !pokemon1Id || !trainer2Id || !pokemon2Id) {
            return res.status(400).json({ error: 'Faltan datos para el intercambio' });
        }

        // 1. Iniciar la transacción
        await connection.query('START TRANSACTION');

        // 2. Verificar que los pokemon pertenecen a los entrenadores indicados
        const [p1] = await connection.query('SELECT * FROM pokemon WHERE id = ? AND entrenador_id = ?', [pokemon1Id, trainer1Id]);
        const [p2] = await connection.query('SELECT * FROM pokemon WHERE id = ? AND entrenador_id = ?', [pokemon2Id, trainer2Id]);

        if (p1.length === 0 || p2.length === 0) {
            throw new Error('Uno de los Pokémon no pertenece al entrenador indicado o no existe.');
        }

        // 3. Realizar el intercambio (Transferencia del Pokémon 1 al Entrenador 2)
        await connection.query('UPDATE pokemon SET entrenador_id = ? WHERE id = ?', [trainer2Id, pokemon1Id]);

        // 4. Realizar el intercambio (Transferencia del Pokémon 2 al Entrenador 1)
        await connection.query('UPDATE pokemon SET entrenador_id = ? WHERE id = ?', [trainer1Id, pokemon2Id]);

        // 5. Confirmar los cambios
        await connection.query('COMMIT');

        res.json({ 
            message: '¡Intercambio realizado con éxito!',
            details: {
                trainer1: trainer1Id,
                received: p2[0].nombre,
                trainer2: trainer2Id,
                received: p1[0].nombre
            }
        });

    } catch (error) {
        // 6. Si hay cualquier error, revertir cambios
        await connection.query('ROLLBACK');
        console.error('Error durante el intercambio:', error.message);
        res.status(500).json({ error: 'Error en el proceso de intercambio. No se realizaron cambios.', detail: error.message });
    } finally {
        connection.release();
    }
});

app.listen(port, () => {
    console.log(`Pokedex Backend API running at http://localhost:${port}`);
});
