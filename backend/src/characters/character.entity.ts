import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Character {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  status: string;

  @Column()
  species: string;

  @Column()
  type: string;

  @Column()
  gender: string;

  @Column()
  image: string;

  @Column('json', { nullable: true })
  origin: {
    name: string;
    url: string;
  };

  @Column('json', { nullable: true })
  location: {
    name: string;
    url: string;
  };
}