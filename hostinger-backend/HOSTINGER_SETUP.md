# Hostinger MySQL + PHP Deployment Guide (SAI Stone Consultancy)

Your React + Vite website is ready to deploy on **Hostinger Shared / Cloud Hosting** with a real **MySQL database** and **PHP 8+ REST API**.

## Step 1 — Create MySQL Database in Hostinger hPanel
1. Log in to **Hostinger hPanel** → **Databases** → **Management**.
2. Create a new database, username, and strong password. Copy these 3 values.
3. Click **Enter phpMyAdmin** next to the new database.
4. Open the **Import** tab and upload [`hostinger-backend/schema.sql`](schema.sql) → click **Go**.
   - This creates: `admin_users`, `cms_store`, `leads`, `erp_candidates`, `erp_job_orders`, `erp_invoices`, and `erp_staff` (pre-seeded with your 5 staff members).

## Step 2 — Configure PHP API Credentials
1. Open `hostinger-backend/api/config.php`.
2. Fill in:
   - `DB_NAME`, `DB_USER`, `DB_PASS` (from Step 1)
   - `APP_SECRET` (generate a random 64-character secret string)
   - `NOTIFICATION_EMAIL` (`info@saistoneconsultancy.com`)

## Step 3 — Upload Frontend + API to `public_html/`
1. On your computer, run:
   ```bash
   npm run build
   ```
2. In Hostinger **File Manager** → `public_html/`:
   - Upload everything **inside `dist/`** directly to `public_html/`.
   - Upload the **`hostinger-backend/api/`** folder into `public_html/api/`.
   - Create `public_html/api/uploads/` (for uploaded PDF/DOC/DOCX CVs) and add a `.htaccess` rule to prevent executing scripts inside `uploads/`.

## Step 4 — Enable React SPA Routing (`.htaccess`)
Create `public_html/.htaccess` with:
```apache
Options -MultiViews
RewriteEngine On
RewriteCond %{REQUEST_URI} ^/api/ [NC]
RewriteRule ^ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^ index.html [L]
```

## Step 5 — Secure Uploads Folder (`public_html/api/uploads/.htaccess`)
```apache
php_flag engine off
Options -Indexes
```

## Admin Login
- **URL:** `https://saistoneconsultancy.com/admin`
- Sign in using your configured administrator credentials (hashed automatically with PHP `password_hash` on first login — update anytime inside **Security & Backup**).

## Available Endpoints
- `POST /api/auth.php?action=login` — Admin login (returns 7-day HMAC Bearer token)
- `POST /api/auth.php?action=change_password` — Change admin username/password
- `GET /api/cms.php` & `PUT /api/cms.php` — Public read / Admin write CMS content
- `POST /api/leads.php` — Public lead & CV upload (PDF/DOC/DOCX, max 5 MB, honeypot)
- `GET/PATCH/DELETE /api/leads.php` — Admin Leads Inbox
- `GET/POST/PUT/DELETE /api/erp.php?resource=candidates|job_orders|invoices|staff` — Admin ERP CRUD
