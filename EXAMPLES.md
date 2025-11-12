# 💡 Ejemplos Prácticos y Guía de Desarrollo

Esta guía proporciona ejemplos prácticos y casos de uso comunes para trabajar con el Dashboard Analytics.

---

## 📑 Tabla de Contenidos

1. [Integración con APIs](#integración-con-apis)
2. [Creación de Nuevos Gráficos](#creación-de-nuevos-gráficos)
3. [Personalización de Componentes](#personalización-de-componentes)
4. [Manejo de Estado](#manejo-de-estado)
5. [Optimización de Rendimiento](#optimización-de-rendimiento)
6. [Temas y Estilos](#temas-y-estilos)
7. [Testing](#testing)

---

## 🔌 Integración con APIs

### Ejemplo 1: Fetch Simple con useState y useEffect

```typescript
import { useState, useEffect } from 'react';

interface MetricsData {
  time: number;
  value: number;
  rate: number;
}

function Dashboard() {
  const [loadTimeData, setLoadTimeData] = useState<MetricsData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await fetch('https://api.example.com/metrics/load-time');
        
        if (!response.ok) {
          throw new Error('Error al cargar datos');
        }
        
        const data = await response.json();
        setLoadTimeData(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="text-white">Cargando...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <BarLineChart 
      data={loadTimeData}
      barKey="value"
      lineKey="rate"
      barColor="#0ea5e9"
      lineColor="#ec4899"
      xAxisLabel="Time"
      medianLabel="Median"
      bounceRate={null}
    />
  );
}
```

### Ejemplo 2: Hook Personalizado para Datos

```typescript
// hooks/useMetrics.ts
import { useState, useEffect } from 'react';

interface UseMetricsResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

export function useMetrics<T>(endpoint: string): UseMetricsResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(endpoint);
      if (!response.ok) throw new Error('Network response was not ok');
      
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  return { data, loading, error, refetch: fetchData };
}

// Uso en componente
function Dashboard() {
  const { data, loading, error, refetch } = useMetrics<MetricsData[]>(
    'https://api.example.com/metrics'
  );

  return (
    <div>
      {loading && <LoadingSpinner />}
      {error && <ErrorMessage message={error} onRetry={refetch} />}
      {data && <BarLineChart data={data} {...chartProps} />}
    </div>
  );
}
```

### Ejemplo 3: Integración con React Query

```typescript
import { useQuery } from '@tanstack/react-query';

interface MetricsResponse {
  loadTime: MetricsData[];
  renderTime: MetricsData[];
  pageViews: MetricsData[];
}

async function fetchMetrics(): Promise<MetricsResponse> {
  const response = await fetch('https://api.example.com/metrics');
  if (!response.ok) throw new Error('Failed to fetch metrics');
  return response.json();
}

function Dashboard() {
  const { 
    data, 
    isLoading, 
    error, 
    refetch 
  } = useQuery({
    queryKey: ['metrics'],
    queryFn: fetchMetrics,
    staleTime: 5 * 60 * 1000, // 5 minutos
    refetchInterval: 30 * 1000, // Actualizar cada 30 segundos
  });

  if (isLoading) return <LoadingState />;
  if (error) return <ErrorState error={error} onRetry={refetch} />;
  if (!data) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartCard 
        title="Load Time vs Bounce Rate"
        data={data.loadTime}
      />
      <ChartCard 
        title="Render Time vs Bounce Rate"
        data={data.renderTime}
      />
    </div>
  );
}
```

---

## 📊 Creación de Nuevos Gráficos

### Ejemplo 1: Gráfico de Área (Area Chart)

```typescript
// components/charts/AreaChart.tsx
import React from 'react';
import { 
  AreaChart as RechartsAreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

interface AreaChartProps {
  data: { time: number; value: number }[];
  color: string;
  fillColor?: string;
  showGrid?: boolean;
  height?: number;
}

export const AreaChart: React.FC<AreaChartProps> = ({ 
  data, 
  color, 
  fillColor,
  showGrid = true,
  height = 300 
}) => {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <RechartsAreaChart 
        data={data}
        margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
      >
        {showGrid && <CartesianGrid strokeDasharray="3 3" stroke="#333" />}
        <XAxis 
          dataKey="time" 
          stroke="#666"
          style={{ fontSize: '12px' }}
        />
        <YAxis 
          stroke="#666"
          style={{ fontSize: '12px' }}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: '#1f2937',
            border: 'none',
            borderRadius: '8px',
            color: '#fff'
          }}
        />
        <Area 
          type="monotone" 
          dataKey="value" 
          stroke={color}
          fill={fillColor || color}
          fillOpacity={0.6}
        />
      </RechartsAreaChart>
    </ResponsiveContainer>
  );
};

// Uso
<AreaChart 
  data={myData}
  color="#8b5cf6"
  fillColor="#a78bfa"
  showGrid={true}
  height={250}
/>
```

### Ejemplo 2: Gráfico de Pastel (Pie Chart)

```typescript
// components/charts/PieChart.tsx
import React from 'react';
import { 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend,
  ResponsiveContainer 
} from 'recharts';

interface PieChartData {
  name: string;
  value: number;
}

interface PieChartProps {
  data: PieChartData[];
  colors?: string[];
  innerRadius?: number;
  outerRadius?: number;
  showLegend?: boolean;
}

const DEFAULT_COLORS = [
  '#0088FE', '#00C49F', '#FFBB28', '#FF8042', 
  '#8884d8', '#82ca9d', '#ffc658', '#ff7c7c'
];

export const PieChart: React.FC<PieChartProps> = ({ 
  data,
  colors = DEFAULT_COLORS,
  innerRadius = 0,
  outerRadius = 80,
  showLegend = true
}) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RechartsPieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={innerRadius}
          outerRadius={outerRadius}
          fill="#8884d8"
          dataKey="value"
          label={({ name, percent }) => 
            `${name}: ${(percent * 100).toFixed(0)}%`
          }
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={colors[index % colors.length]} 
            />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{
            backgroundColor: '#1f2937',
            border: 'none',
            borderRadius: '8px',
          }}
        />
        {showLegend && (
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
          />
        )}
      </RechartsPieChart>
    </ResponsiveContainer>
  );
};

// Uso
const browserData = [
  { name: 'Chrome', value: 45 },
  { name: 'Firefox', value: 25 },
  { name: 'Safari', value: 20 },
  { name: 'Edge', value: 10 },
];

<PieChart 
  data={browserData}
  innerRadius={50} // Para donut chart
  showLegend={true}
/>
```

### Ejemplo 3: Gráfico Multi-línea con Zoom

```typescript
// components/charts/MultiLineChart.tsx
import React, { useState } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  ResponsiveContainer,
  Brush
} from 'recharts';

interface DataPoint {
  time: string;
  [key: string]: number | string;
}

interface MultiLineChartProps {
  data: DataPoint[];
  lines: Array<{
    dataKey: string;
    color: string;
    name: string;
  }>;
  enableZoom?: boolean;
}

export const MultiLineChart: React.FC<MultiLineChartProps> = ({ 
  data, 
  lines,
  enableZoom = true 
}) => {
  const [domain, setDomain] = useState<[number, number]>([0, data.length - 1]);

  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="time" 
            stroke="#9ca3af"
            tick={{ fill: '#9ca3af' }}
          />
          <YAxis 
            stroke="#9ca3af"
            tick={{ fill: '#9ca3af' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
            }}
            labelStyle={{ color: '#f3f4f6' }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
          />
          
          {lines.map(line => (
            <Line
              key={line.dataKey}
              type="monotone"
              dataKey={line.dataKey}
              stroke={line.color}
              name={line.name}
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          ))}
          
          {enableZoom && (
            <Brush 
              dataKey="time" 
              height={30}
              stroke="#8884d8"
              fill="#374151"
            />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

// Uso
const performanceData = [
  { time: '00:00', cpu: 45, memory: 60, network: 30 },
  { time: '01:00', cpu: 52, memory: 65, network: 35 },
  { time: '02:00', cpu: 48, memory: 62, network: 32 },
  // ... más datos
];

<MultiLineChart 
  data={performanceData}
  lines={[
    { dataKey: 'cpu', color: '#ef4444', name: 'CPU Usage' },
    { dataKey: 'memory', color: '#3b82f6', name: 'Memory Usage' },
    { dataKey: 'network', color: '#10b981', name: 'Network Usage' },
  ]}
  enableZoom={true}
/>
```

---

## 🎨 Personalización de Componentes

### Ejemplo 1: MetricCard Extendida con Tendencia

```typescript
// components/EnhancedMetricCard.tsx
import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface EnhancedMetricCardProps {
  label: string;
  value: string;
  previousValue?: string;
  color: string;
  trend?: 'up' | 'down' | 'neutral';
  percentage?: number;
}

export const EnhancedMetricCard: React.FC<EnhancedMetricCardProps> = ({
  label,
  value,
  previousValue,
  color,
  trend,
  percentage
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case 'up':
        return 'text-green-500';
      case 'down':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <div className="text-xs text-gray-400 uppercase tracking-wide">
          {label}
        </div>
        {trend && getTrendIcon()}
      </div>
      
      <div className={`text-2xl font-bold ${color} mb-1`}>
        {value}
      </div>
      
      {percentage !== undefined && (
        <div className={`text-xs flex items-center gap-1 ${getTrendColor()}`}>
          <span>{percentage > 0 ? '+' : ''}{percentage}%</span>
          {previousValue && (
            <span className="text-gray-500">vs {previousValue}</span>
          )}
        </div>
      )}
    </div>
  );
};

// Uso
<EnhancedMetricCard
  label="Page Load Time"
  value="0.7s"
  previousValue="0.9s"
  color="text-blue-400"
  trend="up"
  percentage={-22}
/>
```

### Ejemplo 2: Dashboard con Filtros de Fecha

```typescript
// components/DashboardWithFilters.tsx
import React, { useState, useMemo } from 'react';
import { format, subDays, startOfDay, endOfDay } from 'date-fns';

type DateRange = '7d' | '30d' | '90d' | 'custom';

export const DashboardWithFilters: React.FC = () => {
  const [dateRange, setDateRange] = useState<DateRange>('7d');
  const [customStartDate, setCustomStartDate] = useState<Date>(subDays(new Date(), 7));
  const [customEndDate, setCustomEndDate] = useState<Date>(new Date());

  const { startDate, endDate } = useMemo(() => {
    const now = new Date();
    
    switch (dateRange) {
      case '7d':
        return { startDate: subDays(now, 7), endDate: now };
      case '30d':
        return { startDate: subDays(now, 30), endDate: now };
      case '90d':
        return { startDate: subDays(now, 90), endDate: now };
      case 'custom':
        return { startDate: customStartDate, endDate: customEndDate };
    }
  }, [dateRange, customStartDate, customEndDate]);

  const filteredData = useMemo(() => {
    // Aquí filtrarías tus datos basándote en startDate y endDate
    return mockData.filter(item => {
      const itemDate = new Date(item.timestamp);
      return itemDate >= startOfDay(startDate) && itemDate <= endOfDay(endDate);
    });
  }, [startDate, endDate]);

  return (
    <div className="space-y-6">
      {/* Controles de Filtro */}
      <div className="bg-gray-800 rounded-lg p-4">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex gap-2">
            {(['7d', '30d', '90d', 'custom'] as DateRange[]).map(range => (
              <button
                key={range}
                onClick={() => setDateRange(range)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  dateRange === range
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                {range === '7d' && 'Last 7 Days'}
                {range === '30d' && 'Last 30 Days'}
                {range === '90d' && 'Last 90 Days'}
                {range === 'custom' && 'Custom Range'}
              </button>
            ))}
          </div>

          {dateRange === 'custom' && (
            <div className="flex gap-2 items-center">
              <input
                type="date"
                value={format(customStartDate, 'yyyy-MM-dd')}
                onChange={e => setCustomStartDate(new Date(e.target.value))}
                className="px-3 py-2 bg-gray-700 text-white rounded-md"
              />
              <span className="text-gray-400">to</span>
              <input
                type="date"
                value={format(customEndDate, 'yyyy-MM-dd')}
                onChange={e => setCustomEndDate(new Date(e.target.value))}
                className="px-3 py-2 bg-gray-700 text-white rounded-md"
              />
            </div>
          )}
        </div>
      </div>

      {/* Dashboard Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BarLineChart data={filteredData} {...chartProps} />
        {/* Más gráficos... */}
      </div>
    </div>
  );
};
```

---

## 🔄 Manejo de Estado

### Ejemplo 1: Context para Estado Global

```typescript
// context/DashboardContext.tsx
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface DashboardState {
  timeRange: '7d' | '30d' | '90d';
  refreshInterval: number;
  isAutoRefresh: boolean;
}

interface DashboardContextType extends DashboardState {
  setTimeRange: (range: '7d' | '30d' | '90d') => void;
  setRefreshInterval: (interval: number) => void;
  toggleAutoRefresh: () => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<DashboardState>({
    timeRange: '7d',
    refreshInterval: 30000,
    isAutoRefresh: true,
  });

  const setTimeRange = (range: '7d' | '30d' | '90d') => {
    setState(prev => ({ ...prev, timeRange: range }));
  };

  const setRefreshInterval = (interval: number) => {
    setState(prev => ({ ...prev, refreshInterval: interval }));
  };

  const toggleAutoRefresh = () => {
    setState(prev => ({ ...prev, isAutoRefresh: !prev.isAutoRefresh }));
  };

  return (
    <DashboardContext.Provider
      value={{
        ...state,
        setTimeRange,
        setRefreshInterval,
        toggleAutoRefresh,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within DashboardProvider');
  }
  return context;
};

// Uso en App.tsx
import { DashboardProvider } from './context/DashboardContext';

function App() {
  return (
    <DashboardProvider>
      <Dashboard />
    </DashboardProvider>
  );
}

// Uso en componente
function MetricsPanel() {
  const { timeRange, setTimeRange } = useDashboard();
  
  return (
    <select value={timeRange} onChange={e => setTimeRange(e.target.value)}>
      <option value="7d">Last 7 Days</option>
      <option value="30d">Last 30 Days</option>
      <option value="90d">Last 90 Days</option>
    </select>
  );
}
```

---

## ⚡ Optimización de Rendimiento

### Ejemplo 1: Memo para Prevenir Re-renders

```typescript
import React, { memo } from 'react';

// Componente sin optimizar
export const MetricCard = ({ label, value, color }) => {
  console.log(`MetricCard rendered: ${label}`);
  return <div>{/* ... */}</div>;
};

// Componente optimizado con memo
export const MetricCard = memo(({ label, value, color }) => {
  console.log(`MetricCard rendered: ${label}`);
  return <div>{/* ... */}</div>;
}, (prevProps, nextProps) => {
  // Retorna true si las props son iguales (no re-renderizar)
  return (
    prevProps.label === nextProps.label &&
    prevProps.value === nextProps.value &&
    prevProps.color === nextProps.color
  );
});
```

### Ejemplo 2: useMemo para Cálculos Costosos

```typescript
import { useMemo } from 'react';

function Dashboard({ rawData }) {
  // ❌ Mal: Se calcula en cada render
  const processedData = rawData.map(item => ({
    ...item,
    computed: heavyCalculation(item)
  }));

  // ✅ Bien: Solo se recalcula cuando cambia rawData
  const processedData = useMemo(() => {
    return rawData.map(item => ({
      ...item,
      computed: heavyCalculation(item)
    }));
  }, [rawData]);

  return <BarLineChart data={processedData} />;
}
```

### Ejemplo 3: useCallback para Funciones

```typescript
import { useCallback, useState } from 'react';

function Dashboard() {
  const [data, setData] = useState([]);

  // ❌ Mal: Se crea nueva función en cada render
  const handleRefresh = () => {
    fetchData().then(setData);
  };

  // ✅ Bien: Función memoizada
  const handleRefresh = useCallback(() => {
    fetchData().then(setData);
  }, []); // Sin dependencias si fetchData es estable

  return <RefreshButton onClick={handleRefresh} />;
}
```

---

## 🎨 Temas y Estilos

### Ejemplo: Sistema de Temas con CSS Variables

```typescript
// styles/themes.css
:root {
  --bg-primary: #111827;
  --bg-secondary: #1f2937;
  --bg-tertiary: #374151;
  --text-primary: #f9fafb;
  --text-secondary: #9ca3af;
  --accent-blue: #3b82f6;
  --accent-green: #10b981;
  --accent-red: #ef4444;
}

[data-theme='light'] {
  --bg-primary: #ffffff;
  --bg-secondary: #f3f4f6;
  --bg-tertiary: #e5e7eb;
  --text-primary: #111827;
  --text-secondary: #6b7280;
}

// context/ThemeContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';

type Theme = 'dark' | 'light';

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: () => void;
} | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

// Uso con Tailwind
<div className="bg-[var(--bg-secondary)] text-[var(--text-primary)]">
  {/* Contenido */}
</div>
```

---

## 🧪 Testing

### Ejemplo 1: Test de Componente con React Testing Library

```typescript
// __tests__/MetricCard.test.tsx
import { render, screen } from '@testing-library/react';
import { MetricCard } from '../components/MetricCard';

describe('MetricCard', () => {
  it('renders label and value correctly', () => {
    render(
      <MetricCard 
        label="Page Views" 
        value="2.7M" 
        color="text-blue-400" 
      />
    );

    expect(screen.getByText('Page Views')).toBeInTheDocument();
    expect(screen.getByText('2.7M')).toBeInTheDocument();
  });

  it('applies correct color class', () => {
    const { container } = render(
      <MetricCard 
        label="Test" 
        value="100" 
        color="text-red-500" 
      />
    );

    const valueElement = screen.getByText('100');
    expect(valueElement).toHaveClass('text-red-500');
  });
});
```

### Ejemplo 2: Test de Hook Personalizado

```typescript
// __tests__/useMetrics.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { useMetrics } from '../hooks/useMetrics';

describe('useMetrics', () => {
  it('fetches data successfully', async () => {
    const mockData = [{ time: 1, value: 100 }];
    
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: async () => mockData,
      })
    ) as jest.Mock;

    const { result } = renderHook(() => 
      useMetrics('https://api.example.com/metrics')
    );

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
      expect(result.current.data).toEqual(mockData);
      expect(result.current.error).toBeNull();
    });
  });
});
```

---

## 📚 Recursos Adicionales

- [React Documentation](https://react.dev)
- [Recharts Examples](https://recharts.org/en-US/examples)
- [Tailwind CSS Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)

---

*Estos ejemplos están basados en las mejores prácticas de React, TypeScript y las bibliotecas utilizadas en el proyecto.*

