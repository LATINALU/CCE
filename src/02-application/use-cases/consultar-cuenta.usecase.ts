import { ConsultarCuentaUseCasePort } from '../../01-domain/ports/input/consultar-cuenta.usecase';
import { CuentaOutputDTO } from '../../01-domain/ports/input/crear-cuenta.usecase';
import { CuentaRepositoryPort } from '../../01-domain/ports/output/cuenta-repository.port';
import { CuentaId } from '../../01-domain/value-objects/cuenta-id.vo';
import { EntityNotFoundException } from '../../01-domain/exceptions/domain.exception';
import { CuentaContable } from '../../01-domain/entities/cuenta-contable.entity';

export class ConsultarCuentaUseCase implements ConsultarCuentaUseCasePort {
  constructor(private readonly cuentaRepository: CuentaRepositoryPort) {}

  async execute(cuentaId: string): Promise<CuentaOutputDTO> {
    const id = CuentaId.create(cuentaId);
    const cuenta = await this.cuentaRepository.findById(id);

    if (!cuenta) {
      throw new EntityNotFoundException('Cuenta', cuentaId);
    }

    return this.toDTO(cuenta);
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
