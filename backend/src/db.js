const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');
const fs = require('node:fs');

const dataDir = path.resolve(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'portfolio.db');
const db = new DatabaseSync(dbPath);

// Enable foreign keys and Write-Ahead Logging (WAL) for robust production persistence
db.exec('PRAGMA foreign_keys = ON;');
db.exec('PRAGMA journal_mode = WAL;');

// Initialize tables
db.exec(`
  -- Administrative credentials (hashed with bcrypt, no public registration)
  CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Persistent HttpOnly authenticated sessions
  CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,
    admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
    expires_at DATETIME NOT NULL,
    ip_address TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Login rate limiting & security audit
  CREATE TABLE IF NOT EXISTS login_attempts (
    ip TEXT PRIMARY KEY,
    attempts INTEGER DEFAULT 1,
    last_attempt INTEGER NOT NULL,
    locked_until INTEGER DEFAULT 0
  );

  -- Projects inventory
  CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    content TEXT,
    tags TEXT DEFAULT '[]',
    category TEXT DEFAULT 'Full-Stack',
    cover_image TEXT,
    github_url TEXT,
    live_url TEXT,
    github_id INTEGER,
    featured INTEGER DEFAULT 0,
    published INTEGER DEFAULT 0,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0,
    metrics TEXT DEFAULT '{}',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Dedicated Open Source Contributions (PR tracking across orgs)
  CREATE TABLE IF NOT EXISTS open_source_contributions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    github_pr_id INTEGER UNIQUE,
    title TEXT NOT NULL,
    org TEXT NOT NULL,
    repo TEXT NOT NULL,
    pr_number INTEGER NOT NULL,
    pr_url TEXT NOT NULL,
    issue_url TEXT,
    language TEXT DEFAULT 'TypeScript',
    description TEXT,
    date TEXT,
    status TEXT NOT NULL DEFAULT 'merged', -- 'merged', 'open', 'closed', 'draft'
    featured INTEGER DEFAULT 0,
    published INTEGER DEFAULT 0,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category TEXT NOT NULL,
    name TEXT NOT NULL,
    level INTEGER DEFAULT 85,
    icon TEXT,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS experiences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT NOT NULL,
    company TEXT NOT NULL,
    period TEXT NOT NULL,
    description TEXT,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0
  );

  -- Education
  CREATE TABLE IF NOT EXISTS education (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    degree TEXT NOT NULL,
    institution TEXT NOT NULL,
    period TEXT NOT NULL,
    description TEXT,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0
  );

  -- Honors & Achievements
  CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    organization TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT,
    proof_url TEXT,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0
  );

  -- Hackathons
  CREATE TABLE IF NOT EXISTS hackathons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_name TEXT NOT NULL,
    hackathon TEXT NOT NULL,
    award TEXT NOT NULL,
    date TEXT NOT NULL,
    link TEXT,
    description TEXT,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0
  );

  -- Certifications
  CREATE TABLE IF NOT EXISTS certifications (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    issuer TEXT NOT NULL,
    issue_date TEXT NOT NULL,
    credential_id TEXT,
    credential_url TEXT,
    order_index INTEGER DEFAULT 0,
    is_demo INTEGER DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    read INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    tagline TEXT,
    bio TEXT,
    location TEXT,
    email TEXT,
    github TEXT,
    twitter TEXT,
    linkedin TEXT,
    status TEXT,
    avatar_url TEXT,
    resume_url TEXT,
    is_demo INTEGER DEFAULT 0
  );

  -- Key-value settings for Appearance, Custom styling, and Configuration
  CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

// Safe column migrations for existing databases
function runColumnMigrations() {
  const tableColumns = {
    projects: ['github_id', 'is_demo'],
    skills: ['is_demo'],
    experiences: ['is_demo'],
    profile: ['is_demo']
  };

  for (const [table, cols] of Object.entries(tableColumns)) {
    const existingCols = db.prepare(`PRAGMA table_info(${table})`).all().map(c => c.name);
    for (const col of cols) {
      if (!existingCols.includes(col)) {
        try {
          db.exec(`ALTER TABLE ${table} ADD COLUMN ${col} INTEGER DEFAULT 0;`);
        } catch (e) {
          // column may already exist
        }
      }
    }
  }

  // Ensure unique index on github_id for duplicate prevention
  try {
    db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_projects_github_id ON projects(github_id) WHERE github_id IS NOT NULL;');
  } catch (e) {}
}

runColumnMigrations();

module.exports = db;
