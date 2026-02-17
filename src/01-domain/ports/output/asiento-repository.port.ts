import { AsientoContable } from '../../entities/asiento-contable.entity';
import { AsientoId } from '../../value-objects/asiento-id.vo';

export interface AsientoRepositoryPort {
  save(asiento: AsientoContable): Promise<void>;
  findById(id: AsientoId): Promise<AsientoContable | null>;
  findAll(): Promise<AsientoContable[]>;
  findByFechaRange(fechaInicio: Date, fechaFin: Date): Promise<AsientoContable[]>;
}
