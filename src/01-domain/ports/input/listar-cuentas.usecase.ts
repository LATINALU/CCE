import { CuentaOutputDTO } from './crear-cuenta.usecase';

export interface ListarCuentasUseCasePort {
  execute(): Promise<CuentaOutputDTO[]>;
}
