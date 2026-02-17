import { Entity, Column, PrimaryColumn, CreateDateColumn, OneToMany } from 'typeorm';
import { MovimientoORM } from './movimiento.entity.orm';

@Entity('asientos')
export class AsientoORM {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ length: 500 })
  descripcion!: string;

  @Column({ type: 'date' })
  fecha!: Date;

  @OneToMany(() => MovimientoORM, movimiento => movimiento.asiento, { cascade: true })
  movimientos!: MovimientoORM[];

  @CreateDateColumn({ name: 'creado_en' })
  creadoEn!: Date;
}
