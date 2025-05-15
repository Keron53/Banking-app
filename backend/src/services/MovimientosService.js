const Movimientos = require('../models/Movimientos');

const crearMovimiento = async (datos) => {
  return await Movimientos.crear(datos);
};

const obtenerMovimientoPorId = async (id) => {
  return await Movimientos.obtenerPorId(id);
};

const obtenerMovimientosPorCuenta = async (cuenta_id) => {
  return await Movimientos.obtenerPorCuenta(cuenta_id);
};

const eliminarMovimiento = async (id) => {
  return await Movimientos.eliminar(id);
};

module.exports = {
  crearMovimiento,
  obtenerMovimientoPorId,
  obtenerMovimientosPorCuenta,
  eliminarMovimiento,
};
