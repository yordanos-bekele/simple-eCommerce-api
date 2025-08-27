import { Test, TestingModule } from '@nestjs/testing';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { AdjustProductDto } from './dto/adjust-Product.dto';
import { NotFoundException, BadRequestException } from '@nestjs/common';

describe('ProductController', () => {
  let controller: ProductController;
  let service: ProductService;

  const mockProductService = {
    createProduct: jest.fn(),
    adjustProduct: jest.fn(),
    getStatus: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductController],
      providers: [{ provide: ProductService, useValue: mockProductService }]
    }).compile();

    controller = module.get<ProductController>(ProductController);
    service = module.get<ProductService>(ProductService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('create', () => {
    it('should call service.createProduct and return result', async () => {
      const dto: CreateProductDto = { productName: 'Test', stock: 10 };
      const result = { id: 1, ...dto };
      mockProductService.createProduct.mockResolvedValue(result);

      expect(await controller.create(dto)).toEqual(result);
      expect(service.createProduct).toHaveBeenCalledWith(dto);
    });
    it('should throw error if service throws', async () => {
      const dto: CreateProductDto = { productName: 'Test', stock: 10};
      mockProductService.createProduct.mockRejectedValue(new BadRequestException('Error'));

      await expect(controller.create(dto)).rejects.toThrow(BadRequestException);
    });
  });

   describe('adjust', () => {
    it('should call service.adjustProduct and return result', async () => {
      const dto: AdjustProductDto = { productId: 1, userId: "test-uuid", amount: 5 };
      const result = { id: 1, stock: 15 };
      mockProductService.adjustProduct.mockResolvedValue(result);

      expect(await controller.adjust(dto)).toEqual(result);
      expect(service.adjustProduct).toHaveBeenCalledWith(dto);
    });
  });
  describe('getStatus', () => {
    it('should call service.getStatus and return result', async () => {
      const productId = 1;
      const result = { id: 1, productName: 'Test', stock: 10 };
      mockProductService.getStatus.mockResolvedValue(result);

      expect(await controller.getStatus(productId)).toEqual(result);
      expect(service.getStatus).toHaveBeenCalledWith(productId);
    });

    it('should throw NotFoundException if service throws', async () => {
      const productId = 99;
      mockProductService.getStatus.mockRejectedValue(new NotFoundException('Product not found'));

      await expect(controller.getStatus(productId)).rejects.toThrow(NotFoundException);
    });
  });
});
