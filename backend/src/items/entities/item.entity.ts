import { Column, Entity, PrimaryGeneratedColumn, Index } from 'typeorm';

@Entity({ name: 'items' })
export class Item {
  @PrimaryGeneratedColumn()
  id!: number; 

  @Column({ type: 'text' })
  name!: string; 

  @Index()
  @Column({ type: 'timestamp', name: 'created_at', default: () => 'NOW()' })
  createdAt!: Date; 
}