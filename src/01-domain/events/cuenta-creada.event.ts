export class CuentaCreadaEvent {
  constructor(
    public readonly cuentaId: string,
    public readonly codigoPUC: string,
    public readonly nombre: string,
    public readonly ocurridoEn: Date
  ) {}
}
