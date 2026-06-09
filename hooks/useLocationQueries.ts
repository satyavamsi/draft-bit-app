import { queryOptions, useQuery } from "@tanstack/react-query";
import { API_BASE_URL } from "../constants/config";
import {
  toLocation,
  type DummyUser,
  type DummyUsersResponse,
  type Location,
} from "../types/location";

const FIELDS = "id,firstName,lastName,image,company,address";

async function fetchLocations(): Promise<Location[]> {
  const res = await fetch(`${API_BASE_URL}/users?limit=20&select=${FIELDS}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data: DummyUsersResponse = await res.json();
  return data.users.map(toLocation);
}

async function fetchLocation(id: string): Promise<Location> {
  const res = await fetch(`${API_BASE_URL}/users/${id}?select=${FIELDS}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const user: DummyUser = await res.json();
  return toLocation(user);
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
