"use client";

import { useSensorDashboard } from "../../context/SensorDashboardContext";
import styles from "./DateRangeFilter.module.css";

type PresetRange = "last24h" | "last7d" | "last30d";

export function DateRangeFilter() {
  const { dateRange, setDateRange } = useSensorDashboard();

  const handleFromChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange({ ...dateRange, from: event.target.value || null });
  };

  const handleToChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setDateRange({ ...dateRange, to: event.target.value || null });
  };

  const handlePresetClick = (preset: PresetRange) => {
    const now = new Date();
    const to = now.toISOString().slice(0, 16);
    let from: string;

    switch (preset) {
      case "last24h":
        from = new Date(now.getTime() - 24 * 60 * 60 * 1000)
          .toISOString()
          .slice(0, 16);
        break;
      case "last7d":
        from = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          .toISOString()
          .slice(0, 16);
        break;
      case "last30d":
        from = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
          .toISOString()
          .slice(0, 16);
        break;
    }

    setDateRange({ from, to });
  };

  const handleClear = () => {
    setDateRange({ from: null, to: null });
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="date-from">
          From
        </label>
        <input
          id="date-from"
          type="datetime-local"
          className={styles.input}
          value={dateRange.from || ""}
          onChange={handleFromChange}
        />
      </div>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="date-to">
          To
        </label>
        <input
          id="date-to"
          type="datetime-local"
          className={styles.input}
          value={dateRange.to || ""}
          onChange={handleToChange}
        />
      </div>
      <div className={styles.presets}>
        <button
          type="button"
          className={styles.presetButton}
          onClick={() => handlePresetClick("last24h")}
        >
          Last 24 Hours
        </button>
        <button
          type="button"
          className={styles.presetButton}
          onClick={() => handlePresetClick("last7d")}
        >
          Last 7 Days
        </button>
        <button
          type="button"
          className={styles.presetButton}
          onClick={() => handlePresetClick("last30d")}
        >
          Last 30 Days
        </button>
        <button
          type="button"
          className={styles.clearButton}
          onClick={handleClear}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
