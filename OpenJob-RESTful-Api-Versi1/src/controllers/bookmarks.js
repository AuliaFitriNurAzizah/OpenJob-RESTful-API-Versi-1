const BookmarksRepository = require('../repositories/bookmarks');

const getUserBookmarks = async (req, res, next) => {
  try {
    const bookmarks = await BookmarksRepository.findByUserId(req.user.id);
    res.json({ status: 'success', data: { bookmarks } });
  } catch (err) { next(err); }
};

module.exports = { getUserBookmarks };
