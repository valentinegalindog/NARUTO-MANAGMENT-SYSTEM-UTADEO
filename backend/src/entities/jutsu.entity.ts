import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable } from 'typeorm';
import { Ninja } from './ninja.entity';

@Entity('jutsus')
export class Jutsu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nombre: string;

  @Column()
  tipo: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @ManyToMany(() => Ninja, ninja => ninja.jutsus)
  @JoinTable({
    name: 'ninja_jutsus',
    joinColumn: { name: 'jutsu_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'ninja_id', referencedColumnName: 'id' }
  })
  ninjas: Ninja[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;
}