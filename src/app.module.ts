import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { CarsModule } from './cars/cars.module';
import { RentalsModule } from './rentals/rentals.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    // 1. טעינת קובץ ה-.env
    ConfigModule.forRoot({
      isGlobal: true, // שיהיה זמין בכל הפרויקט
    }),

    // 2. הגדרת החיבור ל-Database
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
        entities: [__dirname + '/**/*.entity{.ts,.js}'], // טעינה אוטומטית של הטבלאות שניצור
        synchronize: true, // זהירות: זה מעדכן את הטבלאות אוטומטית (מצוין לפיתוח, אסור ב-Production)
      }),
    }),

    UsersModule,

    CarsModule,

    RentalsModule,

    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}