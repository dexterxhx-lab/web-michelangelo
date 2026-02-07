# 🚀 GUÍA DE DESPLIEGUE - Michelangelo's

## 📊 Análisis de Recursos VPS

### Tu VPS:
```
✅ 1 vCPU núcleo
✅ 4 GB RAM
✅ 50 GB NVMe
✅ 4 TB ancho de banda
```

### Requisitos de Next.js:
```
Mínimo:
  • 512 MB RAM
  • 1 vCPU
  • 10 GB disco
  
Recomendado (tu caso):
  • 2-4 GB RAM ✅ (Tienes 4 GB)
  • 1-2 vCPU ✅ (Tienes 1)
  • 20 GB disco ✅ (Tienes 50 GB)
```

**Veredicto:** ✅ **MÁS QUE SUFICIENTE**

---

## 📈 Capacidad Estimada

### Con tu VPS puedes manejar:

```
Usuarios concurrentes: 500-1,000
Páginas vistas/mes: 50,000-100,000
Pedidos/día: 200-500
Ancho de banda/mes: ~100-200 GB (tienes 4 TB!)
```

**Para un restaurante local:** ⭐⭐⭐⭐⭐ PERFECTO

---

## 🏗️ Arquitectura Recomendada

### Opción 1: Next.js Standalone (Recomendada)
```
VPS Ubuntu 22.04
├── Node.js 18+ LTS
├── PM2 (Process Manager)
├── Nginx (Reverse Proxy)
├── SSL con Let's Encrypt
└── Next.js en modo producción
```

**Ventajas:**
- ✅ Full control
- ✅ Costo bajo ($5-10/mes)
- ✅ Rendimiento excelente
- ✅ Fácil de mantener

---

## 🔧 Instalación Paso a Paso

### 1. Preparar el VPS

```bash
# Conectar por SSH
ssh root@tu-servidor-ip

# Actualizar sistema
apt update && apt upgrade -y

# Instalar Node.js 18 LTS
curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
apt install -y nodejs

# Instalar PM2 (mantiene la app corriendo)
npm install -g pm2

# Instalar Nginx
apt install -y nginx

# Instalar Certbot (SSL gratis)
apt install -y certbot python3-certbot-nginx
```

---

### 2. Subir el Proyecto

```bash
# Opción A: Desde Git
cd /var/www
git clone https://github.com/tu-usuario/michelangelo.git
cd michelangelo

# Opción B: Subir por SCP/SFTP
# Desde tu computadora:
scp -r "Micheal agelo" root@tu-ip:/var/www/michelangelo
```

---

### 3. Compilar Next.js

```bash
cd /var/www/michelangelo

# Instalar dependencias
npm install --production

# Compilar para producción
npm run build

# Resultado: carpeta .next/ con app optimizada
```

---

### 4. Configurar PM2

```bash
# Crear archivo ecosystem
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'michelangelo',
    script: 'npm',
    args: 'start',
    cwd: '/var/www/michelangelo',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    }
  }]
}
EOF

# Iniciar aplicación
pm2 start ecosystem.config.js

# Configurar PM2 para iniciar con el sistema
pm2 startup
pm2 save
```

---

### 5. Configurar Nginx

```bash
# Crear configuración
nano /etc/nginx/sites-available/michelangelo

# Pegar esta configuración:
```

```nginx
server {
    listen 80;
    server_name michelangeloctg.com www.michelangeloctg.com;

    # Logs
    access_log /var/log/nginx/michelangelo-access.log;
    error_log /var/log/nginx/michelangelo-error.log;

    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
    gzip_min_length 1000;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Cache static files
    location /_next/static/ {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 60m;
        add_header Cache-Control "public, immutable";
    }

    # Cache images
    location /images/ {
        proxy_pass http://localhost:3000;
        proxy_cache_valid 7d;
        add_header Cache-Control "public, immutable";
    }
}
```

```bash
# Activar sitio
ln -s /etc/nginx/sites-available/michelangelo /etc/nginx/sites-enabled/

# Verificar configuración
nginx -t

# Reiniciar Nginx
systemctl restart nginx
```

---

### 6. Instalar SSL (HTTPS Gratis)

```bash
# Obtener certificado Let's Encrypt
certbot --nginx -d michelangeloctg.com -d www.michelangeloctg.com

# Seguir instrucciones (automático)
# Certbot configurará HTTPS automáticamente

# Renovación automática (ya configurada)
systemctl status certbot.timer
```

---

## 🎯 Optimizaciones de Rendimiento

### En Next.js:

**1. Image Optimization**
```javascript
// next.config.js
module.exports = {
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96],
  },
}
```

**2. Compression**
```bash
npm install compression
```

**3. Caching Headers**
Ya configurado en Nginx ↑

---

### Monitoreo de recursos:

