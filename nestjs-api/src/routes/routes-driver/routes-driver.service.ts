import { PrismaService } from './../../prisma/prisma.service';
import { Injectable } from '@nestjs/common';
import { RouteDeliveryStatus } from '@prisma/client';
import { RoutesDriverGateway } from './routes-driver.gateway';

@Injectable()
export class RoutesDriverService {
  constructor(
    private PrismaService: PrismaService,
    private routesGateway: RoutesDriverGateway,
  ) {}

  async processRoute(dto: { route_id: string; lat: number; lng: number }) {
    const routeDriver = await this.PrismaService.routeDriver.upsert({
      include: {
        route: true,
      },
      where: { route_id: dto.route_id },
      create: {
        route_id: dto.route_id,
        points: {
          set: {
            location: {
              lat: dto.lat,
              lng: dto.lng,
            },
          },
        },
      },
      update: {
        points: {
          push: {
            location: {
              lat: dto.lat,
              lng: dto.lng,
            },
          },
        },
      },
    });

    this.routesGateway.emitNewPoints({
      route_id: dto.route_id,
      lat: dto.lat,
      lng: dto.lng,
    });

    const destination = routeDriver.route.destination.location;
    const reachedDestination =
      Math.abs(dto.lat - destination.lat) < 0.0005 &&
      Math.abs(dto.lng - destination.lng) < 0.0005;

    if (reachedDestination) {
      return this.PrismaService.routeDriver.update({
        where: { route_id: dto.route_id },
        data: { status: RouteDeliveryStatus.FINISHED },
        include: { route: true },
      });
    }

    return routeDriver;
  }
}
