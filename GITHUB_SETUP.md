# 🚀 Guía de Configuración de GitHub

Esta guía te ayudará a conectar tu proyecto local con GitHub y realizar commits automáticos.

---

## 📋 Pasos para Conectar con GitHub

### 1. Configurar tu identidad en Git (Solo primera vez)

```bash
# Configura tu nombre (reemplaza con tu nombre)
git config --global user.name "Tu Nombre"

# Configura tu email (usa el mismo email de tu cuenta de GitHub)
git config --global user.email "tu-email@ejemplo.com"

# Verifica la configuración
git config --global --list
```

### 2. Crear un repositorio en GitHub

**Opción A: Desde la web de GitHub**

1. Ve a https://github.com
2. Haz clic en el botón **"+"** en la esquina superior derecha
3. Selecciona **"New repository"**
4. Completa los datos:
   - **Repository name**: `dashboard-analytics` (o el nombre que prefieras)
   - **Description**: "Dashboard interactivo de analytics con React, TypeScript y Recharts"
   - **Public** o **Private**: según tu preferencia
   - ⚠️ **NO marques** "Initialize this repository with a README" (ya tienes archivos)
5. Haz clic en **"Create repository"**

**Opción B: Usando GitHub CLI (si lo tienes instalado)**

```bash
gh repo create dashboard-analytics --public --source=. --remote=origin
```

### 3. Conectar tu repositorio local con GitHub

Después de crear el repo en GitHub, copia la URL que te proporciona y ejecuta:

```bash
# Agrega el repositorio remoto (reemplaza con tu URL)
git remote add origin https://github.com/TU-USUARIO/dashboard-analytics.git

# Verifica que se agregó correctamente
git remote -v
```

### 4. Hacer el primer push

```bash
# Cambiar la rama principal a 'main' (recomendado)
git branch -M main

# Push inicial (esto subirá todos los archivos)
git push -u origin main
```

Si te pide autenticación:
- **HTTPS**: Necesitarás un Personal Access Token (ver abajo)
- **SSH**: Necesitarás configurar una clave SSH (ver abajo)

---

## 🔐 Autenticación en GitHub

### Opción 1: Personal Access Token (PAT) - Recomendado

1. Ve a GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Genera un nuevo token con los permisos: `repo`, `workflow`
3. Copia el token (solo se muestra una vez)
4. Cuando Git pida contraseña, pega el token

**Guardar credenciales para no escribirlas cada vez:**

```bash
# Windows
git config --global credential.helper wincred

# Mac
git config --global credential.helper osxkeychain

# Linux
git config --global credential.helper store
```

### Opción 2: SSH (Más seguro)

1. Genera una clave SSH:
```bash
ssh-keygen -t ed25519 -C "tu-email@ejemplo.com"
```

2. Agrega la clave al ssh-agent:
```bash
# Windows PowerShell
Get-Service -Name ssh-agent | Set-Service -StartupType Manual
Start-Service ssh-agent
ssh-add ~/.ssh/id_ed25519
```

3. Copia la clave pública:
```bash
cat ~/.ssh/id_ed25519.pub
```

4. Agrégala en GitHub:
   - Ve a Settings → SSH and GPG keys → New SSH key
   - Pega la clave pública

5. Cambia la URL del remoto a SSH:
```bash
git remote set-url origin git@github.com:TU-USUARIO/dashboard-analytics.git
```

---

## 🔄 Comandos Básicos de Git

### Verificar cambios

```bash
# Ver archivos modificados
git status

# Ver diferencias
git diff
```

### Hacer commit de cambios

```bash
# Agregar todos los archivos modificados
git add .

# O agregar archivos específicos
git add archivo1.txt archivo2.js

# Hacer commit con mensaje
git commit -m "feat: agregar nueva funcionalidad"

# Push a GitHub
git push
```

### Convenciones de mensajes de commit

```bash
# Nuevas funcionalidades
git commit -m "feat: agregar gráfico de pastel"

# Corrección de bugs
git commit -m "fix: corregir error en MetricCard"

# Documentación
git commit -m "docs: actualizar README"

# Estilos (formato, sin cambios de código)
git commit -m "style: formatear código con prettier"

# Refactorización
git commit -m "refactor: reorganizar estructura de componentes"

# Tests
git commit -m "test: agregar tests para Dashboard"

# Mantenimiento
git commit -m "chore: actualizar dependencias"
```

---

## 🤖 Script de Commit Automático

### Script para Windows (PowerShell)

Crea un archivo `commit.ps1`:

