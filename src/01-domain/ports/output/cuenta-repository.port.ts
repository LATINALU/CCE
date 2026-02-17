import { CuentaContable } from '../../entities/cuenta-contable.entity';
import { CuentaId } from '../../value-objects/cuenta-id.vo';
import { CodigoPUC } from '../../value-objects/codigo-puc.vo';

export interface CuentaRepositoryPort {
  save(cuenta: CuentaContable): Promise<void>;
  findById(id: CuentaId): Promise<CuentaContable | null>;
  findByCodigoPUC(codigo: CodigoPUC): Promise<CuentaContable | null>;
  findAll(): Promise<CuentaContable[]>;
  findAllActivas(): Promise<CuentaContable[]>;
  delete(id: CuentaId): Promise<void>;
}
