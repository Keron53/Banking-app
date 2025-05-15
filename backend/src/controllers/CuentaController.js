const express = require('express');
const router = express.Router();
const cuentaService = require('../services/CuentaService');

// Crear la cuenta
router.post('/', async (req, res) => {
  try {
    const cuenta = await cuentaService.crearCuenta(req.body);
    res.status(201).json(cuenta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Buscar las cuentas de un cliente
router.get('/cliente/:cliente_id', async (req, res) => {
  try {
    const cuentas = await cuentaService.obtenerCuentasPorCliente(req.params.cliente_id);
    res.json(cuentas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener el balance
router.get('/balance/:cuenta_id', async (req, res) => {
  try {
    const balance = await cuentaService.obtenerBalance(req.params.cuenta_id);
    res.json(balance);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar la cuenta
router.put('/:cuenta_id', async (req, res) => {
  try {
    const cuenta = await cuentaService.actualizarCuenta(req.params.cuenta_id, req.body);
    res.json(cuenta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar balance (cuando se realiza una transferencia)
router.patch('/balance/:cuenta_id', async (req, res) => {
  try {
    const { nuevo_balance } = req.body;
    const cuenta = await cuentaService.actualizarBalance(req.params.cuenta_id, nuevo_balance);
    res.json(cuenta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar una cuenta
router.delete('/:cuenta_id', async (req, res) => {
  try {
    const cuenta = await cuentaService.eliminarCuenta(req.params.cuenta_id);
    res.json(cuenta);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
