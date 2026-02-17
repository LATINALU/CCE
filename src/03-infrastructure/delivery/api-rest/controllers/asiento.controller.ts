import { Request, Response } from 'express';
import { RegistrarAsientoUseCase } from '../../../../02-application/use-cases/registrar-asiento.usecase';
import { DomainException } from '../../../../01-domain/exceptions/domain.exception';

export class AsientoController {
  constructor(private readonly registrarAsientoUseCase: RegistrarAsientoUseCase) {}

  async registrar(req: Request, res: Response): Promise<void> {
    try {
      const { descripcion, fecha, movimientos } = req.body;

      const resultado = await this.registrarAsientoUseCase.execute({
        descripcion,
        fecha: new Date(fecha),
        movimientos
      });

      res.status(201).json({
        success: true,
        data: resultado,
        message: 'Asiento contable registrado exitosamente'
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
