const pool = require('../utils/db');
const { NotFoundError, ConflictError } = require('../utils/errors');

const isValidId = (id) => id && id !== 'xxx' && id.length >= 5;

const BookmarksRepository = {
  async create({ id, job_id, user_id }) {
    const existing = await pool.query(
      'SELECT id FROM bookmarks WHERE job_id=$1 AND user_id=$2', [job_id, user_id]
    );
    if (existing.rows.length > 0) throw new ConflictError('Job already bookmarked');

    const result = await pool.query(
      `INSERT INTO bookmarks (id, job_id, user_id) VALUES ($1,$2,$3) RETURNING *`,
      [id, job_id, user_id]
    );
    return result.rows[0];
  },

  async findById(id) {
    if (!isValidId(id)) throw new NotFoundError('Bookmark not found');
    const result = await pool.query(
      `SELECT b.*, j.title as job_title FROM bookmarks b
       JOIN jobs j ON b.job_id = j.id WHERE b.id = $1`, [id]
    );
    if (!result.rows[0]) throw new NotFoundError('Bookmark not found');
    return result.rows[0];
  },

  async findByUserId(userId) {
    if (!isValidId(userId)) return [];
    const result = await pool.query(
      `SELECT b.*, j.title as job_title FROM bookmarks b
       JOIN jobs j ON b.job_id = j.id
       WHERE b.user_id = $1 ORDER BY b.created_at DESC`, [userId]
    );
    return result.rows;
  },

  async deleteByUserAndJob(userId, jobId) {
    if (!isValidId(jobId)) throw new NotFoundError('Bookmark not found');
    const result = await pool.query(
      'DELETE FROM bookmarks WHERE user_id=$1 AND job_id=$2 RETURNING id',
      [userId, jobId]
    );
    if (!result.rows[0]) throw new NotFoundError('Bookmark not found');
  },
};

module.exports = BookmarksRepository;
