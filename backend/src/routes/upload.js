const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const { requireAuth } = require('../middleware/auth');
const db = require('../db');

// Ensure upload directories exist
const uploadBaseDir = path.resolve(__dirname, '../../uploads');
const imagesDir = path.join(uploadBaseDir, 'images');
const resumesDir = path.join(uploadBaseDir, 'resumes');

[uploadBaseDir, imagesDir, resumesDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Configure Multer Storage for Images
const imageStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, imagesDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = crypto.randomBytes(16).toString('hex');
    cb(null, `img-${unique}${ext}`);
  }
});

const imageFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid image type. Allowed formats: PNG, JPG, WEBP, GIF, SVG.'));
  }
};

const uploadImage = multer({
  storage: imageStorage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Configure Multer Storage for Resumes (PDF Only)
const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, resumesDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = crypto.randomBytes(12).toString('hex');
    cb(null, `resume-${unique}${ext}`);
  }
});

const resumeFilter = (req, file, cb) => {
  if (file.mimetype === 'application/pdf' || path.extname(file.originalname).toLowerCase() === '.pdf') {
    cb(null, true);
  } else {
    cb(new Error('Invalid resume document format. Only PDF files are permitted.'));
  }
};

const uploadResume = multer({
  storage: resumeStorage,
  fileFilter: resumeFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// POST /api/upload/image - Upload project screenshot or avatar (Admin Protected)
router.post('/image', requireAuth, uploadImage.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }

  const relativeUrl = `http://127.0.0.1:5000/uploads/images/${req.file.filename}`;
  res.json({
    success: true,
    filename: req.file.filename,
    url: relativeUrl,
    size: req.file.size
  });
});

// POST /api/upload/resume - Upload PDF Resume (Admin Protected)
router.post('/resume', requireAuth, uploadResume.single('resume'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No PDF file uploaded' });
  }

  const relativeUrl = `http://127.0.0.1:5000/uploads/resumes/${req.file.filename}`;

  // Automatically update resume_url in profile table
  try {
    db.prepare('UPDATE profile SET resume_url = ? WHERE id = 1').run(relativeUrl);
  } catch (e) {
    console.error('Failed to link resume in profile:', e);
  }

  res.json({
    success: true,
    filename: req.file.filename,
    url: relativeUrl,
    size: req.file.size
  });
});

// Error handling for Multer
router.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File size exceeds maximum allowed threshold.' });
    }
    return res.status(400).json({ error: err.message });
  } else if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

module.exports = router;
