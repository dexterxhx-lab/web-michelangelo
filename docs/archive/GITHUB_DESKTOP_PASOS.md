# 🖥️ GUÍA: Subir con GitHub Desktop

## 📥 PASO 1: Descargar GitHub Desktop

1. Ve a: **https://desktop.github.com**
2. Click: **Download for macOS**
3. Espera que descargue (60 MB aprox)
4. Abre el archivo `.dmg`
5. Arrastra GitHub Desktop a **Applications**

---

## 🔐 PASO 2: Iniciar Sesión

1. Abre **GitHub Desktop**
2. Click: **Sign in to GitHub.com**
3. Se abrirá tu navegador
4. Autoriza GitHub Desktop
5. Vuelve a la app

---

## 📁 PASO 3: Agregar el Repositorio Local

1. En GitHub Desktop, click: **File → Add Local Repository**
   
   O usa el atajo: **⌘ + O** (Command + O)

2. Click en **Choose...**

3. Navega a:
   ```
   /Users/octopus-ia/Proyectos/Octopus/Micheal agelo
   ```

4. Click: **Add Repository**

---

## 🚀 PASO 4: Publicar a GitHub

Verás una pantalla que dice:
```
📦 This repository has 1 commit
🌐 Publish repository
```

1. Click: **Publish repository**

2. En la ventana que aparece:
   ```
   Name: web-michelangelo
   Description: (opcional)
   
   ⚠️ DESMARCAR "Keep this code private" 
   (a menos que quieras repo privado)
   
   Organization: dexterxhx-lab ✅
   ```

3. Click: **Publish Repository**

4. Espera 10-30 segundos mientras sube...

---

## ✅ PASO 5: Verificar

1. Ve a tu navegador
2. Abre: **https://github.com/dexterxhx-lab/web-michelangelo**
3. Deberías ver:
   ```
   ✅ 41 files
   ✅ README.md
   ✅ Folders: src, public
   ✅ Último commit: "🎉 Initial commit..."
   ```

---

## 🎯 SI TODO SALIÓ BIEN

Verás en GitHub Desktop:
- ✅ Sincronizado (No changes)
- ✅ Último commit visible
- ✅ Branch: main

En GitHub.com:
- ✅ Repositorio completo
- ✅ Código visible
- ✅ Documentación (.md files)

---

## 🔄 PARA FUTUROS CAMBIOS

Cuando modifiques archivos:

1. GitHub Desktop detectará cambios automáticamente
2. Verás lista de archivos modificados
3. Escribe mensaje de commit (ej: "Fix: corregir bug en carrito")
4. Click: **Commit to main**
5. Click: **Push origin** (flecha hacia arriba)
6. ¡Listo! Cambios en GitHub

---

## 🆘 PROBLEMAS COMUNES

### "Repository not found"
→ Verifica que el repo existe en GitHub
→ URL correcta: https://github.com/dexterxhx-lab/web-michelangelo

### "Authentication failed"
→ Cierra sesión y vuelve a iniciar
→ Settings → Accounts → Sign Out → Sign In

### "Permission denied"
→ Verifica que eres owner/admin del repo
→ Ve a repo settings en GitHub

---

## 💡 TIPS

**Atajo rápido:**
- `⌘ + ⇧ + G` en Finder → Pega la ruta completa → Enter

**Ver en GitHub rápido:**
- En GitHub Desktop: **Repository → View on GitHub**

**Pull antes de push:**
- Siempre sincroniza antes de trabajar
- **Fetch origin** → **Pull** → Haz cambios → **Push**

---

## 🎉 SIGUIENTE PASO

Una vez subido, puedes:

1. **Configurar GitHub Actions** (CI/CD)
2. **Habilitar GitHub Pages** (demo gratuita)
3. **Agregar colaboradores**
4. **Crear issues/milestones**
5. **Deploy a Vercel** (un click desde GitHub)

---

**¿Necesitas ayuda con algún paso?** 🚀

**O avísame cuando esté subido para verificar juntos!** ✅
