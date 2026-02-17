import 'reflect-metadata';
import dotenv from 'dotenv';
import { createApp } from './app';
import { AppDataSource } from '../../config/database.config';
import { DependencyInjectionContainer } from '../../config/dependency-injection.config';

dotenv.config();

const PORT = process.env.PORT || 3000;

async function bootstrap() {
  try {
    console.log('🚀 Iniciando Contabilidad Colombia Inteligente...');

    console.log('📦 Conectando a la base de datos...');
    await AppDataSource.initialize();
    console.log('✅ Base de datos conectada');

    console.log('🔧 Inicializando contenedor de dependencias...');
    const container = DependencyInjectionContainer.getInstance();
    container.initialize(AppDataSource);
    console.log('✅ Contenedor de dependencias inicializado');

    const app = createApp();

    app.listen(PORT, () => {
      console.log('✅ Servidor iniciado');
      console.log(`🌐 API disponible en: http://localhost:${PORT}`);
      console.log(`🏥 Health check: http://localhost:${PORT}/health`);
      console.log(`📚 Endpoints:`);
      console.log(`   - POST   /api/cuentas`);
      console.log(`   - GET    /api/cuentas`);
      console.log(`   - GET    /api/cuentas/:id`);
      console.log(`   - POST   /api/asientos`);
      console.log('');
      console.log('🎯 Clean Architecture + Hexagonal + DDD + SOLID');
      console.log('🇨🇴 Cumplimiento normativo colombiano');
    });
  } catch (error) {
    console.error('❌ Error al iniciar la aplicación:', error);
    process.exit(1);
  }
}

bootstrap();
