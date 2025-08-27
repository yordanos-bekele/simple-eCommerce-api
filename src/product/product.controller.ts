import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AdjustProductDto } from './dto/adjust-Product.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductService } from './product.service';


@ApiTags('Products')
@Controller('products')
export class ProductController {

  constructor(private readonly productsService: ProductService) {}

  @Post()
  create(@Body() dto: CreateProductDto) {
    return this.productsService.createProduct(dto);
  }

  @Put('adjust')
  adjust(@Body() dto: AdjustProductDto) {
    return this.productsService.adjustProduct(dto);
  }

  @Get('status/:productId')
  getStatus(@Param('productId') productId: number) {
    return this.productsService.getStatus(productId);
  }

  
}
