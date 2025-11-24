import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger'; // ייבואים חדשים
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { CarCategory } from '../entities/car.entity';

export class CreateCarDto {
  @ApiProperty({ example: 'Toyota', description: 'The manufacturer of the car' })
  @IsString()
  @IsNotEmpty()
  brand: string;

  @ApiProperty({ example: 'Corolla', description: 'The model of the car' })
  @IsString()
  @IsNotEmpty()
  model: string;

  @ApiProperty({ example: 2023, minimum: 2000 })
  @IsNumber()
  @Min(2000)
  year: number;

  @ApiProperty({ example: 'White' })
  @IsString()
  @IsNotEmpty()
  color: string;

  @ApiProperty({ example: '12-345-67' })
  @IsString()
  @IsNotEmpty()
  licensePlate: string;

  @ApiProperty({ example: 150.50, description: 'Price per day' })
  @IsNumber()
  @Min(0)
  dailyPrice: number;

  @ApiPropertyOptional({ example: 'Good condition, minor scratches' }) // שדה אופציונלי
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ enum: CarCategory, default: CarCategory.COMPACT }) // בחירה מתוך רשימה
  @IsEnum(CarCategory)
  @IsOptional()
  category?: CarCategory;
}