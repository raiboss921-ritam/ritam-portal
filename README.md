# RITAM OP Portal — browser demo

## Files
Keep `index.html`, `style.css`, and `app.js` together in the same GitHub repository folder (repository root).

## Demo sign-in
Passcode: `RITAM-ADMIN`

## Publish with GitHub Pages
1. Open your `ritam-portal` GitHub repository.
2. Upload/replace all three files (`index.html`, `style.css`, `app.js`) in the repository root. Do not upload only the HTML file.
3. Commit the changes to the `main` branch.
4. Open the GitHub Pages website and refresh. If the old page remains, hard-refresh or wait a few minutes.

## Important limitations
This is a front-end demonstration only. The passcode is visible in the JavaScript source and is NOT secure authentication. Keys, resellers and activity are stored in browser localStorage and do not sync across devices or users. It does not create server-validated access keys or secure reseller accounts. Do not use it for paid access, customer secrets or real authentication. A production system requires a backend, database, server-side authentication, authorization and key validation.
