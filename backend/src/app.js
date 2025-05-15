// src/app.js
const express = require('express');
const cors = require('cors');
const app = express();

const clienteRoutes = require('./controllers/clienteController');
const cuentaRoutes = require('./controllers/CuentaController');
const movimientosRoutes = require('./controllers/MovimientosController');

app.use(cors());
app.use(express.json());

app.use('/api/clientes', clienteRoutes);
app.use('/api/cuentas', cuentaRoutes);
app.use('/api/movimientos', movimientosRoutes);

app.listen(3001, () => console.log('Servidor backend en http://localhost:3001'));
