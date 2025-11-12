# commit.ps1 - Script de commit automático para Windows PowerShell
# Uso: .\commit.ps1 -Message "tu mensaje de commit"

param(
    [Parameter(Mandatory=$false)]
    [string]$Message = "chore: actualización automática"
)

Write-Host "`n🔍 Verificando cambios..." -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n" -ForegroundColor DarkGray

$statusOutput = git status --short
if ($statusOutput) {
    Write-Host $statusOutput
    Write-Host ""
} else {
    Write-Host "ℹ️  No hay cambios para commitear" -ForegroundColor Blue
    exit 0
}

$changes = git status --porcelain
if ($changes) {
    Write-Host "📦 Agregando archivos al staging area..." -ForegroundColor Yellow
    git add .
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Archivos agregados correctamente`n" -ForegroundColor Green
    } else {
        Write-Host "✗ Error al agregar archivos" -ForegroundColor Red
        exit 1
    }
    
    Write-Host "💾 Creando commit con mensaje: '$Message'" -ForegroundColor Magenta
    git commit -m "$Message"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✓ Commit creado exitosamente`n" -ForegroundColor Green
    } else {
        Write-Host "✗ Error al crear commit" -ForegroundColor Red
        exit 1
    }
    
    Write-Host "🚀 Subiendo cambios a GitHub..." -ForegroundColor Cyan
    git push
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor DarkGray
        Write-Host "✅ ¡Cambios subidos exitosamente a GitHub!" -ForegroundColor Green
        Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`n" -ForegroundColor DarkGray
    } else {
        Write-Host "`n✗ Error al subir cambios" -ForegroundColor Red
        Write-Host "💡 Tip: Asegúrate de haber configurado el remoto con:" -ForegroundColor Yellow
        Write-Host "   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git" -ForegroundColor Gray
        Write-Host "   git branch -M main" -ForegroundColor Gray
        Write-Host "   git push -u origin main`n" -ForegroundColor Gray
        exit 1
    }
} else {
    Write-Host "ℹ️  No hay cambios para commitear" -ForegroundColor Blue
}

