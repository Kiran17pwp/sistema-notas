const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Importar Rutas Modularizadas
const estudiantesRoutes = require('./routes/estudiantes');
const evaluacionesRoutes = require('./routes/evaluaciones');

// Usar Rutas con sus prefijos API
app.use('/api/estudiantes', estudiantesRoutes);
app.use('/api/evaluaciones', evaluacionesRoutes);

// Iniciar Servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});