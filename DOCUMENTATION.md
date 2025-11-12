# 📊 Documentación del Dashboard Analytics

## 📋 Descripción General

Este proyecto es una **aplicación de dashboard analytics** moderna construida con React y TypeScript. Proporciona visualizaciones interactivas de métricas de rendimiento web, incluyendo tiempos de carga, tasas de rebote, vistas de página y análisis de sesiones.

El proyecto fue generado por [Magic Patterns](https://magicpatterns.com) y está optimizado para ofrecer una experiencia de usuario fluida con visualizaciones de datos en tiempo real.

---

## 🚀 Tecnologías Principales

### **React 18.3.1**
Biblioteca principal para la construcción de la interfaz de usuario. Utiliza componentes funcionales modernos con Hooks para la gestión del estado y efectos.

**Características clave utilizadas:**
- Componentes funcionales
- Hooks (useState, useEffect)
- Composición de componentes
- Renderizado declarativo

**Mejores prácticas aplicadas:**
```typescript
// ✅ Componentes definidos a nivel de módulo
function Dashboard() {
  // Lógica del componente
}

// ✅ Uso correcto de Hooks en el nivel superior
function MetricCard({ label, value, color }) {
  // Los Hooks se llaman siempre en el mismo orden
  return <div>...</div>;
}
```

### **Recharts 2.12.7**
Biblioteca de gráficos construida sobre React y D3 para crear visualizaciones interactivas mediante componentes declarativos.

**Componentes utilizados:**
- `ComposedChart` - Para combinar múltiples tipos de gráficos
- `LineChart` - Para visualizaciones de líneas simples
- `ResponsiveContainer` - Para gráficos responsivos
- `Bar`, `Line`, `Area` - Elementos de gráfico
- `XAxis`, `YAxis` - Ejes configurables
- `Tooltip`, `Legend` - Elementos interactivos

**Ventajas:**
- Renderizado basado en SVG nativo
- Totalmente personalizable
- Responsive por defecto
- Integración perfecta con React

### **Vite 5.2.0**
Herramienta de construcción de próxima generación que proporciona un servidor de desarrollo ultrarrápido con Hot Module Replacement (HMR).

**Características:**
- Inicio instantáneo del servidor
- HMR extremadamente rápido
- Builds optimizados con Rollup
- Soporte TypeScript nativo
- Pre-configurado para React

**Configuración TypeScript recomendada:**
```json
{
  "compilerOptions": {
    "isolatedModules": true,
    "types": ["vite/client"]
  }
}
```

### **Tailwind CSS 3.4.17**
Framework CSS utility-first para construir rápidamente interfaces personalizadas.

**Características utilizadas:**
- Sistema de grid responsive (`grid`, `grid-cols-1`, `lg:grid-cols-2`)
- Flexbox utilities (`flex`, `flex-col`, `items-center`)
- Spacing utilities (`p-4`, `mb-6`, `gap-6`)
- Color system (`bg-gray-800`, `text-gray-400`)
- Responsive variants (`sm:`, `md:`, `lg:`)
- Hover states (`hover:bg-purple-600`)

**Ejemplo de diseño responsive:**
```html
<!-- Stacked en móvil, 2 columnas en desktop -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
  <!-- Contenido -->
</div>
```

### **TypeScript 5.5.4**
Superset de JavaScript que añade tipado estático, mejorando la calidad del código y la experiencia del desarrollador.

---

## 📁 Estructura del Proyecto

```
.
├── index.html                 # Punto de entrada HTML
├── package.json              # Dependencias y scripts
├── tsconfig.json             # Configuración TypeScript
├── vite.config.ts            # Configuración Vite
├── tailwind.config.js        # Configuración Tailwind
├── postcss.config.js         # Configuración PostCSS
├── README.md                 # Documentación básica
└── src/
    ├── index.tsx             # Punto de entrada React
    ├── index.css             # Estilos globales y Tailwind
    ├── App.tsx               # Componente principal
    ├── AppRouter.tsx         # Configuración de rutas
    └── components/
        ├── Dashboard.tsx     # Componente principal del dashboard
        ├── MetricCard.tsx    # Tarjeta de métrica individual
        └── charts/
            ├── BarLineChart.tsx   # Gráfico combinado de barras y líneas
            └── LineChart.tsx      # Gráfico de líneas simple
```

---

## 🧩 Componentes Principales

### **1. App.tsx**
Componente raíz que envuelve toda la aplicación con estilos globales.

```typescript
// Características:
// - Fondo oscuro (bg-gray-900)
// - Texto blanco por defecto
// - Padding responsive
// - Altura mínima de pantalla completa

export function App() {
  return (
    <div className="w-full min-h-screen bg-gray-900 text-white p-4">
      <Dashboard />
    </div>
  );
}
```

### **2. Dashboard.tsx**
Componente principal que orquesta todas las visualizaciones del dashboard.

**Características:**
- Genera datos mock para las visualizaciones
- Layout responsive con Grid CSS
- Múltiples tipos de visualizaciones
- Controles de filtrado y configuración

**Métricas visualizadas:**
1. **Load Time vs Bounce Rate**: Gráfico combinado que muestra la correlación entre tiempos de carga y tasas de rebote
2. **Start Render vs Bounce Rate**: Análisis de tiempo de renderizado inicial
3. **Page Views vs Onload**: Vistas de página con métricas agregadas
4. **Sessions**: Análisis de sesiones de usuario

**Generación de datos mock:**
```typescript
const loadTimeData = Array.from({ length: 30 }, (_, i) => ({
  time: i * 0.5,
  value: Math.max(5, 70 - i * 2.5 + Math.random() * 5),
  rate: 20 + Math.min(60, i * 2.5) + Math.random() * 5
}));
```

### **3. BarLineChart.tsx**
Componente de gráfico compuesto que combina barras y líneas en una sola visualización.

**Props:**
```typescript
interface BarLineChartProps {
  data: any[];           // Datos del gráfico
  barKey: string;        // Key para las barras
  lineKey: string;       // Key para las líneas
  barColor: string;      // Color de las barras (hex)
  lineColor: string;     // Color de las líneas (hex)
  xAxisLabel: string;    // Etiqueta del eje X
  medianLabel: string;   // Etiqueta de la línea de mediana
  bounceRate: number | null;  // Tasa de rebote opcional
}
```

**Características avanzadas:**
- Dos ejes Y independientes (izquierdo y derecho)
- Línea de referencia con etiqueta personalizada
- Grid cartesiano con líneas discontinuas
- Tooltip personalizado
- Bordes redondeados en barras
- Completamente responsive

**Implementación de Recharts:**
```typescript
<ResponsiveContainer width="100%" height="100%">
  <ComposedChart data={data}>
    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
    <XAxis dataKey="time" stroke="#666" />
    <YAxis yAxisId="left" orientation="left" stroke="#666" />
    <YAxis yAxisId="right" orientation="right" stroke="#666" />
    <Bar yAxisId="left" dataKey={barKey} fill={barColor} />
    <Line yAxisId="right" dataKey={lineKey} stroke={lineColor} />
  </ComposedChart>
</ResponsiveContainer>
```

### **4. LineChart.tsx**
Componente simple de gráfico de líneas para visualizaciones rápidas.

**Props:**
```typescript
interface LineChartProps {
  data: any[];    // Array de datos
  color: string;  // Color de la línea
}
```

**Características:**
- Minimalista y enfocado
- Sin animaciones (para mejor rendimiento)
- Línea suavizada (monotone)
- Responsive al 100%

### **5. MetricCard.tsx**
Tarjeta compacta para mostrar una métrica individual con su valor.

**Props:**
```typescript
interface MetricCardProps {
  label: string;  // Nombre de la métrica
  value: string;  // Valor a mostrar
  color: string;  // Clase de color Tailwind
}
```

**Uso:**
```typescript
<MetricCard 
  label="Page Load (LUX)" 
  value="0.7s" 
  color="text-blue-400" 
/>
```

---

## 🎨 Sistema de Diseño

### **Paleta de Colores**
El proyecto utiliza un esquema de colores oscuro y moderno:

```css
/* Fondos */
bg-gray-900  /* Fondo principal */
bg-gray-800  /* Tarjetas y contenedores */
bg-gray-700  /* Elementos interactivos */

/* Textos */
text-white       /* Texto principal */
text-gray-400    /* Texto secundario */
text-gray-500    /* Texto terciario */

/* Acentos de gráficos */
#0ea5e9  /* Azul cielo (barras) */
#ec4899  /* Rosa (líneas) */
#3b82f6  /* Azul (page views) */
#06b6d4  /* Cyan (sesiones) */
```

### **Breakpoints Responsive**
Basado en Tailwind CSS:

```javascript
sm: 640px   // Tablets pequeñas
md: 768px   // Tablets
lg: 1024px  // Desktop
xl: 1280px  // Desktop grande
```

### **Espaciado**
Sistema de espaciado consistente basado en múltiplos de 4px:

```
p-4  = padding: 1rem (16px)
mb-6 = margin-bottom: 1.5rem (24px)
gap-6 = gap: 1.5rem (24px)
```

---

## ⚙️ Configuración

### **package.json - Scripts disponibles**

```bash
# Desarrollo - Inicia servidor con HMR
npm run dev

# Construcción - Genera build optimizado
npm run build

# Linting - Verifica código
npm run lint

# Preview - Vista previa del build
npm run preview
```

### **vite.config.ts**
Configuración para el entorno de desarrollo y construcción:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Configuración adicional según necesidades
})
```

### **tailwind.config.js**
Configuración de Tailwind CSS:

```javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

