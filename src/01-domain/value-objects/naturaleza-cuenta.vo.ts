import { ValueObject } from '../../shared/domain/value-object.interface';
import { InvalidValueObjectException } from '../exceptions/domain.exception';

export enum NaturalezaTipo {
  DEBITO = 'DEBITO',
  CREDITO = 'CREDITO'
}

export class NaturalezaCuenta implements ValueObject<NaturalezaTipo> {
  private readonly value: NaturalezaTipo;

  private constructor(value: NaturalezaTipo) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: NaturalezaTipo): void {
    if (!Object.values(NaturalezaTipo).includes(value)) {
      throw new InvalidValueObjectException(
        'NaturalezaCuenta',
        'Debe ser DEBITO o CREDITO'
      );
    }
  }

  static debito(): NaturalezaCuenta {
    return new NaturalezaCuenta(NaturalezaTipo.DEBITO);
  }

  static credito(): NaturalezaCuenta {
    return new NaturalezaCuenta(NaturalezaTipo.CREDITO);
  }

  static fromString(value: string): NaturalezaCuenta {
    const upperValue = value.toUpperCase();
    if (upperValue === 'DEBITO' || upperValue === 'DÉBITO') {
      return NaturalezaCuenta.debito();
    }
    if (upperValue === 'CREDITO' || upperValue === 'CRÉDITO') {
      return NaturalezaCuenta.credito();
    }
    throw new InvalidValueObjectException(
      'NaturalezaCuenta',
      'Valor no reconocido. Use DEBITO o CREDITO'
    );
  }

  getValue(): NaturalezaTipo {
    return this.value;
  }

  isDebito(): boolean {
    return this.value === NaturalezaTipo.DEBITO;
  }

  isCredito(): boolean {
    return this.value === NaturalezaTipo.CREDITO;
  }

  equals(other: ValueObject<NaturalezaTipo>): boolean {
    return this.value === other.getValue();
  }

  toString(): string {
    return this.value;
  }
}
