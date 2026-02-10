import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'vehicle_live_status' })
export class VehicleLive {

  @PrimaryColumn()
  vehicle_id: string;

  @Column('numeric')
  soc: number;

  @Column('numeric')
  battery_temp: number;

  @Column('numeric')
  last_kwh_dc: number;

  @Column()
  updated_at: Date;
}
