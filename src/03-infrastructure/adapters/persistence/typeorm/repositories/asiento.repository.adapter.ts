import { Repository, DataSource, Between } from 'typeorm';
import { AsientoRepositoryPort } from '../../../../../01-domain/ports/output/asiento-repository.port';
import { AsientoContable } from '../../../../../01-domain/entities/asiento-contable.entity';
import { AsientoId } from '../../../../../01-domain/value-objects/asiento-id.vo';
import { Movimiento } from '../../../../../01-domain/entities/movimiento.entity';
import { AsientoORM } from '../entities/asiento.entity.orm';
import { MovimientoORM } from '../entities/movimiento.entity.orm';

export class AsientoRepositoryAdapter implements AsientoRepositoryPort {
  private repository: Repository<AsientoORM>;

  constructor(dataSource: DataSource) {
    this.repository = dataSource.getRepository(AsientoORM);
  }

  async save(asiento: AsientoContable): Promise<void> {
    const asientoORM = this.toORM(asiento);
    await this.repository.save(asientoORM);
  }

  async findById(id: AsientoId): Promise<AsientoContable | null> {
    const asientoORM = await this.repository.findOne({
      where: { id: id.getValue() },
      relations: ['movimientos']
    });

    return asientoORM ? this.toDomain(asientoORM) : null;
  }

  async findAll(): Promise<AsientoContable[]> {
    const asientosORM = await this.repository.find({
      relations: ['movimientos'],
      order: { fecha: 'DESC' }
    });

    return asientosORM.map(a => this.toDomain(a));
  }

  async findByFechaRange(fechaInicio: Date, fechaFin: Date): Promise<AsientoContable[]> {
    const asientosORM = await this.repository.find({
      where: {
        fecha: Between(fechaInicio, fechaFin)
      },
      relations: ['movimientos'],
      order: { fecha: 'ASC' }
    });

    return asientosORM.map(a => this.toDomain(a));
  }

  private toORM(asiento: AsientoContable): AsientoORM {
    const orm = new AsientoORM();
    orm.id = asiento.id.getValue();
    orm.descripcion = asiento.descripcion.getValue();
    orm.fecha = asiento.fecha;
    orm.creadoEn = asiento.creadoEn;
    
    orm.movimientos = asiento.movimientos.map(m => {
      const movORM = new MovimientoORM();
      movORM.asientoId = asiento.id.getValue();
      movORM.cuentaId = m.cuentaId.getValue();
      movORM.tipo = m.tipo;
      movORM.monto = m.monto.getValue();
      return movORM;
    });

    return orm;
  }

  private toDomain(orm: AsientoORM): AsientoContable {
    const movimientos = orm.movimientos.map(m =>
      Movimiento.create(m.cuentaId, m.tipo, m.monto)
    );

    return AsientoContable.restore(
      orm.id,
      orm.descripcion,
      orm.fecha,
      movimientos,
      orm.creadoEn
    );
  }
}
