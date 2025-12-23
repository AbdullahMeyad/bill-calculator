import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Config {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'decimal', precision: 10, scale: 4 })
  ratePerUnit: number;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  vatPercentage: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  serviceCharge: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
