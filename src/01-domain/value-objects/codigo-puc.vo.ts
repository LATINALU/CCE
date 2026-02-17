import { ValueObject } from '../../shared/domain/value-object.interface';
import { InvalidValueObjectException } from '../exceptions/domain.exception';

export class CodigoPUC implements ValueObject<string> {
  private readonly value: string;

  private constructor(value: string) {
    this.validate(value);
    this.value = value;
  }

  private validate(value: string): void {
    if (!value || value.trim().length === 0) {
      throw new InvalidValueObjectException('CodigoPUC', 'No puede estar vacío');
    }

    const codigoRegex = /^[1-9]\d{0,7}$/;
    if (!codigoRegex.test(value)) {
      throw new InvalidValueObjectException(
        'CodigoPUC',
        'Debe ser un código numérico válido del PUC (1-8 dígitos)'
      );
    }

    const nivel = this.determinarNivel(value);
    if (nivel < 1 || nivel > 7) {
      throw new InvalidValueObjectException('CodigoPUC', 'Nivel de cuenta no válido');
    }
  }

  private determinarNivel(codigo: string): number {
    const longitud = codigo.length;
    if (longitud === 1) return 1;
    if (longitud === 2) return 2;
    if (longitud === 4) return 3;
    if (longitud === 6) return 4;
    if (longitud === 8) return 5;
    return 0;
  }

  static create(value: string): CodigoPUC {
    return new CodigoPUC(value);
  }

  getValue(): string {
    return this.value;
  }

  getNivel(): number {
    return this.determinarNivel(this.value);
  }

  getClase(): string {
    return this.value.charAt(0);
  }

  isActivo(): boolean {
    return this.value.charAt(0) === '1';
  }

  isPasivo(): boolean {
    return this.value.charAt(0) === '2';
  }

  isPatrimonio(): boolean {
    return this.value.charAt(0) === '3';
  }

  isIngreso(): boolean {
    return this.value.charAt(0) === '4';
  }

  isGasto(): boolean {
    return this.value.charAt(0) === '5' || this.value.charAt(0) === '6';
  }

  equals(other: ValueObject<string>): boolean {
    return this.value === other.getValue();
  }

  toString(): string {
    return this.value;
  }
}
