// server.js — Travel Jabs Backend (Week 2)
// Four required endpoints: GET, POST, PUT, DELETE for Appointments

const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ─── In-memory data store ───────────────────────────────────────────────────

let appointments = [
  {
    AppointmentID: 1,
    AppointmentDatetime: "2026-03-10T09:00:00",
    AppointmentPatientID: 1,
    AppointmentClinicID: 1,
    AppointmentStaffID: 3,
    AppointmentStatusID: 1,
    AppointmentNotes: "Patient requires Yellow Fever and Typhoid.",
    AppointmentPatientFirstname: "Alice",
    AppointmentPatientLastname: "Smith",
    AppointmentClinicName: "Travel Jabs London",
    AppointmentStaffFirstname: "David",
    AppointmentStaffLastname: "Nguyen",
    AppointmentStatusName: "Booked"
  },
  {
    AppointmentID: 2,
    AppointmentDatetime: "2026-03-10T11:00:00",
    AppointmentPatientID: 2,
    AppointmentClinicID: 2,
    AppointmentStaffID: 5,
    AppointmentStatusID: 4,
    AppointmentNotes: "Malaria prevention consultation.",
    AppointmentPatientFirstname: "Bob",
    AppointmentPatientLastname: "Williams",
    AppointmentClinicName: "Travel Jabs Manchester",
    AppointmentStaffFirstname: "Vithu",
    AppointmentStaffLastname: "Kumar",
    AppointmentStatusName: "Completed"
  },
  {
    AppointmentID: 3,
    AppointmentDatetime: "2026-03-12T14:00:00",
    AppointmentPatientID: 3,
    AppointmentClinicID: 1,
    AppointmentStaffID: 4,
    AppointmentStatusID: 1,
    AppointmentNotes: "",
    AppointmentPatientFirstname: "Clara",
    AppointmentPatientLastname: "Davis",
    AppointmentClinicName: "Travel Jabs London",
    AppointmentStaffFirstname: "Hieu",
    AppointmentStaffLastname: "Tran",
    AppointmentStatusName: "Booked"
  }
];

// Helper: generate next ID
const nextId = () =>
  appointments.length === 0
    ? 1
    : Math.max(...appointments.map(a => a.AppointmentID)) + 1;

// ─── GET /appointments ──────────────────────────────────────────────────────
// Returns all appointments.
// Optional filters: ?staffId=3  ?clinicId=1  ?patientId=2  ?statusId=1
app.get("/appointments", (req, res) => {
  let results = appointments;

  if (req.query.staffId)   results = results.filter(a => a.AppointmentStaffID   === parseInt(req.query.staffId));
  if (req.query.clinicId)  results = results.filter(a => a.AppointmentClinicID  === parseInt(req.query.clinicId));
  if (req.query.patientId) results = results.filter(a => a.AppointmentPatientID === parseInt(req.query.patientId));
  if (req.query.statusId)  results = results.filter(a => a.AppointmentStatusID  === parseInt(req.query.statusId));

  res.json(results);
});

// GET /appointments/:id — single appointment by ID
app.get("/appointments/:id", (req, res) => {
  const appt = appointments.find(a => a.AppointmentID === parseInt(req.params.id));
  if (!appt) return res.status(404).json({ error: "Appointment not found" });
  res.json(appt);
});

// ─── POST /appointments ─────────────────────────────────────────────────────
// Creates a new appointment booking.
// Required body fields: AppointmentDatetime, AppointmentPatientID, AppointmentClinicID
app.post("/appointments", (req, res) => {
  const {
    AppointmentDatetime,
    AppointmentPatientID,
    AppointmentClinicID,
    AppointmentStaffID,
    AppointmentNotes,
    AppointmentPatientFirstname,
    AppointmentPatientLastname,
    AppointmentClinicName,
    AppointmentStaffFirstname,
    AppointmentStaffLastname
  } = req.body;

  if (!AppointmentDatetime || !AppointmentPatientID || !AppointmentClinicID) {
    return res.status(400).json({
      error: "AppointmentDatetime, AppointmentPatientID and AppointmentClinicID are required"
    });
  }

  const newAppointment = {
    AppointmentID: nextId(),
    AppointmentDatetime,
    AppointmentPatientID: parseInt(AppointmentPatientID),
    AppointmentClinicID: parseInt(AppointmentClinicID),
    AppointmentStaffID: AppointmentStaffID ? parseInt(AppointmentStaffID) : null,
    AppointmentStatusID: 1,
    AppointmentStatusName: "Booked",
    AppointmentNotes: AppointmentNotes || "",
    AppointmentPatientFirstname: AppointmentPatientFirstname || "",
    AppointmentPatientLastname: AppointmentPatientLastname || "",
    AppointmentClinicName: AppointmentClinicName || "",
    AppointmentStaffFirstname: AppointmentStaffFirstname || "",
    AppointmentStaffLastname: AppointmentStaffLastname || ""
  };

  appointments.push(newAppointment);
  res.status(201).json(newAppointment);
});

// ─── PUT /appointments/:id ──────────────────────────────────────────────────
// Updates an existing appointment (reschedule, reassign clinician, change status).
app.put("/appointments/:id", (req, res) => {
  const idx = appointments.findIndex(a => a.AppointmentID === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Appointment not found" });

  const updatableFields = [
    "AppointmentDatetime",
    "AppointmentPatientID",
    "AppointmentClinicID",
    "AppointmentStaffID",
    "AppointmentStatusID",
    "AppointmentNotes",
    "AppointmentPatientFirstname",
    "AppointmentPatientLastname",
    "AppointmentClinicName",
    "AppointmentStaffFirstname",
    "AppointmentStaffLastname",
    "AppointmentStatusName"
  ];

  updatableFields.forEach(field => {
    if (req.body[field] !== undefined) {
      appointments[idx][field] = req.body[field];
    }
  });

  res.json(appointments[idx]);
});

// ─── DELETE /appointments/:id ───────────────────────────────────────────────
// Deletes (cancels) an appointment by ID.
app.delete("/appointments/:id", (req, res) => {
  const idx = appointments.findIndex(a => a.AppointmentID === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ error: "Appointment not found" });
  appointments.splice(idx, 1);
  res.status(204).send();
});

// ─── Start server ───────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Travel Jabs API running on http://localhost:${PORT}`);
  console.log(`Try: http://localhost:${PORT}/appointments`);
});
