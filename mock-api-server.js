const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data
let clients = [
  {
    id: "1",
    name: "John Doe",
    email: "john@example.com",
    phone: "1234567890"
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "9876543210"
  },
  {
    id: "3",
    name: "Mike Johnson",
    email: "mike@example.com",
    phone: "5551234567"
  },
  {
    id: "4",
    name: "Sarah Wilson test",
    email: "sarah@example.com",
    phone: "4449876543"
  }
];

let appointments = [
  {
    id: "a1",
    client_id: "1",
    time: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString() // 2 days from now
  },
  {
    id: "a2",
    client_id: "2",
    time: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days from now
  },
  {
    id: "a3",
    client_id: "3",
    time: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString() // 5 days from now
  }
];

let nextAppointmentId = 4;

// Authentication middleware (simplified)
const authenticateRequest = (req, res, next) => {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing or invalid API key' });
  }
  
  const apiKey = authHeader.replace('Bearer ', '');
  
  // For demo purposes, accept any non-empty API key
  if (!apiKey || apiKey === 'YOUR_API_KEY') {
    return res.status(401).json({ error: 'Unauthorized: Invalid API key' });
  }
  
  next();
};

// Routes
app.get('/clients', authenticateRequest, (req, res) => {
  console.log('GET /clients - Returning', clients.length, 'clients');
  res.json(clients);
});

app.get('/appointments', authenticateRequest, (req, res) => {
  console.log('GET /appointments - Returning', appointments.length, 'appointments');
  res.json(appointments);
});

app.post('/appointments', authenticateRequest, (req, res) => {
  const { client_id, time } = req.body;
  
  console.log('POST /appointments - Creating appointment for client:', client_id, 'at time:', time);
  
  // Validate required fields
  if (!client_id || !time) {
    return res.status(422).json({ error: 'Missing required fields: client_id and time' });
  }
  
  // Check if client exists
  const client = clients.find(c => c.id === client_id);
  if (!client) {
    return res.status(404).json({ error: 'Client not found' });
  }
  
  // Validate time format
  const appointmentTime = new Date(time);
  if (isNaN(appointmentTime.getTime())) {
    return res.status(422).json({ error: 'Invalid time format' });
  }
  
  // Create new appointment
  const newAppointment = {
    id: `a${nextAppointmentId}`,
    client_id,
    time
  };
  
  appointments.push(newAppointment);
  nextAppointmentId++;
  
  console.log('Created appointment:', newAppointment);
  res.status(201).json(newAppointment);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    endpoints: {
      clients: '/clients',
      appointments: '/appointments',
      health: '/health'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Mock API Server running on http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET  /health - Health check`);
  console.log(`   GET  /clients - Get all clients`);
  console.log(`   GET  /appointments - Get all appointments`);
  console.log(`   POST /appointments - Create new appointment`);
  console.log(``);
  console.log(`🔑 API Key required in Authorization header: Bearer <your-api-key>`);
  console.log(`📝 Example: curl -H "Authorization: Bearer demo123" http://localhost:${PORT}/clients`);
});
