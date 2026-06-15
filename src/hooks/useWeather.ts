import { useState, useEffect } from "react";
import type { Weather } from "../services/weatherService";
import weatherService from "../services/weatherService";
import { CanceledError } from "../services/apiClient";

const useWeather = (city: string) => {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!city) return;

    const { request, cancel } = weatherService.getAll<Weather>({ q: city });

    request
      .then(({ data }) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof CanceledError) return;
        setError(err.message);
        setLoading(false);
      });
    return () => cancel();
  }, [city]);

  return { weather, error, loading, setLoading };
};

export default useWeather;
