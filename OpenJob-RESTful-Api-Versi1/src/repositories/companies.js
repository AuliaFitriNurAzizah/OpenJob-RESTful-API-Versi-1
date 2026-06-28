const pool = require('../utils/db');
const { NotFoundError } = require('../utils/errors');

const isValidId = (id) => id && id !== 'xxx' && id.length >= 5;

const CompaniesRepository = {
  async create({ id, name, description, industry, location, website, logo_url, size, founded_year, user_id }) {
    const result = await pool.query(
      `INSERT INTO companies (id, name, description, industry, location, website, logo_url, size, founded_year, user_id)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *`,
      [id, name, description, industry, location, website, logo_url, size, founded_year, user_id]
    );
    return result.rows[0];
  },

  async findAll() {
    const result = await pool.query('SELECT * FROM companies ORDER BY created_at DESC');
    return result.rows;
  },

  async findById(id) {
    if (!isValidId(id)) throw new NotFoundError('Company not found');
    const result = await pool.query('SELECT * FROM companies WHERE id = $1', [id]);
    if (!result.rows[0]) throw new NotFoundError('Company not found');
    return result.rows[0];
  },

  async update(id, { name, description, industry, location, website, logo_url, size, founded_year }) {
    if (!isValidId(id)) throw new NotFoundError('Company not found');
    const result = await pool.query(
      `UPDATE companies SET name=$1, description=$2, industry=$3, location=$4,
       website=$5, logo_url=$6, size=$7, founded_year=$8, updated_at=NOW()
       WHERE id=$9 RETURNING *`,
      [name, description, industry, location, website, logo_url, size, founded_year, id]
    );
    if (!result.rows[0]) throw new NotFoundError('Company not found');
    return result.rows[0];
  },

  async delete(id) {
    if (!isValidId(id)) throw new NotFoundError('Company not found');
    const result = await pool.query('DELETE FROM companies WHERE id=$1 RETURNING id', [id]);
    if (!result.rows[0]) throw new NotFoundError('Company not found');
  },
};

module.exports = CompaniesRepository;
