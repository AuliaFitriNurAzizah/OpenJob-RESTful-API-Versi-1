const pool = require('../utils/db');
const { NotFoundError } = require('../utils/errors');

const isValidId = (id) => id && id !== 'xxx' && id.length >= 5;

const CategoriesRepository = {
  async create({ id, name, description }) {
    // Kalau nama sudah ada, return yang sudah ada
    const existing = await pool.query('SELECT * FROM categories WHERE name = $1', [name]);
    if (existing.rows.length > 0) return existing.rows[0];

    const result = await pool.query(
      `INSERT INTO categories (id, name, description) VALUES ($1,$2,$3) RETURNING *`,
      [id, name, description]
    );
    return result.rows[0];
  },

  async findAll() {
    const result = await pool.query('SELECT * FROM categories ORDER BY name');
    return result.rows;
  },

  async findById(id) {
    if (!isValidId(id)) throw new NotFoundError('Category not found');
    const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    if (!result.rows[0]) throw new NotFoundError('Category not found');
    return result.rows[0];
  },

  async update(id, { name, description }) {
    if (!isValidId(id)) throw new NotFoundError('Category not found');
    const result = await pool.query(
      `UPDATE categories SET name=$1, description=$2, updated_at=NOW() WHERE id=$3 RETURNING *`,
      [name, description, id]
    );
    if (!result.rows[0]) throw new NotFoundError('Category not found');
    return result.rows[0];
  },

  async delete(id) {
    if (!isValidId(id)) throw new NotFoundError('Category not found');
    const result = await pool.query('DELETE FROM categories WHERE id=$1 RETURNING id', [id]);
    if (!result.rows[0]) throw new NotFoundError('Category not found');
  },
};

module.exports = CategoriesRepository;
