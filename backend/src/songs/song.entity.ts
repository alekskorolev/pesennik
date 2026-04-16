import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { Comment } from '../comments/comment.entity';

@Entity('sings')
export class Song {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  author: string;

  @Column()
  author_id: string;

  @Column()
  user: string;

  @Column()
  user_id: string;

  @Column('text')
  text: string;

  @Column({ nullable: true })
  copylink: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ nullable: true })
  status: string;

  @OneToMany(() => Comment, comment => comment.song)
  comments: Comment[];
}
