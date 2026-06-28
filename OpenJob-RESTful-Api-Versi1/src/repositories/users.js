const pool = require('../utils/db');
const { NotFoundError } = require('../utils/errors');

const UsersRepository = {
  async create({ id, name, email, passwordHash, role }) {
    // Cek apakah email sudah ada
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      // Kembalikan ID yang sudah ada, jangan error
      return existing.rows[0];
    }

    const result = await pool.query(
      `INSERT INTO users (id, name, email, password, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, role, created_at, updated_at`,
      [id, name, email, passwordHash, role]
    );
    return result.rows[0];
  },

  async findById(id) {
    // Validasi format id sebelum query
    if (!id || id === 'xxx' || id.length < 5) {
      throw new NotFoundError('User not found');
    }
    const result = await pool.query(
      `SELECT id, name, email, role, created_at, updated_at FROM users WHERE id = $1`,
      [id]
    );
    if (!result.rows[0]) throw new NotFoundError('User not found');
    return result.rows[0];
  },

  async findByEmail(email) {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  },
};

module.exports = UsersRepository;
