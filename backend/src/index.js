const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('node:path');
const seedDatabase = require('./seed');
const { requireAuth, ALLOWED_ORIGINS } = require('./middleware/auth');

// Routers
const authRouter = require('./routes/auth');
const projectsRouter = require('./routes/projects');
const githubRouter = require('./routes/github');
const openSourceRouter = require('./routes/openSource');
const contentRouter = require('./routes/content');
const uploadRouter = require('./routes/upload');
const messagesRouter = require('./routes/messages');
const profileRouter = require('./routes/profile');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

// Validate Environment
if (!process.env.SESSION_SECRET) {
  process.env.SESSION_SECRET = 'mirai-abyss-session-key-v5-' + Buffer.from(PORT.toString()).toString('base64');
}

// Strict CORS with credentials support for HttpOnly cookies
app.use(cors({
  origin: (origin, callback) => {
    // Allow non-browser requests (curl, server-to-server) or matched origins
    if (!origin || ALLOWED_ORIGINS.has(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS policy rejection: Origin ${origin} not permitted`));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(cookieParser());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve persistent uploads statically
const uploadsDir = path.resolve(__dirname, '../uploads');
app.use('/uploads', express.static(uploadsDir));

// Seed initial database state if empty
seedDatabase();

// Health check endpoint (Public)
app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    port: PORT,
    database: 'sqlite-wal-active'
  });
});

// Stats summary for admin dashboard - ADMIN PROTECTED
app.get('/api/stats', requireAuth, (req, res) => {
  try {
    const totalProjects = db.prepare('SELECT COUNT(*) as count FROM projects').get().count;
    const publishedProjects = db.prepare('SELECT COUNT(*) as count FROM projects WHERE published = 1').get().count;
    const featuredProjects = db.prepare('SELECT COUNT(*) as count FROM projects WHERE featured = 1').get().count;
    const unreadMessages = db.prepare('SELECT COUNT(*) as count FROM messages WHERE read = 0').get().count;
    const totalMessages = db.prepare('SELECT COUNT(*) as count FROM messages').get().count;
    const totalPRs = db.prepare('SELECT COUNT(*) as count FROM open_source_contributions').get().count;
    const publishedPRs = db.prepare('SELECT COUNT(*) as count FROM open_source_contributions WHERE published = 1').get().count;

    res.json({
      totalProjects,
      publishedProjects,
      featuredProjects,
      unreadMessages,
      totalMessages,
      totalPRs,
      publishedPRs
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ error: 'Failed to fetch dashboard stats' });
  }
});

// Mount Routes
app.use('/api/auth', authRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/github', githubRouter);
app.use('/api/open-source', openSourceRouter);
app.use('/api/content', contentRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/profile', profileRouter);

// Fallback 404
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Server error:', err.message);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

const HOST = process.env.HOST || '0.0.0.0';
const server = app.listen(PORT, HOST, () => {
  console.log(`🚀 Mirai Portfolio Backend running on http://${HOST}:${PORT}`);
  console.log(`   - Public Portfolio API: http://${HOST}:${PORT}/api/projects (published only)`);
  console.log(`   - Protected Admin API: http://${HOST}:${PORT}/api/projects/all`);
  console.log(`   - Auth Endpoints: http://${HOST}:${PORT}/api/auth`);
  console.log(`   - Open Source API: http://${HOST}:${PORT}/api/open-source`);
});

server.on('error', (err) => {
  console.error('Server listen error:', err);
});

module.exports = { app, server };
