const express = require('express');
const router = express.Router();
const db = require('../database');

// GET: Obtener evaluaciones ordenadas por fecha
router.get('/', (req, res) => {
    db.all("SELECT * FROM evaluaciones ORDER BY fecha ASC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// POST: Registrar una nueva evaluación
router.post('/', (req, res) => {
    const { fecha, titulo } = req.body;
    if (!fecha || !titulo) {
        return res.status(400).json({ error: "La fecha y el título son obligatorios" });
    }

    const query = `INSERT INTO evaluaciones (fecha, titulo) VALUES (?, ?)`;
    db.run(query, [fecha, titulo], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ id: this.lastID, fecha, titulo });
    });
});

module.exports = router;