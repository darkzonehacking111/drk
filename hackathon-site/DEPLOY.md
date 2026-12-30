# Deploying UDHBHAV 2K27 on Any Domain or Host

This site is a **100% static, self-contained web application** inside `hackathon-site/` with relative asset paths (`assets/...`) and zero lock-in to Vercel. You can deploy it to **any** domain or static host.

## What to upload
Upload the contents of `hackathon-site/` (must include `index.html` and `assets/`).

## Ready-to-use configs included
| Platform / Host | Config file | Notes |
| --- | --- | --- |
| **Vercel** | `vercel.json` | Set Root Directory to `hackathon-site` (or use root `vercel.json`). |
| **Netlify** | `netlify.toml`, `_redirects`, `_headers` | Drag-and-drop `hackathon-site/` or connect Git with publish dir `hackathon-site`. |
| **Cloudflare Pages** | `_redirects`, `_headers` | Set output directory to `hackathon-site` (no build command needed). |
| **GitHub Pages** | `404.html` | Push `hackathon-site/` contents to your Pages branch; deep routes fall back cleanly via `404.html`. |
| **Apache / cPanel / Shared Hosting** | `.htaccess` | Upload `hackathon-site/` contents to `public_html/`; SPA routes, gzip, and caching work automatically. |
| **Firebase Hosting** | `firebase.json` | Run `firebase deploy --only hosting` inside `hackathon-site/`. |
| **Nginx / VPS / Docker** | `nginx.conf` | Copy files to `/var/www/udhbhav`, update `server_name`, reload Nginx. |
| **AWS S3 + CloudFront** | `404.html` | Set error document to `index.html` (or `404.html`) for SPA routes. |

## Backend (Google Sheets, Drive & Email)
1. Open Google Apps Script and paste `Code.gs`.
2. Run `setupUdhbhavBackend` once (authorizes Sheets, Drive, and Gmail; creates `Software_R1/R2/R3`, `Hardware_R1/R2/R3`, `Project_Expo_R1/R2/R3`, etc.).
3. Deploy → **Manage deployments → Edit → New version → Deploy** (*Execute as: Me*, *Who has access: Anyone*).
4. If the Web App URL changes, update `LIVE_GAS_URL` in `index.html` (`#udhbhav-live-cloud-bridge`).
