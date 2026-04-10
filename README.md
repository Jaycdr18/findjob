# Job Portal

A full-stack job portal with user signup/login, job search/apply, and admin monitoring.

## Structure
- frontend/ - React app (port 3000)
- backend/ - Node.js + Express API (port 5000)
- admin/ - Admin React dashboard (port 3001)

## Setup

1. Install MongoDB and start it.

2. Backend:
   cd backend
   npm install
   npm run seed
   npm start

3. Frontend:
   cd frontend
   npm install
   npm start

4. Admin:
   cd admin
   npm install
   PORT=3001 npm start

## Usage
- Users can signup, login, search jobs, apply.
- Admin login: admin@jobportal.com / admin123
- Admin can view users, activities, applications.

## Notes
- Ensure MongoDB is running.
- Backend uses JWT for auth.
- User activities are logged for admin.