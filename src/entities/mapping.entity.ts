import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity({ name: 'device_mapping' })
export class DeviceMapping {

  @PrimaryColumn()
  vehicle_id: string;

  @Column()
  meter_id: string;
}

