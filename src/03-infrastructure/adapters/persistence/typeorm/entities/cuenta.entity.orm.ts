import { Entity, Column, PrimaryColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('cuentas')
export class CuentaORM {
  @PrimaryColumn('uuid')
  id!: string;

  @Column({ name: 'codigo_puc', unique: true, length: 8 })
  codigoPUC!: string;

  @Column({ length: 200 })
  nombre!: string;

  @Column({ length: 20 })
  naturaleza!: string;

  @Column({ type: 'decimal', precision: 15, scale: 2, default: 0 })
  saldo!: number;

  @Column({ default: true })
  activa!: boolean;

  @CreateDateColumn({ name: 'creada_en' })
  creadaEn!: Date;

  @UpdateDateColumn({ name: 'actualizada_en' })
  actualizadaEn!: Date;
}
