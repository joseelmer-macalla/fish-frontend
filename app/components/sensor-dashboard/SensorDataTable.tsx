"use client";

import { useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { ColDef, ValueFormatterParams } from "ag-grid-community";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { SensorData } from "../../types/sensor-data";
import styles from "./SensorDataTable.module.css";
import { DateTime } from "luxon";

ModuleRegistry.registerModules([AllCommunityModule]);

interface SensorDataTableProps {
  data: SensorData[];
}

const formatNumber = (params: ValueFormatterParams): string => {
  const value = params.value;
  if (value === null || value === undefined) return "—";
  return Number(value).toFixed(2);
};

const formatDateTime = (params: ValueFormatterParams): string => {
  const value = params.value;
  if (!value) return "—";
  return DateTime.fromISO(value).toFormat("MMM dd yyyy");
};

export function SensorDataTable({ data }: SensorDataTableProps) {
  const columnDefs: ColDef<SensorData>[] = useMemo(
    () => [
      {
        field: "id",
        headerName: "ID",
        width: 80,
        sortable: true,
        resizable: true,
      },
      {
        field: "sensorId",
        headerName: "Sensor ID",
        sortable: true,
        resizable: true,
      },
      {
        field: "stationName",
        headerName: "Station Name",
        sortable: true,
        resizable: true,
      },
      {
        field: "temperatureSensor",
        headerName: "Temperature (°C)",
        sortable: true,
        resizable: true,
        valueFormatter: formatNumber,
      },
      {
        field: "phLevel",
        headerName: "pH Level",
        sortable: true,
        resizable: true,
        valueFormatter: formatNumber,
      },
      {
        field: "dissolvedOxygen",
        headerName: "Dissolved Oxygen (mg/L)",
        sortable: true,
        resizable: true,
        valueFormatter: formatNumber,
      },
      {
        field: "electricalConductivity",
        headerName: "Electrical Conductivity (µS/cm)",
        sortable: true,
        resizable: true,
        valueFormatter: formatNumber,
      },
      {
        field: "turbidity",
        headerName: "Turbidity (NTU)",
        sortable: true,
        resizable: true,
        valueFormatter: formatNumber,
      },
      {
        field: "createdAt",
        headerName: "Created At",
        sortable: true,
        resizable: true,
        valueFormatter: formatDateTime,
        flex: 1,
      },
    ],
    [],
  );

  const defaultColDef: ColDef = useMemo(
    () => ({
      sortable: true,
      resizable: true,
    }),
    [],
  );

  return (
    <div className={styles.container}>
      <AgGridReact<SensorData>
        rowData={data}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        domLayout="autoHeight"
        animateRows={true}
        rowSelection="single"
      />
    </div>
  );
}
