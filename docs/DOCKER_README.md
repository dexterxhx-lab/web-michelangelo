# 🐳 DOCKER DEPLOYMENT - Michelangelo's

## 📦 Archivos Docker Incluidos

```
├── Dockerfile          # Multi-stage optimizado
├── docker-compose.yml  # Orquestación del servicio
├── .dockerignore      # Archivos excluidos
└── DOCKER_README.md   # Esta guía
```

---

## 🚀 INICIO RÁPIDO

### Opción 1: Docker Compose (Recomendada)

```bash
# Navegar al proyecto
cd "/Users/octopus-ia/Proyectos/Octopus/Micheal agelo"

# Construir y levantar
docker-compose up -d

# Ver logs
docker-compose logs -f

# Abrir en navegador
open http://localhost:8080
```

### Opción 2: Docker directo

```bash
# Build de la imagen
docker build -t michelangelo-web .

# Ejecutar contenedor
docker run -d \
  --name michelangelo \
  -p 8080:3000 \
  --restart unless-stopped \
  michelangelo-web

# Ver logs
docker logs -f michelangelo
```

---

## 🎯 PUERTOS

```
Puerto externo:  8080  ← Accedes aquí
Puerto interno:  3000  ← Next.js corre aquí
```

**URL local:** http://localhost:8080

---

## 📊 COMANDOS ÚTILES

### Ver estado
```bash
docker-compose ps
```

### Ver logs en tiempo real
```bash
docker-compose logs -f web
```

### Detener servicios
```bash
docker-compose down
```

### Reconstruir después de cambios
```bash
docker-compose up -d --build
```

### Ver uso de recursos
```bash
docker stats michelangelo-web
```

### Entrar al contenedor (debug)
```bash
docker-compose exec web sh
```

---

## 🔧 CONFIGURACIÓN AVANZADA

### Variables de entorno

Crea un archivo `.env` en la raíz:

```env
# .env
NODE_ENV=production
PORT=3000
NEXT_TELEMETRY_DISABLED=1

# Opcional: API Keys
NEXT_PUBLIC_API_URL=https://api.example.com
```

Luego en `docker-compose.yml`:

```yaml
services:
  web:
    env_file:
      - .env
```

### Cambiar puerto externo

En `docker-compose.yml`:

```yaml
ports:
  - "3001:3000"  # Ahora en puerto 3001
```

---

## 🐳 ARQUITECTURA DE LA IMAGEN

### Multi-stage Build:

```
┌─────────────────────────────────────┐
│ STAGE 1: Dependencies               │
│ - Node 18 Alpine                    │
│ - Instala node_modules              │
│ - Solo dependencies de producción   │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│ STAGE 2: Builder                    │
│ - Copia dependencias                │
│ - Ejecuta npm run build             │
│ - Genera .next/ optimizado          │
└─────────────────────────────────────┘
              ↓
┌─────────────────────────────────────┐
│ STAGE 3: Runner (Imagen final)      │
│ - Solo archivos necesarios          │
│ - Usuario no-root (seguridad)       │
│ - Health check integrado            │
│ - Tamaño: ~150MB                    │
└─────────────────────────────────────┘
```

### Ventajas:

- ✅ Imagen final ligera (~150MB vs 1GB+)
- ✅ Build cacheable (rápido en rebuilds)
- ✅ Seguro (no-root user)
- ✅ Health checks automáticos
- ✅ Logs estructurados

---

## 🚀 DEPLOYMENT EN VPS

### 1. Clonar repositorio en VPS

```bash
ssh user@tu-vps

cd /var/www
git clone https://github.com/dexterxhx-lab/web-michelangelo.git
cd web-michelangelo
```

### 2. Levantar con Docker Compose

```bash
docker-compose up -d
```

### 3. Configurar Nginx como reverse proxy

```nginx
# /etc/nginx/sites-available/michelangelo
server {
    listen 80;
    server_name michelangeloctg.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
# Activar sitio
sudo ln -s /etc/nginx/sites-available/michelangelo /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# SSL
sudo certbot --nginx -d michelangeloctg.com
```

---

## 🔄 CI/CD con GitHub Actions

Crea `.github/workflows/docker-deploy.yml`:

```yaml
name: Docker Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to VPS
        uses: appleboy/ssh-action@master
        with:
          host: ${{ secrets.VPS_HOST }}
          username: ${{ secrets.VPS_USER }}
          key: ${{ secrets.VPS_SSH_KEY }}
          script: |
            cd /var/www/web-michelangelo
            git pull
            docker-compose up -d --build
```

---

## 📈 MONITOREO

### Ver logs específicos

```bash
# Solo errores
docker-compose logs web | grep ERROR

# Últimas 100 líneas
docker-compose logs --tail=100 web

# Desde timestamp
docker-compose logs --since 2024-01-01T00:00:00 web
```

### Health check manual

```bash
curl http://localhost:8080/api/health
```

### Métricas de recursos

```bash
docker stats michelangelo-web
```

---

## 🆘 TROUBLESHOOTING

### Puerto 8080 ya está en uso

```bash
# Ver qué usa el puerto
lsof -i :8080

# Cambiar puerto en docker-compose.yml
ports:
  - "8081:3000"
```

### Imagen no se construye

```bash
# Limpiar cache de Docker
docker system prune -a

# Build sin cache
docker-compose build --no-cache
```

### Contenedor se reinicia constantemente

```bash
# Ver logs del crash
docker-compose logs web

# Verificar health check
docker inspect michelangelo-web | grep Health
```

### Out of memory

```bash
# Aumentar límite en docker-compose.yml
deploy:
  resources:
    limits:
      memory: 2G
```

---

## 🔐 SEGURIDAD

### Buenas prácticas implementadas:

- ✅ Usuario no-root
- ✅ Multi-stage build (no expone código fuente)
- ✅ .dockerignore completo
- ✅ Health checks
- ✅ Logs limitados (no llenan disco)
- ✅ Recursos limitados (no consume todo)

### Recomendaciones adicionales:

```bash
# 1. Escanear vulnerabilidades
docker scan michelangelo-web

# 2. Actualizar base image regularmente
docker pull node:18-alpine
docker-compose build --no-cache

# 3. No incluir secretos en imagen
# Usar variables de entorno o Docker secrets
```

---

## 📊 PERFORMANCE

### Tamaño de imagen:

```
Total layers:        ~150MB
node:18-alpine:      ~110MB
App + dependencies:  ~40MB
```

### Tiempo de build:

```
Primera vez:         3-5 minutos
Con cache:           30-60 segundos
```

### Recursos en runtime:

```
CPU:     10-30% (bajo carga normal)
RAM:     300-800MB
Disco:   150MB imagen + logs
```

---

## 🎯 PRÓXIMOS PASOS

1. **Probar localmente:**
   ```bash
   docker-compose up
   # Abrir: http://localhost:8080
   ```

2. **Deploy a VPS:**
   - Seguir sección "Deployment en VPS"

3. **Configurar CI/CD:**
   - Implementar GitHub Actions

4. **Monitoreo:**
   - Configurar alertas
   - Logs centralizados

---

## 📚 RECURSOS

- [Next.js Docker docs](https://nextjs.org/docs/deployment#docker-image)
- [Docker best practices](https://docs.docker.com/develop/dev-best-practices/)
- [Docker Compose docs](https://docs.docker.com/compose/)

---

**Documentación creada:** 2026-01-30  
**Versión Docker:** 24.0+  
**Versión Compose:** 2.0+  
**Node version:** 18-alpine
