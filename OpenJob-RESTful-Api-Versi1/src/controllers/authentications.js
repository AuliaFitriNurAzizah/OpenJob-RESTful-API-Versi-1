const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const UsersRepository = require('../repositories/users');
const AuthenticationsRepository = require('../repositories/authentications');
const { AuthenticationError } = require('../utils/errors');

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || typeof email !== 'string') return res.status(400).json({ status: 'failed', message: '"email" is required and must be a string' });
    if (!password || typeof password !== 'string') return res.status(400).json({ status: 'failed', message: '"password" is required and must be a string' });
    const user = await UsersRepository.findByEmail(email);
    if (!user) throw new AuthenticationError('Invalid email or password');
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) throw new AuthenticationError('Invalid email or password');
    const accessToken = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
    const refreshToken = jwt.sign({ id: user.id }, process.env.REFRESH_TOKEN_KEY);
    await AuthenticationsRepository.save(refreshToken);
    res.status(200).json({ status: 'success', data: { accessToken, refreshToken } });
  } catch (err) { next(err); }
};

const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken || typeof refreshToken !== 'string') return res.status(400).json({ status: 'failed', message: '"refreshToken" is required' });
    let decoded;
    try { decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY); }
    catch (e) { return res.status(400).json({ status: 'failed', message: 'Invalid refresh token' }); }
    try { await AuthenticationsRepository.verify(refreshToken); }
    catch (e) { return res.status(400).json({ status: 'failed', message: 'Refresh token not found' }); }
    const user = await UsersRepository.findById(decoded.id);
    const accessToken = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.ACCESS_TOKEN_KEY, { expiresIn: '3h' });
    res.status(200).json({ status: 'success', data: { accessToken } });
  } catch (err) { next(err); }
};

const logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken || typeof refreshToken !== 'string') return res.status(400).json({ status: 'failed', message: '"refreshToken" is required' });
    try { await AuthenticationsRepository.verify(refreshToken); }
    catch (e) { return res.status(400).json({ status: 'failed', message: 'Refresh token not found' }); }
    await AuthenticationsRepository.delete(refreshToken);
    res.status(200).json({ status: 'success', message: 'Logged out successfully' });
  } catch (err) { next(err); }
};

module.exports = { login, refreshToken, logout };
