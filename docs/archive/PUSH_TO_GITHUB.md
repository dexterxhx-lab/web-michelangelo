# 🚀 INSTRUCCIONES: Subir a GitHub

## ✅ YA HECHO (por mí):
- ✅ Git inicializado
- ✅ Commit creado (41 archivos)
- ✅ Rama main configurada
- ✅ Remote conectado a GitHub

## 🔐 FALTA: Autenticación

**Problema:** Git necesita verificar que eres tú antes de subir.

---

## 📋 OPCIÓN 1: GitHub Desktop (MÁS FÁCIL) ⭐

### Pasos:
1. Descarga GitHub Desktop: https://desktop.github.com
2. Instala y abre GitHub Desktop
3. Click: **File → Add Local Repository**
4. Selecciona: `/Users/octopus-ia/Proyectos/Octopus/Micheal agelo`
5. Click: **Publish repository**
6. Selecciona tu cuenta (dexterxhx-lab)
7. ✅ **¡LISTO!** - Se sube automáticamente

**Tiempo:** 2 minutos  
**Dificultad:** ⭐ Muy fácil

---

## 📋 OPCIÓN 2: Personal Access Token (RECOMENDADA)

### Pasos:

#### 1. Crear Token en GitHub
1. Ve a: https://github.com/settings/tokens
2. Click: **Generate new token (classic)**
3. Configura:
   ```
   Note: Michelangelo Project
   Expiration: 90 days
   
   Scopes:
   ✅ repo (completo)
   ```
4. Click: **Generate token**
5. **COPIA el token** (solo se muestra una vez)

#### 2. Configurar Git con el token
Abre Terminal y ejecuta:

```bash
cd "/Users/octopus-ia/Proyectos/Octopus/Micheal agelo"

# Cambiar a HTTPS con token
git remote set-url origin https://TU-TOKEN@github.com/dexterxhx-lab/web-michelangelo.git

# Reemplaza TU-TOKEN con el token que copiaste
# Ejemplo: https://ghp_xxxxxxxxxxxx@github.com/dexterxhx-lab/web-michelangelo.git

# Subir
git push -u origin main
```

**Tiempo:** 3 minutos  
**Dificultad:** ⭐⭐ Fácil

---

## 📋 OPCIÓN 3: SSH Key (AVANZADA)

Si prefieres SSH (más seguro a largo plazo):

```bash
# 1. Generar SSH key (si no tienes)
ssh-keygen -t ed25519 -C "dexterxhx@lab.com"
# Enter enter enter (sin password para desarrollo)

# 2. Copiar la key pública
cat ~/.ssh/id_ed25519.pub
# Copia TODO el output

# 3. Agregar en GitHub
# Ve a: https://github.com/settings/keys
# Click: New SSH key
# Pega la key
# Save

# 4. Subir
cd "/Users/octopus-ia/Proyectos/Octopus/Micheal agelo"
git push -u origin main
```

**Tiempo:** 5 minutos  
**Dificultad:** ⭐⭐⭐ Media

---

## 🎯 MI RECOMENDACIÓN

**Usa OPCIÓN 1 (GitHub Desktop)** si:
- No eres técnico
- Quieres la forma más rápida

**Usa OPCIÓN 2 (Token)** si:
- Prefieres Terminal
- Es para este proyecto solo

**Usa OPCIÓN 3 (SSH)** si:
- Trabajas con Git frecuentemente
- Quieres seguridad a largo plazo

---

## ✅ VERIFICACIÓN

Después de subir, verifica en:
https://github.com/dexterxhx-lab/web-michelangelo

Deberías ver:
- ✅ 41 archivos
- ✅ Carpetas: src, public, docs
- ✅ README.md visible
- ✅ Último commit: "🎉 Initial commit..."

---

## 💬 SI TIENES PROBLEMAS

**Error: "Permission denied"**
→ Token incorrecto o SSH key no configurada

**Error: "Repository not found"**
→ Verifica que el repo existe y es tuyo

**Error: "Authentication failed"**
→ Token expirado o mal copiado

---

## 🆘 ALTERNATIVA RÁPIDA

Si nada funciona, puedo crear un `.zip` del proyecto y lo subes manualmente:

```bash
cd "/Users/octopus-ia/Proyectos/Octopus"
zip -r michelangelo.zip "Micheal agelo" -x "*/node_modules/*"
```

Luego en GitHub:
1. Ve a: https://github.com/dexterxhx-lab/web-michelangelo
2. Click: **Add file → Upload files**
3. Arrastra el .zip
4. Commit

**Tiempo:** 2 minutos  
**Dificultad:** ⭐ Muy fácil (pero menos profesional)

---

**¿Cuál opción prefieres probar?** 🚀