```powershell
# commit.ps1 - Script de commit automático

param(
    [Parameter(Mandatory=$false)]
    [string]$Message = "chore: actualización automática"
)

Write-Host "🔍 Verificando cambios..." -ForegroundColor Cyan
git status --short

$changes = git status --porcelain
if ($changes) {
    Write-Host "📦 Agregando archivos..." -ForegroundColor Yellow
    git add .
    
    Write-Host "💾 Haciendo commit..." -ForegroundColor Green
    git commit -m $Message
    
    Write-Host "🚀 Subiendo a GitHub..." -ForegroundColor Magenta
    git push
    
    Write-Host "✅ ¡Cambios subidos exitosamente!" -ForegroundColor Green
} else {
    Write-Host "ℹ️  No hay cambios para commitear" -ForegroundColor Blue
}
```

**Uso:**

```powershell
# Commit con mensaje por defecto
.\commit.ps1

# Commit con mensaje personalizado
.\commit.ps1 -Message "feat: agregar nueva funcionalidad"
```

### Script para Windows (Batch)

Crea un archivo `commit.bat`:

```batch
@echo off
setlocal

set MESSAGE=%~1
if "%MESSAGE%"=="" set MESSAGE=chore: actualización automática

echo 🔍 Verificando cambios...
git status --short

echo 📦 Agregando archivos...
git add .

echo 💾 Haciendo commit...
git commit -m "%MESSAGE%"

echo 🚀 Subiendo a GitHub...
git push

echo ✅ ¡Cambios subidos exitosamente!

endlocal
```

**Uso:**

```batch
REM Commit con mensaje por defecto
commit.bat

REM Commit con mensaje personalizado
commit.bat "feat: agregar nueva funcionalidad"
```

### Script para Linux/Mac (Bash)

Crea un archivo `commit.sh`:

```bash
#!/bin/bash

# Colores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

MESSAGE=${1:-"chore: actualización automática"}

echo -e "${CYAN}🔍 Verificando cambios...${NC}"
git status --short

if [[ -n $(git status -s) ]]; then
    echo -e "${YELLOW}📦 Agregando archivos...${NC}"
    git add .
    
    echo -e "${GREEN}💾 Haciendo commit...${NC}"
    git commit -m "$MESSAGE"
    
    echo -e "${GREEN}🚀 Subiendo a GitHub...${NC}"
    git push
    
    echo -e "${GREEN}✅ ¡Cambios subidos exitosamente!${NC}"
else
    echo -e "${CYAN}ℹ️  No hay cambios para commitear${NC}"
fi
```

**Hacer ejecutable y usar:**

```bash
chmod +x commit.sh

# Commit con mensaje por defecto
./commit.sh

# Commit con mensaje personalizado
./commit.sh "feat: agregar nueva funcionalidad"
```

---

## 📝 Ejemplo de Flujo de Trabajo Completo

```bash
# 1. Hacer cambios en tu código
# ... editar archivos ...

# 2. Ver qué cambió
git status

# 3. Agregar cambios
git add .

# 4. Hacer commit
git commit -m "feat: agregar documentación completa"

# 5. Subir a GitHub
git push

# O usar el script automático
.\commit.ps1 -Message "feat: agregar documentación completa"
```

---

## 🔧 Solución de Problemas

### Error: "failed to push some refs"

```bash
# Pull primero para sincronizar
git pull origin main --rebase

# Luego push
git push
```

### Error: "Updates were rejected because the remote contains work"

```bash
# Pull con merge
git pull origin main

# Resolver conflictos si los hay
# Luego push
git push
```

### Cambiar de HTTPS a SSH (o viceversa)

```bash
# Ver URL actual
git remote -v

# Cambiar a SSH
git remote set-url origin git@github.com:USUARIO/REPO.git

# Cambiar a HTTPS
git remote set-url origin https://github.com/USUARIO/REPO.git
```

### Deshacer el último commit (sin perder cambios)

```bash
git reset --soft HEAD~1
```

### Ver historial de commits

```bash
git log --oneline --graph --decorate
```

---

## 📚 Recursos Adicionales

- [Documentación oficial de Git](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Git Cheat Sheet](https://education.github.com/git-cheat-sheet-education.pdf)
- [Conventional Commits](https://www.conventionalcommits.org/)

---

## 🎯 Estado Actual del Proyecto

✅ Repositorio Git inicializado
✅ Archivo .gitignore creado
✅ Archivos preparados para commit

**Próximos pasos:**
1. Configura tu identidad en Git
2. Crea un repositorio en GitHub
3. Conecta el remoto
4. Haz el primer push

---

¿Necesitas ayuda? Revisa la sección de solución de problemas o consulta la documentación oficial.

