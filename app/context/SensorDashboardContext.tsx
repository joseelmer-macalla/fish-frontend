"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  useCallback,
} from "react";
import {
  ViewType,
  ChartMode,
  DateRange,
  SensorProperty,
  SENSOR_PROPERTIES,
} from "../types/sensor-data";

interface SensorDashboardContextType {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  dateRange: DateRange;
  setDateRange: (range: DateRange) => void;
  selectedProperties: SensorProperty[];
  setSelectedProperties: (properties: SensorProperty[]) => void;
  chartMode: ChartMode;
  setChartMode: (mode: ChartMode) => void;
}

const SensorDashboardContext = createContext<SensorDashboardContextType | null>(
  null,
);

interface SensorDashboardProviderProps {
  children: ReactNode;
}

export function SensorDashboardProvider({
  children,
}: SensorDashboardProviderProps) {
  const [currentView, setCurrentView] = useState<ViewType>("table");
  const [dateRange, setDateRange] = useState<DateRange>({
    from: null,
    to: null,
  });
  const [selectedProperties, setSelectedProperties] = useState<
    SensorProperty[]
  >(SENSOR_PROPERTIES.map((property) => property.key));
  const [chartMode, setChartMode] = useState<ChartMode>("combined");

  const handleSetSelectedProperties = useCallback(
    (properties: SensorProperty[]) => {
      if (properties.length === 0) return;
      setSelectedProperties(properties);
    },
    [],
  );

  const value: SensorDashboardContextType = {
    currentView,
    setCurrentView,
    dateRange,
    setDateRange,
    selectedProperties,
    setSelectedProperties: handleSetSelectedProperties,
    chartMode,
    setChartMode,
  };

  return (
    <SensorDashboardContext.Provider value={value}>
      {children}
    </SensorDashboardContext.Provider>
  );
}

export function useSensorDashboard(): SensorDashboardContextType {
  const context = useContext(SensorDashboardContext);
  if (!context) {
    throw new Error(
      "useSensorDashboard must be used within a SensorDashboardProvider",
    );
  }
  return context;
}
