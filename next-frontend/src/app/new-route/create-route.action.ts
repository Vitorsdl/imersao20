"use server";

import { revalidateTag } from "next/cache";



//eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function createRouteAction(state: any, formData: FormData) {
  const { sourceId, destinationId } = Object.fromEntries(formData);

  console.log("sourceId:", sourceId, "destinationId:", destinationId);

  if (!sourceId || !destinationId) {
    return { error: "Missing source or destination ID" };
  }

  const directionsResponse = await fetch(
    `${process.env.NEST_API_URL}/directions?originId=${sourceId}&destinationId=${destinationId}`,
  );

  if (!directionsResponse.ok) {
    console.error(await directionsResponse.text());
    return { error: "Failed to fetch directions" };
  }

  const directionsData = await directionsResponse.json();
  console.log("directionsData:", directionsData);

  const startAddress = directionsData.routes[0].legs[0].start_address;
  const endAddress = directionsData.routes[0].legs[0].end_address;

  const sourceIdClean = sourceId.toString().replace("place_id:", "");
  const destinationIdClean = destinationId.toString().replace("place_id:", "");

  console.log("Creating route with:", {
    name: `${startAddress} - ${endAddress}`,
    source_Id: sourceIdClean,
    destination_Id: destinationIdClean,
  });

  const response = await fetch(`${process.env.NEST_API_URL}/routes`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({
      name: `${startAddress} - ${endAddress}`,
      source_id: sourceIdClean,
      destination_id: destinationIdClean,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Backend error response:", errorText);
    return { error: "Failed to create route" };
  }

  revalidateTag("routes");

  return { success: true };
}
