import { AsientoId } from '../value-objects/asiento-id.vo';
import { Descripcion } from '../value-objects/descripcion.vo';
import { Monto } from '../value-objects/monto.vo';
import { Movimiento } from './movimiento.entity';
import { BusinessRuleViolationException } from '../exceptions/domain.exception';

export class AsientoContable {
  private _id: AsientoId;
  private _descripcion: Descripcion;
  private _fecha: Date;
  private _movimientos: Movimiento[];
  private _creadoEn: Date;

  private constructor(
    id: AsientoId,
    descripcion: Descripcion,
    fecha: Date,
    movimientos: Movimiento[],
    creadoEn: Date
  ) {
    this._id = id;
    this._descripcion = descripcion;
    this._fecha = fecha;
    this._movimientos = movimientos;
    this._creadoEn = creadoEn;
  }

  static create(descripcion: string, fecha: Date, movimientos: Movimiento[]): AsientoContable {
    const id = AsientoId.createUnique();
    const descripcionVO = Descripcion.create(descripcion);
    const now = new Date();

    const asiento = new AsientoContable(id, descripcionVO, fecha, movimientos, now);
    asiento.validarPartidaDoble();

    return asiento;
  }

  static restore(
    id: string,
    descripcion: string,
    fecha: Date,
    movimientos: Movimiento[],
    creadoEn: Date
  ): AsientoContable {
    return new AsientoContable(
      AsientoId.create(id),
      Descripcion.create(descripcion),
      fecha,
      movimientos,
      creadoEn
    );
  }

  private validarPartidaDoble(): void {
    if (this._movimientos.length < 2) {
      throw new BusinessRuleViolationException(
        'Un asiento contable debe tener al menos 2 movimientos'
      );
    }

    let totalDebitos = Monto.zero();
    let totalCreditos = Monto.zero();

    for (const movimiento of this._movimientos) {
      if (movimiento.isDebito()) {
        totalDebitos = totalDebitos.add(movimiento.monto);
      } else {
        totalCreditos = totalCreditos.add(movimiento.monto);
      }
    }

    if (!totalDebitos.equals(totalCreditos)) {
      throw new BusinessRuleViolationException(
        `El asiento no está balanceado. Débitos: ${totalDebitos.toString()}, Créditos: ${totalCreditos.toString()}`
      );
    }
  }

  calcularTotalDebitos(): Monto {
    let total = Monto.zero();
    for (const movimiento of this._movimientos) {
      if (movimiento.isDebito()) {
        total = total.add(movimiento.monto);
      }
    }
    return total;
  }

  calcularTotalCreditos(): Monto {
    let total = Monto.zero();
    for (const movimiento of this._movimientos) {
      if (movimiento.isCredito()) {
        total = total.add(movimiento.monto);
      }
    }
    return total;
  }

  get id(): AsientoId {
    return this._id;
  }

  get descripcion(): Descripcion {
    return this._descripcion;
  }

  get fecha(): Date {
    return this._fecha;
  }

  get movimientos(): Movimiento[] {
    return [...this._movimientos];
  }

  get creadoEn(): Date {
    return this._creadoEn;
  }
}
