import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';

export const createDemoApp = (): Application => {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check
  app.get('/health', (_, res) => {
    res.json({
      success: true,
      message: 'Contabilidad Colombia Inteligente API - DEMO MODE',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      mode: 'demo'
    });
  });

  // Demo endpoints
  app.get('/api/cuentas', (_, res) => {
    res.json({
      success: true,
      data: [
        {
          id: 'demo-1',
          codigoPUC: '1105',
          nombre: 'Caja',
          naturaleza: 'DEBITO',
          saldo: 1500000,
          activa: true,
          creadaEn: new Date(),
          actualizadaEn: new Date()
        },
        {
          id: 'demo-2',
          codigoPUC: '2205',
          nombre: 'Proveedores Nacionales',
          naturaleza: 'CREDITO',
          saldo: 800000,
          activa: true,
          creadaEn: new Date(),
          actualizadaEn: new Date()
        }
      ],
      count: 2,
      message: 'Datos de demostración - sin conexión a base de datos'
    });
  });

  app.post('/api/cuentas', (req, res) => {
    const { codigoPUC, nombre, naturaleza } = req.body;
    
    res.status(201).json({
      success: true,
      data: {
        id: `demo-${Date.now()}`,
        codigoPUC,
        nombre,
        naturaleza,
        saldo: 0,
        activa: true,
        creadaEn: new Date(),
        actualizadaEn: new Date()
      },
      message: 'Cuenta creada (DEMO - no persistida)'
    });
  });

  app.post('/api/asientos', (req, res): any => {
    const { descripcion, fecha, movimientos } = req.body;
    
    // Validar partida doble
    let totalDebitos = 0;
    let totalCreditos = 0;
    
    for (const mov of movimientos) {
      if (mov.tipo === 'DEBITO') {
        totalDebitos += mov.monto;
      } else {
        totalCreditos += mov.monto;
      }
    }
    
    if (totalDebitos !== totalCreditos) {
      return res.status(400).json({
        success: false,
        error: `Asiento no balanceado. Débitos: ${totalDebitos}, Créditos: ${totalCreditos}`
      });
    }
    
    res.status(201).json({
      success: true,
      data: {
        id: `demo-${Date.now()}`,
        descripcion,
        fecha,
        movimientos,
        totalDebitos,
        totalCreditos,
        creadoEn: new Date()
      },
      message: 'Asiento registrado (DEMO - no persistido)'
    });
  });

  return app;
};

const PORT = process.env.PORT || 3000;

const app = createDemoApp();

app.listen(PORT, () => {
  console.log('🚀 Contabilidad Colombia Inteligente - DEMO MODE');
  console.log('🌐 API disponible en: http://localhost:' + PORT);
  console.log('🏥 Health check: http://localhost:' + PORT + '/health');
  console.log('📚 Endpoints:');
  console.log('   - GET    /api/cuentas');
  console.log('   - POST   /api/cuentas');
  console.log('   - POST   /api/asientos');
  console.log('⚠️  MODO DEMO: Sin conexión a base de datos');
  console.log('🎯 Clean Architecture + Hexagonal + DDD + SOLID');
});
