const express = require('express');
const { getAllCompanies, getCompanyById, createCompany, updateCompany, deleteCompany } = require('../controllers/companies');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllCompanies);
router.get('/:id', getCompanyById);
router.post('/', authenticate, createCompany);
router.put('/:id', authenticate, updateCompany);
router.delete('/:id', authenticate, deleteCompany);

module.exports = router;
