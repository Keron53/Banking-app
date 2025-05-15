const express = require('express');
const router = express.Router();
const clienteService = require('../services/ClienteService');

// Crear un cliente
router.post('/', async (req, res) => {
  try {
    const cliente = await clienteService.crearCliente(req.body);
    res.status(201).json(cliente);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Buscar un cliente por el nombre
router.get('/buscar/nombre/:nombre', async (req, res) => {
  try {
    const resultados = await clienteService.buscarPorNombre(req.params.nombre);
    res.json(resultados);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Buscar un cliente por la cédula
router.get('/buscar/cedula/:cedula', async (req, res) => {
  try {
    const cliente = await clienteService.buscarPorCedula(req.params.cedula);
    res.json(cliente);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Actualizar un cliente
router.put('/:id', async (req, res) => {
  try {
    const actualizado = await clienteService.actualizarCliente(req.params.id, req.body);
    res.json(actualizado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Eliminar un cliente
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await clienteService.eliminarCliente(req.params.id);
    res.json(eliminado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
