import { ValueObject } from '../../shared/domain/value-object.interface';
import { InvalidValueObjectException } from '../exceptions/domain.exception';

export class NombreCuenta implements ValueObject<string> {
  private readonly value: string;

  private constructor(value: string) {
    this.validate(value);
    this.value = value.trim();
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidValueObjectException('NombreCuenta', 'No puede estar vacío');
    }

    if (value.trim().length < 3) {
      throw new InvalidValueObjectException(
        'NombreCuenta',
        'Debe tener al menos 3 caracteres'
      );
    }

    if (value.trim().length > 200) {
      throw new InvalidValueObjectException(
        'NombreCuenta',
        'No puede exceder 200 caracteres'
      );
    }
  }

  static create(value: string): NombreCuenta {
    return new NombreCuenta(value);
  }

  getValue(): string {
    return this.value;
  }

  equals(other: ValueObject<string>): boolean {
    return this.value === other.getValue();
  }

  toString(): string {
    return this.value;
  }
}
