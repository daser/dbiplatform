require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();
const port = process.env.PORT || 5000;

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost:3000')
  .split(',')
  .map((v) => v.trim())
  .filter(Boolean);

app.use(cors({
  origin: function(origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) return callback(null, true);
    return callback(new Error('Not allowed by CORS'));
  }
}));

app.use(express.json());

app.get('/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true, database: true });
  } catch (e) {
    res.status(500).json({ ok: false, database: false });
  }
});

app.get('/leads', async (req, res) => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(leads);
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: 'Failed to fetch leads' });
  }
});

app.post('/leads', async (req, res) => {
  try {
    const { name, email, phone, recommendation, source, answers } = req.body || {};

    if (!name || !email || !phone) {
      return res.status(400).json({ success: false, error: 'name, email, and phone are required' });
    }

    const lead = await prisma.lead.create({
      data: {
        name,
        email,
        phone,
        recommendation: recommendation || null,
        source: source || null,
        answers: answers || null,
      }
    });

    res.status(201).json({ success: true, lead });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, error: 'Failed to create lead' });
  }
});

app.listen(port, '0.0.0.0', () => {
  console.log(`DBI API running on http://localhost:${port}`);
});
