import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, OneToMany, JoinColumn, RelationId } from 'typeorm';
import { Aldea } from './aldea.entity';
import { Jutsu } from './jutsu.entity';
import { Mision } from './mision.entity';
import { NinjaMision } from './ninja-mision.entity';

@Entity('ninjas')
export class Ninja {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ type: 'enum', enum: ['Genin', 'Chūnin', 'Jōnin'] })
  rango: string;

  @Column({ type: 'int' })
  ataque: number;

  @Column({ type: 'int' })
  defensa: number;

  @Column({ type: 'int' })
  chakra: number;

  @ManyToOne(() => Aldea, aldea => aldea.ninjas)
  @JoinColumn({ name: 'aldea_id' })
  aldea: Aldea;

  @RelationId((ninja: Ninja) => ninja.aldea)
  aldea_id: number;

  @ManyToMany(() => Jutsu, jutsu => jutsu.ninjas)
  @JoinTable({
    name: 'ninja_jutsus',
    joinColumn: { name: 'ninja_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'jutsu_id', referencedColumnName: 'id' }
  })
  jutsus: Jutsu[];

  @OneToMany(() => NinjaMision, ninjaMision => ninjaMision.ninja)
  misionesAsignadas: NinjaMision[];

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created_at: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  updated_at: Date;
}