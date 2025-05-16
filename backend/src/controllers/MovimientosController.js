const express = require('express');
const router = express.Router();
const movimientosService = require('../services/MovimientosService');

// Crear un movimiento (verificando los fondos o si la cuenta no se encuentra)
router.post('/', async (req, res) => {
  const { cuenta_id, valor } = req.body;

  if (!cuenta_id || !valor) {
    return res.status(400).json({ error: 'cuenta_id y valor son requeridos' });
  }

  try {
    const movimiento = await movimientosService.crearMovimiento({ cuenta_id, valor });
    res.status(201).json(movimiento);
  } catch (err) {
    if (
      err.message === 'Fondos insuficientes' ||
      err.message === 'Cuenta no encontrada'
    ) {
      return res.status(400).json({ error: err.message });
    }
    console.error('Error al crear movimiento:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener un movimiento por ID
router.get('/:id', async (req, res) => {
  const id = parseInt(req.params.id);

  if (!id) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const movimiento = await movimientosService.obtenerMovimientoPorId(id);
    if (!movimiento) {
      return res.status(404).json({ error: 'Movimiento no encontrado' });
    }
    res.json(movimiento);
  } catch (err) {
    console.error('Error al obtener movimiento:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener todos los movimientos de una cuenta (listo)
router.get('/cuenta/:cuenta_id', async (req, res) => {
  const cuenta_id = parseInt(req.params.cuenta_id);

  if (!cuenta_id) {
    return res.status(400).json({ error: 'ID de cuenta inválido' });
  }

  try {
    const movimientos = await movimientosService.obtenerMovimientosPorCuenta(cuenta_id);
    res.json(movimientos);
  } catch (err) {
    console.error('Error al obtener movimientos:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Eliminar un movimiento
router.delete('/:id', async (req, res) => {
  const id = parseInt(req.params.id);

  if (!id) {
    return res.status(400).json({ error: 'ID inválido' });
  }

  try {
    const movimiento = await movimientosService.eliminarMovimiento(id);
    if (!movimiento) {
      return res.status(404).json({ error: 'Movimiento no encontrado' });
    }
    res.json({ mensaje: 'Movimiento eliminado', movimiento });
  } catch (err) {
    console.error('Error al eliminar movimiento:', err);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router;
