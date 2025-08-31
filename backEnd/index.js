// backEnd/index.js
import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import passport from './auth.js';
import connectDB from './config/db.js';

import personRoutes from './routes/personRoutes.js'; // plural
import menuRoutes from './routes/menuRoutes.js';      // singular

connectDB();
const app = express();


const HOST = '0.0.0.0';
const BASE_PORT = Number(process.env.PORT) || 3000;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';
const NODE_ENV = process.env.NODE_ENV || 'development';

// Request log
app.use((req, _res, next) => {
  console.log(`${new Date().toLocaleString()} â ${req.method} ${req.originalUrl}`);
  next();
});

// app.use(
//   cors({
//     origin: (origin, callback) => {
//       callback(null, origin || true); // sabhi origins allow
//     },
//     methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
//     allowedHeaders: ["Content-Type", "Authorization"],
//     credentials: true, // cookies / auth headers allow
//   })
// );

app.use(express.json());
app.use(passport.initialize());

// Health + root
app.get('/health', (_req, res) => res.json({ status: 'ok', env: NODE_ENV }));
app.get('/', (_req, res) => res.send('Welcome Hotel Management System'));

// Routes
app.use('/person', personRoutes);
app.use('/menu', menuRoutes);

// 404 + error
app.use((req, res) => res.status(404).json({ error: 'Not Found', path: req.originalUrl }));
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Start with auto-fallback ports
function start(port) {
  const server = app.listen(port, HOST, () => {
    console.log(`ð Server listening on http://localhost:${port} (bound ${HOST})`);
  });
  server.on('error', (err) => {
    if (err && err.code === 'EADDRINUSE') {
      const next = port + 1;
      console.warn(`â ï¸ Port ${port} in use, trying ${next}...`);
      start(next);
    } else {
      console.error('â Server error:', err);
      process.exit(1);
    }
  });
}
start(BASE_PORT);

process.on('unhandledRejection', (r) => console.error('Unhandled Rejection:', r));
