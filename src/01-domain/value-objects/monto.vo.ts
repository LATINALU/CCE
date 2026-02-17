import { ValueObject } from '../../shared/domain/value-object.interface';
import { InvalidValueObjectException } from '../exceptions/domain.exception';

export class Monto implements ValueObject<number> {
  private readonly value: number;

  private constructor(value: number) {
    this.validate(value);
    this.value = Math.round(value * 100) / 100;
  }

  private validate(value: number): void {
    if (value === null || value === undefined) {
      throw new InvalidValueObjectException('Monto', 'No puede ser nulo');
    }

    if (isNaN(value)) {
      throw new InvalidValueObjectException('Monto', 'Debe ser un número válido');
    }

    if (value < 0) {
      throw new InvalidValueObjectException('Monto', 'No puede ser negativo');
    }

    if (!isFinite(value)) {
      throw new InvalidValueObjectException('Monto', 'Debe ser un número finito');
    }
  }

  static create(value: number): Monto {
    return new Monto(value);
  }

  static zero(): Monto {
    return new Monto(0);
  }

  getValue(): number {
    return this.value;
  }

  add(other: Monto): Monto {
    return new Monto(this.value + other.getValue());
  }

  subtract(other: Monto): Monto {
    const result = this.value - other.getValue();
    if (result < 0) {
      throw new InvalidValueObjectException('Monto', 'El resultado no puede ser negativo');
    }
    return new Monto(result);
  }

  multiply(factor: number): Monto {
    if (factor < 0) {
      throw new InvalidValueObjectException('Monto', 'El factor no puede ser negativo');
    }
    return new Monto(this.value * factor);
  }

  isZero(): boolean {
    return this.value === 0;
  }

  isGreaterThan(other: Monto): boolean {
    return this.value > other.getValue();
  }

  isLessThan(other: Monto): boolean {
    return this.value < other.getValue();
  }

  equals(other: ValueObject<number>): boolean {
    return Math.abs(this.value - other.getValue()) < 0.01;
  }

  toString(): string {
    return this.value.toFixed(2);
  }

  toFormattedString(): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 2
    }).format(this.value);
  }
}
