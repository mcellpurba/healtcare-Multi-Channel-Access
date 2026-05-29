require('dotenv').config();
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/authRoutes');
const konsultasiRoutes = require('./routes/konsultasiRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/konsultasi', konsultasiRoutes);

app.listen(5000, () => {
  console.log('Server berjalan di port 5000');
});