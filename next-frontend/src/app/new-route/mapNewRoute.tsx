'use client';

import { useEffect, useRef } from "react";
import { useMap } from "../../hooks/useMap";
import { DirectionsData } from "@/utils/models";

export type MapNewRouteProps = {
  directionsData: DirectionsData;

}

export function MapNewRoute( props: MapNewRouteProps) {
  const { directionsData } = props;
  const mapContainerRef =  useRef<HTMLDivElement>(null);
  const map = useMap(mapContainerRef);
  
useEffect(() => {
    if (!map || !directionsData) {
      return;
    }

    const leg = directionsData.routes[0].legs[0];

    map.removeAllRoutes();
    map.addRouteWithIcons({
      routeId: "1",
      startMarkerOptions: {
        position: leg.start_location,
      },
      endMarkerOptions: {
        position: leg.end_location,
      },
      carMarkerOptions: {
        position: leg.start_location,
      },
    });
  }, [map, directionsData]);

  return (
    <div className="w-2/3 h-screen" ref={mapContainerRef} />
  );
}