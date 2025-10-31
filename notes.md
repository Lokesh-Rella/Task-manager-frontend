# Notes – Design Decisions & Improvements

## Database Schema
**Table:** tasks  
| Column       | Type    | Description                  |
|---------------|---------|------------------------------|
| id            | INTEGER | Primary key, auto increment  |
| title         | TEXT    | Task title                   |
| description   | TEXT    | Details of the task          |
| priority      | TEXT    | High / Medium / Low          |
| due_date      | TEXT    | ISO date string              |
| status        | TEXT    | Open / Inprocess / Done      |

Simple schema chosen for portability and local testing with SQLite.

---

## Logic Overview
- **Backend:** Express routes handle CRUD and insight generation.  
  - `/tasks` → fetch/create tasks  
  - `/tasks/:id` → update  
  - `/insight` → aggregate task stats (e.g., open vs done)
- **Frontend:** React manages form, filters, sorting, and real-time updates.
- **Data Flow:** Axios → REST API → SQLite → JSON response → UI render.

---

## Design Choices
- **SQLite:** Lightweight and file-based, ideal for single-user local apps.  
- **Tailwind CSS:** Enables rapid, clean UI without manual CSS overhead.  
- **Axios:** Simplifies async API handling vs. native fetch.

---

## Future Improvements
1. Add authentication & user-level task segregation.  
2. Implement persistent filters (stored in localStorage).  
3. Add charts in "Smart Insights" (task distribution visualization).  
4. Introduce pagination & task search.  
5. Deploy backend to Render and frontend to Vercel for public access.
