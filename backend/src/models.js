const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    seq: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const Counter = mongoose.models.Counter || mongoose.model('Counter', counterSchema);

async function getNextId(name) {
  const doc = await Counter.findByIdAndUpdate(
    name,
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  ).lean();
  return doc.seq;
}

const adminSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    username: { type: String, unique: true, required: true },
    password_hash: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const sessionSchema = new mongoose.Schema(
  {
    id: { type: String, unique: true, required: true },
    admin_id: { type: Number, required: true, index: true },
    expires_at: { type: Date, required: true },
    ip_address: { type: String, default: '' },
    user_agent: { type: String, default: '' },
    created_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const loginAttemptSchema = new mongoose.Schema(
  {
    ip: { type: String, unique: true, required: true },
    attempts: { type: Number, default: 1 },
    last_attempt: { type: Number, required: true },
    locked_until: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const projectSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    title: { type: String, required: true },
    slug: { type: String, unique: true, required: true },
    description: { type: String, default: '' },
    content: { type: String, default: '' },
    tags: { type: [String], default: [] },
    category: { type: String, default: 'Full-Stack' },
    cover_image: { type: String, default: '' },
    github_url: { type: String, default: '' },
    live_url: { type: String, default: '' },
    github_id: { type: Number, default: null, index: { unique: true, sparse: true } },
    featured: { type: Number, default: 0 },
    published: { type: Number, default: 0 },
    archived: { type: Number, default: 0 },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
    metrics: { type: mongoose.Schema.Types.Mixed, default: {} },
    created_at: { type: Date, default: Date.now },
    updated_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const openSourceSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    github_pr_id: { type: Number, default: null, index: { unique: true, sparse: true } },
    title: { type: String, required: true },
    org: { type: String, required: true },
    repo: { type: String, required: true },
    pr_number: { type: Number, required: true },
    pr_url: { type: String, required: true },
    issue_url: { type: String, default: '' },
    language: { type: String, default: 'TypeScript' },
    description: { type: String, default: '' },
    date: { type: String, default: '' },
    status: { type: String, default: 'merged' },
    featured: { type: Number, default: 0 },
    published: { type: Number, default: 0 },
    archived: { type: Number, default: 0 },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
    created_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const skillSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    category: { type: String, required: true },
    name: { type: String, required: true },
    level: { type: Number, default: 85 },
    icon: { type: String, default: '' },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const experienceSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    role: { type: String, required: true },
    company: { type: String, required: true },
    period: { type: String, required: true },
    description: { type: String, default: '' },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const educationSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    period: { type: String, required: true },
    description: { type: String, default: '' },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const achievementSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    title: { type: String, required: true },
    organization: { type: String, required: true },
    date: { type: String, required: true },
    description: { type: String, default: '' },
    proof_url: { type: String, default: '' },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const hackathonSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    project_name: { type: String, required: true },
    hackathon: { type: String, required: true },
    award: { type: String, required: true },
    date: { type: String, required: true },
    link: { type: String, default: '' },
    description: { type: String, default: '' },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const certificationSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    name: { type: String, required: true },
    issuer: { type: String, required: true },
    issue_date: { type: String, required: true },
    credential_id: { type: String, default: '' },
    credential_url: { type: String, default: '' },
    order_index: { type: Number, default: 0 },
    is_demo: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const messageSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, default: 'General Inquiry' },
    message: { type: String, required: true },
    read: { type: Number, default: 0 },
    starred: { type: Number, default: 0 },
    archived: { type: Number, default: 0 },
    created_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const profileSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, default: 1 },
    name: { type: String, required: true },
    title: { type: String, required: true },
    tagline: { type: String, default: '' },
    bio: { type: String, default: '' },
    location: { type: String, default: '' },
    email: { type: String, default: '' },
    github: { type: String, default: '' },
    twitter: { type: String, default: '' },
    linkedin: { type: String, default: '' },
    status: { type: String, default: '' },
    avatar_url: { type: String, default: '' },
    resume_url: { type: String, default: '' },
    is_demo: { type: Number, default: 0 },
  },
  { versionKey: false }
);

const siteSettingSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, required: true },
    value: { type: String, required: true },
  },
  { versionKey: false }
);

const activityLogSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    action: { type: String, required: true },
    entity_type: { type: String, required: true },
    entity_id: { type: String, default: '' },
    summary: { type: String, required: true },
    actor: { type: String, default: 'admin' },
    created_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

const mediaAssetSchema = new mongoose.Schema(
  {
    id: { type: Number, unique: true, required: true },
    filename: { type: String, required: true },
    url: { type: String, unique: true, required: true },
    original_name: { type: String, default: '' },
    mime_type: { type: String, default: '' },
    size: { type: Number, default: 0 },
    alt_text: { type: String, default: '' },
    kind: { type: String, default: 'image' },
    created_at: { type: Date, default: Date.now },
  },
  { versionKey: false }
);

module.exports = {
  Counter,
  getNextId,
  Admin: mongoose.models.Admin || mongoose.model('Admin', adminSchema),
  Session: mongoose.models.Session || mongoose.model('Session', sessionSchema),
  LoginAttempt: mongoose.models.LoginAttempt || mongoose.model('LoginAttempt', loginAttemptSchema),
  Project: mongoose.models.Project || mongoose.model('Project', projectSchema),
  OpenSourceContribution:
    mongoose.models.OpenSourceContribution ||
    mongoose.model('OpenSourceContribution', openSourceSchema),
  Skill: mongoose.models.Skill || mongoose.model('Skill', skillSchema),
  Experience: mongoose.models.Experience || mongoose.model('Experience', experienceSchema),
  Education: mongoose.models.Education || mongoose.model('Education', educationSchema),
  Achievement: mongoose.models.Achievement || mongoose.model('Achievement', achievementSchema),
  Hackathon: mongoose.models.Hackathon || mongoose.model('Hackathon', hackathonSchema),
  Certification: mongoose.models.Certification || mongoose.model('Certification', certificationSchema),
  Message: mongoose.models.Message || mongoose.model('Message', messageSchema),
  Profile: mongoose.models.Profile || mongoose.model('Profile', profileSchema),
  SiteSetting: mongoose.models.SiteSetting || mongoose.model('SiteSetting', siteSettingSchema),
  ActivityLog: mongoose.models.ActivityLog || mongoose.model('ActivityLog', activityLogSchema),
  MediaAsset: mongoose.models.MediaAsset || mongoose.model('MediaAsset', mediaAssetSchema),
};
