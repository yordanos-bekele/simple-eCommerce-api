import { Test, TestingModule } from '@nestjs/testing';
import { ProductService } from './product.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Product } from './product.entity';
import { User } from 'src/user/user.entity';
import { Transactions } from 'src/transaction/transaction.entity';
import { ObjectLiteral, Repository } from 'typeorm';
import { BadRequestException, NotFoundException } from '@nestjs/common';

type MockRepository<T extends ObjectLiteral = any> = Partial<Record<keyof Repository<T>, jest.Mock>>;

function createMockRepository<T extends ObjectLiteral = any>(): MockRepository<T> {
  return {
    findOne: jest.fn(),
    findOneBy: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
  };
}

describe('ProductService', () => {
  let service: ProductService;
  let productsRepository: MockRepository<Product>;
  let usersRepository: MockRepository<User>;
  let transactionsRepository: MockRepository<Transactions>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductService,
        { provide: getRepositoryToken(Product), useValue: createMockRepository() },
        { provide: getRepositoryToken(User), useValue: createMockRepository() },
        { provide: getRepositoryToken(Transactions), useValue: createMockRepository() }],
    }).compile();

    service = module.get<ProductService>(ProductService);
    productsRepository = module.get(getRepositoryToken(Product));
    usersRepository = module.get(getRepositoryToken(User));
    transactionsRepository = module.get(getRepositoryToken(Transactions));

  });

  describe('createProduct', () => {
    it('should throw if initial stock is negative', async () => {
      await expect(
        service.createProduct({ productName: 'Test', stock: -5 } as any),
      ).rejects.toThrow(BadRequestException);
    });

    it('should throw if product with same name exists', async () => {
      productsRepository.findOneBy?.mockResolvedValue({ id: 1, productName: 'Test' } as Product);

      await expect(
        service.createProduct({ productName: 'Test', stock: 10 } as any),
      ).rejects.toThrow(BadRequestException);
    });

    it('should create and save a new product', async () => {
      productsRepository.findOneBy?.mockResolvedValue(null);
      productsRepository.create?.mockReturnValue({ productName: 'New', stock: 5 });
      productsRepository.save?.mockResolvedValue({ id: 1, productName: 'New', stock: 5 });

      const result = await service.createProduct({ productName: 'New', stock: 5 } as any);

      expect(productsRepository.create).toHaveBeenCalledWith({ productName: 'New', stock: 5 });
      expect(productsRepository.save).toHaveBeenCalled();
      expect(result).toEqual({ id: 1, productName: 'New', stock: 5 });
    });
  });

  describe('adjustProduct', () => {
    it('should throw if product not found', async () => {
      productsRepository.findOne?.mockResolvedValue(null);
      await expect(service.adjustProduct({ productId: 1, userId: 1, amount: 5 } as any))
        .rejects.toThrow(NotFoundException);
    });

    it('should throw if user not found', async () => {
      productsRepository.findOne?.mockResolvedValue({ id: 1, stock: 10 } as Product);
      usersRepository.findOne?.mockResolvedValue(null);

      await expect(service.adjustProduct({ productId: 1, userId: 1, amount: 5 } as any))
        .rejects.toThrow(NotFoundException);
    });

    it('should throw if stock goes negative', async () => {
      productsRepository.findOne?.mockResolvedValue({ id: 1, stock: 2 } as Product);
      usersRepository.findOne?.mockResolvedValue({ id: "test-uuid" } as User);

      await expect(service.adjustProduct({ productId: 1, userId: 1, amount: -5 } as any))
        .rejects.toThrow(BadRequestException);
    });
    it('should save transaction and update product stock', async () => {
      const product = { id: 1, stock: 10 } as Product;
      const user = { id: "test-uuid" } as User;
      productsRepository.findOne?.mockResolvedValue(product);
      usersRepository.findOne?.mockResolvedValue(user);
      transactionsRepository.create?.mockReturnValue({ id: 1 });
      transactionsRepository.save?.mockResolvedValue({ id: 1 });
      productsRepository.save?.mockResolvedValue({ ...product, stock: 15 });

      const result = await service.adjustProduct({ productId: 1, userId: 1, amount: 5 } as any);

      expect(transactionsRepository.create).toHaveBeenCalledWith({ user, product, amount: 5 });
      expect(transactionsRepository.save).toHaveBeenCalled();
      expect(productsRepository.save).toHaveBeenCalled();
      expect(result.stock).toBe(15);
    });
  });
  describe('getStatus', () => {
    it('should throw if product not found', async () => {
      productsRepository.findOne?.mockResolvedValue(null);
      await expect(service.getStatus(1)).rejects.toThrow(NotFoundException);
    });

    it('should return product if found', async () => {
      productsRepository.findOne?.mockResolvedValue({ id: 1, stock: 20 } as Product);

      const result = await service.getStatus(1);

      expect(result).toEqual({ id: 1, stock: 20 });
    });
  });
});
