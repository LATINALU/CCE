import { DataSource } from 'typeorm';
import { CuentaORM } from '../adapters/persistence/typeorm/entities/cuenta.entity.orm';
import { AsientoORM } from '../adapters/persistence/typeorm/entities/asiento.entity.orm';
import { MovimientoORM } from '../adapters/persistence/typeorm/entities/movimiento.entity.orm';

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_DATABASE || 'contabilidad_colombia',
  synchronize: process.env.NODE_ENV === 'development',
  logging: process.env.NODE_ENV === 'development',
  entities: [CuentaORM, AsientoORM, MovimientoORM],
  migrations: ['src/03-infrastructure/adapters/persistence/typeorm/migrations/*.ts'],
  subscribers: []
});
