const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');
const crypto = require('node:crypto');
const { requireAuth } = require('../middleware/auth');
const { Profile, Project, MediaAsset, getNextId } = require('../db');
const { logActivity } = require('../utils/activityLogger');

const uploadBaseDir = path.resolve(__dirname, '../../uploads');
const imagesDir = path.join(uploadBaseDir, 'images');
const resumesDir = path.join(uploadBaseDir, 'resumes');

[uploadBaseDir, imagesDir, resumesDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const imageStorage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, imagesDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const unique = crypto.randomBytes(16).toString('hex');
    cb(null, `img-${unique}${ext}`);
  }
});

const imageFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid image type. Allowed formats: PNG, JPG, WEBP, GIF.'));
  }
};

const uploadImage = multer({
  storage: imageStorage,
  fileFilter: imageFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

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
  limits: { fileSize: 10 * 1024 * 1024 }
});

// POST /api/upload/image - Upload project screenshot or avatar (Admin Protected)
router.post('/image', requireAuth, uploadImage.single('image'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file uploaded' });
  }

  const relativeUrl = `/uploads/images/${req.file.filename}`;
  try {
    const id = await getNextId('media_assets');
    await MediaAsset.create({
      id,
      filename: req.file.filename,
      url: relativeUrl,
      original_name: req.file.originalname || req.file.filename,
      mime_type: req.file.mimetype || 'image/png',
      size: req.file.size || 0,
      kind: 'image',
    });
    await logActivity({
      action: 'media.upload_image',
      entity_type: 'media',
      entity_id: req.file.filename,
      summary: `Uploaded image "${req.file.originalname || req.file.filename}"`,
      actor: req.admin?.username || 'admin',
    });
  } catch (e) {
    console.warn('MediaAsset log skipped:', e.message);
  }

  res.json({
    success: true,
    filename: req.file.filename,
    url: relativeUrl,
    size: req.file.size
  });
});

