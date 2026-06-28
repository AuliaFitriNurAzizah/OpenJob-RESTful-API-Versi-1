const express = require('express');
const { getAllJobs, getJobsByCompany, getJobsByCategory, getJobById, createJob, updateJob, deleteJob, createBookmark, getBookmarkById, deleteBookmark } = require('../controllers/jobs');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllJobs);
router.get('/company/:companyId', getJobsByCompany);
router.get('/category/:categoryId', getJobsByCategory);
router.get('/:id', getJobById);
router.post('/', authenticate, createJob);
router.put('/:id', authenticate, updateJob);
router.delete('/:id', authenticate, deleteJob);

router.post('/:jobId/bookmark', authenticate, createBookmark);
router.get('/:jobId/bookmark/:id', authenticate, getBookmarkById);
router.delete('/:jobId/bookmark', authenticate, deleteBookmark);

module.exports = router;
