import AppDataSource from "../../../config/db.config";
import { Product } from "../Product";

type UpdateProductDTO = {
    idProduct: number;
    price: number;
    title: string;
    description: string;
};

export class UpdateProductUsecase {
    async execute({ idProduct, price, title, description }: UpdateProductDTO) {
        if (price <= 0) {
            throw new Error("price must be greater than 0");
        }

        if (price > 10000) {
            throw new Error("price must be less than 10000");
        }

        if (title.length < 2) {
            throw new Error("title must be at least 2 characters");
        }

        const productRepository = AppDataSource.getRepository(Product);

        const existingProduct = await productRepository.findOneBy({ id: idProduct });

        if (!existingProduct) {
            throw new Error("Product not found");
        }

        existingProduct.title = title;
        existingProduct.description = description;
        existingProduct.price = price;

        try {
            await productRepository.save(existingProduct);
        } catch (error) {
            throw new Error("Error updating product");
        }
    }
}
