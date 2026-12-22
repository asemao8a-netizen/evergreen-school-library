EVERGREEN SCHOOL LIBRARY — START HERE

FILES
- index.html: website structure
- style.css: design and responsive layout
- app.js: catalog, demo registration/login, reservations and teacher dashboard

PUBLISH
1. Create a NEW empty GitHub repository.
2. Upload these three files directly into the repository root (not inside another folder).
3. Commit the files.
4. Open Vercel -> Add New -> Project -> Import the new repository.
5. Framework Preset: Other.
6. Build Command: leave empty.
7. Output Directory: . (a single dot).
8. Click Deploy.

DEMO TEACHER ACCOUNT
To enable teacher tools in this classroom demonstration, register a normal account first.
Then, in the browser console, a project maintainer can promote that account in localStorage.
For an easier safe demonstration, the source intentionally does NOT include a public teacher password.
The teacher role is a local demo role, not secure server authorization.

IMPORTANT
This version stores demo users, books and requests in the browser's localStorage. It is suitable for demonstrating the user interface and workflows on one browser/device. It is NOT secure production authentication and does not synchronize between different users/devices. Do not use real passwords or sensitive data. For real multi-user deployment, connect Supabase Auth and database with server-side role policies.
