"use client";

import {
  SensorDashboardProvider,
  useSensorDashboard,
} from "../../context/SensorDashboardContext";
import { useSensorData } from "../../hooks/useSensorData";
import { DateRangeFilter } from "./DateRangeFilter";
import { ViewToggle } from "./ViewToggle";
import { SensorDataTable } from "./SensorDataTable";
import { PropertySelector } from "./PropertySelector";
import { ChartModeToggle } from "./ChartModeToggle";
import { SensorLineChart } from "./SensorLineChart";
import styles from "./SensorDashboard.module.css";

function DashboardContent() {
  const { currentView, dateRange, selectedProperties, chartMode } =
    useSensorDashboard();
  const { data, isLoading, error } = useSensorData({
    dateFrom: dateRange.from,
    dateTo: dateRange.to,
  });

  console.log(chartMode);

  return (
    <div className={styles.content}>
      <div className={styles.controls}>
        <DateRangeFilter />
        <ViewToggle />
      </div>

      {isLoading && (
        <div className={styles.loading}>
          <div className={styles.spinner} />
          <p>Loading sensor data...</p>
        </div>
      )}

      {error && (
        <div className={styles.error}>
          <p>Error loading data: {error}</p>
        </div>
      )}

      {!isLoading && !error && data.length === 0 && (
        <div className={styles.empty}>
          <p>No sensor data available for the selected time range.</p>
        </div>
      )}

      {!isLoading && !error && data.length > 0 && (
        <>
          {currentView === "table" && <SensorDataTable data={data} />}

          {currentView === "chart" && (
            <div className={styles.chartView}>
              <div className={styles.chartControls}>
                <PropertySelector />
                {/* <ChartModeToggle /> */}
              </div>
              <SensorLineChart
                data={data}
                selectedProperties={selectedProperties}
                chartMode={chartMode}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

export function SensorDashboard() {
  return (
    <SensorDashboardProvider>
      <div className={styles.dashboard}>
        <header className={styles.header}>
          <h1 className={styles.title}>Water Quality Monitoring</h1>
          <p className={styles.subtitle}>Fish pond sensor data dashboard</p>
        </header>
        <DashboardContent />
      </div>
    </SensorDashboardProvider>
  );
}
