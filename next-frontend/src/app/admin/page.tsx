'use client';

import { useEffect, useRef } from "react";
import { useMap } from "@/hooks/useMap";
import { socket } from "@/utils/socket-io";

export function AdminPage() {
    const mapContainerRef =  useRef<HTMLDivElement>(null);
    const map = useMap(mapContainerRef);

    useEffect(() => {
        if (!map) {
          return;
        }

        if (!socket.connected) {
          socket.connect();
        }
    
        socket.on(`server:new-points:list`, async (data: {route_id: string; lat:number; lng: number}) => {
          if (!map.hasRoute(data.route_id)){
            const response = await fetch(`${process.env.NEXT_PUBLIC_NEXT_API_URL}/routes/${data.route_id}`)
            const route = await response.json();
            map.addRouteWithIcons({
            routeId: data.route_id,
            startMarkerOptions:{
              position: route.directions.routes[0].legs[0].start_location,
            },
            endMarkerOptions: {
              position: route.directions.routes[0].legs[0].end_location,
            },
            carMarkerOptions: {
              position: route.directions.routes[0].legs[0].start_location,
            }
          });
          }
          map.moveCar(data.route_id, { lat: data.lat, lng: data.lng });
        });
        return () => {
            socket.disconnect();
        }
      }, [map]);

    return <div className="flex-1 w-full min-h-[calc(100vh-0px)] h-full" ref={mapContainerRef} />
}

export default AdminPage;