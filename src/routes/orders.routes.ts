import { Router } from 'express';
import ordersController from '../controllers/orders.controller';
import jwtMiddleware from '../middleware/auth.middleware';
import ordersMiddleware from '../middleware/orders.middleware';

const ordersRoutes = Router();

ordersRoutes.get('/', ordersController.getAll);

ordersRoutes.post(
  '/', 
  jwtMiddleware.authentication,
  ordersMiddleware.validateUserId,
  ordersMiddleware.validateProductIds,
  ordersController.create,
);

export default ordersRoutes;