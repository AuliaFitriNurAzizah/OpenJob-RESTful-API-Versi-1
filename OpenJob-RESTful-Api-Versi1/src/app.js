require('dotenv').config();
const express = require('express');
const path = require('path');

const usersRouter = require('./routes/users');
const companiesRouter = require('./routes/companies');
const categoriesRouter = require('./routes/categories');
const jobsRouter = require('./routes/jobs');
const applicationsRouter = require('./routes/applications');
const bookmarksRouter = require('./routes/bookmarks');
const authenticationsRouter = require('./routes/authentications');
const profileRouter = require('./routes/profile');
const documentsRouter = require('./routes/documents');

const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

app.use('/users', usersRouter);
app.use('/companies', companiesRouter);
app.use('/categories', categoriesRouter);
app.use('/jobs', jobsRouter);
app.use('/applications', applicationsRouter);
app.use('/bookmarks', bookmarksRouter);
app.use('/authentications', authenticationsRouter);
app.use('/profile', profileRouter);
app.use('/documents', documentsRouter);

app.use((req, res) => {
  res.status(404).json({ status: 'failed', message: 'Route not found' });
});

app.use(errorHandler);

module.exports = app;
