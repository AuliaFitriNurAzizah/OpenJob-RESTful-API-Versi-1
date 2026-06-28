const express = require('express');
const { getProfile, getProfileApplications, getProfileBookmarks } = require('../controllers/profile');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, getProfile);
router.get('/applications', authenticate, getProfileApplications);
router.get('/bookmarks', authenticate, getProfileBookmarks);

module.exports = router;
