const bcrypt = require('bcrypt');
const { nanoid } = require('nanoid');
const UsersRepository = require('../repositories/users');

const register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name) return res.status(400).json({ status: 'failed', message: '"name" is required' });
    if (!email) return res.status(400).json({ status: 'failed', message: '"email" is required' });
    if (!password) return res.status(400).json({ status: 'failed', message: '"password" is required' });
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return res.status(400).json({ status: 'failed', message: '"email" must be a valid email' });
    if (password.length < 6) return res.status(400).json({ status: 'failed', message: '"password" length must be at least 6 characters' });
    const passwordHash = await bcrypt.hash(password, 10);
    const id = `user-${nanoid(16)}`;
    const user = await UsersRepository.create({ id, name, email, passwordHash, role: role || 'user' });
    res.status(201).json({ status: 'success', data: { ...user } });
  } catch (err) { next(err); }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await UsersRepository.findById(req.params.id);
    res.json({ status: 'success', data: { ...user } });
  } catch (err) { next(err); }
};

module.exports = { register, getUserById };
