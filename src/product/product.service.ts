import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transactions } from 'src/transaction/transaction.entity';
import { User } from 'src/user/user.entity';
import { Repository } from 'typeorm';
import { AdjustProductDto } from './dto/adjust-Product.dto';
import { CreateProductDto } from './dto/create-product.dto';
import { Product } from './product.entity';

@Injectable()
export class ProductService {
    constructor(
    @InjectRepository(Product) private productsRepository: Repository<Product>,
    @InjectRepository(User) private usersRepository: Repository<User>,
    @InjectRepository(Transactions) private transactionsRepository: Repository<Transactions>,
  ) {}

  async createProduct(incomingData: CreateProductDto) {
    if (incomingData && incomingData.stock < 0) throw new BadRequestException('Initial stock cannot be negative');
    const existingProduct = await this.productsRepository.findOneBy({ productName: incomingData.productName });
    if (existingProduct) throw new BadRequestException('Product with this name already exists');
    const product = this.productsRepository.create(incomingData);
    return this.productsRepository.save(product);
  }

  async adjustProduct(dataUpdate: AdjustProductDto) {
    const product = await this.productsRepository.findOne({ where: { id: dataUpdate.productId } });
    if (!product) throw new NotFoundException('Product not found');

    const user = await this.usersRepository.findOne({ where: { id: dataUpdate.userId } });
    if (!user) throw new NotFoundException('User not found');

    product.stock += dataUpdate.amount;
    if (product.stock < 0) throw new BadRequestException('Insufficient stock');

    const tx = this.transactionsRepository.create({
      user,
      product,
      amount: dataUpdate.amount,
    });

    await this.transactionsRepository.save(tx);
    return this.productsRepository.save(product);
  }

  async getStatus(productId: number) {
    const product = await this.productsRepository.findOne({ where: { id: productId } });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }
}
