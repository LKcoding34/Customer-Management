import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import dotenv from 'dotenv';
import { initDB } from './db.js';
import customersRouter from './routes/customers.js';
import addressesRouter from './routes/addresses.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || '*';

app.use(cors({ origin: ALLOWED_ORIGIN }));
app.use(express.json());
app.use(morgan('dev'));

const start = async () => {
  const db = await initDB();

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

  app.use('/api/customers', customersRouter(db)); // POST /, GET /, GET /:id, PUT /:id, DELETE /:id
  app.use('/api', addressesRouter(db));           // POST /customers/:id/addresses, GET /customers/:id/addresses
                                                  // PUT /addresses/:addressId, DELETE /addresses/:addressId

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

start();