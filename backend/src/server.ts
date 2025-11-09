import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import routesRouter from './routes/routes.router';
import migrationsRouter from './routes/migrations.router';
import mappingsRouter from './routes/mappings.router';
import apiRoutes from './routes/api.routes';
import proxyRoutes from './routes/proxy.routes';
import analyzerRouter from './analyzer/analyzer.router';

const app = express();
const PORT = process.env.PORT || 3001;

// App Configuration
app.use(helmet());
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/routes', routesRouter);
app.use('/api/migrations', migrationsRouter);
app.use('/api/mappings', mappingsRouter);
app.use('/api', apiRoutes);
app.use('/api', proxyRoutes);
app.use('/api/analyzer', analyzerRouter);

// Default route
app.get('/', (req, res) => {
  res.json({ message: 'Smart Enterprise Modernization Platform API' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});

export default app;