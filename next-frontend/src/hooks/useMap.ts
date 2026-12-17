import { setOptions, importLibrary } from "@googlemaps/js-api-loader";
import { useEffect, useState } from "react";
import { getCurrentPosition } from "./geolocation";
import { Map } from "./../utils/map";

export function useMap(containerRef: React.RefObject<HTMLDivElement | null>) {
  const [map, setMap] = useState<Map | null>(null);

  useEffect(() => {
    let isMounted = true;
    if (typeof window === "undefined") return;

    setOptions({
      key: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
      libraries: ["routes", "geometry", "marker"],
    });

    const initMap = async () => {
      if (!containerRef.current) return;

      await Promise.all([
        importLibrary("maps"),
        importLibrary("routes"),
        importLibrary("geometry"),
        importLibrary("marker"),
      ]);

      let position = { lat: -16.686917, lng: -49.264820 }; // fallback

      try {
        const pos = await getCurrentPosition({ enableHighAccuracy: true });

        position = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
      } catch (error) {
        console.warn("Geolocalização falhou, usando fallback:", error);
      }

      const mapInstance = new Map(containerRef.current, {
        mapId: process.env.NEXT_PUBLIC_GOOGLE_MAPS_ID as string,
        zoom: 15,
        center: position,
      });

      setMap(mapInstance);
    };
    initMap();

    return () => {
      isMounted = false;
    };
  }, []);

  return map;
}