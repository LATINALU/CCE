import { Router } from 'express';
import { CuentaController } from '../controllers/cuenta.controller';
import { DependencyInjectionContainer } from '../../../config/dependency-injection.config';

const router = Router();
const container = DependencyInjectionContainer.getInstance();

const cuentaController = new CuentaController(
  container.getCrearCuentaUseCase(),
  container.getConsultarCuentaUseCase(),
  container.getListarCuentasUseCase()
);

router.post('/', (req, res) => cuentaController.crear(req, res));
router.get('/', (req, res) => cuentaController.listar(req, res));
router.get('/:id', (req, res) => cuentaController.consultar(req, res));

export default router;
