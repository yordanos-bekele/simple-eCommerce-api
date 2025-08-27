import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'yordanos', description: 'User name' })
  @IsString()
  @IsNotEmpty()
  userName: string;

  @ApiProperty({ example: 'yordanos@example.com', description: 'Email' })
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
