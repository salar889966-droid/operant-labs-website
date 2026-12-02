# Elite Filing Investor Portal

An isolated, server-rendered Node.js portal for private project portfolio management.

## Railway setup
- Root directory: `/elite-filing-portal`
- Dockerfile: `Dockerfile`
- Mount a persistent Railway volume at `/app/data`.
- Required variables: `SESSION_SECRET` (long random secret), `ADMIN_SETUP_KEY` (one-time bootstrap secret), `DATA_DIR=/app/data`.
- Set a Railway domain on port 8080.
- First visit to `/setup` requires ADMIN_SETUP_KEY and creates the first admin account. Remove ADMIN_SETUP_KEY after setup.
- Do not add demo credentials or sample client data.

## Security
Passwords are bcrypt-hashed. Sessions are stored in SQLite. Project data, investor permissions and audit events are stored in SQLite. Uploads are stored on the persistent volume and served only after server-side authorization.
