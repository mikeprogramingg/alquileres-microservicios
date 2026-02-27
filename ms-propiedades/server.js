const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'miguel-alquileres_propiedades',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'propiedades', port: 3041 });
});

// API Routes
app.use('/api/propiedades', require('./routes/propiedades.js')(pool));

app.listen(3041, () => {
  console.log(`propiedades microservice running on port 3041`);
});
