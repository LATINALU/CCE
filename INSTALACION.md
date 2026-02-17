# Guía de Instalación - Contabilidad Colombia Inteligente

## Requisitos Previos

### Software Necesario

1. **Node.js** (v18 o superior)
   - Descargar desde: https://nodejs.org/
   - Verificar instalación: `node --version`

2. **PostgreSQL** (v14 o superior)
   - Descargar desde: https://www.postgresql.org/download/
   - Verificar instalación: `psql --version`

3. **Git** (opcional, para clonar el repositorio)
   - Descargar desde: https://git-scm.com/

### Conocimientos Recomendados

- TypeScript básico
- Conceptos de contabilidad
- Plan Único de Cuentas (PUC) de Colombia
- API REST

---

## Instalación Paso a Paso

### 1. Obtener el Código

```bash
# Si tienes Git instalado
git clone <repository-url>
cd CCE

# O simplemente navega a la carpeta del proyecto
cd c:\Users\TheosKek\Desktop\CCE
```

### 2. Instalar Dependencias

```bash
npm install
```

Este comando instalará todas las dependencias necesarias definidas en `package.json`.

### 3. Configurar Base de Datos

#### Crear Base de Datos en PostgreSQL

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE contabilidad_colombia;

# Crear usuario (opcional)
CREATE USER contabilidad_user WITH PASSWORD 'tu_password_seguro';

# Otorgar permisos
GRANT ALL PRIVILEGES ON DATABASE contabilidad_colombia TO contabilidad_user;

# Salir
\q
```

### 4. Configurar Variables de Entorno

Crear archivo `.env` en la raíz del proyecto:

```bash
# Copiar el archivo de ejemplo
cp .env.example .env
```

Editar `.env` con tus configuraciones:

```env
NODE_ENV=development
PORT=3000

# Configuración de Base de Datos
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=tu_password
DB_DATABASE=contabilidad_colombia

# Seguridad
JWT_SECRET=tu_secreto_muy_seguro_cambiar_en_produccion
JWT_EXPIRATION=24h

# Logs
LOG_LEVEL=info
```

**⚠️ IMPORTANTE**: Nunca compartas tu archivo `.env` ni lo subas a repositorios públicos.

### 5. Compilar el Proyecto

```bash
npm run build
```

Este comando compila TypeScript a JavaScript en la carpeta `dist/`.

---

## Ejecutar la Aplicación

### Modo Desarrollo (con hot-reload)

```bash
npm run dev
```

La aplicación se iniciará en `http://localhost:3000` y se recargará automáticamente al hacer cambios.

### Modo Producción

```bash
# Compilar
npm run build

# Ejecutar
npm start
```

### Verificar que Funciona

Abrir en el navegador o usar curl:

```bash
curl http://localhost:3000/health
```

Deberías ver:

```json
{
  "success": true,
  "message": "Contabilidad Colombia Inteligente API",
  "version": "1.0.0",
  "timestamp": "2024-01-21T10:00:00.000Z"
}
```

---

## Configuración de la Base de Datos

### Sincronización Automática (Desarrollo)

En modo desarrollo, TypeORM sincronizará automáticamente el esquema de la base de datos.

**⚠️ ADVERTENCIA**: Esto puede eliminar datos. Solo usar en desarrollo.

### Migraciones (Producción)

Para producción, usar migraciones:

```bash
# Generar migración
npm run migration:generate -- -n NombreMigracion

# Ejecutar migraciones
npm run migration:run

# Revertir última migración
npm run migration:revert
```

---

## Pruebas

### Ejecutar Tests

```bash
# Todos los tests
npm test

# Tests en modo watch
npm run test:watch

# Cobertura de tests
npm run test:coverage
```

### Linting y Formato

```bash
# Verificar código
npm run lint

# Formatear código
npm run format
```

---

## Estructura de Datos Inicial

### Crear Cuentas del PUC

Una vez la aplicación esté corriendo, crear las cuentas básicas:

```bash
# Caja (Activo)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{"codigoPUC":"1105","nombre":"Caja","naturaleza":"DEBITO"}'

# Bancos (Activo)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{"codigoPUC":"1110","nombre":"Bancos","naturaleza":"DEBITO"}'

# Capital (Patrimonio)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{"codigoPUC":"3105","nombre":"Capital Suscrito y Pagado","naturaleza":"CREDITO"}'

# Proveedores (Pasivo)
curl -X POST http://localhost:3000/api/cuentas \
  -H "Content-Type: application/json" \
  -d '{"codigoPUC":"2205","nombre":"Proveedores Nacionales","naturaleza":"CREDITO"}'
```

---

## Solución de Problemas

### Error: "Cannot connect to database"

**Solución:**
1. Verificar que PostgreSQL esté corriendo
2. Verificar credenciales en `.env`
3. Verificar que la base de datos exista

```bash
# Verificar servicio PostgreSQL
# Windows
net start postgresql-x64-14

# Linux/Mac
sudo systemctl status postgresql
```

### Error: "Port 3000 is already in use"

**Solución:**
Cambiar el puerto en `.env`:

```env
PORT=3001
```

### Error: "Module not found"

**Solución:**
Reinstalar dependencias:

```bash
rm -rf node_modules
rm package-lock.json
npm install
```

### Error de TypeScript

**Solución:**
Limpiar y recompilar:

```bash
npm run build
```

---

## Configuración para Producción

### 1. Variables de Entorno

```env
NODE_ENV=production
PORT=3000
DB_HOST=tu_servidor_bd
DB_USERNAME=usuario_produccion
DB_PASSWORD=password_muy_seguro
JWT_SECRET=secreto_aleatorio_muy_largo
```

### 2. Desactivar Sincronización Automática

En `src/03-infrastructure/config/database.config.ts`:

```typescript
synchronize: false, // Siempre false en producción
logging: false,     // Desactivar logs SQL
```

### 3. Usar Migraciones

```bash
npm run migration:run
```

### 4. Configurar Reverse Proxy (Nginx)

```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 5. Usar PM2 para Gestión de Procesos

```bash
# Instalar PM2
npm install -g pm2

# Iniciar aplicación
pm2 start dist/03-infrastructure/delivery/api-rest/server.js --name contabilidad-colombia

# Ver logs
pm2 logs contabilidad-colombia

# Reiniciar
pm2 restart contabilidad-colombia

# Configurar inicio automático
pm2 startup
pm2 save
```

---

## Recursos Adicionales

- **Documentación de API**: Ver `API.md`
- **Arquitectura**: Ver `ARQUITECTURA.md`
- **README**: Ver `README.md`

---

## Soporte

Para problemas o preguntas:
1. Revisar esta guía de instalación
2. Consultar la documentación de arquitectura
3. Verificar los logs de la aplicación
4. Revisar los logs de PostgreSQL

---

## Checklist de Instalación

- [ ] Node.js instalado (v18+)
- [ ] PostgreSQL instalado (v14+)
- [ ] Dependencias instaladas (`npm install`)
- [ ] Base de datos creada
- [ ] Archivo `.env` configurado
- [ ] Proyecto compilado (`npm run build`)
- [ ] Aplicación corriendo (`npm run dev`)
- [ ] Health check funcionando
- [ ] Cuentas básicas creadas
- [ ] Tests pasando (`npm test`)

¡Listo! Tu aplicación de contabilidad está funcionando. 🎉
