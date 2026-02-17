import { Repository, DataSource } from 'typeorm';
import { CuentaRepositoryPort } from '../../../../../01-domain/ports/output/cuenta-repository.port';
import { CuentaContable } from '../../../../../01-domain/entities/cuenta-contable.entity';
import { CuentaId } from '../../../../../01-domain/value-objects/cuenta-id.vo';
import { CodigoPUC } from '../../../../../01-domain/value-objects/codigo-puc.vo';
import { CuentaORM } from '../entities/cuenta.entity.orm';

export class CuentaRepositoryAdapter implements CuentaRepositoryPort {
  private repository: Repository<CuentaORM>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(CuentaORM);
  }

  async save(cuenta: CuentaContable): Promise<void> {
    const cuentaORM = this.toORM(cuenta);
    await this.repository.save(cuentaORM);
  }

  async findById(id: CuentaId): Promise<CuentaContable | null> {
    const cuentaORM = await this.repository.findOne({
      where: { id: id.getValue() }
    });

    return cuentaORM ? this.toDomain(cuentaORM) : null;
  }

  async findByCodigoPUC(codigo: CodigoPUC): Promise<CuentaContable | null> {
    const cuentaORM = await this.repository.findOne({
      where: { codigoPUC: codigo.getValue() }
    });

    return cuentaORM ? this.toDomain(cuentaORM) : null;
  }

  async findAll(): Promise<CuentaContable[]> {
    const cuentasORM = await this.repository.find({
      order: { codigoPUC: 'ASC' }
    });

    return cuentasORM.map(c => this.toDomain(c));
  }

  async findAllActivas(): Promise<CuentaContable[]> {
    const cuentasORM = await this.repository.find({
      where: { activa: true },
      order: { codigoPUC: 'ASC' }
    });

    return cuentasORM.map(c => this.toDomain(c));
  }

  async delete(id: CuentaId): Promise<void> {
    await this.repository.delete({ id: id.getValue() });
  }

  private toORM(cuenta: CuentaContable): CuentaORM {
    const orm = new CuentaORM();
    orm.id = cuenta.id.getValue();
    orm.codigoPUC = cuenta.codigoPUC.getValue();
    orm.nombre = cuenta.nombre.getValue();
    orm.naturaleza = cuenta.naturaleza.getValue();
    orm.saldo = cuenta.saldo.getValue();
    orm.activa = cuenta.activa;
    orm.creadaEn = cuenta.creadaEn;
    orm.actualizadaEn = cuenta.actualizadaEn;
    return orm;
  }

  private toDomain(orm: CuentaORM): CuentaContable {
    return CuentaContable.restore(
      orm.id,
      orm.codigoPUC,
      orm.nombre,
      orm.naturaleza,
      orm.saldo,
      orm.activa,
      orm.creadaEn,
      orm.actualizadaEn
    );
  }
}
