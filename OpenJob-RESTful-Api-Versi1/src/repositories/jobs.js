const pool = require('../utils/db');
const { NotFoundError } = require('../utils/errors');

const isValidId = (id) => id && id !== 'xxx' && id.length >= 5;

const JobsRepository = {
  async create({ id, title, description, requirements, salary_min, salary_max, location, type, company_id, category_id, is_active, user_id }) {
    const result = await pool.query(
      `INSERT INTO jobs (id, title, description, requirements, salary_min, salary_max, location, type, company_id, category_id, is_active, user_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12) RETURNING *`,
      [id, title, description, requirements, salary_min, salary_max, location, type, company_id, category_id, is_active, user_id]
    );
    return result.rows[0];
  },

  async findAll({ title, companyName } = {}) {
    let query = `
      SELECT j.*, c.name as company_name, cat.name as category_name
      FROM jobs j
      LEFT JOIN companies c ON j.company_id = c.id
      LEFT JOIN categories cat ON j.category_id = cat.id
      WHERE j.is_active = true
    `;
    const params = [];
    if (title) { params.push(`%${title}%`); query += ` AND j.title ILIKE $${params.length}`; }
    if (companyName) { params.push(`%${companyName}%`); query += ` AND c.name ILIKE $${params.length}`; }
    query += ' ORDER BY j.created_at DESC';
    const result = await pool.query(query, params);
    return result.rows;
  },

  async findById(id) {
    if (!isValidId(id)) throw new NotFoundError('Job not found');
    const result = await pool.query(
      `SELECT j.*, c.name as company_name, cat.name as category_name
       FROM jobs j
       LEFT JOIN companies c ON j.company_id = c.id
       LEFT JOIN categories cat ON j.category_id = cat.id
       WHERE j.id = $1`, [id]
    );
    if (!result.rows[0]) throw new NotFoundError('Job not found');
    return result.rows[0];
  },

  async findByCompanyId(companyId) {
    if (!isValidId(companyId)) return [];
    const result = await pool.query(
      `SELECT j.*, c.name as company_name, cat.name as category_name
       FROM jobs j LEFT JOIN companies c ON j.company_id = c.id
       LEFT JOIN categories cat ON j.category_id = cat.id
       WHERE j.company_id = $1 ORDER BY j.created_at DESC`, [companyId]
    );
    return result.rows;
  },

  async findByCategoryId(categoryId) {
    if (!isValidId(categoryId)) return [];
    const result = await pool.query(
      `SELECT j.*, c.name as company_name, cat.name as category_name
       FROM jobs j LEFT JOIN companies c ON j.company_id = c.id
       LEFT JOIN categories cat ON j.category_id = cat.id
       WHERE j.category_id = $1 ORDER BY j.created_at DESC`, [categoryId]
    );
    return result.rows;
  },

  async update(id, { title, description, requirements, salary_min, salary_max, location, type, company_id, category_id, is_active }) {
    if (!isValidId(id)) throw new NotFoundError('Job not found');
    const result = await pool.query(
      `UPDATE jobs SET title=$1, description=$2, requirements=$3, salary_min=$4, salary_max=$5,
       location=$6, type=$7, company_id=$8, category_id=$9, is_active=$10, updated_at=NOW()
       WHERE id=$11 RETURNING *`,
      [title, description, requirements, salary_min, salary_max, location, type, company_id, category_id, is_active, id]
    );
    if (!result.rows[0]) throw new NotFoundError('Job not found');
    return result.rows[0];
  },

  async delete(id) {
    if (!isValidId(id)) throw new NotFoundError('Job not found');
    const result = await pool.query('DELETE FROM jobs WHERE id=$1 RETURNING id', [id]);
    if (!result.rows[0]) throw new NotFoundError('Job not found');
  },
};

module.exports = JobsRepository;
