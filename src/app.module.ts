import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { TransactionModule } from './transaction/transaction.module';
import { ProductModule } from './product/product.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { Product } from './product/product.entity';
import { Transactions } from './transaction/transaction.entity';
import { User } from './user/user.entity';


@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true, // ConfigService is available globally
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USERNAME'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        entities: [User, Product, Transactions],
        synchronize: true,
        migrations: ['src/database/migrations/*.ts'],
      }),
    }),UserModule, TransactionModule, ProductModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
