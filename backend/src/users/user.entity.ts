import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, OneToMany } from 'typeorm';
import { Song } from '../songs/song.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  login: string;

  @Column()
  password: string;

  @Column({ default: false })
  collapseIn: boolean;

  @Column({ nullable: true })
  firstname: string;

  @Column({ nullable: true })
  secondname: string;

  @Column({ nullable: true })
  vklink: string;

  @Column({ nullable: true })
  bdate: Date;

  @CreateDateColumn()
  regTime: Date;

  @Column({ default: false })
  admin: boolean;

  @Column({ default: 0 })
  singCount: number;

  @Column({ nullable: true })
  lastActivity: Date;

  @Column({ nullable: true })
  role: string;

  @Column({ default: false })
  useOld: boolean;

  @OneToMany(() => Song, song => song.user)
  songs: Song[];
}
