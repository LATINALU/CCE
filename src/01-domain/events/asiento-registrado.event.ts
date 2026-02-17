export class AsientoRegistradoEvent {
  constructor(
    public readonly asientoId: string,
    public readonly descripcion: string,
    public readonly totalDebitos: number,
    public readonly totalCreditos: number,
    public readonly ocurridoEn: Date
  ) {}
}
