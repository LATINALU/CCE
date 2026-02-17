# API Documentation - Contabilidad Colombia Inteligente

## Base URL

```
http://localhost:3000
```

## Endpoints

### Health Check

#### GET /health

Verifica el estado de la API.

**Response:**
```json
{
  "success": true,
  "message": "Contabilidad Colombia Inteligente API",
  "version": "1.0.0",
  "timestamp": "2024-01-21T10:00:00.000Z"
}
```

---

## Cuentas Contables

### Crear Cuenta

#### POST /api/cuentas

Crea una nueva cuenta contable según el Plan Único de Cuentas (PUC) de Colombia.

**Request Body:**
```json
{
  "codigoPUC": "1105",
  "nombre": "Caja",
  "naturaleza": "DEBITO"
}
```

**Validaciones:**
- `codigoPUC`: Código numérico de 1-8 dígitos según PUC colombiano
- `nombre`: Mínimo 3 caracteres, máximo 200
- `naturaleza`: "DEBITO" o "CREDITO"

**Response 201:**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "codigoPUC": "1105",
    "nombre": "Caja",
    "naturaleza": "DEBITO",
    "saldo": 0,
    "activa": true,
    "creadaEn": "2024-01-21T10:00:00.000Z",
    "actualizadaEn": "2024-01-21T10:00:00.000Z"
  },
  "message": "Cuenta creada exitosamente"
}
```

**Response 400 (Error):**
```json
{
  "success": false,
  "error": "Ya existe una cuenta con el código PUC 1105"
}
```

---

### Listar Cuentas

#### GET /api/cuentas

Obtiene todas las cuentas contables ordenadas por código PUC.

**Response 200:**
```json
{
  "success": true,
  "data": [
    {
      "id": "550e8400-e29b-41d4-a716-446655440000",
      "codigoPUC": "1105",
      "nombre": "Caja",
      "naturaleza": "DEBITO",
      "saldo": 1500000,
      "activa": true,
      "creadaEn": "2024-01-21T10:00:00.000Z",
      "actualizadaEn": "2024-01-21T10:00:00.000Z"
    },
    {
      "id": "550e8400-e29b-41d4-a716-446655440001",
      "codigoPUC": "2205",
      "nombre": "Proveedores Nacionales",
      "naturaleza": "CREDITO",
      "saldo": 800000,
      "activa": true,
      "creadaEn": "2024-01-21T10:00:00.000Z",
      "actualizadaEn": "2024-01-21T10:00:00.000Z"
    }
  ],
  "count": 2
}
```

---

### Consultar Cuenta

#### GET /api/cuentas/:id

Obtiene una cuenta contable específica por su ID.

**Parameters:**
- `id`: UUID de la cuenta

**Response 200:**
```json
{
  "success": true,
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "codigoPUC": "1105",
    "nombre": "Caja",
    "naturaleza": "DEBITO",
    "saldo": 1500000,
    "activa": true,
    "creadaEn": "2024-01-21T10:00:00.000Z",
    "actualizadaEn": "2024-01-21T10:00:00.000Z"
  }
}
```

**Response 400 (No encontrada):**
```json
{
  "success": false,
  "error": "Cuenta with id 550e8400-e29b-41d4-a716-446655440000 not found"
}
```

---

## Asientos Contables

### Registrar Asiento

#### POST /api/asientos

Registra un asiento contable con partida doble. Valida automáticamente que débitos = créditos.

**Request Body:**
```json
{
  "descripcion": "Compra de mercancía al contado",
  "fecha": "2024-01-21",
  "movimientos": [
    {
      "cuentaId": "550e8400-e29b-41d4-a716-446655440002",
      "tipo": "DEBITO",
      "monto": 1000000
    },
    {
      "cuentaId": "550e8400-e29b-41d4-a716-446655440000",
      "tipo": "CREDITO",
      "monto": 1000000
    }
  ]
}
```

**Validaciones:**
- `descripcion`: Mínimo 5 caracteres, máximo 500
- `fecha`: Fecha válida en formato ISO
- `movimientos`: Mínimo 2 movimientos
- Cada movimiento debe tener: `cuentaId`, `tipo`, `monto`
- **Partida Doble**: Total débitos debe ser igual a total créditos
- Las cuentas deben existir y estar activas

**Response 201:**
```json
{
  "success": true,
  "data": {
    "id": "660e8400-e29b-41d4-a716-446655440000",
    "descripcion": "Compra de mercancía al contado",
    "fecha": "2024-01-21T00:00:00.000Z",
    "movimientos": [
      {
        "cuentaId": "550e8400-e29b-41d4-a716-446655440002",
        "tipo": "DEBITO",
        "monto": 1000000
      },
      {
        "cuentaId": "550e8400-e29b-41d4-a716-446655440000",
        "tipo": "CREDITO",
        "monto": 1000000
      }
    ],
    "totalDebitos": 1000000,
    "totalCreditos": 1000000,
    "creadoEn": "2024-01-21T10:00:00.000Z"
  },
  "message": "Asiento contable registrado exitosamente"
}
```

**Response 400 (Error de validación):**
```json
{
  "success": false,
  "error": "El asiento no está balanceado. Débitos: 1000000.00, Créditos: 900000.00"
}
```

**Response 400 (Cuenta no existe):**
```json
{
  "success": false,
  "error": "Cuenta with id 550e8400-e29b-41d4-a716-446655440999 not found"
}
```

---

## Códigos de Estado HTTP

- `200 OK`: Solicitud exitosa
- `201 Created`: Recurso creado exitosamente
- `400 Bad Request`: Error de validación o regla de negocio
- `404 Not Found`: Recurso no encontrado
- `500 Internal Server Error`: Error interno del servidor

---

## Ejemplos de Uso

### Ejemplo 1: Crear cuentas del PUC colombiano

```bash
# Crear cuenta de Caja (Activo)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{
    "codigoPUC": "1105",
    "nombre": "Caja",
    "naturaleza": "DEBITO"
  }'

