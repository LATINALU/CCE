import { Request, Response, NextFunction } from 'express';

export const validateCrearCuenta = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { codigoPUC, nombre, naturaleza } = req.body;

  if (!codigoPUC || !nombre || !naturaleza) {
    res.status(400).json({
      success: false,
      error: 'Faltan campos requeridos: codigoPUC, nombre, naturaleza'
    });
    return;
  }

  next();
};

export const validateRegistrarAsiento = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const { descripcion, fecha, movimientos } = req.body;

  if (!descripcion || !fecha || !movimientos) {
    res.status(400).json({
      success: false,
      error: 'Faltan campos requeridos: descripcion, fecha, movimientos'
    });
    return;
  }

  if (!Array.isArray(movimientos) || movimientos.length < 2) {
    res.status(400).json({
      success: false,
      error: 'Se requieren al menos 2 movimientos'
    });
    return;
  }

  for (const mov of movimientos) {
    if (!mov.cuentaId || !mov.tipo || mov.monto === undefined) {
      res.status(400).json({
        success: false,
        error: 'Cada movimiento debe tener: cuentaId, tipo, monto'
      });
      return;
    }
  }

  next();
};
