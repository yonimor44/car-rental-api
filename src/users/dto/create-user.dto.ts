import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty() // אומר לסוואגר: "תציג את השדה הזה בדוקומנטציה"
  @IsString()
  fullName: string;

  @ApiProperty()
  @IsEmail({}, { message: 'Email must be valid' })
  email: string;

  @ApiProperty()
  @IsString()
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  password: string;
}