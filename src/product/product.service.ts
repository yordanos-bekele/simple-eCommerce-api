import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './Product.entity';
import { CreateProductDto } from 'src/dto/product.dto';

@Injectable()
export class ProductService {
    constructor(
        @InjectRepository(Product) 
        private productRepo: Repository<Product>,
    ){}
    async findAll(): Promise<Product[]> {
        return await this.productRepo.find();
    }

    search(term: string){
        return this.productRepo.createQueryBuilder('p')
            .where('p.title ILIKE :t OR p.description ILIKE :t', {t: `%${term}%` })
            .limit(20)
            .getMany();
    }

    create(data: Partial<Product>) {
        const p = this.productRepo.create(data);
        return this.productRepo.save(p);
    }

    //for developement seed
    async seedSample(){
        const exits = await this.productRepo.count();
        if (exits) return ;
        await this.create({title: 'Goffen 100mg', description: 'Expensive pain killer for the rich only', priceCents: 1999, stock: 100, imageUrl: 'https://m.media-amazon.com/images/I/61bG6O6KqkL._AC_SX679_.jpg'})
        await this.create({title: "paracetamol", description: "Cheaper Pain killer for the broke", priceCents: 999, stock: 200, imageUrl: 'https://m.media-amazon.com/images/I/61bG6O6KqkL._AC_SX679_.jpg'})
    }
}
