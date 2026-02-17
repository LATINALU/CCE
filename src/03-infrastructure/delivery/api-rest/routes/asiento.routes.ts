import { Router } from 'express';
import { AsientoController } from '../controllers/asiento.controller';
import { DependencyInjectionContainer } from '../../../config/dependency-injection.config';

const router = Router();
const container = DependencyInjectionContainer.getInstance();

const asientoController = new AsientoController(
  container.getRegistrarAsientoUseCase()
);

router.post('/', (req, res) => asientoController.registrar(req, res));

export default router;
