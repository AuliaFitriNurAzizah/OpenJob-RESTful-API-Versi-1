const { nanoid } = require('nanoid');
const CompaniesRepository = require('../repositories/companies');

const getAllCompanies = async (req, res, next) => {
  try {
    const companies = await CompaniesRepository.findAll();
    res.json({ status: 'success', data: { companies } });
  } catch (err) { next(err); }
};

const getCompanyById = async (req, res, next) => {
  try {
    const company = await CompaniesRepository.findById(req.params.id);
    res.json({ status: 'success', data: { ...company } });
  } catch (err) { next(err); }
};

const createCompany = async (req, res, next) => {
  try {
    const { name, description, industry, location, website, logo_url, size, founded_year } = req.body;
    if (!name || typeof name !== 'string' || name.trim() === '') return res.status(400).json({ status: 'failed', message: '"name" is required and must be a string' });
    if (!location || typeof location !== 'string' || location.trim() === '') return res.status(400).json({ status: 'failed', message: '"location" is required' });
    const id = `company-${nanoid(16)}`;
    const company = await CompaniesRepository.create({ id, name, description, industry, location, website, logo_url, size, founded_year, user_id: req.user.id });
    res.status(201).json({ status: 'success', data: { ...company } });
  } catch (err) { next(err); }
};

const updateCompany = async (req, res, next) => {
  try {
    const { name, description, industry, location, website, logo_url, size, founded_year } = req.body;
    if (!name || typeof name !== 'string' || name.trim() === '') return res.status(400).json({ status: 'failed', message: '"name" is required and must be a string' });
    await CompaniesRepository.update(req.params.id, { name, description, industry, location, website, logo_url, size, founded_year });
    res.json({ status: 'success', message: 'Company updated successfully' });
  } catch (err) { next(err); }
};

const deleteCompany = async (req, res, next) => {
  try {
    await CompaniesRepository.delete(req.params.id);
    res.json({ status: 'success', message: 'Company deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { getAllCompanies, getCompanyById, createCompany, updateCompany, deleteCompany };
