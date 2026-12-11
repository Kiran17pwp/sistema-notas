const express = require('express');
const router = express.Router();
const db = require('../database');

// GET: Obtener estudiantes ordenados alfabéticamente
router.get('/', (req, res) => {
    db.all("SELECT * FROM estudiantes ORDER BY nombre ASC", [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// POST: Registrar un nuevo estudiante
router.post('/', (req, res) => {
    const { nombre, rut, email } = req.body;
    if (!nombre) {
        return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    const query = `INSERT INTO estudiantes (nombre, rut, email) VALUES (?, ?, ?)`;
    db.run(query, [nombre, rut, email], function(err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json({ id: this.lastID, nombre, rut, email });
    });
});

module.exports = router;