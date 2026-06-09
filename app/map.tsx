import { useLocations } from "../hooks/useLocationQueries";
import { LoadingSpinner } from "../components/LoadingSpinner";
import { ErrorMessage } from "../components/ErrorMessage";
import MapRenderer from "../components/MapRenderer";

export default function MapScreen() {
  const { data: locations, isLoading, isError, error } = useLocations();

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorMessage message={error.message} />;

  return <MapRenderer locations={locations!} />;
}
