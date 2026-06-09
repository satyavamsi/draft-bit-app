const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
};

const FIELDS = "id,firstName,lastName,image,company,address";

interface DummyUser {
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

interface Location {
  id: string;
  name: string;
  description: string;
  image: string;
  latitude: number;
  longitude: number;
}

function toLocation(user: DummyUser): Location {
  return {
    id: String(user.id),
    name: `${user.firstName} ${user.lastName}`,
    description: `${user.company.name} · ${user.address.city}, ${user.address.state}`,
    image: user.image,
    latitude: user.address.coordinates.lat,
    longitude: user.address.coordinates.lng,
  };
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: CORS });
}

export default {
  async fetch(request: Request): Promise<Response> {
    if (request.method === "OPTIONS") return new Response(null, { headers: CORS });

    const { pathname } = new URL(request.url);

    // GET /locations
    if (pathname === "/locations") {
      const res = await fetch(
        `https://dummyjson.com/users?limit=20&select=${FIELDS}`
      );
      if (!res.ok) return json({ error: "Upstream error" }, 502);
      const { users } = (await res.json()) as { users: DummyUser[] };
      return json(users.map(toLocation));
    }

    // GET /locations/:id
    const match = pathname.match(/^\/locations\/(\d+)$/);
    if (match) {
      const res = await fetch(
        `https://dummyjson.com/users/${match[1]}?select=${FIELDS}`
      );
      if (res.status === 404) return json({ error: "Not found" }, 404);
      if (!res.ok) return json({ error: "Upstream error" }, 502);
      const user = (await res.json()) as DummyUser;
      return json(toLocation(user));
    }

    return json({ error: "Not found" }, 404);
  },
};
