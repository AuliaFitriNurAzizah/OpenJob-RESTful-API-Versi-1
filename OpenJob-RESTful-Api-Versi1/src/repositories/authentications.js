const pool = require('../utils/db');
const { AuthenticationError } = require('../utils/errors');

const AuthenticationsRepository = {
  async save(refreshToken) {
    await pool.query('INSERT INTO authentications (token) VALUES ($1)', [refreshToken]);
  },

  async verify(refreshToken) {
    const result = await pool.query('SELECT token FROM authentications WHERE token = $1', [refreshToken]);
    if (!result.rows[0]) throw new AuthenticationError('Refresh token not found');
  },

  async delete(refreshToken) {
    const result = await pool.query('DELETE FROM authentications WHERE token = $1 RETURNING token', [refreshToken]);
    if (!result.rows[0]) throw new AuthenticationError('Refresh token not found');
  },
};

module.exports = AuthenticationsRepository;
