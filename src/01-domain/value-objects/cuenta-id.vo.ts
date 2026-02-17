import { v4 as uuidv4 } from 'uuid';
import { ValueObject } from '../../shared/domain/value-object.interface';
import { InvalidValueObjectException } from '../exceptions/domain.exception';

export class CuentaId implements ValueObject<string> {
  private readonly value: string;

  private constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidValueObjectException('CuentaId', 'No puede estar vacío');
    }

    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    if (!uuidRegex.test(value)) {
      throw new InvalidValueObjectException('CuentaId', 'Debe ser un UUID válido');
    }
  }

  static create(value: string): CuentaId {
    return new CuentaId(value);
  }

  static createUnique(): CuentaId {
    return new CuentaId(uuidv4());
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
