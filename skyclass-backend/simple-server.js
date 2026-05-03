import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

// Simple test endpoints
app.get('/api/health', (req, res) => {
  res.json({ message: 'Server is running!', status: 'OK', timestamp: new Date() });
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Test endpoint working!' });
});

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  res.json({
    success: true,
    message: 'Registration successful',
    user: { name, email },
    token: 'test_token_123'
  });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  res.json({
    success: true,
    message: 'Login successful',
    token: 'test_token_456',
    user: { email, balance: 100 }
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
  console.log(`📝 Test the API: http://localhost:${PORT}/api/health`);
});
