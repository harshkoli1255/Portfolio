# ADMIN_SECURITY_AUDIT — harsh.world Studio V2

## 1. Authentication & Session Handling
- **Session Cookie**: Uses `httpOnly` `mirai_session` cookie validated by `requireAuth` middleware against MongoDB `Session` records.
- **Temporary QA Session Cleanup**: During automated browser verification, a short-lived `qa_temp_*` session was created and immediately deleted from MongoDB after verification.

## 2. Upload & File System Hardening (`backend/src/routes/upload.js`)
- **Removed SVG Upload Support**: Eliminated `image/svg+xml` upload capability to prevent stored XSS via malicious SVG payloads. Only raster images (`PNG`, `JPG`, `WebP`, `GIF`, max `5 MB`) and `PDF` resumes are permitted.
- **Path Traversal Protection**: `DELETE /api/upload/media` validates resolved paths against the upload directory root and blocks deletion of assets currently referenced by any `Project` or active `Profile` resume.

## 3. UI & Rendering Hygiene
- **Inquiries Inbox XSS Prevention**: `MessagesInbox.jsx` renders sender name, email, subject, and message body as React plain text nodes (no `dangerouslySetInnerHTML`).
- **No Exposed Secrets**: Zero database connection strings, API tokens, or admin passwords are committed or exposed in client bundles.
