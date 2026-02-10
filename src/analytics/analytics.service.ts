import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { VehicleHistory } from '../entities/vehicle-history.entity';
import { MeterHistory } from '../entities/meter-history.entity';
import { DeviceMapping } from '../entities/mapping.entity';

@Injectable()
export class AnalyticsService {

  constructor(
    @InjectRepository(VehicleHistory)
    private vehicleHistoryRepo: Repository<VehicleHistory>,

    @InjectRepository(MeterHistory)
    private meterHistoryRepo: Repository<MeterHistory>,

    @InjectRepository(DeviceMapping)
    private mappingRepo: Repository<DeviceMapping>,
  ) {}

  async get24hPerformance(vehicleId: string) {

    const mapping = await this.mappingRepo.findOne({
      where: { vehicle_id: vehicleId },
    });

    if (!mapping) {
      throw new NotFoundException('Vehicle mapping not found');
    }

    const vehicleStats = await this.vehicleHistoryRepo.query(`
      SELECT
        SUM(kwh_delivered_dc) AS total_dc,
        AVG(battery_temp) AS avg_temp
      FROM vehicle_telemetry_history
      WHERE vehicle_id = $1
      AND timestamp >= NOW() - INTERVAL '24 HOURS'
    `, [vehicleId]);

    const meterStats = await this.meterHistoryRepo.query(`
      SELECT
        SUM(kwh_consumed_ac) AS total_ac
      FROM meter_telemetry_history
      WHERE meter_id = $1
      AND timestamp >= NOW() - INTERVAL '24 HOURS'
    `, [mapping.meter_id]);

    const totalDc = Number(vehicleStats[0]?.total_dc || 0);
    const totalAc = Number(meterStats[0]?.total_ac || 0);

    return {
      totalAc,
      totalDc,
      efficiency: totalAc ? totalDc / totalAc : 0,
      avgBatteryTemp: vehicleStats[0]?.avg_temp || 0,
    };
  }
}
