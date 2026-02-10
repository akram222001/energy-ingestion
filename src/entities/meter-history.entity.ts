import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'meter_telemetry_history' })
export class MeterHistory {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  meter_id: string;

  @Column('numeric')
  kwh_consumed_ac: number;

  @Column('numeric')
  voltage: number;

  @Column()
  timestamp: Date;
}
