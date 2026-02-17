import { CuentaId } from '../value-objects/cuenta-id.vo';
import { Monto } from '../value-objects/monto.vo';
import { NaturalezaCuenta, NaturalezaTipo } from '../value-objects/naturaleza-cuenta.vo';

export class Movimiento {
  private _cuentaId: CuentaId;
  private _tipo: NaturalezaTipo;
  private _monto: Monto;

  private constructor(cuentaId: CuentaId, tipo: NaturalezaTipo, monto: Monto) {
    this._cuentaId = cuentaId;
    this._tipo = tipo;
    this._monto = monto;
  }

  static debito(cuentaId: CuentaId, monto: Monto): Movimiento {
    return new Movimiento(cuentaId, NaturalezaTipo.DEBITO, monto);
  }

  static credito(cuentaId: CuentaId, monto: Monto): Movimiento {
    return new Movimiento(cuentaId, NaturalezaTipo.CREDITO, monto);
  }

  static create(cuentaId: string, tipo: string, monto: number): Movimiento {
    const naturaleza = NaturalezaCuenta.fromString(tipo);
    return new Movimiento(
      CuentaId.create(cuentaId),
      naturaleza.getValue(),
      Monto.create(monto)
    );
  }

  get cuentaId(): CuentaId {
    return this._cuentaId;
  }

  get tipo(): NaturalezaTipo {
    return this._tipo;
  }

  get monto(): Monto {
    return this._monto;
  }

  isDebito(): boolean {
    return this._tipo === NaturalezaTipo.DEBITO;
  }

  isCredito(): boolean {
    return this._tipo === NaturalezaTipo.CREDITO;
  }
}
