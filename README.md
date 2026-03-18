# Keka Task Allocation Real-Time Dashboard

## Overview
Real-time dashboard for managers to view available (checked-in) employees from Keka HR and allocate tasks. Employees get mobile notifications for one-click approve/reject.

## Setup
1. **Backend**:
   - Copy `backend/.env.example` to `backend/.env`, add Firebase creds (mock works for demo).
   - `cd backend && npm install`
   - `npm start` (runs on http://localhost:5000)

2. **Manager Dashboard** (next):
   - `cd dashboard && npm install && npm run dev` (http://localhost:3000)

3. **Employee Mobile**:
   - Install Expo Go app on phone.
   - `cd mobile && npx expo install && npx expo start`

## Demo Flow (Webhooks + mocks)\n- Configure Keka HR webhook to POST to http://localhost:5000/webhook/keka-checkin on check-in/out.\n- Payload example: {\"employee_id\":1, \"action\":\"check_in\"}\n- Fallback sim every 10s.
- Dashboard shows available employees, allocate task.
- Logs push notification, emits updates.

## Production
- Set up Firebase project.
- Replace mock Keka poll with real API.
- Deploy backend to Vercel, dashboard to Netlify.

See TODO.md for progress.
