# Docker - Contabilidad Colombia Inteligente

## 🐳 Configuración Docker

Este proyecto incluye configuración completa para Docker con **respeto de los puertos existentes**:

- **Aplicación**: `3000` (puerto existente)
- **PostgreSQL**: `5432` (puerto estándar)
- **pgAdmin**: `5050` (opcional)

---

## 📁 Archivos Docker

- `Dockerfile` - Imagen optimizada para producción
- `Dockerfile.dev` - Imagen para desarrollo con hot-reload
- `docker-compose.yml` - Orquestación para producción
- `docker-compose.dev.yml` - Orquestación para desarrollo
- `.dockerignore` - Archivos excluidos del build
- `scripts/init-db.sql` - Script de inicialización de BD

---

## 🚀 Inicio Rápido

### 1. **Producción**

```bash
# Construir y levantar todos los servicios
docker-compose up -d

# Ver logs
docker-compose logs -f

# Detener
docker-compose down
```

### 2. **Desarrollo**

```bash
# Levantar con hot-reload
docker-compose -f docker-compose.dev.yml up -d

# Ver logs
docker-compose -f docker-compose.dev.yml logs -f app

# Detener
docker-compose -f docker-compose.dev.yml down
```

---

## 🌐 Acceso a Servicios

Una vez iniciado los servicios:

| Servicio | URL | Usuario | Contraseña |
|----------|-----|---------|------------|
| **API** | http://localhost:3000 | - | - |
| **Health Check** | http://localhost:3000/health | - | - |
| **PostgreSQL** | localhost:5432 | postgres | postgres |
| **pgAdmin** | http://localhost:5050 | admin@contabilidad.com | admin123 |

---

## 📋 Comandos Útiles

### **Verificar Estado**

```bash
# Ver todos los contenedores
docker-compose ps

# Ver logs específicos
docker-compose logs app
docker-compose logs postgres

# Ver recursos utilizados
docker stats
```

### **Gestión de Servicios**

```bash
# Reiniciar aplicación
docker-compose restart app

# Reconstruir imagen
docker-compose build --no-cache app

# Entrar al contenedor
docker-compose exec app sh
docker-compose exec postgres psql -U postgres -d contabilidad_colombia
```

### **Base de Datos**

```bash
# Conectar a PostgreSQL
docker-compose exec postgres psql -U postgres -d contabilidad_colombia

# Ver tablas
\dt

# Ver cuentas
SELECT * FROM cuentas ORDER BY codigo_puc;
```

---

## 🔧 Configuración de Puertos

### **Puertos Respetados**

```yaml
# docker-compose.yml
ports:
  - "3000:3000"    # Aplicación (puerto existente)
  - "5432:5432"    # PostgreSQL (puerto estándar)
  - "5050:80"      # pgAdmin (opcional)
```

### **Cambiar Puertos**

Si necesitas cambiar los puertos, modifica el archivo `docker-compose.yml`:

```yaml
services:
  app:
    ports:
      - "8080:3000"    # Acceder app en puerto 8080
  postgres:
    ports:
      - "5433:5432"    # Acceder BD en puerto 5433
```

---

## 🏗️ Arquitectura Docker

### **Multi-stage Build**

```dockerfile
# Stage 1: Builder
FROM node:18-alpine AS builder
# ... compilación

# Stage 2: Production
FROM node:18-alpine AS production
# ... runtime optimizado
```

**Ventajas:**
- ✅ Imagen final más pequeña
- ✅ Sin dependencias de desarrollo
- ✅ Mejor seguridad

### **Seguridad**

- ✅ Usuario no-root (`nodejs`)
- ✅ `dumb-init` para manejo de señales
- ✅ Health checks automáticos
- ✅ Variables de entorno configuradas

---

## 🌍 Variables de Entorno

### **Producción**

```yaml
environment:
  NODE_ENV: production
  PORT: 3000
  DB_HOST: postgres
  DB_PORT: 5432
  DB_USERNAME: postgres
  DB_PASSWORD: postgres
  DB_DATABASE: contabilidad_colombia
  JWT_SECRET: tu_secreto_muy_seguro_cambiar_en_produccion
```

### **Desarrollo**

