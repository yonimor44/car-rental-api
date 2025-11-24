import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RentalsService } from './rentals.service';
import { RentalsController } from './rentals.controller';
import { Rental } from './entities/rental.entity';
import { Car } from '../cars/entities/car.entity';
import { User } from '../users/entities/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Rental, Car, User])], // נותנים גישה לכל הטבלאות
  controllers: [RentalsController],
  providers: [RentalsService],
})
export class RentalsModule {}