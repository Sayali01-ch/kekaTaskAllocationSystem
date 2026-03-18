# Keka Task Allocation Real-Time Dashboard

## Keka Task Allocation System

**Real-time dashboard** for managers to:
- View **available employees** (Keka check-in status)
- **Allocate tasks** with one-click notifications
- **Live updates** via Keka webhooks/API

[![Demo Dashboard](https://via.placeholder.com/1200x600/667eea/ffffff?text=Keka+Task+Dashboard)](keka-task-dashboard/index.html)

### Features
- Bootstrap 5 responsive design
- Real-time employee availability
- Task assignment workflow
- Activity timeline (professional UI)
- Keka webhook integration ready

### Tech Stack
```
Frontend: HTML5 + Bootstrap 5 + Vanilla JS
Backend: Node.js + Express + Socket.io
Deployment: Netlify/Vercel
```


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
