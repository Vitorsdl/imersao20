
import { DirectionsResponseData } from "@googlemaps/google-maps-services-js";
/* eslint-disable @typescript-eslint/no-explicit-any */
export type DirectionsData = DirectionsResponseData & { request: any};

export type routeModel = {
    id: string;
    name: string;
    source: { name: string; location: { lat: number; lng: number } };
    destination: { name: string; location: { lat: number; lng: number } };
    distance: number;
    duration: number;

    //eslint-disable-next-line @typescript-eslint/no-explicit-any
    directions: DirectionsResponseData & { request: any };
    created_at: Date;
    updated_at: Date;
}