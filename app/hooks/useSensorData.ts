"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { SensorData } from "../types/sensor-data";
import { DateTime } from "luxon";

interface UseSensorDataOptions {
  dateFrom?: string | null;
  dateTo?: string | null;
}

interface UseSensorDataReturn {
  data: SensorData[];
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

export function useSensorData(
  options: UseSensorDataOptions = {},
): UseSensorDataReturn {
  const { dateFrom, dateTo } = options;
  const [allData, setAllData] = useState<SensorData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const url = `${API_BASE_URL}/sensor-data`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to fetch sensor data: ${response.statusText}`);
      }

      const result = await response.json();

      setAllData(result);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      setAllData([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const filteredData = useMemo(() => {
    let result = allData;
    if (dateFrom || dateTo) {
      result = result.filter((item) => {
        const itemDate = DateTime.fromISO(item.createdAt).toFormat(
          "yyyy-MM-dd",
        );
        if (dateFrom) {
          const fromDate = DateTime.fromISO(dateFrom).toFormat("yyyy-MM-dd");
          console.log(fromDate, itemDate);
          if (itemDate === fromDate) return true;
          if (itemDate < fromDate) return false;
        }
        if (dateTo) {
          const toDate = DateTime.fromISO(dateTo).toFormat("yyyy-MM-dd");
          if (itemDate === toDate) return true;
          if (itemDate > toDate) return false;
        }
        return true;
      });
    }
    return result;
  }, [allData, dateFrom, dateTo]);

  useEffect(() => {
    console.log("triggered");
    fetchData();
  }, [fetchData]);

  return { data: filteredData, isLoading, error, refetch: fetchData };
}
