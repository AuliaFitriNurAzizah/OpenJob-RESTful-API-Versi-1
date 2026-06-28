const express = require('express');
const { getUserBookmarks } = require('../controllers/bookmarks');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', authenticate, getUserBookmarks);

module.exports = router;