```bash
# Ver uso de CPU/RAM en tiempo real
htop

# Ver logs de PM2
pm2 logs michelangelo

# Ver logs de Nginx
tail -f /var/log/nginx/michelangelo-access.log

# Monitorear PM2
pm2 monit
```

---

## 📊 Benchmarks Esperados

Con tu VPS (1 vCPU, 4GB RAM):

```
Respuesta promedio: 50-200ms
Usuarios concurrentes: 500-1,000
Uptime esperado: 99.9%
Uso RAM típico: 300-800 MB
Uso CPU típico: 10-30%
```

**Para 10,000 visitas/mes:** 😎 Sin problemas  
**Para 100,000 visitas/mes:** 👍 Manejable  
**Para 1,000,000 visitas/mes:** 🤔 Necesitarías escalar

---

## 🔥 Plan de Contingencia

### Si el tráfico crece mucho:

**Paso 1: Optimizar (gratis)**
```bash
# Habilitar cache de Next.js
# Reducir tamaño de imágenes
# Activar CDN (Cloudflare gratis)
```

**Paso 2: Escalar Vertical ($)**
```
Upgrade a:
  • 2 vCPU
  • 8 GB RAM
Costo: +$10-15/mes
```

**Paso 3: Escalar Horizontal ($$)**
```
• Load balancer
• Múltiples servidores
• CDN premium
```

---

## 🛡️ Seguridad Básica

```bash
# Firewall (UFW)
ufw allow 22/tcp    # SSH
ufw allow 80/tcp    # HTTP
ufw allow 443/tcp   # HTTPS
ufw enable

# Fail2ban (protección contra ataques)
apt install fail2ban
systemctl enable fail2ban

# Actualizaciones automáticas de seguridad
apt install unattended-upgrades
dpkg-reconfigure -plow unattended-upgrades
```

---

## 🚀 Comandos Útiles

```bash
# Reiniciar aplicación
pm2 restart michelangelo

# Ver status
pm2 status

# Ver logs en tiempo real
pm2 logs michelangelo --lines 100

# Reiniciar Nginx
systemctl restart nginx

# Verificar uso de disco
df -h

# Verificar uso de RAM
free -h

# Ver procesos
pm2 monit
```

---

## 💰 Costo Estimado

### Hosting en VPS:
```
Servidor (1 vCPU, 4GB): $5-10/mes
Dominio (.com): $12/año
SSL Certificate: GRATIS (Let's Encrypt)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Total: ~$7-12/mes
```

### Alternativas (comparación):

| Opción | Costo/mes | Rendimiento |
|--------|-----------|-------------|
| VPS (tu caso) | $7-12 | ⭐⭐⭐⭐⭐ |
| Vercel (Free) | $0 | ⭐⭐⭐⭐ |
| Vercel Pro | $20 | ⭐⭐⭐⭐⭐ |
| AWS Lightsail | $5 | ⭐⭐⭐⭐ |
| DigitalOcean | $6 | ⭐⭐⭐⭐⭐ |

**Tu VPS es la mejor opción calidad/precio** ✅

---

## 📌 Checklist de Despliegue

- [ ] VPS configurado (Ubuntu 22.04)
- [ ] Node.js 18+ instalado
- [ ] Proyecto subido al servidor
- [ ] `npm install` completado
- [ ] `npm run build` exitoso
- [ ] PM2 configurado y corriendo
- [ ] Nginx configurado como proxy
- [ ] SSL instalado (HTTPS)
- [ ] Firewall activado (UFW)
- [ ] DNS apuntando al servidor
- [ ] Backup configurado
- [ ] Monitoreo activo

---

## 🎉 Resultado Final

Tu sitio estará en:
```
https://michelangeloctg.com
```

Con:
- ✅ HTTPS (candado verde)
- ✅ Carga < 2 segundos
- ✅ 99.9% uptime
- ✅ Capacidad para miles de pedidos/mes
- ✅ Costo ~$10/mes

---

## 🆘 Troubleshooting

### Problema: Sitio no carga
```bash
# Verificar PM2
pm2 status
pm2 logs michelangelo

# Verificar Nginx
systemctl status nginx
nginx -t

# Verificar puerto
netstat -tulpn | grep 3000
```

### Problema: Lento
```bash
# Verificar recursos
htop
pm2 monit

# Limpiar cache
pm2 restart michelangelo
```

### Problema: Error 502
```bash
# PM2 no está corriendo
pm2 start ecosystem.config.js

# Verificar logs
pm2 logs
```

---

**¿Quieres que te ayude a configurar el VPS ahora?** 🚀

O prefieres:
1. 🤖 Implementar el Bot IA primero
2. 🖼️ Agregar imágenes placeholder
3. 🚀 Ir directo al deployment

**¿Qué hacemos, Dexter?**
