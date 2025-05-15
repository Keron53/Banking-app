const Cliente = require('../models/Cliente');

const crearCliente = async (datos) => {
  return await Cliente.crear(datos);
};

const buscarPorNombre = async (nombre) => {
  return await Cliente.buscarPorNombre(nombre);
};

const buscarPorCedula = async (cedula) => {
  return await Cliente.buscarPorCedula(cedula);
};

const actualizarCliente = async (id, datos) => {
  return await Cliente.actualizar(id, datos);
};

const eliminarCliente = async (id) => {
  return await Cliente.eliminar(id);
};

module.exports = {
  crearCliente,
  buscarPorNombre,
  buscarPorCedula,
  actualizarCliente,
  eliminarCliente,
};
