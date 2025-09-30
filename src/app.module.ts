import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ProductModule } from './product/product.module';
import { Product } from './product/Product.entity';
import { TelegramModule } from './telegram/telegram.module';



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
        entities: [Product],
        synchronize: false,
        migrations: [__dirname + "/migrations/*{.js,.ts}"],
      }),
    }),
    ProductModule,
    TelegramModule,],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
