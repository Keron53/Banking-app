const pool = require('../../db');
const Movimientos = require('../models/Movimientos');

const crearMovimiento = async ({ cuenta_id, valor }) => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    const resBalance = await client.query('SELECT balance FROM Cuenta WHERE cuenta_id = $1', [cuenta_id]);
    if (resBalance.rows.length === 0) {
      throw new Error('Cuenta no encontrada');
    }

    const balanceActual = resBalance.rows[0].balance;

    if (balanceActual < valor) {
      throw new Error('Fondos insuficientes');
    }

    const movimiento = await Movimientos.crearConCliente(client, { cuenta_id, valor });

    // Actualizar balance de la cuenta (es necesario cada vez que se realiza un movimiento)
    await client.query('UPDATE Cuenta SET balance = balance - $1 WHERE cuenta_id = $2', [valor, cuenta_id]);

    await client.query('COMMIT');
    return movimiento;
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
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
