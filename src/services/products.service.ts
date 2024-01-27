import ProductModel, 
{ ProductInputtableTypes, ProductSequelizeModel } from '../database/models/product.model';
import { ResponseArray } from '../types/Response';
import { Product } from '../types/Product';

const create = async (product: ProductInputtableTypes): Promise<Omit<Product, 'orderId'>> => {
  const createdProduct = await ProductModel.create({
    name: product.name,
    price: product.price,
    orderId: product.orderId,
  });

  return { 
    id: createdProduct.dataValues.id, 
    name: createdProduct.dataValues.name, 
    price: createdProduct.dataValues.price };
};

const getAll = async (): Promise<ResponseArray<ProductSequelizeModel>> => {
  const productsList = await ProductModel.findAll();
  return { status: 200, data: productsList };
};

export default {
  create,
  getAll,
};