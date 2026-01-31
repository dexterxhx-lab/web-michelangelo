# 🚀 GUÍA: Subir Proyecto a GitHub

## ✅ PASO A PASO

### 1️⃣ **Crear Repositorio en GitHub** (EN TU NAVEGADOR)

1. Ve a: https://github.com/new
2. Completa:
   ```
   Repository name: michelangelo-restaurant
   Description: Sitio web profesional para Michelangelo's pizzería en Cartagena
   Visibility: ✅ Private (recomendado) o Public
   
   ❌ NO marcar:
   - Add a README file
   - Add .gitignore
   - Choose a license
   
   (Ya tenemos todo eso)
   ```
3. Click: **"Create repository"**
4. **COPIA LA URL** que aparece (algo como):
   ```
   https://github.com/TU-USUARIO/michelangelo-restaurant.git
   ```

---

### 2️⃣ **Inicializar Git Local** (EN TU TERMINAL)

```bash
# Navegar al proyecto
cd "/Users/octopus-ia/Proyectos/Octopus/Micheal agelo"

# Inicializar Git
git init

# Configurar tu identidad (si no lo has hecho antes)
git config user.name "Tu Nombre"
git config user.email "tu-email@ejemplo.com"

# Ver estado
git status
```

---

### 3️⃣ **Hacer Commit Inicial**

```bash
# Agregar todos los archivos
git add .

# Ver qué se va a subir
git status

# Hacer commit
git commit -m "🎉 Initial commit: Michelangelo's Restaurant Website

- ✅ Next.js 14 + TypeScript
- ✅ Sistema multi-idioma (ES/EN)
- ✅ Carrito de compras completo
- ✅ Bot IA Asesor de ventas
- ✅ 40+ productos organizados
- ✅ Integración WhatsApp
- ✅ Responsive design
- ✅ Animaciones Framer Motion"
```

---

### 4️⃣ **Conectar con GitHub**

```bash
# Conectar con el repositorio remoto
# Reemplaza con TU URL de GitHub
git remote add origin https://github.com/TU-USUARIO/michelangelo-restaurant.git

# Verificar conexión
git remote -v
```

---

### 5️⃣ **Subir el Código**

```bash
# Renombrar rama a 'main' (si es necesario)
git branch -M main

# Subir todo a GitHub
git push -u origin main
```

**Si pide autenticación:**
- Usuario: tu-usuario-github
- Password: **Personal Access Token** (NO tu contraseña normal)

---

### 📌 **Crear Personal Access Token** (si es necesario)

1. Ve a: https://github.com/settings/tokens
2. Click: **"Generate new token"** → **"Generate new token (classic)"**
3. Configura:
   ```
   Note: Michelangelo Project
   Expiration: 90 days (o lo que prefieras)
   
   Scopes:
   ✅ repo (completo)
   ✅ workflow
   ```
4. Click: **"Generate token"**
5. **COPIA Y GUARDA** el token (solo se muestra una vez)
6. Úsalo como password cuando hagas `git push`

---

## 🎯 COMANDOS RESUMIDOS

```bash
# 1. Ir al proyecto
cd "/Users/octopus-ia/Proyectos/Octopus/Micheal agelo"

# 2. Inicializar Git
git init
git config user.name "Tu Nombre"
git config user.email "tu-email@ejemplo.com"

# 3. Commit inicial
git add .
git commit -m "🎉 Initial commit: Michelangelo's Restaurant"

# 4. Conectar con GitHub (REEMPLAZA LA URL)
git remote add origin https://github.com/TU-USUARIO/michelangelo-restaurant.git

# 5. Subir
git branch -M main
git push -u origin main
```

---

## 📝 **LO QUE NECESITO DE TI:**

1. ✅ **Crear el repositorio en GitHub**
   - Ve a: https://github.com/new
   - Nombre: `michelangelo-restaurant`
   - Private o Public (tú decides)
   - NO marcar nada adicional

2. ✅ **Dame la URL del repositorio**
   - Será algo como: `https://github.com/octopus-ia/michelangelo-restaurant.git`
   - La copias de la página de GitHub después de crear el repo

3. ✅ **Tu nombre y email para Git** (opcional)
   - Si no los has configurado antes
   - Ejemplo: "Octopus Dev" / "dev@octopus.com"

---

## 🚀 DESPUÉS DE SUBIR

Tu repositorio tendrá:
```
📁 michelangelo-restaurant/
├── 📄 README.md (descripción del proyecto)
├── 📄 AGENTS.md (guía para developers)
├── 📄 DEPLOYMENT.md (cómo deployar)
├── 📄 ESTRATEGIA_VENTAS.md (estrategia)
├── 📁 src/ (todo el código)
├── 📁 public/ (imágenes)
└── 📄 package.json (dependencias)
```

---

## 🔧 COMANDOS FUTUROS ÚTILES

```bash
# Ver estado
git status

# Agregar cambios nuevos
git add .
git commit -m "Descripción del cambio"
git push

# Crear rama nueva
git checkout -b feature/nueva-funcionalidad

# Ver historial
git log --oneline

# Descargar cambios
git pull
```

---

## ✅ CHECKLIST

- [ ] Repositorio creado en GitHub
- [ ] URL del repositorio copiada
- [ ] Git configurado localmente
- [ ] Commit inicial hecho
- [ ] Código subido a GitHub
- [ ] Verificado en github.com

---

**¿Listo? Dame la URL de tu repositorio de GitHub y te ayudo con los comandos específicos!** 🚀
