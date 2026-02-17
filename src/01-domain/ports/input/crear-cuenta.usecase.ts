export interface CrearCuentaInputDTO {
  codigoPUC: string;
  nombre: string;
  naturaleza: string;
}

export interface CuentaOutputDTO {
  id: string;
  codigoPUC: string;
  nombre: string;
  naturaleza: string;
  saldo: number;
  activa: boolean;
  creadaEn: Date;
  actualizadaEn: Date;
}

export interface CrearCuentaUseCasePort {
  execute(input: CrearCuentaInputDTO): Promise<CuentaOutputDTO>;
}
