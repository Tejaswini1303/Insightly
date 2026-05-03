import express from 'express';
import cors from 'cors';

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // This is crucial for JSON body parsing
app.use(express.urlencoded({ extended: true }));

// In-memory storage
const users = [];
let nextId = 1;

// Health check
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!', status: 'OK', timestamp: new Date() });
});

// Test endpoint
app.get('/api/test', (req, res) => {
  res.json({ message: 'Test endpoint working!', endpoints: ['/api/health', '/api/auth/register', '/api/auth/login'] });
});

// Register endpoint
app.post('/api/auth/register', (req, res) => {
  console.log('Registration request received:', req.body);
  
  const { name, email, password } = req.body;
  
  // Validation
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please provide name, email and password' });
  }
  
  // Check if user exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'User already exists' });
  }
  
  // Create new user
  const newUser = {
    _id: String(nextId++),
    name,
    email,
    password, // In production, hash this!
    balance: 0,
    tasksCompleted: 0,
    totalEarned: 0,
    joinDate: new Date()
  };
  
  users.push(newUser);
  
  // Return user data (without password)
  const { password: _, ...userWithoutPassword } = newUser;
  
  res.status(201).json({
    ...userWithoutPassword,
    token: `mock_jwt_token_${Date.now()}_${newUser._id}`
  });
});

// Login endpoint
app.post('/api/auth/login', (req, res) => {
  console.log('Login request received:', req.body);
  
  const { email, password } = req.body;
  
  if (!email || !password) {
    return res.status(400).json({ message: 'Please provide email and password' });
  }
  
  const user = users.find(u => u.email === email);
  
  if (!user || user.password !== password) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  
  // Return user data (without password)
  const { password: _, ...userWithoutPassword } = user;
  
  res.json({
    ...userWithoutPassword,
    token: `mock_jwt_token_${Date.now()}_${user._id}`
  });
});

// Get all users (for testing)
app.get('/api/users', (req, res) => {
  const usersWithoutPassword = users.map(({ password, ...user }) => user);
  res.json(usersWithoutPassword);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📝 Available endpoints:`);
  console.log(`   GET  http://localhost:${PORT}/api/health`);
  console.log(`   GET  http://localhost:${PORT}/api/test`);
  console.log(`   GET  http://localhost:${PORT}/api/users`);
  console.log(`   POST http://localhost:${PORT}/api/auth/register`);
  console.log(`   POST http://localhost:${PORT}/api/auth/login`);
});
