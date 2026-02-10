import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'vehicle_telemetry_history' })
export class VehicleHistory {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  vehicle_id: string;

  @Column('numeric')
  soc: number;

  @Column('numeric')
  kwh_delivered_dc: number;

  @Column('numeric')
  battery_temp: number;

  @Column()
  timestamp: Date;
}
