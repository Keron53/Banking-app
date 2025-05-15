const pool = require('../db');

class Cliente {
  static async crear({ nombres, apellidos, cedula }) {
    const result = await pool.query(
      'INSERT INTO Cliente (nombres, apellidos, cedula) VALUES ($1, $2, $3) RETURNING *',
      [nombres, apellidos, cedula]
    );
    return result.rows[0];
  }

  static async buscarPorNombre(nombre) {
    const result = await pool.query(
      'SELECT * FROM Cliente WHERE LOWER(nombres) LIKE LOWER($1)',
      [`%${nombre}%`]
    );
    return result.rows;
  }

  static async buscarPorCedula(cedula) {
    const result = await pool.query(
      'SELECT * FROM Cliente WHERE cedula = $1',
      [cedula]
    );
    return result.rows[0];
  }

  static async actualizar(cliente_id, { nombres, apellidos, cedula }) {
    const result = await pool.query(
      'UPDATE Cliente SET nombres = $1, apellidos = $2, cedula = $3 WHERE cliente_id = $4 RETURNING *',
      [nombres, apellidos, cedula, cliente_id]
    );
    return result.rows[0];
  }

  static async eliminar(cliente_id) {
    const result = await pool.query(
      'DELETE FROM Cliente WHERE cliente_id = $1 RETURNING *',
      [cliente_id]
    );
    return result.rows[0];
  }
}

module.exports = Cliente;
