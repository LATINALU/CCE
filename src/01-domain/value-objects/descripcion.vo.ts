import { ValueObject } from '../../shared/domain/value-object.interface';
import { InvalidValueObjectException } from '../exceptions/domain.exception';

export class Descripcion implements ValueObject<string> {
  private readonly value: string;

  private constructor(value: string) {
    this.validate(value);
    this.value = value.trim();
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidValueObjectException('Descripcion', 'No puede estar vacía');
    }

    if (value.trim().length < 5) {
      throw new InvalidValueObjectException(
        'Descripcion',
        'Debe tener al menos 5 caracteres'
      );
    }

    if (value.trim().length > 500) {
      throw new InvalidValueObjectException(
        'Descripcion',
        'No puede exceder 500 caracteres'
      );
    }
  }

  static create(value: string): Descripcion {
    return new Descripcion(value);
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
