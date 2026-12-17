import { Logger } from '@nestjs/common/services/logger.service';
import { RoutesService } from './../routes.service';
import {
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class RoutesDriverGateway {
  @WebSocketServer()
  server: Server;

  private logger = new Logger(RoutesDriverGateway.name);

  constructor(private RoutesService: RoutesService) {}

  @SubscribeMessage('client:new-points')
  async handleMessage(client: any, payload: any) {
    const { route_id } = payload;
    console.log('route_id', route_id);
    const route = await this.RoutesService.findOne(route_id);
    // @ts-expect-error - routes has not been defined
    const { steps } = route.directions.routes[0].legs[0];
    for (const step of steps) {
      const { lat, lng } = step.start_location;
      client.emit(`server:new-points/${route_id}:list`, { route_id, lat, lng });
      client.broadcast.emit(`server:new-points:list`, { route_id, lat, lng });
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay between points

      const { lat: lat2, lng: lng2 } = step.end_location;
      client.emit(`server:new-points/${route_id}:list`, {
        route_id,
        lat: lat2,
        lng: lng2,
      });
      client.broadcast.emit(`server:new-points:list`, {
        route_id,
        lat: lat,
        lng: lng,
      });
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate delay between points
    }
  }

  emitNewPoints(payload: { route_id: string; lat: number; lng: number }) {
    this.logger.log(
      `Emitting new points for route ${payload.route_id} - ${payload.lat}, ${payload.lng}`,
    );
    this.server.emit(`server:new-points/${payload.route_id}:list`, {
      route_id: payload.route_id,
      lat: payload.lat,
      lng: payload.lng,
    });
    this.server.emit(`server:new-points:list`, {
      route_id: payload.route_id,
      lat: payload.lat,
      lng: payload.lng,
    });
  }
}
