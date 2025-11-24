import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsUUID } from 'class-validator';

export class CreateRentalDto {
  @ApiProperty({ example: 'd290f1ee-6c54-4b01-90e6-d701748f0851', description: 'ID of the car' })
  @IsUUID()
  carId: string;

  @ApiProperty({ example: 'a123f1ee-6c54-4b01-90e6-d701748f9999', description: 'ID of the user' })
  @IsUUID()
  userId: string;

  @ApiProperty({ example: '2023-11-23T10:00:00Z' })
  @IsDateString() // מוודא שזה תאריך אמיתי
  startDate: Date;

  @ApiProperty({ example: '2023-11-25T10:00:00Z' })
  @IsDateString()
  endDate: Date;
}