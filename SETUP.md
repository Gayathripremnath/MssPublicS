# Hostinger deployment

The admission form requires a PHP-enabled web host. The production deployment is the React build and PHP API served from the same Hostinger domain. Do not serve the form from a static-only deployment: `/api/upload.php` and `/api/document.php` must be executed by PHP, not returned as source text.

## Build the site

From the project directory, run:

```powershell
npm ci
npm run build
```

Vite writes the deployable site to `dist`. The `public` directory is copied into that output, including `.htaccess`, `api/upload.php`, `api/document.php`, and `api/uploads/.htaccess`.

## Upload to Hostinger

1. In Hostinger hPanel, open **Websites → Manage → Files → File Manager** for the domain.
2. Open that domain's `public_html` directory. Back up the current site before replacing files.
3. Upload the **contents** of the local `dist` directory into `public_html` (not the `dist` directory itself). Keep hidden files, especially `.htaccess`.
4. Confirm these paths exist in File Manager:
   - `public_html/index.html`
   - `public_html/.htaccess`
   - `public_html/api/upload.php`
   - `public_html/api/document.php`
   - `public_html/api/uploads/.htaccess`
5. In hPanel's PHP configuration for the domain, select PHP 8.1 or later and enable the `fileinfo` extension.
6. Set PHP upload limits high enough for two 5 MB files: `upload_max_filesize=6M` and `post_max_size=12M`. If Hostinger exposes `max_file_uploads`, set it to at least `2`.
7. Ensure PHP can create and write to the directory adjacent to `public_html` named `private_admission_uploads`. The API creates it automatically with private permissions. If creating it manually, use permissions `750` and ensure the website's PHP user owns it. Do not put this directory under `public_html`.
8. Enable HTTPS for the domain. The React app uploads to `/api/upload.php` and then sends the form details and returned document links through the existing EmailJS service.

The PHP API only stores the uploaded documents outside the public web root and returns private tokenized links at `/api/document.php?token=...`. The browser then sends all admission form fields and both links through EmailJS to the address configured in the EmailJS template. Do not remove or expose the private storage directory.

## Verify the live deployment

Replace `<your-domain>` with the actual domain and request:

```text
https://<your-domain>/api/upload.php
```

A browser `GET` should return HTTP 405 with a JSON body such as `{"success":false,"message":"Method not allowed"}` and `Content-Type: application/json`. It must not return `<?php` source or the React `index.html`. If it does, the files are in the wrong document root or PHP is not enabled for that domain; do not test admissions until Hostinger fixes the PHP handler.

Then submit the Admission form with valid test documents. Confirm the upload request returns HTTP 200 JSON with `success: true` and links for both documents; then verify the EmailJS request succeeds and the school receives the admission email with the form fields and both links. Remove test submissions/documents after verification.

## Local development

Vite's development server does not execute PHP. To test uploads locally, run a PHP server with the required `fileinfo` extension and configure the React app to use a PHP-enabled same-origin setup. Do not interpret a successful Vite page load as confirmation that the PHP endpoint works.

## Deployment constraints

`vercel.json` is only a static SPA rewrite and does not provide a PHP runtime. A Vercel/static deployment is not a supported production target for admission uploads. Deploy the build to Hostinger's PHP-enabled `public_html` as described above.
