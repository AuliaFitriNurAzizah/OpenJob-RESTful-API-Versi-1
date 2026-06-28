const pool = require('../utils/db');
const { NotFoundError } = require('../utils/errors');

const DocumentsRepository = {
  async create({ id, user_id, filename, original_name, file_url, file_size, mime_type }) {
    const result = await pool.query(
      `INSERT INTO documents (id, user_id, filename, original_name, file_url, file_size, mime_type)
       VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING *`,
      [id, user_id, filename, original_name, file_url, file_size, mime_type]
    );
    return result.rows[0];
  },

  async findAll() {
    const result = await pool.query(
      `SELECT d.*, u.name as user_name FROM documents d
       JOIN users u ON d.user_id = u.id
       ORDER BY d.created_at DESC`
    );
    return result.rows;
  },

  async findById(id) {
    const result = await pool.query(
      `SELECT d.*, u.name as user_name FROM documents d
       JOIN users u ON d.user_id = u.id
       WHERE d.id = $1`,
      [id]
    );
    if (!result.rows[0]) throw new NotFoundError('Document not found');
    return result.rows[0];
  },

  async delete(id) {
    const result = await pool.query('DELETE FROM documents WHERE id=$1 RETURNING *', [id]);
    if (!result.rows[0]) throw new NotFoundError('Document not found');
    return result.rows[0];
  },
};

module.exports = DocumentsRepository;
