# Travel Jabs – Week 2 Backend

Four REST endpoints for Appointments, built with Node.js + Express.

## Endpoints

| Method | URL | What it does |
|--------|-----|--------------|
| GET | `/appointments` | Get all appointments (UI report) |
| GET | `/appointments/:id` | Get one appointment |
| POST | `/appointments` | Add a new appointment (UI form) |
| PUT | `/appointments/:id` | Edit an appointment (UI form) |
| DELETE | `/appointments/:id` | Delete an appointment (UI action) |

### Optional GET filters
```
/appointments?staffId=3
/appointments?clinicId=1
/appointments?patientId=2
/appointments?statusId=1
```

## Run locally (Mac)

```bash
# 1. Install Node.js if you haven't — go to https://nodejs.org and download macOS installer

# 2. Open Terminal and go to this folder
cd path/to/traveljabs-week2

# 3. Install dependencies
npm install

# 4. Start the server
npm start
# → Running at http://localhost:3000/appointments
```

## Upload to GitHub (Mac)

```bash
# 1. Create a new repo on github.com called "traveljabs-week2"

# 2. In Terminal, inside this folder:
git init
git add .
git commit -m "Week 2: GET POST PUT DELETE appointments endpoint"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/traveljabs-week2.git
git push -u origin main
```

## POST /appointments example body
```json
{
  "AppointmentDatetime": "2026-03-20T10:00:00",
  "AppointmentPatientID": 1,
  "AppointmentClinicID": 1,
  "AppointmentStaffID": 3,
  "AppointmentNotes": "Needs Yellow Fever jab"
}
```

## PUT /appointments/:id example (update status)
```json
{ "AppointmentStatusID": 3, "AppointmentStatusName": "In Progress" }
```
