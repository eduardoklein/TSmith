import { Router } from 'express';
import ProductsController from '../controllers/products.controller'

const productsRoutes = Router();

productsRoutes.post('/', ProductsController.create);

export default productsRoutes;