```yaml
environment:
  NODE_ENV: development
  LOG_LEVEL: debug
  JWT_SECRET: dev_secret_key
```

---

## 🔄 Flujo de Desarrollo con Docker

### **1. Desarrollo Local con Docker**

```bash
# Iniciar con hot-reload
docker-compose -f docker-compose.dev.yml up -d

# Hacer cambios en código local
# Los cambios se reflejan automáticamente (volumen montado)

# Ver logs en tiempo real
docker-compose -f docker-compose.dev.yml logs -f app
```

### **2. Testing con Docker**

```bash
# Ejecutar tests dentro del contenedor
docker-compose exec app npm test

# Ver cobertura
docker-compose exec app npm run test:coverage
```

### **3. Producción con Docker**

```bash
# Build para producción
docker-compose build

# Desplegar
docker-compose up -d

# Verificar health check
curl http://localhost:3000/health
```

---

## 🐛 Troubleshooting

### **Problemas Comunes**

#### **1. Puerto en uso**

```bash
# Ver qué usa el puerto
netstat -tulpn | grep :3000

# Matar proceso
sudo kill -9 <PID>

# O cambiar puerto en docker-compose.yml
ports:
  - "3001:3000"
```

#### **2. Base de datos no conecta**

```bash
# Verificar estado de PostgreSQL
docker-compose logs postgres

# Reiniciar PostgreSQL
docker-compose restart postgres

# Verificar conexión
docker-compose exec postgres pg_isready -U postgres
```

#### **3. Aplicación no inicia**

```bash
# Ver logs de aplicación
docker-compose logs app

# Reconstruir imagen
docker-compose build --no-cache app

# Verificar variables de entorno
docker-compose exec app env | grep -E "(NODE_ENV|DB_|PORT)"
```

#### **4. Permisos de archivos**

```bash
# Si hay problemas de permisos
sudo chown -R $USER:$USER .

# O ejecutar con sudo
sudo docker-compose up -d
```

---

## 📊 Monitorización

### **Health Checks**

```bash
# Ver estado de health checks
docker-compose ps

# Ver health check específico
docker inspect contabilidad_app | grep -A 10 Health
```

### **Logs**

```bash
# Logs de todos los servicios
docker-compose logs

# Logs en tiempo real
docker-compose logs -f

# Logs de último minuto
docker-compose logs --since=1m
```

### **Recursos**

```bash
# Uso de recursos
docker stats

# Uso de disco
docker system df
```

---

## 🚀 Despliegue en Producción

### **1. Preparar Entorno**

```bash
# Crear archivo .env.production
cp .env.example .env.production

# Editar variables sensibles
nano .env.production
```

### **2. Desplegar**

```bash
# Usar archivo de producción
docker-compose --env-file .env.production up -d

# Verificar
curl http://localhost:3000/health
```

### **3. Backup**

```bash
# Backup de base de datos
docker-compose exec postgres pg_dump -U postgres contabilidad_colombia > backup.sql

# Restaurar
docker-compose exec -T postgres psql -U postgres contabilidad_colombia < backup.sql
```

---

## 🎯 Mejores Prácticas

### **✅ Recomendado**

- Usar `.dockerignore` para builds más rápidos
- Mantener imágenes pequeñas (multi-stage)
- Usar health checks
- No ejecutar como root
- Manejar señales con `dumb-init`
- Usar volúmenes para datos persistentes

### **❌ Evitar**

- Exponer credenciales en Dockerfile
- Usar `latest` en producción
- Ignorar health checks
- Ejecutar como root
- Montar node_modules en producción

---

## 📚 Referencias

- [Docker Compose Reference](https://docs.docker.com/compose/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [PostgreSQL Docker](https://hub.docker.com/_/postgres)

---

## 🎉 Resumen

Con Docker puedes:

✅ **Iniciar rápido**: `docker-compose up -d`  
✅ **Desarrollo con hot-reload**: `docker-compose -f docker-compose.dev.yml up -d`  
✅ **Puertos respetados**: App en `3000`, BD en `5432`  
✅ **Producción lista**: Multi-stage build, seguridad, health checks  
✅ **Escalable**: Fácil agregar réplicas y servicios  

¡Listo para usar Contabilidad Colombia Inteligente con Docker! 🐳🇨🇴
