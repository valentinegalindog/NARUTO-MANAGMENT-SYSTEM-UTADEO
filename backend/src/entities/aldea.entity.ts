import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Ninja } from './ninja.entity';

@Entity('aldeas')
export class Aldea {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nombre: string;

  @Column()
  pais: string;

  @OneToMany(() => Ninja, ninja => ninja.aldea)
  ninjas: Ninja[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}