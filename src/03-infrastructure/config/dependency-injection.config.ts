import { DataSource } from 'typeorm';
import { CuentaRepositoryAdapter } from '../adapters/persistence/typeorm/repositories/cuenta.repository.adapter';
import { AsientoRepositoryAdapter } from '../adapters/persistence/typeorm/repositories/asiento.repository.adapter';
import { CrearCuentaUseCase } from '../../02-application/use-cases/crear-cuenta.usecase';
import { ConsultarCuentaUseCase } from '../../02-application/use-cases/consultar-cuenta.usecase';
import { ListarCuentasUseCase } from '../../02-application/use-cases/listar-cuentas.usecase';
import { RegistrarAsientoUseCase } from '../../02-application/use-cases/registrar-asiento.usecase';

export class DependencyInjectionContainer {
  private static instance: DependencyInjectionContainer;
  
  private cuentaRepository!: CuentaRepositoryAdapter;
  private asientoRepository!: AsientoRepositoryAdapter;

  private crearCuentaUseCase!: CrearCuentaUseCase;
  private consultarCuentaUseCase!: ConsultarCuentaUseCase;
  private listarCuentasUseCase!: ListarCuentasUseCase;
  private registrarAsientoUseCase!: RegistrarAsientoUseCase;

  private constructor() {}

  static getInstance(): DependencyInjectionContainer {
    if (!DependencyInjectionContainer.instance) {
      DependencyInjectionContainer.instance = new DependencyInjectionContainer();
    }
    return DependencyInjectionContainer.instance;
  }

  initialize(dataSource: DataSource): void {
    this.cuentaRepository = new CuentaRepositoryAdapter(dataSource);
    this.asientoRepository = new AsientoRepositoryAdapter(dataSource);

    this.crearCuentaUseCase = new CrearCuentaUseCase(this.cuentaRepository);
    this.consultarCuentaUseCase = new ConsultarCuentaUseCase(this.cuentaRepository);
    this.listarCuentasUseCase = new ListarCuentasUseCase(this.cuentaRepository);
    this.registrarAsientoUseCase = new RegistrarAsientoUseCase(
      this.asientoRepository,
      this.cuentaRepository
    );
  }

  getCrearCuentaUseCase(): CrearCuentaUseCase {
    return this.crearCuentaUseCase;
  }

  getConsultarCuentaUseCase(): ConsultarCuentaUseCase {
    return this.consultarCuentaUseCase;
  }

  getListarCuentasUseCase(): ListarCuentasUseCase {
    return this.listarCuentasUseCase;
  }

  getRegistrarAsientoUseCase(): RegistrarAsientoUseCase {
    return this.registrarAsientoUseCase;
  }
}
