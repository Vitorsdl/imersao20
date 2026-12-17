import { DirectionsService } from './../maps/directions/directions.service';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { RouteDeliveryStatus } from '@prisma/client';
import { CreateRouteDto } from './dto/create-route.dto';
import { UpdateRouteDto } from './dto/update-route.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as kafkaLib from '@confluentinc/kafka-javascript';

@Injectable()
export class RoutesService {
  constructor(
    private prismaService: PrismaService,
    private DirectionsService: DirectionsService,
    @Inject('KAFKA_PRODUCER') private kafkaProducer: kafkaLib.KafkaJS.Producer,
  ) {}

  async create(createRouteDto: CreateRouteDto) {
    const { available_travel_modes, geocoded_waypoints, routes, request } =
      await this.DirectionsService.getDirections(
        createRouteDto.source_id,
        createRouteDto.destination_id,
      );

    const legs = routes[0].legs[0];
    const route = await this.prismaService.route.create({
      data: {
        name: createRouteDto.name,
        source: {
          name: legs.start_address,
          location: {
            lat: legs.start_location.lat,
            lng: legs.start_location.lng,
          },
        },
        destination: {
          name: legs.end_address,
          location: {
            lat: legs.end_location.lat,
            lng: legs.end_location.lng,
          },
        },
        duration: legs.duration.value,
        distance: legs.distance.value,
        directions: JSON.parse(
          JSON.stringify({
            available_travel_modes,
            geocoded_waypoints,
            routes,
            request,
          }),
        ),
      },
    });

    await this.kafkaProducer.send({
      topic: 'route',
      messages: [
        {
          value: JSON.stringify({
            event: 'RouteCreated',
            id: route.id,
            distance: legs.distance.value,
            directions: legs.steps.reduce(
              (acc, step) => {
                acc.push({
                  lat: step.start_location.lat,
                  lng: step.start_location.lng,
                });
                acc.push({
                  lat: step.end_location.lat,
                  lng: step.end_location.lng,
                });
                return acc;
              },
              [] as { lat: number; lng: number }[],
            ),
          }),
        },
      ],
    });

    return route;
  }

  async startRoute(id: string) {
    const route = await this.prismaService.route.findUnique({
      where: { id },
    });

    if (!route) {
      throw new NotFoundException(`Route ${id} not found`);
    }

    await this.prismaService.routeDriver.upsert({
      where: { route_id: id },
      create: {
        route_id: id,
        status: RouteDeliveryStatus.IN_PROGRESS,
      },
      update: {
        status: RouteDeliveryStatus.IN_PROGRESS,
      },
    });

    await this.kafkaProducer.send({
      topic: 'route',
      messages: [
        {
          value: JSON.stringify({
            event: 'DeliveryStarted',
            route_id: id,
          }),
        },
      ],
    });
  }

  findAll() {
    return this.prismaService.route.findMany();
  }

  async getStats() {
    const [created, inProgress, finished] = await Promise.all([
      this.prismaService.route.count(),
      this.prismaService.routeDriver.count({
        where: { status: RouteDeliveryStatus.IN_PROGRESS },
      }),
      this.prismaService.routeDriver.count({
        where: { status: RouteDeliveryStatus.FINISHED },
      }),
    ]);

    return { created, inProgress, finished };
  }

  findOne(id: string) {
    return this.prismaService.route.findUnique({
      where: { id },
    });
  }

  update(id: string, updateRouteDto: UpdateRouteDto) {
    return this.prismaService.route.update({
      where: { id },
      data: updateRouteDto,
    });
  }

  remove(id: string) {
    return this.prismaService.route.delete({
      where: { id },
    });
  }
}
