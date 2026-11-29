# DATABASE_MIGRATION_REPORT — harsh.world Studio V2

## 1. Schema Enhancements (`backend/src/models.js`)
- **`Project`**: Added `archived` boolean field (default `false`). Public `GET /api/projects` excludes `archived: true` records while keeping all existing documents intact.
- **`Message`**: Added `starred` and `archived` boolean fields (default `false`) to support Inquiries Inbox triage without deleting messages.
- **`ActivityLog`** (new collection): Records `action`, `entity_type`, `entity_id`, `summary`, `actor`, and `created_at` via `backend/src/utils/activityLogger.js`.
- **`MediaAsset`** (new collection): Tracks uploaded image/resume metadata alongside static `portfolio/public/projects/` and `Harsh_Koli_Resume.pdf` assets.

## 2. Data Integrity & Non-Destructive Policy
- **Zero Auto-Deletions**: All `33` existing projects (including the `14` `HyperCache In-Memory Store` records and `5` `is_demo` records) were preserved untouched.
- **Duplicate Detection Endpoint**: `GET /api/projects/duplicates` groups projects by normalized `github_url` so administrators can review and selectively archive/delete duplicates from the Projects toolbar.
- **Bulk Operations Endpoint**: `POST /api/projects/bulk` supports `publish`, `unpublish`, `archive`, and `delete` with `ActivityLog` auditing.
