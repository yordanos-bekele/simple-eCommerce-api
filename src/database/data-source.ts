import 'reflect-metadata';
import { DataSource } from 'typeorm';
import {config} from 'dotenv';
import { Product } from 'src/product/Product.entity';

config();
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432,
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'simple_ecommerce',
  entities: [Product],
  migrations: [__dirname + "/migrations/*{.js,.ts}"],
  synchronize: false, // because i am in development phase
});