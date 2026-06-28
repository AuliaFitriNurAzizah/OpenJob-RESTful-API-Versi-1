const express = require('express');
const { upload, getAllDocuments, getDocumentById, uploadDocument, deleteDocument } = require('../controllers/documents');
const { authenticate } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllDocuments);
router.get('/:id', getDocumentById);
router.post('/', authenticate, upload.single('document'), uploadDocument);
router.delete('/:id', authenticate, deleteDocument);

module.exports = router;
