import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'meter_live_status' })
export class MeterLive {

  @PrimaryColumn()
  meter_id: string;

  @Column('numeric')
  voltage: number;

  @Column('numeric')
  last_kwh_ac: number;

  @Column()
  updated_at: Date;
}
