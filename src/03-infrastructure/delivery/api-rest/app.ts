import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cuentaRoutes from './routes/cuenta.routes';
import asientoRoutes from './routes/asiento.routes';
import { errorHandler } from './middleware/error-handler.middleware';

export const createApp = (): Application => {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.get('/health', (_, res) => {
    res.json({
      success: true,
      message: 'Contabilidad Colombia Inteligente API',
      version: '1.0.0',
      timestamp: new Date().toISOString()
    });
  });

  app.use('/api/cuentas', cuentaRoutes);
  app.use('/api/asientos', asientoRoutes);

  app.use(errorHandler);

  return app;
};
