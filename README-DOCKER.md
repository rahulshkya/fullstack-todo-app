# Fullstack Todo App — Docker se chalao (one command)

## Chalana
- **Double-click:** `start.bat` (Windows) — Docker Desktop pehle chalu rakho.
- **Ya terminal se:** `docker compose up --build`

Phir browser me kholo: **http://localhost:3000**

## Band karna
`Ctrl+C`, phir `docker compose down` (data volume me safe rehta hai jahan volume diya hai).

Repo me web app ka Dockerfile pehle se tha — wo waisa hi rakha hai, sirf compose + API service add ki hai.
`auth.db` (SQLite users) laptop par rehti hai taaki accounts rebuild ke baad bhi bachein.
Note: repo me `venv/` folder commit hai — use .dockerignore me daal diya hai, GitHub se hatana bhi chahiye.

> Note: Ye Docker files 23 Dec 2026 ko repo code padh kar taiyaar ki gayi hain, lekin
> build-test nahi hui hain (taiyaar karne wali machine par Docker nahi tha).
> Pehla laptop run hi asli verification hai — error aaye to poora error message bhej dena.
