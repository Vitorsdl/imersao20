import { Controller, Get, Query, BadRequestException } from '@nestjs/common';
import { DirectionsService } from './directions.service';

@Controller('directions')
export class DirectionsController {
  constructor(private directionsService: DirectionsService) {}

  @Get()
  getDirections(
    @Query('originId') originId: string,
    @Query('destinationId') destinationId: string,
  ) {
    if (!originId || !destinationId) {
      throw new BadRequestException(
        'originId and destinationId query parameters are required',
      );
    }
    return this.directionsService.getDirections(originId, destinationId);
  }
}
