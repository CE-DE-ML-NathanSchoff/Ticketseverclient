import express from 'express';
import https from 'https';
import fs from 'fs';
import path from 'path';
import cors from 'cors';
import ticketRoutes from './tsapi'; // Our routes from Step 6

// --- Initialization ---
const app = express();
const PORT = 8000;

// --- Middleware ---
// Enable All CORS Requests for development
app.use(cors());
// Parse JSON request bodies
app.use(express.json());

// --- API Routes ---
// Mount our ticket routes under the /api/tickets endpoint
app.use('/api/tickets', ticketRoutes);

// --- HTTPS Configuration (Step 7) ---
const httpsOptions = {
  key: fs.readFileSync(path.join(__dirname, '..', 'certs', 'localhost-key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '..', 'certs', 'localhost.pem')),
};

// --- Server Launch ---
https.createServer(httpsOptions, app).listen(PORT, () => {
  console.log('----------------------------------------------------');
  console.log(`✅ Secure Server running on https://localhost:${PORT}`);
  console.log('----------------------------------------------------');
});