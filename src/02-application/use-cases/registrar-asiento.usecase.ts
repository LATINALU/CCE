import {
  RegistrarAsientoUseCasePort,
  RegistrarAsientoInputDTO,
  AsientoOutputDTO
} from '../../01-domain/ports/input/registrar-asiento.usecase';
import { AsientoRepositoryPort } from '../../01-domain/ports/output/asiento-repository.port';
import { CuentaRepositoryPort } from '../../01-domain/ports/output/cuenta-repository.port';
import { AsientoContable } from '../../01-domain/entities/asiento-contable.entity';
import { Movimiento } from '../../01-domain/entities/movimiento.entity';
import { CuentaId } from '../../01-domain/value-objects/cuenta-id.vo';
import { EntityNotFoundException } from '../../01-domain/exceptions/domain.exception';

export class RegistrarAsientoUseCase implements RegistrarAsientoUseCasePort {
  constructor(
    private readonly asientoRepository: AsientoRepositoryPort,
    private readonly cuentaRepository: CuentaRepositoryPort
  ) {}

  async execute(input: RegistrarAsientoInputDTO): Promise<AsientoOutputDTO> {
    await this.validarCuentasExisten(input);

    const movimientos = input.movimientos.map(m =>
      Movimiento.create(m.cuentaId, m.tipo, m.monto)
    );

    const asiento = AsientoContable.create(
      input.descripcion,
      input.fecha,
      movimientos
    );

    await this.asientoRepository.save(asiento);

    await this.actualizarSaldosCuentas(asiento);

    return this.toDTO(asiento);
  }

  private async validarCuentasExisten(input: RegistrarAsientoInputDTO): Promise<void> {
    for (const movimiento of input.movimientos) {
      const cuentaId = CuentaId.create(movimiento.cuentaId);
      const cuenta = await this.cuentaRepository.findById(cuentaId);
      
      if (!cuenta) {
        throw new EntityNotFoundException('Cuenta', movimiento.cuentaId);
      }

      if (!cuenta.activa) {
        throw new EntityNotFoundException('Cuenta activa', movimiento.cuentaId);
      }
    }
  }

  private async actualizarSaldosCuentas(asiento: AsientoContable): Promise<void> {
    for (const movimiento of asiento.movimientos) {
      const cuenta = await this.cuentaRepository.findById(movimiento.cuentaId);
      
      if (cuenta) {
        if (movimiento.isDebito()) {
          cuenta.debitar(movimiento.monto);
        } else {
          cuenta.acreditar(movimiento.monto);
        }
        
        await this.cuentaRepository.save(cuenta);
      }
    }
  }

  private toDTO(asiento: AsientoContable): AsientoOutputDTO {
    return {
      id: asiento.id.getValue(),
      descripcion: asiento.descripcion.getValue(),
      fecha: asiento.fecha,
      movimientos: asiento.movimientos.map(m => ({
        cuentaId: m.cuentaId.getValue(),
        tipo: m.tipo,
        monto: m.monto.getValue()
      })),
      totalDebitos: asiento.calcularTotalDebitos().getValue(),
      totalCreditos: asiento.calcularTotalCreditos().getValue(),
      creadoEn: asiento.creadoEn
    };
  }
}
