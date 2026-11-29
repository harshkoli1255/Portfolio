const { ActivityLog, getNextId } = require('../db');

async function logActivity({ action, entity_type, entity_id = '', summary, actor = 'admin' }) {
  try {
    const id = await getNextId('activity_logs');
    await ActivityLog.create({
      id,
      action,
      entity_type,
      entity_id: String(entity_id ?? ''),
      summary,
      actor,
      created_at: new Date(),
    });
  } catch (err) {
    console.warn('ActivityLog write skipped:', err.message);
  }
}

module.exports = { logActivity };
