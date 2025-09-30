import { ApiProperty } from '@nestjs/swagger';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany, ManyToMany } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @ApiProperty({ example: 'Goffen 100mg', description: 'The product title' })
  title: string;

  @Column({type:'text', nullable: true })
  @ApiProperty({ example: 'Expensive pain killer for the rich only', description: 'The product description' })
  description?: string;

  @Column({type:'int'})
  @ApiProperty({ example: 1999, description: 'The product price in cents' })
  priceCents: number; // store integer cents (avoid floats)

  @Column({type:'int', default: 0 })
  @ApiProperty({ example: 100, description: 'The product stock quantity' })
  stock: number;

  @Column({ nullable: true })
  imageUrl?: string;
}
