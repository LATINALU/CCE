export interface MovimientoInputDTO {
  cuentaId: string;
  tipo: string;
  monto: number;
}

export interface RegistrarAsientoInputDTO {
  descripcion: string;
  fecha: Date;
  movimientos: MovimientoInputDTO[];
}

export interface AsientoOutputDTO {
  id: string;
  descripcion: string;
  fecha: Date;
  movimientos: {
    cuentaId: string;
    tipo: string;
    monto: number;
  }[];
  totalDebitos: number;
  totalCreditos: number;
  creadoEn: Date;
}

export interface RegistrarAsientoUseCasePort {
  execute(input: RegistrarAsientoInputDTO): Promise<AsientoOutputDTO>;
}
