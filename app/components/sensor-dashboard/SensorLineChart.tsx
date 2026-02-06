"use client";

import { useMemo } from "react";
import { AgCharts } from "ag-charts-react";
import {
  CategoryAxisModule,
  LegendModule,
  LineSeriesModule,
  ModuleRegistry,
  NumberAxisModule,
  type AgChartOptions,
} from "ag-charts-community";
import {
  SensorData,
  SensorProperty,
  SENSOR_PROPERTIES,
  ChartMode,
} from "../../types/sensor-data";
import styles from "./SensorLineChart.module.css";
import { DateTime } from "luxon";

interface SensorLineChartProps {
  data: SensorData[];
  selectedProperties: SensorProperty[];
  chartMode: ChartMode;
}

ModuleRegistry.registerModules([
  LineSeriesModule,
  NumberAxisModule,
  CategoryAxisModule,
  LegendModule,
]);

function createCombinedChartOptions(
  data: SensorData[],
  propertyConfigs: typeof SENSOR_PROPERTIES,
): AgChartOptions {
  return {
    data,
    theme: "ag-default-dark",
    background: { fill: "transparent" },
    series: propertyConfigs.map((property) => ({
      type: "line",
      xKey: "createdAt",
      yKey: property.key,
      yName: property.label,
      stroke: property.color,
      marker: {
        enabled: true,
        size: 4,
        fill: property.color,
        stroke: property.color,
      },
    })),
    axes: [
      {
        type: "time",
        position: "bottom",
        title: { text: "Time" },
        label: { format: "%H:%M" },
      },
      {
        type: "number",
        position: "left",
        title: { text: "Value" },
      },
    ],
    legend: {
      enabled: true,
      position: "bottom",
    },
  } as unknown as AgChartOptions;
}

function createSeparateChartOptions(
  data: SensorData[],
  property: (typeof SENSOR_PROPERTIES)[number],
): AgChartOptions {
  return {
    data,
    theme: "ag-default-dark",
    background: { fill: "transparent" },
    title: {
      text: property.label,
      fontSize: 14,
      color: "#e2e8f0",
    },
    series: [
      {
        type: "line",
        xKey: "createdAt",
        yKey: property.key,
        yName: property.label,
        stroke: property.color,
        marker: {
          enabled: true,
          size: 4,
          fill: property.color,
          stroke: property.color,
        },
      },
    ],
    axes: [
      {
        type: "time",
        position: "bottom",
        label: { format: "%H:%M" },
      },
      {
        type: "number",
        position: "left",
        title: { text: property.label },
      },
    ],
    legend: { enabled: false },
    formatter: {
      x: (params: any) => {
        return DateTime.fromISO(params.value).toFormat("MMM dd yyyy");
      },
    },
  } as unknown as AgChartOptions;
}

export function SensorLineChart({
  data,
  selectedProperties,
  chartMode,
}: SensorLineChartProps) {
  const sortedData = useMemo(() => {
    return [...data].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, [data]);

  const selectedPropertyConfigs = useMemo(() => {
    return SENSOR_PROPERTIES.filter((property) =>
      selectedProperties.includes(property.key),
    );
  }, [selectedProperties]);

  const combinedChartOptions = useMemo(
    () => createCombinedChartOptions(sortedData, selectedPropertyConfigs),
    [sortedData, selectedPropertyConfigs],
  );

  const separateChartConfigs = useMemo(
    () =>
      selectedPropertyConfigs.map((property) => ({
        property,
        options: createSeparateChartOptions(sortedData, property),
      })),
    [sortedData, selectedPropertyConfigs],
  );

  if (data.length === 0) {
    return (
      <div className={styles.empty}>
        <p>No data available for the selected time range.</p>
      </div>
    );
  }

  if (chartMode === "combined") {
    return (
      <div className={styles.container}>
        <div className={styles.chartWrapper}>
          <AgCharts options={combinedChartOptions} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.separateCharts}>
        {separateChartConfigs.map(({ property, options }) => (
          <div key={property.key} className={styles.separateChartWrapper}>
            <AgCharts options={options} />
          </div>
        ))}
      </div>
    </div>
  );
}
