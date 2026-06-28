const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { nanoid } = require('nanoid');
const DocumentsRepository = require('../repositories/documents');
const { AuthorizationError } = require('../utils/errors');

const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => cb(null, `${nanoid(16)}-${Date.now()}${path.extname(file.originalname)}`),
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) cb(null, true);
    else cb(new Error('File type not allowed'));
  },
});

const getAllDocuments = async (req, res, next) => {
  try {
    const documents = await DocumentsRepository.findAll();
    res.json({ status: 'success', data: { documents } });
  } catch (err) { next(err); }
};

const getDocumentById = async (req, res, next) => {
  try {
    const document = await DocumentsRepository.findById(req.params.id);
    res.json({ status: 'success', data: { document } });
  } catch (err) { next(err); }
};

const uploadDocument = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ status: 'failed', message: 'No file uploaded' });
    const id = `doc-${nanoid(16)}`;
    const document = await DocumentsRepository.create({
      id,
      user_id: req.user.id,
      filename: req.file.filename,
      original_name: req.file.originalname,
      file_url: `/uploads/${req.file.filename}`,
      file_size: req.file.size,
      mime_type: req.file.mimetype,
    });
    res.status(201).json({ status: 'success', data: { document } });
  } catch (err) { next(err); }
};

const deleteDocument = async (req, res, next) => {
  try {
    const document = await DocumentsRepository.findById(req.params.id);
    if (document.user_id !== req.user.id) throw new AuthorizationError('You are not authorized to delete this document');
    const filePath = path.join(uploadsDir, document.filename);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    await DocumentsRepository.delete(req.params.id);
    res.json({ status: 'success', message: 'Document deleted successfully' });
  } catch (err) { next(err); }
};

module.exports = { upload, getAllDocuments, getDocumentById, uploadDocument, deleteDocument };
