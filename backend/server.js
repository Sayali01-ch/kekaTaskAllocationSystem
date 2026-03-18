require('dotenv').config();
const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const rawBody = require('raw-body');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());

let db = null; // Firebase disabled for demo - use in-memory

// Mock employees data
let employees = [
  { id: 1, name: 'John Doe', available: false, lastCheckin: null },
  { id: 2, name: 'Jane Smith', available: true, lastCheckin: new Date().toISOString() },
  { id: 3, name: 'Bob Johnson', available: false, lastCheckin: null },
];
const tasks = [];

// Keka Webhook endpoint for real-time check-ins (configure in Keka)
app.post('/webhook/keka-checkin', async (req, res) => {
  let eventData;
  try {
    const buffer = await rawBody(req);
    eventData = JSON.parse(buffer.toString());
  } catch (e) {
    console.error('Invalid webhook data:', e);
    return res.status(400).send('Bad Request');
  }
  const empId = eventData.employee_id;
  const emp = employees.find(e => e.id === parseInt(empId));
  if (emp) {
    if (eventData.action === 'check_in') {
      emp.available = true;
      emp.lastCheckin = eventData.timestamp || new Date().toISOString();
      io.emit('employeesUpdate', employees.filter(e => e.available));
      console.log(`✅ ${emp.name} CHECKED IN via Keka webhook at ${emp.lastCheckin}`);
    } else if (eventData.action === 'check_out') {
      emp.available = false;
      console.log(`❌ ${emp.name} CHECKED OUT via Keka webhook`);
    }
  }
  res.status(200).send('OK');
});

// Fallback simulation for demo
setInterval(() => {
  const emp = employees[Math.floor(Math.random() * employees.length)];
  emp.available = !emp.available;
  emp.lastCheckin = new Date().toISOString();
  io.emit('employeesUpdate', employees.filter(e => e.available));
  console.log(`🔄 Demo: ${emp.name} status: ${emp.available ? 'Available' : 'Unavailable'}`);
}, 15000);

// API Endpoints
app.get('/api/employees', (req, res) => {
  res.json(employees.filter(e => e.available));
});

app.post('/api/tasks', async (req, res) => {
  const { employeeId, taskDescription } = req.body;
  const task = { id: Date.now(), employeeId, description: taskDescription, status: 'pending' };
  tasks.push(task);

  const employee = employees.find(e => e.id === employeeId);
  if (employee) {
    console.log(`📱 Push NOTIFICATION sent to ${employee.name}: "${taskDescription}"`);
    io.emit('taskAssigned', task);
  }
  res.json(task);
});

app.post('/api/task-response', (req, res) => {
  const { taskId, approved } = req.body;
  const task = tasks.find(t => t.id == taskId);
  if (task) {
    task.status = approved ? 'approved' : 'rejected';
    io.emit('taskResponse', task);
    console.log(`📲 Employee ${approved ? 'APPROVED' : 'REJECTED'} task ${taskId}`);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

// Socket.io
io.on('connection', (socket) => {
  console.log('👤 Client connected');
  socket.emit('employeesUpdate', employees.filter(e => e.available));
  socket.on('disconnect', () => console.log('👤 Client disconnected'));
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log('📡 Webhook ready: POST /webhook/keka-checkin');
  console.log('📊 API: GET /api/employees, POST /api/tasks');
  console.log('💬 Socket.io live updates');
});
