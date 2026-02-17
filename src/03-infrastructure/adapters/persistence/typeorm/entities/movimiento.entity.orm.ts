import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { AsientoORM } from './asiento.entity.orm';

@Entity('movimientos')
export class MovimientoORM {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'asiento_id', type: 'uuid' })
  asientoId!: string;

  @ManyToOne(() => AsientoORM, asiento => asiento.movimientos)
  @JoinColumn({ name: 'asiento_id' })
  asiento!: AsientoORM;

  @Column({ name: 'cuenta_id', type: 'uuid' })
  cuentaId!: string;

  @Column({ length: 20 })
  tipo!: string;

  @Column({ type: 'decimal', precision: 15, scale: 2 })
  monto!: number;
}
