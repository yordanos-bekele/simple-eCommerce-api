import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsNotEmpty } from 'class-validator';

export class AdjustProductDto {
  @ApiProperty({ example: 'user-uuid', description: 'User ID' })
  @IsString()
  @IsNotEmpty()
  userId: string;

  @ApiProperty({ example: 1, description: 'Product ID' })
  @IsInt()
  @IsNotEmpty()
  productId: number;

  @ApiProperty({ example: 3, description: 'Amount to adjust (can be negative)' })
  @IsInt()
  @IsNotEmpty()
  amount: number;
}
