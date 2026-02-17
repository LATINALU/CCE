import { Request, Response } from 'express';
import { CrearCuentaUseCase } from '../../../../02-application/use-cases/crear-cuenta.usecase';
import { ConsultarCuentaUseCase } from '../../../../02-application/use-cases/consultar-cuenta.usecase';
import { ListarCuentasUseCase } from '../../../../02-application/use-cases/listar-cuentas.usecase';
import { DomainException } from '../../../../01-domain/exceptions/domain.exception';

export class CuentaController {
  constructor(
    private readonly crearCuentaUseCase: CrearCuentaUseCase,
    private readonly consultarCuentaUseCase: ConsultarCuentaUseCase,
    private readonly listarCuentasUseCase: ListarCuentasUseCase
  ) {}

  async crear(req: Request, res: Response): Promise<void> {
    try {
      const { codigoPUC, nombre, naturaleza } = req.body;

      const resultado = await this.crearCuentaUseCase.execute({
        codigoPUC,
        nombre,
        naturaleza
      });

      res.status(201).json({
        success: true,
        data: resultado,
        message: 'Cuenta creada exitosamente'
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async consultar(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      const resultado = await this.consultarCuentaUseCase.execute(id);

      res.status(200).json({
        success: true,
        data: resultado
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  async listar(_: Request, res: Response): Promise<void> {
    try {
      const resultado = await this.listarCuentasUseCase.execute();

      res.status(200).json({
        success: true,
        data: resultado,
        count: resultado.length
      });
    } catch (error) {
      this.handleError(error, res);
    }
  }

  private handleError(error: unknown, res: Response): void {
    if (error instanceof DomainException) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    } else if (error instanceof Error) {
      res.status(500).json({
        success: false,
        error: 'Error interno del servidor',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    } else {
      res.status(500).json({
        success: false,
        error: 'Error desconocido'
      });
    }
  }
}
