const { nanoid } = require('nanoid');
const ApplicationsRepository = require('../repositories/applications');

const createApplication = async (req, res, next) => {
  try {
    const { job_id, cover_letter, resume_url } = req.body;
    if (!job_id) return res.status(400).json({ status: 'failed', message: '"job_id" is required' });
    const id = `application-${nanoid(16)}`;
    const application = await ApplicationsRepository.create({ id, job_id, user_id: req.user.id, cover_letter, resume_url });
    res.status(201).json({ status: 'success', data: { ...application } });
  } catch (err) { next(err); }
};

const getAllApplications = async (req, res, next) => {
  try {
    const applications = await ApplicationsRepository.findAll();
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const getApplicationsByUser = async (req, res, next) => {
  try {
    const applications = await ApplicationsRepository.findByUserId(req.params.userId);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const getApplicationsByJob = async (req, res, next) => {
  try {
    const applications = await ApplicationsRepository.findByJobId(req.params.jobId);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const getApplicationById = async (req, res, next) => {
  try {
    const application = await ApplicationsRepository.findById(req.params.id);
    res.json({ status: 'success', data: { ...application } });
  } catch (err) { next(err); }
};

const updateApplication = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    if (!status) return res.status(400).json({ status: 'failed', message: '"status" is required' });
    await ApplicationsRepository.update(req.params.id, { status, notes });
    res.json({ status: 'success', message: 'Application updated successfully' });
  } catch (err) { next(err); }
};

const deleteApplication = async (req, res, next) => {
  try {
    await ApplicationsRepository.delete(req.params.id);
    res.json({ status: 'success', message: 'Application deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { createApplication, getAllApplications, getApplicationsByUser, getApplicationsByJob, getApplicationById, updateApplication, deleteApplication };