# Crear cuenta de Bancos (Activo)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{
    "codigoPUC": "1110",
    "nombre": "Bancos",
    "naturaleza": "DEBITO"
  }'

# Crear cuenta de Proveedores (Pasivo)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{
    "codigoPUC": "2205",
    "nombre": "Proveedores Nacionales",
    "naturaleza": "CREDITO"
  }'

# Crear cuenta de Capital (Patrimonio)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{
    "codigoPUC": "3105",
    "nombre": "Capital Suscrito y Pagado",
    "naturaleza": "CREDITO"
  }'
```

### Ejemplo 2: Registrar asiento de apertura

```bash
curl -X POST http://localhost:3000/api/asientos \
  -H "Content-Type: application/json" \
  -d '{
    "descripcion": "Asiento de apertura - Aporte de capital en efectivo",
    "fecha": "2024-01-01",
    "movimientos": [
      {
        "cuentaId": "ID_CUENTA_CAJA",
        "tipo": "DEBITO",
        "monto": 10000000
      },
      {
        "cuentaId": "ID_CUENTA_CAPITAL",
        "tipo": "CREDITO",
        "monto": 10000000
      }
    ]
  }'
```

### Ejemplo 3: Registrar compra al contado

```bash
curl -X POST http://localhost:3000/api/asientos \
  -H "Content-Type: application/json" \
  -d '{
    "descripcion": "Compra de mercancía al contado según factura #001",
    "fecha": "2024-01-15",
    "movimientos": [
      {
        "cuentaId": "ID_CUENTA_INVENTARIO",
        "tipo": "DEBITO",
        "monto": 2000000
      },
      {
        "cuentaId": "ID_CUENTA_CAJA",
        "tipo": "CREDITO",
        "monto": 2000000
      }
    ]
  }'
```

---

## Plan Único de Cuentas (PUC) - Referencia

### Clase 1: Activo
- `1105` - Caja
- `1110` - Bancos
- `1205` - Acciones
- `1305` - Clientes
- `1435` - Mercancías no fabricadas por la empresa

### Clase 2: Pasivo
- `2205` - Proveedores Nacionales
- `2335` - Costos y Gastos por Pagar
- `2365` - Retención en la Fuente

### Clase 3: Patrimonio
- `3105` - Capital Suscrito y Pagado
- `3305` - Reservas Obligatorias
- `3605` - Utilidad del Ejercicio

### Clase 4: Ingresos
- `4135` - Comercio al por Mayor y al por Menor
- `4220` - Arrendamientos

### Clase 5: Gastos
- `5105` - Gastos de Personal
- `5135` - Servicios
- `5195` - Diversos

---

## Notas Importantes

1. **Partida Doble**: Todos los asientos deben estar balanceados (débitos = créditos)
2. **PUC Colombiano**: Los códigos deben seguir el Plan Único de Cuentas oficial
3. **Naturaleza de Cuentas**:
   - Activos y Gastos: Naturaleza DEBITO
   - Pasivos, Patrimonio e Ingresos: Naturaleza CREDITO
4. **Saldos**: Se actualizan automáticamente al registrar asientos
5. **Validaciones**: Todas las reglas de negocio se validan en el dominio

---

## Soporte

Para más información sobre el Plan Único de Cuentas de Colombia, consulte:
- Decreto 2650 de 1993
- Ley 1314 de 2009
- Normas Internacionales de Información Financiera (NIIF)
