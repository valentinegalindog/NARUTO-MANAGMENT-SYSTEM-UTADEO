import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { NinjaMision } from './ninja-mision.entity';

@Entity('misiones')
export class Mision {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ type: 'enum', enum: ['D', 'C', 'B', 'A', 'S'] })
  rango: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  recompensa: number;

  @Column({ type: 'enum', enum: ['Genin', 'Chūnin', 'Jōnin'] })
  requisito_rango: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @OneToMany(() => NinjaMision, ninjaMision => ninjaMision.mision)
  ninjasAsignados: NinjaMision[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}