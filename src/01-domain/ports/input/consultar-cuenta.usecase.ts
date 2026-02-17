import { CuentaOutputDTO } from './crear-cuenta.usecase';

export interface ConsultarCuentaUseCasePort {
  execute(cuentaId: string): Promise<CuentaOutputDTO>;
}
