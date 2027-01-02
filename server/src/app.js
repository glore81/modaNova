import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { logger } from './middleware/logger.js';
import { errorHandler } from './middleware/errorHandler.js';
import productsRouter from './routes/productsRoutes.js';
import categoriesRouter from './routes/categoriesRoutes.js';
import externalRouter from './routes/externalRoutes.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());
app.use(logger);
app.use(express.static(path.join(__dirname, '../../client')));
app.use('/api/products', productsRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/exchange-rates', externalRouter);
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});
app.use(errorHandler);

export default app;
