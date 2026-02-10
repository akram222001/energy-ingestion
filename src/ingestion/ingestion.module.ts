import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';

import { VehicleHistory } from '../entities/vehicle-history.entity';
import { MeterHistory } from '../entities/meter-history.entity';
import { VehicleLive } from '../entities/vehicle-live.entity';
import { MeterLive } from '../entities/meter-live.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      VehicleHistory,
      MeterHistory,
      VehicleLive,
      MeterLive,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}
