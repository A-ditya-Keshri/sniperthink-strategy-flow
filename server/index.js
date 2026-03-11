const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory store for demo purposes
const interests = [];

// POST /api/interest
app.post('/api/interest', (req, res) => {
  const { name, email, step } = req.body;

  // Validation
  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Name is required and must be a non-empty string.',
    });
  }

  if (!email || typeof email !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Email is required.',
    });
  }

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  if (!step || typeof step !== 'string' || step.trim().length === 0) {
    return res.status(400).json({
      success: false,
      message: 'Selected step is required.',
    });
  }

  // Store the interest
  const interest = {
    id: interests.length + 1,
    name: name.trim(),
    email: email.trim().toLowerCase(),
    step: step.trim(),
    timestamp: new Date().toISOString(),
  };

  interests.push(interest);

  console.log('New interest received:', interest);

  return res.status(201).json({
    success: true,
    message: `Thank you, ${interest.name}! We've received your interest in "${interest.step}". Our team will reach out shortly.`,
    data: interest,
  });
});

// GET /api/interests (for testing)
app.get('/api/interests', (req, res) => {
  return res.json({ success: true, data: interests });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 SniperThink Server running on http://localhost:${PORT}`);
});
