import {
  CrearCuentaUseCasePort,
  CrearCuentaInputDTO,
  CuentaOutputDTO
} from '../../01-domain/ports/input/crear-cuenta.usecase';
import { CuentaRepositoryPort } from '../../01-domain/ports/output/cuenta-repository.port';
import { CuentaContable } from '../../01-domain/entities/cuenta-contable.entity';
import { CodigoPUC } from '../../01-domain/value-objects/codigo-puc.vo';
import { DomainException } from '../../01-domain/exceptions/domain.exception';

export class CrearCuentaUseCase implements CrearCuentaUseCasePort {
  constructor(private readonly cuentaRepository: CuentaRepositoryPort) {}

  async execute(input: CrearCuentaInputDTO): Promise<CuentaOutputDTO> {
    const codigoPUC = CodigoPUC.create(input.codigoPUC);
    
    const cuentaExistente = await this.cuentaRepository.findByCodigoPUC(codigoPUC);
    if (cuentaExistente) {
      throw new DomainException(
        `Ya existe una cuenta con el código PUC ${input.codigoPUC}`
      );
    }

    const nuevaCuenta = CuentaContable.create(
      input.codigoPUC,
      input.nombre,
      input.naturaleza
    );

    await this.cuentaRepository.save(nuevaCuenta);

    return this.toDTO(nuevaCuenta);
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
