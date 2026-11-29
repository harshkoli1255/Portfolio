# ADMIN_FUNCTIONALITY_MATRIX — harsh.world Studio V2

| Module | Route / Tab ID | Component | Backend API | Status |
|---|---|---|---|---|
| Login | Auth Gate | `LoginView.jsx` | `POST /api/auth/login`, `GET /api/auth/me` | Verified |
| Overview | `overview` | `OverviewDashboard.jsx` | `GET /api/projects`, `/duplicates`, `/open-source`, `/messages`, `/activity` | Verified |
| Projects | `projects` | `ProjectManager.jsx` + `ProjectEditorModal.jsx` | `GET/POST/PUT/DELETE /api/projects`, `/duplicates`, `/bulk` | Verified |
| Open Source | `open-source` | `OpenSourceManager.jsx` | `GET/POST/PUT/DELETE /api/open-source` | Verified |
| GitHub Import | `github` | `GitHubImporter.jsx` | `GET /api/github/*`, `POST /api/projects` | Verified |
| Profile & About | `profile` | `ProfileEditor.jsx` | `GET/PUT /api/profile` | Verified |
| Skills | `skills` | `CMSManager.jsx` (`initialSection="skills"`) | `GET/POST/DELETE /api/cms/skills` | Verified |
| My Journey | `journey` | `CMSManager.jsx` (`initialSection="journey"`) | `GET/POST/DELETE /api/cms/*` | Verified |
| Resume & Assets | `resume` | `ResumeAssetManager.jsx` | `POST /api/upload/resume`, `GET /api/profile` | Verified |
| Media Library | `media` | `MediaLibrary.jsx` | `GET/DELETE /api/upload/media`, `POST /api/upload/image` | Verified |
| Inquiries Inbox | `inbox` | `MessagesInbox.jsx` | `GET /api/messages`, `PATCH /:id/read`, `/:id/star`, `/:id/archive`, `DELETE` | Verified |
| Settings | `settings` | `SettingsManager.jsx` | `GET/PUT /api/settings`, `GET /api/system-health` | Verified |
| Activity Log | `activity` | `ActivityLogView.jsx` | `GET /api/activity` | Verified |
