import { Controller, Get, Post, Query } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
     constructor(
        private productService: ProductService
    ){}
    @Get()
    findAll(){

        return this.productService.findAll()
    }

    @Get("search")
    search(@Query('term') term:string){
        return this.productService.search(term || "");
    }

    @Post('seed')
    seed(){
        return this.productService.seedSample()
    }
}