---

## 🚀 Guía de Instalación

### **Prerrequisitos**
- Node.js 16.x o superior
- npm 8.x o superior

### **Pasos de instalación**

```bash
# 1. Clonar o descargar el proyecto
cd proyecto-dashboard

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev

# 4. Abrir en navegador
# Visita http://localhost:5173
```

### **Construcción para producción**

```bash
# Generar build optimizado
npm run build

# La carpeta 'dist' contendrá los archivos estáticos
# Puedes desplegarlos en cualquier servidor web
```

---

## 📊 Uso de Datos

### **Estructura de Datos para Gráficos**

Los gráficos esperan arrays de objetos con la siguiente estructura:

```typescript
// Para BarLineChart
type ChartData = {
  time: number;    // Valor del eje X
  value: number;   // Valor para barras
  rate: number;    // Valor para líneas
}[];

// Para LineChart
type LineData = {
  time: number;    // Valor del eje X
  value: number;   // Valor del eje Y
}[];
```

### **Integración con API Real**

Para conectar con una API real, reemplaza la generación de datos mock:

```typescript
// ANTES: Datos mock
const loadTimeData = Array.from({ length: 30 }, (_, i) => ({ ... }));

// DESPUÉS: Datos desde API
import { useState, useEffect } from 'react';

const Dashboard = () => {
  const [loadTimeData, setLoadTimeData] = useState([]);
  
  useEffect(() => {
    fetch('/api/load-time-stats')
      .then(res => res.json())
      .then(data => setLoadTimeData(data));
  }, []);
  
  // ... resto del componente
};
```

