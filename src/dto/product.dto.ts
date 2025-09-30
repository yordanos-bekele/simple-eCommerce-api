export class CreateProductDto {
    title: string;
    Description?: string;
    priceCents: number;
    stock: number;
    imageUrl?: string;
}