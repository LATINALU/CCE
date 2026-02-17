# Arquitectura del Sistema

## Principios Arquitectónicos

Este proyecto implementa una arquitectura robusta basada en:

### 1. Clean Architecture (Arquitectura Limpia)

**Regla de Dependencia**: Las dependencias del código fuente solo pueden apuntar hacia adentro.

```
Infrastructure → Application → Domain
```

- **Domain (Centro)**: Lógica de negocio pura, sin dependencias externas
- **Application**: Casos de uso que orquestan el dominio
- **Infrastructure**: Detalles de implementación (BD, API, UI)

### 2. Hexagonal Architecture (Puertos y Adaptadores)

**Puertos (Ports)**: Interfaces que definen contratos
- **Input Ports**: Casos de uso (lo que la aplicación puede hacer)
- **Output Ports**: Repositorios y servicios externos (lo que la aplicación necesita)

**Adaptadores (Adapters)**: Implementaciones concretas
- **Driving Adapters**: Controllers REST, CLI (entrada)
- **Driven Adapters**: Repositorios de BD, APIs externas (salida)

### 3. Domain-Driven Design (DDD)

**Elementos del Dominio**:
- **Entities**: Objetos con identidad única y comportamiento
- **Value Objects**: Objetos inmutables sin identidad
- **Aggregates**: Clusters de entidades tratadas como unidad
- **Domain Events**: Eventos que representan cambios en el dominio
- **Repositories**: Interfaces para persistencia

### 4. SOLID Principles

- **S**ingle Responsibility: Cada clase tiene una única razón para cambiar
- **O**pen/Closed: Abierto para extensión, cerrado para modificación
- **L**iskov Substitution: Los subtipos deben ser sustituibles por sus tipos base
- **I**nterface Segregation: Interfaces específicas mejor que generales
- **D**ependency Inversion: Depender de abstracciones, no de concreciones

## Estructura de Capas

### Capa 1: Domain (01-domain/)

**Responsabilidad**: Lógica de negocio pura

```
01-domain/
├── entities/              # Entidades con identidad
│   ├── cuenta-contable.entity.ts
│   ├── asiento-contable.entity.ts
│   └── movimiento.entity.ts
├── value-objects/         # Objetos de valor inmutables
│   ├── cuenta-id.vo.ts
│   ├── codigo-puc.vo.ts
│   ├── monto.vo.ts
│   └── naturaleza-cuenta.vo.ts
├── ports/                 # Contratos (Interfaces)
│   ├── input/            # Casos de uso
│   └── output/           # Repositorios
├── events/               # Eventos de dominio
└── exceptions/           # Excepciones de negocio
```

**Características**:
- ✅ Sin dependencias externas
- ✅ Lógica de negocio encapsulada
- ✅ Validaciones en Value Objects
- ✅ Comportamiento en Entities

### Capa 2: Application (02-application/)

**Responsabilidad**: Orquestación de casos de uso

```
02-application/
├── use-cases/            # Implementación de casos de uso
│   ├── crear-cuenta.usecase.ts
│   ├── consultar-cuenta.usecase.ts
│   ├── listar-cuentas.usecase.ts
│   └── registrar-asiento.usecase.ts
├── dtos/                 # Data Transfer Objects
└── services/             # Servicios de aplicación
```

**Características**:
- ✅ Implementa Input Ports del dominio
- ✅ Usa Output Ports (inyección de dependencias)
- ✅ Orquesta entidades del dominio
- ✅ No contiene lógica de negocio

### Capa 3: Infrastructure (03-infrastructure/)

**Responsabilidad**: Detalles técnicos e implementaciones

```
03-infrastructure/
├── adapters/
│   └── persistence/
│       └── typeorm/
│           ├── entities/      # Modelos ORM
│           └── repositories/  # Implementación de Output Ports
├── delivery/
│   └── api-rest/
│       ├── controllers/       # Controladores HTTP
│       ├── routes/           # Rutas de la API
│       └── middleware/       # Middlewares
└── config/
    ├── database.config.ts
    └── dependency-injection.config.ts
```

**Características**:
- ✅ Implementa Output Ports
- ✅ Conoce frameworks (Express, TypeORM)
- ✅ Mapea entre dominio y persistencia
- ✅ Maneja detalles técnicos

## Flujo de Datos

### Ejemplo: Crear una Cuenta Contable

```
1. HTTP Request (POST /api/cuentas)
   ↓
2. CuentaController (Infrastructure/Delivery)
   ↓
3. CrearCuentaUseCase (Application)
   ↓
4. CuentaContable.create() (Domain/Entity)
   ↓
5. CuentaRepositoryPort (Domain/Port)
   ↓
6. CuentaRepositoryAdapter (Infrastructure/Adapter)
   ↓
7. PostgreSQL Database
```

