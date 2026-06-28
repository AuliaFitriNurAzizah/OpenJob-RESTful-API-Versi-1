const express = require('express');
const { createApplication, getAllApplications, getApplicationsByUser, getApplicationsByJob, getApplicationById, updateApplication, deleteApplication } = require('../controllers/applications');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/', authenticate, createApplication);
router.get('/', authenticate, getAllApplications);
router.get('/user/:userId', authenticate, getApplicationsByUser);
router.get('/job/:jobId', authenticate, getApplicationsByJob);
router.get('/:id', authenticate, getApplicationById);
router.put('/:id', authenticate, updateApplication);
router.delete('/:id', authenticate, deleteApplication);

module.exports = router;
