# CampusLoop

A college community prototype by Team Aeris. Students can explore their own campus directory, read notices, exchange skills and form project teams.

## Open in VS Code

1. Extract the ZIP and open the **CampusLoop** folder in Visual Studio Code.
2. Install the Live Server extension if prompted. Right-click `index.html` and select **Open with Live Server**.
3. Alternatively, open the VS Code terminal in this folder and run `python -m http.server 8000` (on some computers use `python3`). Open http://localhost:8000.

No npm installation is needed. Use a local server for browser features such as secure random code generation.

## Demo login

Select a college and choose **Fill sample details**, then request a demo OTP. The code appears on screen. All records below are fictional.

| College | Roll number | Registration ID | Sample mobile |
| --- | --- | --- | --- |
| George College | GC-301 | GC2026001 | 0000000001 |
| St. Xavier’s College | SXC-302 | SXC2026002 | 0000000002 |
| Scottish Church College | SCC-303 | SCC2026003 | 0000000003 |
| Sister Nivedita University | SNU-304 | SNU2026004 | 0000000004 |

## Project files

- `index.html` contains the page shell.
- `css/` contains the base styles and visual enhancements.
- `js/app.js` contains the demo data, login flow and interactions.
- `assets/` contains the logo, campus images, fonts and font licenses.

## Scope and production roadmap

This is a frontend-only showcase. OTPs are displayed locally, college verification is simulated, and activity is stored in the browser. Do not enter real student information. There is no server, SMS delivery or shared database.

For a real deployment, add a backend with college-managed student records, server-side authorization for every campus resource, a database such as PostgreSQL or MongoDB, an SMS verification provider, rate limiting, secure sessions, audit logs and privacy controls. Obtain permission to use campus photos and the logo before public commercial distribution. Campus photo credits are available in the demo’s About section. Font licenses are in `assets/licenses/`.

## GitHub Pages

Upload the contents of this folder to a repository. In repository Settings → Pages, select the main branch and root folder as the source. The static demo can then be served from the generated Pages URL.
