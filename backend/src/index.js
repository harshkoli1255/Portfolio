const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('node:path');
const {
  connectDB,
  mongoose,
  Project,
  Message,
  OpenSourceContribution,
  ActivityLog,
} = require('./db');
const seedDatabase = require('./seed');
const { requireAuth, isOriginAllowed } = require('./middleware/auth');

// Routers
const authRouter = require('./routes/auth');
const projectsRouter = require('./routes/projects');
const githubRouter = require('./routes/github');
const openSourceRouter = require('./routes/openSource');
const contentRouter = require('./routes/content');
const uploadRouter = require('./routes/upload');
const messagesRouter = require('./routes/messages');
const profileRouter = require('./routes/profile');

const app = express();
const PORT = process.env.PORT || 5000;

if (!process.env.SESSION_SECRET) {
  process.env.SESSION_SECRET = 'mirai-abyss-session-key-v5-' + Buffer.from(PORT.toString()).toString('base64');
}

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || isOriginAllowed(origin)) {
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

const uploadsDir = path.resolve(__dirname, '../uploads');
app.use('/uploads', express.static(uploadsDir));

const publicProjectsDir = path.resolve(__dirname, '../../portfolio/public/projects');
app.use('/projects', express.static(publicProjectsDir));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    port: PORT,
    database: 'mongodb-atlas-active'
  });
});

app.get('/api/stats', requireAuth, async (req, res) => {
  try {
    const [
      totalProjects,
      publishedProjects,
      featuredProjects,
      unreadMessages,
      totalMessages,
      totalPRs,
      publishedPRs
    ] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ published: 1 }),
      Project.countDocuments({ featured: 1 }),
      Message.countDocuments({ read: 0 }),
      Message.countDocuments(),
      OpenSourceContribution.countDocuments(),
      OpenSourceContribution.countDocuments({ published: 1 }),
    ]);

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

// Activity log - ADMIN PROTECTED
app.get('/api/activity', requireAuth, async (req, res) => {
  try {
    const items = await ActivityLog.find().sort({ created_at: -1 }).limit(100).lean();
    res.json({ items });
  } catch (err) {
    console.error('Error fetching activity logs:', err);
    res.status(500).json({ error: 'Failed to fetch activity log' });
  }
});

// System health diagnostics - ADMIN PROTECTED (never exposes secrets/URIs)
app.get('/api/system-health', requireAuth, async (req, res) => {
  let githubReachable = false;
  try {
    const ghRes = await fetch('https://api.github.com/rate_limit', {
      headers: { 'User-Agent': 'HarshWorld-Studio-Health' },
      signal: AbortSignal.timeout(4000),
    });
    githubReachable = ghRes.ok;
  } catch {
    githubReachable = false;
  }

  res.json({
    backend: 'online',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    databaseEngine: 'MongoDB Atlas',
    githubApi: githubReachable ? 'reachable' : 'degraded',
    uptimeSeconds: Math.round(process.uptime()),
    nodeVersion: process.version,
    version: '2.0.0',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRouter);
app.use('/api/projects', projectsRouter);
app.use('/api/github', githubRouter);
app.use('/api/open-source', openSourceRouter);
app.use('/api/content', contentRouter);
app.use('/api/upload', uploadRouter);
app.use('/api/messages', messagesRouter);
app.use('/api/profile', profileRouter);

app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` });
});

app.use((err, req, res, next) => {
  console.error('Server error:', err.message);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

const HOST = process.env.HOST || '0.0.0.0';
let server = null;

async function startServer() {
  await connectDB();
  await seedDatabase();
  server = app.listen(PORT, HOST, () => {
    console.log(`🚀 Mirai Portfolio Backend running on http://${HOST}:${PORT}`);
    console.log(`   - Public Portfolio API: http://${HOST}:${PORT}/api/projects (published only)`);
    console.log(`   - Protected Admin API: http://${HOST}:${PORT}/api/projects/all`);
    console.log(`   - Auth Endpoints: http://${HOST}:${PORT}/api/auth`);
    console.log(`   - Open Source API: http://${HOST}:${PORT}/api/open-source`);
  });

  server.on('error', (err) => {
    console.error('Server listen error:', err);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

module.exports = { app, getServer: () => server };
