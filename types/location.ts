export interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  latitude: number;
  longitude: number;
}

// Raw shape returned by dummyjson.com/users
export interface DummyUser {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
  company: { name: string };
  address: {
    city: string;
    state: string;
    coordinates: { lat: number; lng: number };
  };
}

export interface DummyUsersResponse {
  users: DummyUser[];
  total: number;
  skip: number;
  limit: number;
}

export function toLocation(user: DummyUser): Location {
  return {
    id: String(user.id),
    name: `${user.firstName} ${user.lastName}`,
    description: `${user.company.name} · ${user.address.city}, ${user.address.state}`,
    image: user.image,
    latitude: user.address.coordinates.lat,
    longitude: user.address.coordinates.lng,
  };
}
