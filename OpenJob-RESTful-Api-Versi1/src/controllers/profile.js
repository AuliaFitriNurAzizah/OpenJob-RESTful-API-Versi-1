const UsersRepository = require('../repositories/users');
const ApplicationsRepository = require('../repositories/applications');
const BookmarksRepository = require('../repositories/bookmarks');

const getProfile = async (req, res, next) => {
  try {
    const user = await UsersRepository.findById(req.user.id);
    res.json({ status: 'success', data: { ...user } });
  } catch (err) { next(err); }
};

const getProfileApplications = async (req, res, next) => {
  try {
    const applications = await ApplicationsRepository.findByUserId(req.user.id);
    res.json({ status: 'success', data: { applications } });
  } catch (err) { next(err); }
};

const getProfileBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await BookmarksRepository.findByUserId(req.user.id);
    res.json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
};

module.exports = { getProfile, getProfileApplications, getProfileBookmarks };
