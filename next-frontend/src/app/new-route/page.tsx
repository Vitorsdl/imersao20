import { MapNewRoute } from "./mapNewRoute";
import { NewRouteForm } from "./newRoutForm";
import { SearchRouteForm } from "./searchRouteForm";

export async function searchDirections(source: string, destination: string) {
  const [sourceResponse, destinationResponse] = await Promise.all([
    fetch(`${process.env.NEST_API_URL}/places?text=${source}`),
    fetch(`${process.env.NEST_API_URL}/places?text=${destination}`),
  ]);

  if (!sourceResponse.ok) {
    throw new Error(
      `Failed to fetch source place: ${sourceResponse.statusText}`,
    );
  }
  if (!destinationResponse.ok) {
    throw new Error(
      `Failed to fetch destination place: ${destinationResponse.statusText}`,
    );
  }

  const [sourceData, destinationData] = await Promise.all([
    sourceResponse.json(),
    destinationResponse.json(),
  ]);

  const placeSourceId = sourceData.candidates[0].place_id;
  const placeDestinationId = destinationData.candidates[0].place_id;

  const directionsResponse = await fetch(
    `${process.env.NEST_API_URL}/directions?originId=${placeSourceId}&destinationId=${placeDestinationId}`,
  );

  if (!directionsResponse.ok) {
    throw new Error(
      `Failed to fetch directions: ${directionsResponse.statusText}`,
    );
  }

  const directionsData = await directionsResponse.json();

  return { directionsData, placeSourceId, placeDestinationId };
}

export async function NewRoutePage({
  searchParams,
}: {
  searchParams: Promise<{
    source?: string | string[];
    destination?: string | string[];
  }>;
}) {
  const params = await searchParams;
  const sourceRaw = params?.source;
  const destinationRaw = params?.destination;

  const source = Array.isArray(sourceRaw) ? sourceRaw[0] : (sourceRaw ?? "");
  const destination = Array.isArray(destinationRaw)
    ? destinationRaw[0]
    : (destinationRaw ?? "");

  const result =
    source && destination ? await searchDirections(source, destination) : null;
  let directionsData = null;
  let placeSourceId = null;
  let placeDestinationId = null;

  if (result) {
    directionsData = result.directionsData;
    placeSourceId = result.placeSourceId;
    placeDestinationId = result.placeDestinationId;
  }

  return (
    <div className="flex flex-1 w-full min-h-[calc(100vh-0px)] h-full">
      <div className="w-1/3 p-4 h-full">
        <h4 className="text-3xl text-contrast mb-2">Nova Rota</h4>
        <SearchRouteForm source={source} destination={destination} />
        {directionsData && (
          <div className="mt-4 p-4 border rounded text-contrast">
            <ul>
              <li className="mb-2">
                <strong>Origem:</strong>{" "}
                {directionsData.routes[0].legs[0].start_address}
              </li>
              <li className="mb-2">
                <strong>Destino:</strong>{" "}
                {directionsData.routes[0].legs[0].end_address}
              </li>
              <li className="mb-2">
                <strong>Distância:</strong>{" "}
                {directionsData.routes[0].legs[0].distance.text}
              </li>
              <li className="mb-2">
                <strong>Duração:</strong>{" "}
                {directionsData.routes[0].legs[0].duration.text}
              </li>
            </ul>
            <NewRouteForm>
              {placeSourceId && (
                <>
                  <input
                    type="hidden"
                    name="sourceId"
                    value={placeSourceId}
                  />
                  <input
                    type="hidden"
                    name="destinationId"
                    value={placeDestinationId}
                  />
                </>
              )}
              <button
                type="submit"
                className="bg-main text-primary font-bold p-2 rounded mt-4"
              >
                Adicionar rota
              </button>
            </NewRouteForm>
          </div>
        )}
      </div>
      <MapNewRoute directionsData={directionsData} />
    </div>
  );
}

export default NewRoutePage;