### Flujo Inverso (Consulta)

```
1. HTTP Request (GET /api/cuentas/:id)
   ↓
2. CuentaController
   ↓
3. ConsultarCuentaUseCase
   ↓
4. CuentaRepositoryPort.findById()
   ↓
5. CuentaRepositoryAdapter
   ↓
6. PostgreSQL Query
   ↓
7. CuentaContable.restore() (reconstrucción)
   ↓
8. DTO mapping
   ↓
9. HTTP Response (JSON)
```

## Inversión de Dependencias

### Antes (Acoplamiento)

```typescript
// ❌ Mal: Use Case depende de implementación concreta
class CrearCuentaUseCase {
  constructor(private repo: PostgresRepository) {} // Acoplado a Postgres
}
```

### Después (Desacoplamiento)

```typescript
// ✅ Bien: Use Case depende de abstracción
class CrearCuentaUseCase {
  constructor(private repo: CuentaRepositoryPort) {} // Abstracción
}

// La implementación se inyecta desde fuera
const useCase = new CrearCuentaUseCase(new PostgresAdapter());
// O cambiar fácilmente a MongoDB
const useCase = new CrearCuentaUseCase(new MongoAdapter());
```

## Testabilidad

### Unit Tests (Dominio)

```typescript
// Testear Value Objects aisladamente
test('CodigoPUC debe validar formato', () => {
  expect(() => CodigoPUC.create('ABC')).toThrow();
  expect(() => CodigoPUC.create('1105')).not.toThrow();
});

// Testear Entities con comportamiento
test('Cuenta debe actualizar saldo al debitar', () => {
  const cuenta = CuentaContable.create('1105', 'Caja', 'DEBITO');
  cuenta.debitar(Monto.create(1000));
  expect(cuenta.saldo.getValue()).toBe(1000);
});
```

### Integration Tests (Application)

```typescript
// Testear Use Cases con mocks
test('CrearCuentaUseCase debe guardar cuenta', async () => {
  const mockRepo = {
    save: jest.fn(),
    findByCodigoPUC: jest.fn().mockResolvedValue(null)
  };
  
  const useCase = new CrearCuentaUseCase(mockRepo);
  await useCase.execute({ codigoPUC: '1105', nombre: 'Caja', naturaleza: 'DEBITO' });
  
  expect(mockRepo.save).toHaveBeenCalled();
});
```

## Beneficios de esta Arquitectura

### 1. Mantenibilidad
- Código organizado y predecible
- Fácil de entender y modificar
- Cambios localizados

### 2. Testabilidad
- Tests unitarios sin dependencias externas
- Mocks de interfaces (Ports)
- Alta cobertura de tests

### 3. Escalabilidad
- Fácil agregar nuevos casos de uso
- Nuevas funcionalidades sin romper existentes
- Arquitectura preparada para microservicios

### 4. Flexibilidad
- Cambiar BD sin afectar lógica de negocio
- Cambiar framework web sin afectar casos de uso
- Múltiples interfaces (REST, GraphQL, CLI)

### 5. Cumplimiento de Negocio
- Lógica de negocio centralizada en Domain
- Reglas colombianas en Value Objects
- Validaciones automáticas

## Patrones Aplicados

- **Repository Pattern**: Abstracción de persistencia
- **Dependency Injection**: Inversión de control
- **Factory Method**: Creación de entidades
- **DTO Pattern**: Transferencia de datos
- **Strategy Pattern**: Diferentes implementaciones de ports
- **Singleton Pattern**: Contenedor de dependencias

## Cumplimiento Normativo Colombiano

### Plan Único de Cuentas (PUC)

```typescript
// Value Object con validaciones del PUC colombiano
class CodigoPUC {
  // Valida formato de 1-8 dígitos
  // Determina nivel jerárquico
  // Identifica clase (Activo, Pasivo, etc.)
}
```

### Partida Doble

```typescript
// Entity que valida balance contable
class AsientoContable {
  private validarPartidaDoble() {
    // Débitos = Créditos
    if (!totalDebitos.equals(totalCreditos)) {
      throw new BusinessRuleViolationException();
    }
  }
}
```

## Conclusión

Esta arquitectura garantiza:
- ✅ Código limpio y mantenible
- ✅ Alta testabilidad (TDD)
- ✅ Desacoplamiento total
- ✅ Cumplimiento normativo
- ✅ Escalabilidad futura
- ✅ Flexibilidad tecnológica
