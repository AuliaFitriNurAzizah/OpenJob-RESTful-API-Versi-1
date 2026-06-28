const express = require('express');
const { login, refreshToken, logout } = require('../controllers/authentications');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.post('/', login);
router.put('/', refreshToken);
router.delete('/', authenticate, logout);

module.exports = router;
