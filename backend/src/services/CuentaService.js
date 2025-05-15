const Cuenta = require('../models/Cuenta');

const crearCuenta = async (datos) => {
  return await Cuenta.crear(datos);
};

const obtenerCuentasPorCliente = async (cliente_id) => {
  return await Cuenta.buscarPorCliente(cliente_id);
};

const obtenerBalance = async (cuenta_id) => {
  return await Cuenta.obtenerBalance(cuenta_id);
};

const actualizarCuenta = async (cuenta_id, datos) => {
  return await Cuenta.actualizarCuenta(cuenta_id, datos);
};

const actualizarBalance = async (cuenta_id, nuevo_balance) => {
  return await Cuenta.actualizarBalance(cuenta_id, nuevo_balance);
};

const eliminarCuenta = async (cuenta_id) => {
  return await Cuenta.eliminar(cuenta_id);
};

module.exports = {
  crearCuenta,
  obtenerCuentasPorCliente,
  obtenerBalance,
  actualizarCuenta,
  actualizarBalance,
  eliminarCuenta,
};
