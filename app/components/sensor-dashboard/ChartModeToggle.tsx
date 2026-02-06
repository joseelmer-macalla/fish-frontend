"use client";

import { useSensorDashboard } from "../../context/SensorDashboardContext";
import { ChartMode } from "../../types/sensor-data";
import styles from "./ChartModeToggle.module.css";

export function ChartModeToggle() {
  const { chartMode, setChartMode } = useSensorDashboard();

  const handleModeChange = (mode: ChartMode) => {
    setChartMode(mode);
  };

  return (
    <div className={styles.container}>
      <span className={styles.label}>Chart Mode</span>
      <div className={styles.toggle}>
        <button
          type="button"
          className={`${styles.option} ${chartMode === "combined" ? styles.active : ""}`}
          onClick={() => handleModeChange("combined")}
          aria-pressed={chartMode === "combined"}
        >
          <svg
            className={styles.icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 12h18" />
          </svg>
          Combined
        </button>
        <button
          type="button"
          className={`${styles.option} ${chartMode === "separate" ? styles.active : ""}`}
          onClick={() => handleModeChange("separate")}
          aria-pressed={chartMode === "separate"}
        >
          <svg
            className={styles.icon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <rect x="3" y="3" width="18" height="5" rx="1" />
            <rect x="3" y="10" width="18" height="5" rx="1" />
            <rect x="3" y="17" width="18" height="5" rx="1" />
          </svg>
          Separate
        </button>
      </div>
    </div>
  );
}
