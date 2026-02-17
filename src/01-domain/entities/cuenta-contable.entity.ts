import { CuentaId } from '../value-objects/cuenta-id.vo';
import { CodigoPUC } from '../value-objects/codigo-puc.vo';
import { NombreCuenta } from '../value-objects/nombre-cuenta.vo';
import { NaturalezaCuenta } from '../value-objects/naturaleza-cuenta.vo';
import { Monto } from '../value-objects/monto.vo';
import { DomainException } from '../exceptions/domain.exception';

export class CuentaContable {
  private _id: CuentaId;
  private _codigoPUC: CodigoPUC;
  private _nombre: NombreCuenta;
  private _naturaleza: NaturalezaCuenta;
  private _saldo: Monto;
  private _activa: boolean;
  private _creadaEn: Date;
  private _actualizadaEn: Date;

  private constructor(
    id: CuentaId,
    codigoPUC: CodigoPUC,
    nombre: NombreCuenta,
    naturaleza: NaturalezaCuenta,
    saldo: Monto,
    activa: boolean,
    creadaEn: Date,
    actualizadaEn: Date
  ) {
    this._id = id;
    this._codigoPUC = codigoPUC;
    this._nombre = nombre;
    this._naturaleza = naturaleza;
    this._saldo = saldo;
    this._activa = activa;
    this._creadaEn = creadaEn;
    this._actualizadaEn = actualizadaEn;
  }

  static create(
    codigoPUC: string,
    nombre: string,
    naturaleza: string
  ): CuentaContable {
    const id = CuentaId.createUnique();
    const codigoPUCVO = CodigoPUC.create(codigoPUC);
    const nombreVO = NombreCuenta.create(nombre);
    const naturalezaVO = NaturalezaCuenta.fromString(naturaleza);
    const saldo = Monto.zero();
    const now = new Date();

    return new CuentaContable(
      id,
      codigoPUCVO,
      nombreVO,
      naturalezaVO,
      saldo,
      true,
      now,
      now
    );
  }

  static restore(
    id: string,
    codigoPUC: string,
    nombre: string,
    naturaleza: string,
    saldo: number,
    activa: boolean,
    creadaEn: Date,
    actualizadaEn: Date
  ): CuentaContable {
    return new CuentaContable(
      CuentaId.create(id),
      CodigoPUC.create(codigoPUC),
      NombreCuenta.create(nombre),
      NaturalezaCuenta.fromString(naturaleza),
      Monto.create(saldo),
      activa,
      creadaEn,
      actualizadaEn
    );
  }

  debitar(monto: Monto): void {
    if (this._naturaleza.isDebito()) {
      this._saldo = this._saldo.add(monto);
    } else {
      this._saldo = this._saldo.subtract(monto);
    }
    this._actualizadaEn = new Date();
  }

  acreditar(monto: Monto): void {
    if (this._naturaleza.isCredito()) {
      this._saldo = this._saldo.add(monto);
    } else {
      this._saldo = this._saldo.subtract(monto);
    }
    this._actualizadaEn = new Date();
  }

  desactivar(): void {
    if (!this._saldo.isZero()) {
      throw new DomainException(
        'No se puede desactivar una cuenta con saldo diferente de cero'
      );
    }
    this._activa = false;
    this._actualizadaEn = new Date();
  }

  activar(): void {
    this._activa = true;
    this._actualizadaEn = new Date();
  }

  actualizarNombre(nuevoNombre: string): void {
    this._nombre = NombreCuenta.create(nuevoNombre);
    this._actualizadaEn = new Date();
  }

  get id(): CuentaId {
    return this._id;
  }

  get codigoPUC(): CodigoPUC {
    return this._codigoPUC;
  }

  get nombre(): NombreCuenta {
    return this._nombre;
  }

  get naturaleza(): NaturalezaCuenta {
    return this._naturaleza;
  }

  get saldo(): Monto {
    return this._saldo;
  }

  get activa(): boolean {
    return this._activa;
  }

  get creadaEn(): Date {
    return this._creadaEn;
  }

  get actualizadaEn(): Date {
    return this._actualizadaEn;
  }
}
