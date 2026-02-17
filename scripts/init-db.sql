-- Script de inicialización para la base de datos PostgreSQL
-- Contabilidad Colombia Inteligente

-- Extensiones necesarias
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Configuración de codificación
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;

-- Crear esquema si no existe
CREATE SCHEMA IF NOT EXISTS contabilidad;
SET search_path TO contabilidad, public;

-- Tabla de cuentas contables
CREATE TABLE IF NOT EXISTS cuentas (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    codigo_puc VARCHAR(8) UNIQUE NOT NULL,
    nombre VARCHAR(200) NOT NULL,
    naturaleza VARCHAR(20) NOT NULL CHECK (naturaleza IN ('DEBITO', 'CREDITO')),
    saldo DECIMAL(15,2) DEFAULT 0.00 CHECK (saldo >= 0),
    activa BOOLEAN DEFAULT true,
    creada_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    actualizada_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de asientos contables
CREATE TABLE IF NOT EXISTS asientos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    descripcion VARCHAR(500) NOT NULL,
    fecha DATE NOT NULL,
    creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de movimientos
CREATE TABLE IF NOT EXISTS movimientos (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    asiento_id UUID NOT NULL REFERENCES asientos(id) ON DELETE CASCADE,
    cuenta_id UUID NOT NULL REFERENCES cuentas(id),
    tipo VARCHAR(20) NOT NULL CHECK (tipo IN ('DEBITO', 'CREDITO')),
    monto DECIMAL(15,2) NOT NULL CHECK (monto > 0)
);

-- Índices para mejorar rendimiento
CREATE INDEX IF NOT EXISTS idx_cuentas_codigo_puc ON cuentas(codigo_puc);
CREATE INDEX IF NOT EXISTS idx_cuentas_activas ON cuentas(activa);
CREATE INDEX IF NOT EXISTS idx_asientos_fecha ON asientos(fecha);
CREATE INDEX IF NOT EXISTS idx_movimientos_asiento ON movimientos(asiento_id);
CREATE INDEX IF NOT EXISTS idx_movimientos_cuenta ON movimientos(cuenta_id);

-- Trigger para actualizar timestamp de actualización
CREATE OR REPLACE FUNCTION actualizar_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.actualizada_en = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER trigger_actualizar_cuentas
    BEFORE UPDATE ON cuentas
    FOR EACH ROW
    EXECUTE FUNCTION actualizar_timestamp();

-- Insertar cuentas básicas del PUC colombiano
INSERT INTO cuentas (codigo_puc, nombre, naturaleza) VALUES
-- Activos
('1105', 'Caja', 'DEBITO'),
('1110', 'Bancos', 'DEBITO'),
('1205', 'Acciones', 'DEBITO'),
('1305', 'Clientes', 'DEBITO'),
('1435', 'Mercancías no fabricadas por la empresa', 'DEBITO'),

-- Pasivos
('2205', 'Proveedores Nacionales', 'CREDITO'),
('2335', 'Costos y Gastos por Pagar', 'CREDITO'),
('2365', 'Retención en la Fuente', 'CREDITO'),

-- Patrimonio
('3105', 'Capital Suscrito y Pagado', 'CREDITO'),
('3305', 'Reservas Obligatorias', 'CREDITO'),
('3605', 'Utilidad del Ejercicio', 'CREDITO'),

-- Ingresos
('4135', 'Comercio al por Mayor y al por Menor', 'CREDITO'),
('4220', 'Arrendamientos', 'CREDITO'),

-- Gastos
('5105', 'Gastos de Personal', 'DEBITO'),
('5135', 'Servicios', 'DEBITO'),
('5195', 'Diversos', 'DEBITO')
ON CONFLICT (codigo_puc) DO NOTHING;

-- Asiento de apertura de ejemplo (opcional)
-- INSERT INTO asientos (descripcion, fecha) VALUES
-- ('Asiento de apertura - Aporte inicial de capital', CURRENT_DATE)
-- RETURNING id;

-- Comentarios de las tablas
COMMENT ON TABLE cuentas IS 'Cuentas contables según Plan Único de Cuentas de Colombia';
COMMENT ON TABLE asientos IS 'Asientos contables con partida doble';
COMMENT ON TABLE movimientos IS 'Movimientos individuales de cada asiento';

-- Mensaje de éxito
DO $$
BEGIN
    RAISE NOTICE 'Base de datos inicializada exitosamente';
    RAISE NOTICE 'Cuentas básicas del PUC colombiano creadas';
    RAISE NOTICE 'Listo para usar Contabilidad Colombia Inteligente';
END $$;
