import ProductModel, { ProductInputtableTypes } from "../database/models/product.model";
import { Product } from "../types/Product";

const create = async (product: ProductInputtableTypes): Promise<Omit<Product, 'orderId'>> => {
  const createdProduct = await ProductModel.create({
    name: product.name,
    price: product.price,
    orderId: product.orderId,
  })

  return { id: createdProduct.dataValues.id, name: createdProduct.dataValues.name, price: createdProduct.dataValues.price };
}

export default {
    create
}