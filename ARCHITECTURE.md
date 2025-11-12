# 🏗️ Arquitectura del Proyecto

Esta documentación describe la arquitectura, patrones de diseño y decisiones técnicas del Dashboard Analytics.

---

## 📋 Tabla de Contenidos

1. [Visión General](#visión-general)
2. [Arquitectura de Componentes](#arquitectura-de-componentes)
3. [Flujo de Datos](#flujo-de-datos)
4. [Patrones de Diseño](#patrones-de-diseño)
5. [Convenciones de Código](#convenciones-de-código)
6. [Estructura de Archivos](#estructura-de-archivos)
7. [Guía de Contribución](#guía-de-contribución)

---

## 🎯 Visión General

### Principios de Diseño

El proyecto sigue estos principios fundamentales:

1. **Componentes Puros y Funcionales**: Uso de React Hooks y componentes funcionales
2. **Composición sobre Herencia**: Componentes pequeños y componibles
3. **Tipado Fuerte**: TypeScript para prevención de errores
4. **Responsive First**: Diseño móvil primero con Tailwind CSS
5. **Performance**: Optimizaciones mediante memoización y lazy loading
6. **Mantenibilidad**: Código limpio, documentado y testeable

### Stack Tecnológico Justificado

```
┌─────────────────────────────────────────┐
│           React 18.3.1                  │  ← UI Library (Virtual DOM, Hooks)
├─────────────────────────────────────────┤
│        TypeScript 5.5.4                 │  ← Type Safety
├─────────────────────────────────────────┤
│          Vite 5.2.0                     │  ← Build Tool (Fast HMR)
├─────────────────────────────────────────┤
│       Tailwind CSS 3.4.17               │  ← Styling (Utility-first)
├─────────────────────────────────────────┤
│        Recharts 2.12.7                  │  ← Charts (React + D3)
├─────────────────────────────────────────┤
│     React Router 6.26.2                 │  ← Routing
└─────────────────────────────────────────┘
```

**Por qué cada tecnología:**

- **React**: Ecosistema maduro, comunidad activa, excelente DX
- **TypeScript**: Prevención de errores en tiempo de desarrollo
- **Vite**: HMR instantáneo, builds rápidos, mejor DX que Webpack
- **Tailwind CSS**: Desarrollo rápido, consistencia, tree-shaking automático
- **Recharts**: Componentes declarativos, fácil de usar, bien mantenido

---

## 🧩 Arquitectura de Componentes

### Jerarquía de Componentes

```
App
└── Dashboard
    ├── Header (Controls & Filters)
    ├── MetricsGrid
    │   ├── ChartCard
    │   │   └── BarLineChart
    │   │       ├── ResponsiveContainer
    │   │       └── ComposedChart
    │   └── ChartCard
    │       └── LineChart
    └── MetricsPanel
        └── MetricCard (x3)
```

### Tipos de Componentes

#### 1. **Componentes de Presentación** (Presentational Components)

Componentes puros que solo reciben props y renderizan UI.

```typescript
// ✅ Ejemplo: MetricCard.tsx
interface MetricCardProps {
  label: string;
  value: string;
  color: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, color }) => {
  return (
    <div className="flex justify-between items-center">
      <div className="text-xs text-gray-400">{label}</div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  );
};
```

**Características:**
- No manejan estado (o muy poco)
- No hacen fetch de datos
- Son altamente reutilizables
- Fáciles de testear

#### 2. **Componentes Contenedores** (Container Components)

Manejan lógica de negocio y estado, pasan datos a componentes de presentación.

```typescript
// ✅ Ejemplo: Dashboard.tsx
export const Dashboard: React.FC = () => {
  // Estado y lógica
  const [data, setData] = useState([]);
  
  useEffect(() => {
    // Fetch data
  }, []);

  // Procesamiento de datos
  const processedData = useMemo(() => {
    return transformData(data);
  }, [data]);

  // Renderizado
  return (
    <div>
      <BarLineChart data={processedData} />
    </div>
  );
};
```

**Características:**
- Manejan estado
- Hacen fetch de datos
- Contienen lógica de negocio
- Orquestan componentes de presentación

#### 3. **Componentes de Orden Superior** (Higher-Order Components)

Aunque no se usan extensivamente, aquí hay un ejemplo:

```typescript
// utils/withLoading.tsx
export function withLoading<P extends object>(
  Component: React.ComponentType<P>
) {
  return (props: P & { isLoading: boolean }) => {
    if (props.isLoading) {
      return <LoadingSpinner />;
    }
    return <Component {...props} />;
  };
}

// Uso
const DashboardWithLoading = withLoading(Dashboard);
```

---

## 🔄 Flujo de Datos

### Arquitectura Unidireccional

```
┌──────────────┐
│   User Input │
└──────┬───────┘
       │
       ↓
┌──────────────┐
│   Actions    │  (onClick, onChange, etc.)
└──────┬───────┘
       │
       ↓
┌──────────────┐
│  State Update│  (useState, Context, etc.)
└──────┬───────┘
       │
       ↓
┌──────────────┐
│  Re-render   │  (React reconciliation)
└──────┬───────┘
       │
       ↓
┌──────────────┐
│   New UI     │
└──────────────┘
```

### Ejemplo de Flujo Completo

```typescript
// 1. User Action
<button onClick={handleRefresh}>Refresh</button>

// 2. Event Handler
const handleRefresh = useCallback(async () => {
  setLoading(true);
  
  // 3. Data Fetching
  const newData = await fetchMetrics();
  
  // 4. State Update
  setData(newData);
  setLoading(false);
}, []);

// 5. Re-render with new data
<BarLineChart data={data} />
```

### Estado en el Proyecto

#### Estado Local (useState)
```typescript
// Para estado específico de componente
const [isOpen, setIsOpen] = useState(false);
const [selectedDate, setSelectedDate] = useState(new Date());
```

#### Estado Compartido (Context API)
```typescript
// Para estado compartido entre múltiples componentes
const DashboardContext = createContext<DashboardState>({...});

export const DashboardProvider = ({ children }) => {
  const [state, setState] = useState({...});
  return (
    <DashboardContext.Provider value={state}>
      {children}
    </DashboardContext.Provider>
  );
};
```

#### Estado del Servidor (React Query - Opcional)
```typescript
// Para datos del servidor con caché y sincronización
const { data, isLoading } = useQuery({
  queryKey: ['metrics'],
  queryFn: fetchMetrics,
  staleTime: 5 * 60 * 1000,
});
```

---

## 🎨 Patrones de Diseño

### 1. **Composition Pattern**

Construir componentes complejos combinando componentes simples.

```typescript
// ✅ Bueno: Composición flexible
<ChartCard>
  <ChartCard.Header title="Load Time" />
  <ChartCard.Body>
    <BarLineChart data={data} />
  </ChartCard.Body>
  <ChartCard.Footer>
    <RefreshButton />
  </ChartCard.Footer>
</ChartCard>

// ❌ Malo: Componente monolítico
<ChartCardWithEverything 
  title="Load Time"
  data={data}
  showRefresh={true}
  showFooter={true}
/>
```

### 2. **Render Props Pattern**

Compartir código entre componentes usando una prop cuyo valor es una función.

```typescript
interface DataFetcherProps<T> {
  url: string;
  children: (data: T | null, loading: boolean, error: Error | null) => React.ReactNode;
}

function DataFetcher<T>({ url, children }: DataFetcherProps<T>) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(setData)
      .catch(setError)
      .finally(() => setLoading(false));
  }, [url]);

  return children(data, loading, error);
}

// Uso
<DataFetcher url="/api/metrics">
  {(data, loading, error) => {
    if (loading) return <Spinner />;
    if (error) return <Error message={error.message} />;
    return <BarLineChart data={data} />;
  }}
</DataFetcher>
```

### 3. **Custom Hooks Pattern**

Extraer lógica reutilizable en hooks personalizados.

```typescript
// hooks/useChartData.ts
export function useChartData(endpoint: string) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData(endpoint).then(setData).finally(() => setLoading(false));
  }, [endpoint]);

  const refresh = useCallback(() => {
    setLoading(true);
    fetchData(endpoint).then(setData).finally(() => setLoading(false));
  }, [endpoint]);

  return { data, loading, refresh };
}

// Uso en componente
function Dashboard() {
  const { data, loading, refresh } = useChartData('/api/metrics');
  
  return (
    <>
      <RefreshButton onClick={refresh} />
      {loading ? <Spinner /> : <BarLineChart data={data} />}
    </>
  );
}
```

### 4. **Container/Presentational Pattern**

Separar lógica de presentación.

```typescript
// Presentational
interface ChartViewProps {
  data: ChartData[];
  onRefresh: () => void;
}

const ChartView: React.FC<ChartViewProps> = ({ data, onRefresh }) => (
  <div>
    <button onClick={onRefresh}>Refresh</button>
    <BarLineChart data={data} />
  </div>
);

// Container
const ChartContainer: React.FC = () => {
  const { data, refresh } = useChartData('/api/metrics');
  return <ChartView data={data} onRefresh={refresh} />;
};
```

---

## 📝 Convenciones de Código

### Nomenclatura

```typescript
// ✅ Componentes: PascalCase
export const MetricCard = () => {};
export const BarLineChart = () => {};

// ✅ Hooks: camelCase con prefijo 'use'
export const useMetrics = () => {};
export const useChartData = () => {};

// ✅ Utilidades: camelCase
export const formatNumber = () => {};
export const transformData = () => {};

// ✅ Constantes: SCREAMING_SNAKE_CASE
export const API_BASE_URL = 'https://api.example.com';
export const DEFAULT_REFRESH_INTERVAL = 30000;

// ✅ Tipos e Interfaces: PascalCase
interface MetricCardProps {}
type ChartData = {};
```

### Estructura de Archivos de Componente

```typescript
// MetricCard.tsx
import React from 'react';
import { SomeUtility } from '../utils';

// 1. Tipos e Interfaces
interface MetricCardProps {
  label: string;
  value: string;
  color: string;
}

// 2. Constantes locales
const DEFAULT_COLOR = 'text-white';

// 3. Componente principal
export const MetricCard: React.FC<MetricCardProps> = ({ 
  label, 
  value, 
  color = DEFAULT_COLOR 
}) => {
  // 3.1 Hooks
  const [isHovered, setIsHovered] = useState(false);
  
  // 3.2 Efectos
  useEffect(() => {
    // ...
  }, []);
  
  // 3.3 Funciones auxiliares
  const handleClick = () => {
    // ...
  };
  
  // 3.4 Render
  return (
    <div 
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="text-xs text-gray-400">{label}</div>
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  );
};

// 4. Sub-componentes (si existen)
const MetricCardHeader = () => {};

// 5. Exports nombrados adicionales
export { MetricCardHeader };
```

### Comentarios y Documentación

```typescript
/**
 * Componente de tarjeta de métrica que muestra una etiqueta y un valor.
 * 
 * @example
 * ```tsx
 * <MetricCard 
 *   label="Page Views" 
 *   value="2.7M" 
 *   color="text-blue-400" 
 * />
 * ```
 */
export const MetricCard: React.FC<MetricCardProps> = ({ label, value, color }) => {
  // TODO: Agregar animación de contador
  // FIXME: El color no se aplica correctamente en modo oscuro
  // NOTE: Este componente será deprecado en v2.0
  
  return (
    <div>
      {/* Header de la métrica */}
      <div className="text-xs text-gray-400">{label}</div>
      
      {/* Valor principal con color personalizable */}
      <div className={`text-xl font-bold ${color}`}>{value}</div>
    </div>
  );
};
```

### Imports y Exports

```typescript
// ✅ Orden de imports
// 1. Dependencias externas
import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

// 2. Dependencias internas - componentes
import { MetricCard } from '../components/MetricCard';
import { BarLineChart } from '../components/charts/BarLineChart';

// 3. Dependencias internas - hooks y utils
import { useMetrics } from '../hooks/useMetrics';
import { formatNumber } from '../utils/format';

// 4. Tipos
import type { ChartData } from '../types';

// 5. Estilos
import './Dashboard.css';

// ✅ Named exports preferidos sobre default
export const Dashboard = () => {};
export { MetricCard, BarLineChart };

// ✅ Default export solo para componentes de página
export default Dashboard;
```

---

## 📁 Estructura de Archivos Recomendada

```
src/
├── components/           # Componentes reutilizables
│   ├── common/          # Componentes comunes (Button, Input, etc.)
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   └── index.ts
│   ├── charts/          # Componentes de gráficos
│   │   ├── BarLineChart.tsx
│   │   ├── LineChart.tsx
│   │   ├── PieChart.tsx
│   │   └── index.ts
│   ├── Dashboard.tsx
│   ├── MetricCard.tsx
│   └── index.ts
├── hooks/               # Hooks personalizados
│   ├── useMetrics.ts
│   ├── useChartData.ts
│   └── index.ts
├── context/             # Contextos de React
│   ├── DashboardContext.tsx
│   ├── ThemeContext.tsx
│   └── index.ts
├── utils/               # Utilidades y helpers
│   ├── format.ts
│   ├── transform.ts
│   ├── api.ts
│   └── index.ts
├── types/               # Definiciones de tipos
│   ├── chart.ts
│   ├── metrics.ts
│   └── index.ts
├── constants/           # Constantes globales
│   ├── config.ts
│   ├── colors.ts
│   └── index.ts
├── styles/              # Estilos globales
│   ├── index.css
│   └── themes.css
├── App.tsx
├── AppRouter.tsx
└── index.tsx
```

### Archivo index.ts para Re-exports

```typescript
// components/charts/index.ts
export { BarLineChart } from './BarLineChart';
export { LineChart } from './LineChart';
export { PieChart } from './PieChart';

// types/index.ts
export type { ChartData, MetricData } from './chart';
export type { UserMetrics, SessionData } from './metrics';

// Permite imports limpios:
import { BarLineChart, LineChart } from './components/charts';
import type { ChartData, MetricData } from './types';
```

---

## 🤝 Guía de Contribución

### Proceso de Desarrollo

1. **Fork y Clone**
   ```bash
   git clone https://github.com/tu-usuario/dashboard-analytics.git
   cd dashboard-analytics
   npm install
   ```

2. **Crear Branch**
   ```bash
   git checkout -b feature/nueva-funcionalidad
   # o
   git checkout -b fix/correccion-bug
   ```

3. **Desarrollo**
   ```bash
   npm run dev  # Desarrollo con HMR
   npm run lint # Verificar código
   ```

4. **Commit**
   ```bash
   # Seguir Conventional Commits
   git commit -m "feat: agregar gráfico de pastel"
   git commit -m "fix: corregir bug en MetricCard"
   git commit -m "docs: actualizar documentación de API"
   ```

5. **Push y Pull Request**
   ```bash
   git push origin feature/nueva-funcionalidad
   # Crear PR en GitHub
   ```

### Conventional Commits

```bash
# Tipos de commits
feat:     # Nueva funcionalidad
fix:      # Corrección de bug
docs:     # Cambios en documentación
style:    # Cambios de formato (no afectan el código)
refactor: # Refactorización de código
test:     # Agregar o modificar tests
chore:    # Cambios en build o herramientas

# Ejemplos
git commit -m "feat(charts): agregar soporte para gráficos de área"
git commit -m "fix(dashboard): corregir cálculo de porcentajes"
git commit -m "docs(readme): actualizar guía de instalación"
```

### Checklist de Pull Request

- [ ] El código sigue las convenciones del proyecto
- [ ] Se agregaron tests para nuevas funcionalidades
- [ ] Todos los tests pasan (`npm run test`)
- [ ] El linter no muestra errores (`npm run lint`)
- [ ] La documentación está actualizada
- [ ] Los commits siguen Conventional Commits
- [ ] El PR tiene una descripción clara

### Code Review Guidelines

**Para Reviewers:**
- ✅ Verificar que el código sigue las convenciones
- ✅ Probar la funcionalidad localmente
- ✅ Sugerir mejoras constructivamente
- ✅ Aprobar si cumple con los estándares

**Para Contributors:**
- ✅ Responder a todos los comentarios
- ✅ Hacer cambios solicitados
- ✅ Mantener el PR actualizado con main
- ✅ Ser receptivo al feedback

---

## 🔧 Mejores Prácticas

### 1. Componentes

```typescript
// ✅ Componentes pequeños y enfocados
const MetricCard = ({ label, value }) => (
  <div>
    <Label>{label}</Label>
    <Value>{value}</Value>
  </div>
);

// ❌ Componentes grandes y complejos
const Dashboard = () => {
  // 500 líneas de código...
};
```

### 2. Props

```typescript
// ✅ Props bien tipadas y documentadas
interface MetricCardProps {
  /** Etiqueta de la métrica */
  label: string;
  /** Valor a mostrar */
  value: string | number;
  /** Color de acento (clase Tailwind) */
  color?: string;
}

// ❌ Props sin tipar
const MetricCard = (props) => { ... };
```

### 3. Estado

```typescript
// ✅ Estado en el nivel correcto
function Dashboard() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  return <DatePicker value={selectedDate} onChange={setSelectedDate} />;
}

// ❌ Prop drilling excesivo
function App() {
  const [data, setData] = useState([]);
  return (
    <Level1 data={data}>
      <Level2 data={data}>
        <Level3 data={data}>
          <Level4 data={data} />
        </Level3>
      </Level2>
    </Level1>
  );
}
// Solución: Usar Context o estado más cercano
```

### 4. Performance

```typescript
// ✅ Memoización apropiada
const MemoizedChart = memo(BarLineChart);

const processedData = useMemo(() => 
  heavyTransformation(data),
  [data]
);

const handleClick = useCallback(() => {
  doSomething();
}, [dependencies]);

// ❌ Re-renders innecesarios
const MyComponent = () => {
  const handleClick = () => { ... }; // Nueva función cada render
  const data = expensiveOperation();  // Se ejecuta cada render
  return <Child onClick={handleClick} data={data} />;
};
```

---

## 📚 Recursos y Referencias

### Documentación Oficial
- [React Best Practices](https://react.dev/learn/thinking-in-react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Tailwind CSS Best Practices](https://tailwindcss.com/docs/reusing-styles)

### Lecturas Recomendadas
- [Clean Code in JavaScript](https://github.com/ryanmcdermott/clean-code-javascript)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [Bulletproof React](https://github.com/alan2207/bulletproof-react)

---

**Última actualización:** Noviembre 2025

*Esta documentación es un documento vivo y debe actualizarse según evoluciona el proyecto.*

