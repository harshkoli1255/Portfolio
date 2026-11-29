const { DatabaseSync } = require('node:sqlite');
const path = require('node:path');
const {
  connectDB,
  mongoose,
  Counter,
  Admin,
  Project,
  OpenSourceContribution,
  Skill,
  Experience,
  Education,
  Achievement,
  Hackathon,
  Certification,
  Message,
  Profile,
  SiteSetting,
} = require('./db');

async function migrate() {
  const sqlitePath = path.resolve(__dirname, '../data/portfolio.db');
  const sqlite = new DatabaseSync(sqlitePath, { readOnly: true });

  await connectDB();

  const collections = [
    { table: 'admins', model: Admin, counter: 'admins' },
    {
      table: 'projects',
      model: Project,
      counter: 'projects',
      transform: (row) => ({
        ...row,
        tags: typeof row.tags === 'string' ? JSON.parse(row.tags || '[]') : row.tags || [],
        metrics: typeof row.metrics === 'string' ? JSON.parse(row.metrics || '{}') : row.metrics || {},
      }),
    },
    { table: 'open_source_contributions', model: OpenSourceContribution, counter: 'open_source_contributions' },
    { table: 'skills', model: Skill, counter: 'skills' },
    { table: 'experiences', model: Experience, counter: 'experiences' },
    { table: 'education', model: Education, counter: 'education' },
    { table: 'achievements', model: Achievement, counter: 'achievements' },
    { table: 'hackathons', model: Hackathon, counter: 'hackathons' },
    { table: 'certifications', model: Certification, counter: 'certifications' },
    { table: 'messages', model: Message, counter: 'messages' },
    { table: 'profile', model: Profile, counter: null },
  ];

  for (const { table, model, counter, transform } of collections) {
    const rows = sqlite.prepare(`SELECT * FROM ${table}`).all();
    let maxId = 0;
    for (const raw of rows) {
      const doc = transform ? transform(raw) : { ...raw };
      if (typeof doc.id === 'number' && doc.id > maxId) maxId = doc.id;
      await model.findOneAndUpdate({ id: doc.id }, { $set: doc }, { upsert: true, new: true });
    }
    if (counter && maxId > 0) {
      await Counter.findByIdAndUpdate(counter, { $max: { seq: maxId } }, { upsert: true });
    }
    console.log(`Migrated ${rows.length} rows from ${table}`);
  }

  const settings = sqlite.prepare('SELECT * FROM site_settings').all();
  for (const row of settings) {
    await SiteSetting.findOneAndUpdate({ key: row.key }, { $set: row }, { upsert: true });
  }
  console.log(`Migrated ${settings.length} rows from site_settings`);

  sqlite.close();
  await mongoose.disconnect();
  console.log('SQLite -> MongoDB migration complete.');
}

migrate().catch((err) => {
  console.error('Migration failed:', err);
  process.exit(1);
});
