"use client";

import { useSensorDashboard } from "../../context/SensorDashboardContext";
import { SensorProperty, SENSOR_PROPERTIES } from "../../types/sensor-data";
import styles from "./PropertySelector.module.css";

export function PropertySelector() {
  const { selectedProperties, setSelectedProperties } = useSensorDashboard();

  const handleToggleProperty = (propertyKey: SensorProperty) => {
    const isSelected = selectedProperties.includes(propertyKey);

    if (isSelected && selectedProperties.length === 1) {
      return;
    }

    const newSelection = isSelected
      ? selectedProperties.filter((key) => key !== propertyKey)
      : [...selectedProperties, propertyKey];

    setSelectedProperties(newSelection);
  };

  const handleSelectAll = () => {
    setSelectedProperties(SENSOR_PROPERTIES.map((property) => property.key));
  };

  const handleDeselectAll = () => {
    setSelectedProperties([SENSOR_PROPERTIES[0].key]);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.title}>Properties</span>
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleSelectAll}
          >
            Select All
          </button>
          <button
            type="button"
            className={styles.actionButton}
            onClick={handleDeselectAll}
          >
            Deselect All
          </button>
        </div>
      </div>
      <div className={styles.properties}>
        {SENSOR_PROPERTIES.map((property) => {
          const isSelected = selectedProperties.includes(property.key);
          return (
            <label
              key={property.key}
              className={`${styles.property} ${isSelected ? styles.selected : ""}`}
            >
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={isSelected}
                onChange={() => handleToggleProperty(property.key)}
              />
              <span
                className={styles.colorIndicator}
                style={{ backgroundColor: property.color }}
              />
              <span className={styles.propertyLabel}>{property.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
