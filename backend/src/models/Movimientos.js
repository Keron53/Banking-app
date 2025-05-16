const pool = require('../db');

class Movimientos {
  // Crear movimiento normalmente (sin transacción)
  static async crear({ cuenta_id, valor }) {
    const result = await pool.query(
      'INSERT INTO Movimientos (cuenta_id, valor) VALUES ($1, $2) RETURNING *',
      [cuenta_id, valor]
    );
    return result.rows[0];
  }

  // Crear movimiento dentro de una transacción (se usa client)
  static async crearConCliente(client, { cuenta_id, valor }) {
    const result = await client.query(
      'INSERT INTO Movimientos (cuenta_id, valor) VALUES ($1, $2) RETURNING *',
      [cuenta_id, valor]
    );
    return result.rows[0];
  }

  static async obtenerPorId(movimiento_id) {
    const result = await pool.query(
      'SELECT * FROM Movimientos WHERE movimiento_id = $1',
      [movimiento_id]
    );
    return result.rows[0];
  }

  static async obtenerPorCuenta(cuenta_id) {
    const result = await pool.query(
      'SELECT * FROM Movimientos WHERE cuenta_id = $1 ORDER BY fecha_movimiento DESC',
      [cuenta_id]
    );
    return result.rows;
  }

  static async eliminar(movimiento_id) {
    const result = await pool.query(
      'DELETE FROM Movimientos WHERE movimiento_id = $1 RETURNING *',
      [movimiento_id]
    );
    return result.rows[0];
  }
}

module.exports = Movimientos;
