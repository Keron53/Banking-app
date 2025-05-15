const pool = require('../db');

class Cuenta {
  static async crear({ cliente_id }) {
    const result = await pool.query(
      'INSERT INTO Cuenta (cliente_id) VALUES ($1) RETURNING *',
      [cliente_id]
    );
    return result.rows[0];
  }

  static async buscarPorCliente(cliente_id) {
    const result = await pool.query(
      'SELECT * FROM Cuenta WHERE cliente_id = $1',
      [cliente_id]
    );
    return result.rows;
  }

  static async obtenerBalance(cuenta_id) {
    const result = await pool.query(
      'SELECT balance FROM Cuenta WHERE cuenta_id = $1',
      [cuenta_id]
    );
    return result.rows[0];
  }

  static async actualizarCuenta(cuenta_id, { cliente_id, balance }) {
    const result = await pool.query(
      'UPDATE Cuenta SET cliente_id = $1, balance = $2 WHERE cuenta_id = $3 RETURNING *',
      [cliente_id, balance, cuenta_id]
    );
    return result.rows[0];
  }

  static async actualizarBalance(cuenta_id, nuevo_balance) {
    const result = await pool.query(
      'UPDATE Cuenta SET balance = $1 WHERE cuenta_id = $2 RETURNING *',
      [nuevo_balance, cuenta_id]
    );
    return result.rows[0];
  }

  static async eliminar(cuenta_id) {
    const result = await pool.query(
      'DELETE FROM Cuenta WHERE cuenta_id = $1 RETURNING *',
      [cuenta_id]
    );
    return result.rows[0];
  }
}

module.exports = Cuenta;
