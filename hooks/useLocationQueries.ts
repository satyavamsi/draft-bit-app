import { queryOptions, useQuery } from "@tanstack/react-query";
import { API_BASE_URL } from "../constants/config";
import type { Location } from "../types/location";

async function fetchLocations(): Promise<Location[]> {
  const res = await fetch(`${API_BASE_URL}/locations`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function fetchLocation(id: string): Promise<Location> {
  const res = await fetch(`${API_BASE_URL}/locations/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export const locationQueries = {
  all: () =>
    queryOptions({
      queryKey: ["locations"],
      queryFn: fetchLocations,
    }),
  detail: (id: string) =>
    queryOptions({
      queryKey: ["location", id],
      queryFn: () => fetchLocation(id),
      enabled: !!id,
    }),
};

export const useLocations = () => useQuery(locationQueries.all());
export const useLocation = (id: string) => useQuery(locationQueries.detail(id));
