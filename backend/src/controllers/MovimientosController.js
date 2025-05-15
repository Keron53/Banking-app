const express = require('express');
const router = express.Router();
const movimientosService = require('../services/MovimientosService');

// Crear un movimiento
router.post('/', async (req, res) => {
  try {
    const movimiento = await movimientosService.crearMovimiento(req.body);
    res.status(201).json(movimiento);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener un movimiento por id
router.get('/:id', async (req, res) => {
  try {
    const movimiento = await movimientosService.obtenerMovimientoPorId(req.params.id);
    res.json(movimiento);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener todos los movimientos de una cuenta
router.get('/cuenta/:cuenta_id', async (req, res) => {
  try {
    const movimientos = await movimientosService.obtenerMovimientosPorCuenta(req.params.cuenta_id);
    res.json(movimientos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//No se realizo el de editar un movimiento porque bueno quien editaria un movimiento v:

// Eliminar un movimiento
router.delete('/:id', async (req, res) => {
  try {
    const movimiento = await movimientosService.eliminarMovimiento(req.params.id);
    res.json(movimiento);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
