export interface SensorData {
  id: number;
  sensorId: string | null;
  stationName: string | null;
  temperatureSensor: number | null;
  phLevel: number | null;
  dissolvedOxygen: number | null;
  electricalConductivity: number | null;
  turbidity: number | null;
  createdAt: string;
}

export type SensorProperty =
  | "temperatureSensor"
  | "phLevel"
  | "dissolvedOxygen"
  | "electricalConductivity"
  | "turbidity";

export const SENSOR_PROPERTIES: {
  key: SensorProperty;
  label: string;
  color: string;
}[] = [
  { key: "temperatureSensor", label: "Temperature (°C)", color: "#ef4444" },
  { key: "phLevel", label: "pH Level", color: "#22c55e" },
  {
    key: "dissolvedOxygen",
    label: "Dissolved Oxygen (mg/L)",
    color: "#3b82f6",
  },
  {
    key: "electricalConductivity",
    label: "Electrical Conductivity (µS/cm)",
    color: "#f59e0b",
  },
  { key: "turbidity", label: "Turbidity (NTU)", color: "#8b5cf6" },
];

export type ViewType = "table" | "chart";
export type ChartMode = "combined" | "separate";

export interface DateRange {
  from: string | null;
  to: string | null;
}
