const { nanoid } = require('nanoid');
const JobsRepository = require('../repositories/jobs');
const BookmarksRepository = require('../repositories/bookmarks');

const getAllJobs = async (req, res, next) => {
  try {
    const { title, 'company-name': companyName } = req.query;
    const jobs = await JobsRepository.findAll({ title, companyName });
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
};

const getJobsByCompany = async (req, res, next) => {
  try {
    const jobs = await JobsRepository.findByCompanyId(req.params.companyId);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
};

const getJobsByCategory = async (req, res, next) => {
  try {
    const jobs = await JobsRepository.findByCategoryId(req.params.categoryId);
    res.json({ status: 'success', data: { jobs } });
  } catch (err) { next(err); }
};

const getJobById = async (req, res, next) => {
  try {
    const job = await JobsRepository.findById(req.params.id);
    res.json({ status: 'success', data: { ...job } });
  } catch (err) { next(err); }
};

const createJob = async (req, res, next) => {
  try {
    const { title, description, company_id } = req.body;
    if (!title) return res.status(400).json({ status: 'failed', message: '"title" is required' });
    if (!description) return res.status(400).json({ status: 'failed', message: '"description" is required' });
    if (!company_id) return res.status(400).json({ status: 'failed', message: '"company_id" is required' });
    const { requirements, salary_min, salary_max, location, type, category_id, is_active } = req.body;
    const id = `job-${nanoid(16)}`;
    const job = await JobsRepository.create({
      id, title, description,
      requirements: requirements || null,
      salary_min: salary_min || null,
      salary_max: salary_max || null,
      location: location || null,
      type: type || null,
      company_id,
      category_id: category_id || null,
      is_active: is_active !== undefined ? is_active : true,
      user_id: req.user.id,
    });
    res.status(201).json({ status: 'success', data: { ...job } });
  } catch (err) { next(err); }
};

const updateJob = async (req, res, next) => {
  try {
    const { title, description } = req.body;
    if (!title) return res.status(400).json({ status: 'failed', message: '"title" is required' });
    if (!description) return res.status(400).json({ status: 'failed', message: '"description" is required' });
    const existingJob = await JobsRepository.findById(req.params.id);
    const { requirements, salary_min, salary_max, location, type, category_id, is_active } = req.body;
    await JobsRepository.update(req.params.id, {
      title, description,
      requirements: requirements !== undefined ? requirements : existingJob.requirements,
      salary_min: salary_min !== undefined ? salary_min : existingJob.salary_min,
      salary_max: salary_max !== undefined ? salary_max : existingJob.salary_max,
      location: location !== undefined ? location : existingJob.location,
      type: type !== undefined ? type : existingJob.type,
      company_id: req.body.company_id || existingJob.company_id,
      category_id: category_id !== undefined ? category_id : existingJob.category_id,
      is_active: is_active !== undefined ? is_active : existingJob.is_active,
    });
    res.json({ status: 'success', message: 'Job updated successfully' });
  } catch (err) { next(err); }
};

const deleteJob = async (req, res, next) => {
  try {
    await JobsRepository.delete(req.params.id);
    res.json({ status: 'success', message: 'Job deleted successfully' });
  } catch (err) { next(err); }
};

const createBookmark = async (req, res, next) => {
  try {
    const id = `bookmark-${nanoid(16)}`;
    const bookmark = await BookmarksRepository.create({ id, job_id: req.params.jobId, user_id: req.user.id });
    res.status(201).json({ status: 'success', data: { ...bookmark } });
  } catch (err) { next(err); }
};

const getBookmarkById = async (req, res, next) => {
  try {
    const bookmark = await BookmarksRepository.findById(req.params.id);
    res.json({ status: 'success', data: { ...bookmark } });
  } catch (err) { next(err); }
};

const deleteBookmark = async (req, res, next) => {
  try {
    await BookmarksRepository.deleteByUserAndJob(req.user.id, req.params.jobId);
    res.json({ status: 'success', message: 'Bookmark deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { getAllJobs, getJobsByCompany, getJobsByCategory, getJobById, createJob, updateJob, deleteJob, createBookmark, getBookmarkById, deleteBookmark };