---

## 🎯 Mejores Prácticas Implementadas

### **1. Componentes Reutilizables**
Todos los componentes están diseñados para ser reutilizables mediante props:

```typescript
// ✅ Bueno: Componente configurable
<BarLineChart 
  data={myData}
  barColor="#0ea5e9"
  lineColor="#ec4899"
/>
```

### **2. TypeScript para Seguridad de Tipos**
Interfaces claramente definidas previenen errores:

```typescript
interface MetricCardProps {
  label: string;
  value: string;
  color: string;
}
```

### **3. Responsive Design First**
Todo el diseño se adapta a diferentes tamaños de pantalla:

```tsx
<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
  {/* En móvil: 1 columna, en desktop: 2 columnas */}
</div>
```

### **4. Optimización de Rendimiento**
- Componentes funcionales ligeros
- Recharts con `isAnimationActive={false}` donde sea apropiado
- ResponsiveContainer para renderizado eficiente

### **5. Separación de Concerns**
- Componentes de presentación separados (`MetricCard`)
- Componentes de gráficos especializados (`BarLineChart`, `LineChart`)
- Lógica de datos en el componente contenedor (`Dashboard`)

---

## 🔧 Personalización

### **Cambiar Colores del Tema**

Edita los valores de color en `Dashboard.tsx`:

