import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { User } from '../user/user.entity';
import { Product } from '../product/product.entity';
import { Transactions } from '../transaction/transaction.entity';
import * as dotenv from 'dotenv';

dotenv.config();
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'simple_ecommerce',
  entities: [User, Product, Transactions],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: true, // because i am in development phase
});