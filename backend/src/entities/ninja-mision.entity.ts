import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, Unique, JoinColumn, RelationId } from 'typeorm';
import { Ninja } from './ninja.entity';
import { Mision } from './mision.entity';

@Entity('ninja_misiones')
@Unique(['ninja', 'mision'])
export class NinjaMision {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Ninja, ninja => ninja.misionesAsignadas)
  @JoinColumn({ name: 'ninja_id' })
  ninja: Ninja;

  @RelationId((nm: NinjaMision) => nm.ninja)
  ninja_id: number;

  @ManyToOne(() => Mision, mision => mision.ninjasAsignados)
  @JoinColumn({ name: 'mision_id' })
  mision: Mision;

  @RelationId((nm: NinjaMision) => nm.mision)
  mision_id: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha_asignacion: Date;

  @Column({ type: 'timestamp', nullable: true })
  fecha_completacion: Date;

  @Column({ 
    type: 'enum', 
    enum: ['asignada', 'completada', 'fallida'],
    default: 'asignada'
  })
  estado: string;
}