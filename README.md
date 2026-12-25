# MediCare – Doctor Appointment & Hospital Management

## Included
- Responsive hospital admin dashboard frontend (`index.html`)
- 15 sample doctors with different specialties
- 55 sample medicine records
- Patients, appointments, prescriptions, departments and reports sections
- Add/edit/delete records; prescription print view
- Express + MongoDB starter backend in `backend/`

## Run the frontend
Open `index.html` in VS Code and use Live Server, or open it in a browser.
The frontend currently stores demo data in browser localStorage. It is not yet connected to the API.

## Run the backend
1. Install Node.js.
2. Open terminal in the `backend` folder.
3. Run `npm install`.
4. Create a file named `.env` using `.env.example` as a guide.
5. Put your MongoDB connection string in `MONGODB_URI`.
6. Run `npm run dev`.
7. Open `http://localhost:5000/` to check the API.

## Important
This is an educational starter project, not a production hospital system. The API is a basic scaffold and does not include authentication, role permissions, audit logs, validation for clinical workflows, backups or security hardening. Do not enter real patient or medical data until those protections are implemented. Sample records are fictional.
