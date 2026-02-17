import { ListarCuentasUseCasePort } from '../../01-domain/ports/input/listar-cuentas.usecase';
import { CuentaOutputDTO } from '../../01-domain/ports/input/crear-cuenta.usecase';
import { CuentaRepositoryPort } from '../../01-domain/ports/output/cuenta-repository.port';
import { CuentaContable } from '../../01-domain/entities/cuenta-contable.entity';

export class ListarCuentasUseCase implements ListarCuentasUseCasePort {
  constructor(private readonly cuentaRepository: CuentaRepositoryPort) {}

  async execute(): Promise<CuentaOutputDTO[]> {
    const cuentas = await this.cuentaRepository.findAll();
    return cuentas.map(cuenta => this.toDTO(cuenta));
  }

  private toDTO(cuenta: CuentaContable): CuentaOutputDTO {
    return {
      id: cuenta.id.getValue(),
      codigoPUC: cuenta.codigoPUC.getValue(),
      nombre: cuenta.nombre.getValue(),
      naturaleza: cuenta.naturaleza.getValue(),
      saldo: cuenta.saldo.getValue(),
      activa: cuenta.activa,
      creadaEn: cuenta.creadaEn,
      actualizadaEn: cuenta.actualizadaEn
    };
  }
}
