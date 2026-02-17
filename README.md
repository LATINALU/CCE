# Contabilidad Colombia Inteligente

Aplicación de contabilidad profesional para Colombia desarrollada con **Clean Architecture + Hexagonal Architecture + DDD + SOLID**.

## 🏗️ Arquitectura

Este proyecto sigue estrictamente los principios de:

- **Clean Architecture**: Separación clara de capas con dependencias unidireccionales hacia el dominio
- **Hexagonal Architecture (Ports & Adapters)**: Desacoplamiento total entre lógica de negocio e infraestructura
- **Domain-Driven Design (DDD)**: Modelado rico del dominio con entidades, value objects y eventos
- **SOLID**: Principios de diseño orientado a objetos aplicados rigurosamente
- **TDD**: Diseño orientado a pruebas con alta cobertura

## 📁 Estructura del Proyecto

```
src/
├── 01-domain/              # NÚCLEO - Lógica de negocio pura
│   ├── entities/           # Entidades con identidad y comportamiento
│   ├── value-objects/      # Objetos de valor inmutables
│   ├── events/             # Eventos de dominio
│   ├── ports/              # Contratos (Interfaces)
│   │   ├── input/          # Casos de uso (Driving Ports)
│   │   └── output/         # Repositorios/Servicios (Driven Ports)
│   └── exceptions/         # Excepciones de negocio
│
├── 02-application/         # ORQUESTACIÓN - Casos de uso
│   ├── use-cases/          # Implementación de casos de uso
│   ├── dtos/               # Data Transfer Objects
│   └── services/           # Servicios de aplicación
│
├── 03-infrastructure/      # MUNDO REAL - Implementaciones
│   ├── adapters/           # Implementaciones de Output Ports
│   │   ├── persistence/    # Bases de datos
│   │   └── external/       # APIs externas
│   ├── delivery/           # Puntos de entrada (Driving Adapters)
│   │   ├── api-rest/       # Controllers REST
│   │   └── cli/            # Comandos de consola
│   └── config/             # Configuración e inyección de dependencias
│
└── shared/                 # Utilidades compartidas
```

## 🚀 Características Principales

### Módulos de Contabilidad

1. **Gestión de Cuentas Contables**
   - Plan Único de Cuentas (PUC) para Colombia
   - Clasificación según normativa colombiana
   - Cuentas de activo, pasivo, patrimonio, ingresos, gastos

2. **Registro de Transacciones**
   - Asientos contables con partida doble
   - Validación automática de balance
   - Trazabilidad completa

3. **Estados Financieros**
   - Balance General
   - Estado de Resultados
   - Estado de Flujo de Efectivo
   - Cumplimiento con NIIF para Colombia

4. **Cumplimiento Legal Colombiano**
   - Ley 1314 de 2009
   - Decreto 624 de 1989
   - Integración con DIAN

## 🛠️ Tecnologías

- **Runtime**: Node.js + TypeScript
- **Framework Web**: Express.js
- **Base de Datos**: PostgreSQL + TypeORM
- **Testing**: Jest
- **Validación**: class-validator
- **Seguridad**: JWT, bcrypt, helmet

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env

# Ejecutar migraciones
npm run migration:run

# Modo desarrollo
npm run dev

# Producción
npm run build
npm start
```

## 🧪 Testing

```bash
# Ejecutar tests
npm test

# Tests en modo watch
npm test:watch

# Cobertura
npm test:coverage
```

## 📚 Principios de Diseño Aplicados

### 1. Regla de Dependencia
Las dependencias del código fuente solo apuntan hacia adentro:
```
Infrastructure → Application → Domain
```

### 2. Inversión de Dependencias (DIP)
Los módulos de alto nivel no dependen de módulos de bajo nivel. Ambos dependen de abstracciones (Ports).

### 3. Separación de Responsabilidades
- **Domain**: Reglas de negocio puras
- **Application**: Orquestación de casos de uso
- **Infrastructure**: Detalles técnicos

### 4. Testabilidad
Cada capa es testeable de forma aislada mediante mocks de las interfaces (Ports).

## 🔒 Seguridad

- Autenticación JWT
- Cifrado de contraseñas con bcrypt
- Validación de entrada con class-validator
- Headers de seguridad con helmet
- Auditoría de todas las operaciones

## 📄 Licencia

MIT

## 👥 Contribución

Este proyecto sigue estrictamente los principios arquitectónicos definidos. Cualquier contribución debe mantener:
- Clean Architecture
- Hexagonal Architecture
- DDD
- SOLID
- Alta cobertura de tests