// POST /api/upload/resume - Upload PDF Resume (Admin Protected)
router.post('/resume', requireAuth, uploadResume.single('resume'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No PDF file uploaded' });
  }

  const relativeUrl = `/uploads/resumes/${req.file.filename}`;

  try {
    await Profile.updateOne({ id: 1 }, { $set: { resume_url: relativeUrl } });
    const id = await getNextId('media_assets');
    await MediaAsset.create({
      id,
      filename: req.file.filename,
      url: relativeUrl,
      original_name: req.file.originalname || req.file.filename,
      mime_type: 'application/pdf',
      size: req.file.size || 0,
      kind: 'resume',
    });
    await logActivity({
      action: 'resume.upload',
      entity_type: 'resume',
      entity_id: req.file.filename,
      summary: `Replaced active resume with "${req.file.originalname || req.file.filename}"`,
      actor: req.admin?.username || 'admin',
    });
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

// GET /api/upload/media - List all uploaded & static project media with usage tracking
router.get('/media', requireAuth, async (req, res) => {
  try {
    const [projects, profile, assetDocs] = await Promise.all([
      Project.find().select('id title cover_image').lean(),
      Profile.findOne({ id: 1 }).select('avatar_url resume_url').lean(),
      MediaAsset.find().lean(),
    ]);

    const metaMap = new Map(assetDocs.map((m) => [m.url, m]));
    const usageMap = new Map();
    for (const p of projects) {
      if (!p.cover_image) continue;
      if (!usageMap.has(p.cover_image)) usageMap.set(p.cover_image, []);
      usageMap.get(p.cover_image).push({ type: 'project', id: p.id, title: p.title });
    }
    if (profile?.avatar_url) {
      if (!usageMap.has(profile.avatar_url)) usageMap.set(profile.avatar_url, []);
      usageMap.get(profile.avatar_url).push({ type: 'profile', title: 'Avatar' });
    }
    if (profile?.resume_url) {
      if (!usageMap.has(profile.resume_url)) usageMap.set(profile.resume_url, []);
      usageMap.get(profile.resume_url).push({ type: 'resume', title: 'Active Resume' });
    }

    const collectDir = (dirPath, urlPrefix, kind, source) => {
      if (!fs.existsSync(dirPath)) return [];
      return fs
        .readdirSync(dirPath)
        .filter((f) => !f.startsWith('.'))
        .map((filename) => {
          const full = path.join(dirPath, filename);
          const stat = fs.statSync(full);
          if (!stat.isFile()) return null;
          const url = `${urlPrefix}/${filename}`;
          const meta = metaMap.get(url);
          return {
            filename,
            url,
            kind,
            source,
            size: stat.size,
            created_at: stat.mtime.toISOString(),
            alt_text: meta?.alt_text || '',
            original_name: meta?.original_name || filename,
            usedBy: usageMap.get(url) || [],
          };
        })
        .filter(Boolean);
    };

    const staticProjectsDir = path.resolve(__dirname, '../../../portfolio/public/projects');
    const staticResumeFile = path.resolve(__dirname, '../../../portfolio/public/Harsh_Koli_Resume.pdf');

    const items = [
      ...collectDir(imagesDir, '/uploads/images', 'image', 'upload'),
      ...collectDir(staticProjectsDir, '/projects', 'image', 'static'),
      ...collectDir(resumesDir, '/uploads/resumes', 'resume', 'upload'),
    ];

    if (fs.existsSync(staticResumeFile)) {
      const stat = fs.statSync(staticResumeFile);
      const url = '/Harsh_Koli_Resume.pdf';
      items.push({
        filename: 'Harsh_Koli_Resume.pdf',
        url,
        kind: 'resume',
        source: 'static',
        size: stat.size,
        created_at: stat.mtime.toISOString(),
        alt_text: 'Harsh Koli Resume',
        original_name: 'Harsh_Koli_Resume.pdf',
        usedBy: usageMap.get(url) || [],
      });
    }

    items.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    res.json({ items });
  } catch (err) {
    console.error('Error listing media:', err);
    res.status(500).json({ error: 'Failed to list media assets' });
  }
});

// DELETE /api/upload/media - Delete uploaded image or resume safely
router.delete('/media', requireAuth, async (req, res) => {
  try {
    const { url, force = false } = req.body || {};
    if (!url || typeof url !== 'string' || !url.startsWith('/uploads/')) {
      return res.status(400).json({ error: 'Only uploaded files under /uploads/ can be deleted' });
    }

    const cleanRel = url.replace(/^\/uploads\//, '');
    const resolved = path.resolve(uploadBaseDir, cleanRel);
    if (!resolved.startsWith(uploadBaseDir + path.sep)) {
      return res.status(403).json({ error: 'Invalid media path' });
    }

    const [referencedProjects, profile] = await Promise.all([
      Project.find({ cover_image: url }).select('id title').lean(),
      Profile.findOne({ id: 1 }).select('resume_url avatar_url').lean(),
    ]);

    const inUse =
      referencedProjects.length > 0 ||
      profile?.resume_url === url ||
      profile?.avatar_url === url;

    if (inUse && !force) {
      return res.status(409).json({
        error: 'Asset is currently referenced by published or draft portfolio items',
        referencedProjects,
      });
    }

    if (fs.existsSync(resolved)) {
      fs.unlinkSync(resolved);
    }
    await MediaAsset.deleteOne({ url });
    await logActivity({
      action: 'media.delete',
      entity_type: 'media',
      entity_id: path.basename(resolved),
      summary: `Deleted uploaded asset "${path.basename(resolved)}"`,
      actor: req.admin?.username || 'admin',
    });

    res.json({ success: true });
  } catch (err) {
    console.error('Error deleting media:', err);
    res.status(500).json({ error: 'Failed to delete media asset' });
  }
});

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
