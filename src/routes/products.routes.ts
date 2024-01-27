import { Router } from 'express';
import ProductsController from '../controllers/products.controller';
import productsMiddleware from '../middleware/products.middleware';

const productsRoutes = Router();

productsRoutes.post(
  '/', 
  productsMiddleware.validateName, 
  productsMiddleware.validatePrice, 
  ProductsController.create,
);

productsRoutes.get('/', ProductsController.getAll);

export default productsRoutes;