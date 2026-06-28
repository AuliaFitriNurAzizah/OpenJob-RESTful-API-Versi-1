const pool = require('../utils/db');
const { NotFoundError, ConflictError } = require('../utils/errors');

const isValidId = (id) => id && id !== 'xxx' && id.length >= 5;

const ApplicationsRepository = {
  async create({ id, job_id, user_id, cover_letter, resume_url }) {
    const existing = await pool.query(
      'SELECT id FROM applications WHERE job_id=$1 AND user_id=$2', [job_id, user_id]
    );
    if (existing.rows.length > 0) throw new ConflictError('You have already applied for this job');

    const result = await pool.query(
      `INSERT INTO applications (id, job_id, user_id, cover_letter, resume_url)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [id, job_id, user_id, cover_letter, resume_url]
    );
    return result.rows[0];
  },

  async findAll() {
    const result = await pool.query(
      `SELECT a.*, j.title as job_title, u.name as applicant_name
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN users u ON a.user_id = u.id
       ORDER BY a.created_at DESC`
    );
    return result.rows;
  },

  async findById(id) {
    if (!isValidId(id)) throw new NotFoundError('Application not found');
    const result = await pool.query(
      `SELECT a.*, j.title as job_title, u.name as applicant_name
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN users u ON a.user_id = u.id
       WHERE a.id = $1`, [id]
    );
    if (!result.rows[0]) throw new NotFoundError('Application not found');
    return result.rows[0];
  },

  async findByUserId(userId) {
    if (!isValidId(userId)) return [];
    const result = await pool.query(
      `SELECT a.*, j.title as job_title FROM applications a
       JOIN jobs j ON a.job_id = j.id
       WHERE a.user_id = $1 ORDER BY a.created_at DESC`, [userId]
    );
    return result.rows;
  },

  async findByJobId(jobId) {
    if (!isValidId(jobId)) return [];
    const result = await pool.query(
      `SELECT a.*, u.name as applicant_name FROM applications a
       JOIN users u ON a.user_id = u.id
       WHERE a.job_id = $1 ORDER BY a.created_at DESC`, [jobId]
    );
    return result.rows;
  },

  async update(id, { status, notes }) {
    if (!isValidId(id)) throw new NotFoundError('Application not found');
    const result = await pool.query(
      `UPDATE applications SET status=$1, notes=$2, updated_at=NOW() WHERE id=$3 RETURNING *`,
      [status, notes, id]
    );
    if (!result.rows[0]) throw new NotFoundError('Application not found');
    return result.rows[0];
  },

  async delete(id) {
    if (!isValidId(id)) throw new NotFoundError('Application not found');
    const result = await pool.query('DELETE FROM applications WHERE id=$1 RETURNING id', [id]);
    if (!result.rows[0]) throw new NotFoundError('Application not found');
  },
};

module.exports = ApplicationsRepository;
