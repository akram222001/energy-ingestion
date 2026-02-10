import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { IngestionService } from './ingestion.service';

@Controller('ingestion')
export class IngestionController {
  constructor(private readonly service: IngestionService) {}

  @Post()
  async ingest(@Body() body: any) {

    if (body.vehicleId) {
      return this.service.handleVehicle(body);
    }

    if (body.meterId) {
      return this.service.handleMeter(body);
    }

    throw new BadRequestException('Invalid payload');
  }
}
