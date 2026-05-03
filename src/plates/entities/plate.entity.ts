import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity({ name: 'placa', schema: 'extranet' })
export class Plate {
  @PrimaryGeneratedColumn({ name: 'id_placa' })
  id: number;

  @Column({ name: 'numero_placa', type: 'varchar', length: 10, unique: true })
  numero_placa: string;

  @Column({ name: 'marca', type: 'varchar', length: 50, nullable: true })
  marca: string;

  @Column({ name: 'modelo', type: 'varchar', length: 50, nullable: true })
  modelo: string;

  @Column({ name: 'color', type: 'varchar', length: 30, nullable: true })
  color: string;

  @Column({
    name: 'anio_fabricacion',
    type: 'numeric',
    precision: 4,
    scale: 0,
    nullable: true,
  })
  anio_fabricacion: number;

  @Column({
    name: 'propietario_dni',
    type: 'varchar',
    length: 15,
    nullable: true,
  })
  propietario_dni: string;

  @Column({ name: 'estado', type: 'varchar', length: 20, default: 'ACTIVO' })
  estado: string;

  @Column({
    name: 'fecha_registro',
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP',
  })
  fecha_registro: Date;

  @Column({
    name: 'observaciones',
    type: 'varchar',
    length: 500,
    nullable: true,
  })
  observaciones: string;
}
