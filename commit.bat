@echo off
REM commit.bat - Script de commit automático para Windows
REM Uso: commit.bat "tu mensaje de commit"

setlocal enabledelayedexpansion

set MESSAGE=%~1
if "%MESSAGE%"=="" set MESSAGE=chore: actualización automática

echo.
echo 🔍 Verificando cambios...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

git status --short

REM Verificar si hay cambios
git status --porcelain > nul 2>&1
if errorlevel 1 (
    echo ℹ️  No hay cambios para commitear
    exit /b 0
)

echo.
echo 📦 Agregando archivos al staging area...
git add .

if errorlevel 1 (
    echo ✗ Error al agregar archivos
    exit /b 1
) else (
    echo ✓ Archivos agregados correctamente
)

echo.
echo 💾 Creando commit con mensaje: '%MESSAGE%'
git commit -m "%MESSAGE%"

if errorlevel 1 (
    echo ✗ Error al crear commit
    exit /b 1
) else (
    echo ✓ Commit creado exitosamente
)

echo.
echo 🚀 Subiendo cambios a GitHub...
git push

if errorlevel 1 (
    echo.
    echo ✗ Error al subir cambios
    echo 💡 Tip: Asegúrate de haber configurado el remoto con:
    echo    git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
    echo    git branch -M main
    echo    git push -u origin main
    echo.
    exit /b 1
) else (
    echo.
    echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    echo ✅ ¡Cambios subidos exitosamente a GitHub!
    echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    echo.
)

endlocal

