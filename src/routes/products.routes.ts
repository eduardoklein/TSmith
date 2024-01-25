import { Router } from 'express';
import ProductsController from '../controllers/products.controller'

const productsRoutes = Router();

productsRoutes.post('/', ProductsController.create);

productsRoutes.get('/', ProductsController.getAll)

export default productsRoutes;