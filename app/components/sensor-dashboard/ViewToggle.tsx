"use client";

import { useSensorDashboard } from "../../context/SensorDashboardContext";
import { ViewType } from "../../types/sensor-data";
import styles from "./ViewToggle.module.css";

export function ViewToggle() {
  const { currentView, setCurrentView } = useSensorDashboard();

  const handleViewChange = (view: ViewType) => {
    setCurrentView(view);
  };

  return (
    <div className={styles.container}>
      <button
        className={`${styles.button} ${currentView === "table" ? styles.active : ""}`}
        onClick={() => handleViewChange("table")}
        aria-pressed={currentView === "table"}
      >
        <svg
          className={styles.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
        </svg>
        Table
      </button>
      <button
        className={`${styles.button} ${currentView === "chart" ? styles.active : ""}`}
        onClick={() => handleViewChange("chart")}
        aria-pressed={currentView === "chart"}
      >
        <svg
          className={styles.icon}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M3 3v18h18" />
          <path d="M7 16l4-4 4 4 5-6" />
        </svg>
        Charts
      </button>
    </div>
  );
}
