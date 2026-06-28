const express = require('express');
const { register, getUserById } = require('../controllers/users');

const router = express.Router();

router.post('/', register);
router.get('/:id', getUserById);

module.exports = router;
