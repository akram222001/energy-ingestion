import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { VehicleHistory } from '../entities/vehicle-history.entity';
import { MeterHistory } from '../entities/meter-history.entity';
import { VehicleLive } from '../entities/vehicle-live.entity';
import { MeterLive } from '../entities/meter-live.entity';

@Injectable()
export class IngestionService {

  constructor(
    @InjectRepository(VehicleHistory)
    private vehicleHistoryRepo: Repository<VehicleHistory>,

    @InjectRepository(MeterHistory)
    private meterHistoryRepo: Repository<MeterHistory>,

    @InjectRepository(VehicleLive)
    private vehicleLiveRepo: Repository<VehicleLive>,

    @InjectRepository(MeterLive)
    private meterLiveRepo: Repository<MeterLive>,
  ) {}

  async handleVehicle(dto: any) {

    // 1️⃣ History INSERT
    await this.vehicleHistoryRepo.insert({
      vehicle_id: dto.vehicleId,
      soc: dto.soc,
      kwh_delivered_dc: dto.kwhDeliveredDc,
      battery_temp: dto.batteryTemp,
      timestamp: dto.timestamp,
    });

    // 2️⃣ Live UPSERT
    await this.vehicleLiveRepo
      .createQueryBuilder()
      .insert()
      .values({
        vehicle_id: dto.vehicleId,
        soc: dto.soc,
        battery_temp: dto.batteryTemp,
        last_kwh_dc: dto.kwhDeliveredDc,
        updated_at: dto.timestamp,
      })
      .orUpdate(
        ['soc', 'battery_temp', 'last_kwh_dc', 'updated_at'],
        ['vehicle_id'],
      )
      .execute();

    return { message: 'Vehicle data ingested successfully' };
  }

  async handleMeter(dto: any) {

    // 1️⃣ History INSERT
    await this.meterHistoryRepo.insert({
      meter_id: dto.meterId,
      kwh_consumed_ac: dto.kwhConsumedAc,
      voltage: dto.voltage,
      timestamp: dto.timestamp,
    });

    // 2️⃣ Live UPSERT
    await this.meterLiveRepo
      .createQueryBuilder()
      .insert()
      .values({
        meter_id: dto.meterId,
        voltage: dto.voltage,
        last_kwh_ac: dto.kwhConsumedAc,
        updated_at: dto.timestamp,
      })
      .orUpdate(
        ['voltage', 'last_kwh_ac', 'updated_at'],
        ['meter_id'],
      )
      .execute();

    return { message: 'Meter data ingested successfully' };
  }
}
