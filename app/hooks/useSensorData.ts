"use client";

import { useState, useEffect, useCallback } from "react";
import { SensorData } from "../types/sensor-data";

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
  const [data, setData] = useState<SensorData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      if (dateFrom) params.append("dateFrom", dateFrom);
      if (dateTo) params.append("dateTo", dateTo);

      const queryString = params.toString();
      const url = `${API_BASE_URL}/sensor-data${queryString ? `?${queryString}` : ""}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to fetch sensor data: ${response.statusText}`);
      }

      const result = await response.json();
      setData(result);
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      setError(errorMessage);
      setData([]);
    } finally {
      setIsLoading(false);
    }
  }, [dateFrom, dateTo]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, error, refetch: fetchData };
}