```typescript
// Cambiar color de barras
<BarLineChart 
  barColor="#TU_COLOR_AQUI"
  lineColor="#TU_COLOR_AQUI"
/>
```

### **Agregar Nuevas Métricas**

1. Define los datos en `Dashboard.tsx`
2. Crea un nuevo componente de tarjeta o gráfico
3. Añádelo al layout del grid

```typescript
<div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  <div className="bg-gray-800 rounded-md p-4">
    <h2 className="text-sm text-gray-400">NUEVA MÉTRICA</h2>
    <LineChart data={nuevaData} color="#34d399" />
  </div>
</div>
```

### **Modificar Layout Responsive**

Ajusta las clases de Tailwind para cambiar los breakpoints:

```tsx
{/* 1 col en móvil, 2 en tablet, 3 en desktop */}
<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
```

---

## 📚 Referencias y Recursos

### **Documentación Oficial**
- [React Documentation](https://react.dev)
- [Recharts Documentation](https://recharts.org)
- [Vite Documentation](https://vite.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [TypeScript Documentation](https://www.typescriptlang.org)

### **Ejemplos de Código Recharts**

**ComposedChart con múltiples elementos:**
```typescript
import { ComposedChart, Line, Area, Bar } from 'recharts';

<ComposedChart data={data}>
  <CartesianGrid strokeDasharray="3 3" />
  <XAxis dataKey="name" />
  <YAxis />
  <Tooltip />
  <Legend />
  <Area type="monotone" dataKey="amt" fill="#8884d8" />
  <Bar dataKey="pv" fill="#413ea0" />
  <Line type="monotone" dataKey="uv" stroke="#ff7300" />
</ComposedChart>
```

**Responsive Container con aspect ratio:**
```typescript
<ResponsiveContainer width="100%" aspect={2}>
  <LineChart data={data}>
    {/* Contenido del gráfico */}
  </LineChart>
</ResponsiveContainer>
```

---

## 🐛 Troubleshooting

### **Problema: Los gráficos no se muestran**
**Solución:** Verifica que los datos tengan la estructura correcta y que las keys coincidan:

```typescript
// ❌ Incorrecto: key no existe
<Bar dataKey="valores" />  // pero data tiene 'value'

// ✅ Correcto
<Bar dataKey="value" />
```

### **Problema: Estilos de Tailwind no se aplican**
**Solución:** Asegúrate de que `index.css` importa Tailwind:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

### **Problema: Error de TypeScript**
**Solución:** Verifica que `tsconfig.json` tenga `isolatedModules: true`:

```json
{
  "compilerOptions": {
    "isolatedModules": true
  }
}
```

---

## 🚀 Próximas Mejoras Sugeridas

1. **Integración con Backend Real**
   - Conectar a API REST o GraphQL
   - Implementar manejo de errores y estados de carga
   - Agregar caché de datos

2. **Funcionalidades Adicionales**
   - Filtros de fecha interactivos
   - Exportación de gráficos como imagen
   - Comparación entre períodos
   - Dashboards personalizables

3. **Optimizaciones**
   - Lazy loading de componentes
   - Memorización con `React.memo`
   - Virtual scrolling para grandes datasets
   - Service Workers para modo offline

4. **Testing**
   - Tests unitarios con Vitest
   - Tests de componentes con React Testing Library
   - Tests E2E con Playwright

5. **Accesibilidad**
   - Añadir roles ARIA apropiados
   - Mejorar navegación por teclado
   - Soporte para lectores de pantalla

---

## 📄 Licencia

Este proyecto está licenciado bajo los términos especificados en el archivo LICENSE.

---

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

---

## 📞 Soporte

Para preguntas o problemas, por favor:
- Abre un issue en el repositorio
- Consulta la documentación oficial de las tecnologías utilizadas
- Revisa los ejemplos de código en esta documentación

---

**Última actualización:** Noviembre 2025
**Versión del proyecto:** 0.0.1

---

*Documentación generada con ayuda de Context7 para obtener las mejores prácticas y ejemplos de código de las tecnologías utilizadas.*

