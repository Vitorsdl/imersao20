import { Controller, Logger } from '@nestjs/common';
import { MessagePattern } from '@nestjs/microservices';
import { RoutesService } from './routes.service';
import { KafkaContext } from '../kafka/kafka-context';

@Controller()
export class RoutesConsumer {
  private logger = new Logger(RoutesConsumer.name);

  constructor(private routeService: RoutesService) {}

  @MessagePattern('freight')
  async updateFreight(payload: KafkaContext) {
    this.logger.log(
      `Received message for topic ${payload.topic}`,
      payload.messageValue,
    );
    const { route_id, amount } = payload.messageValue;

    await this.routeService.update(route_id, { freight: amount });
  }
}
