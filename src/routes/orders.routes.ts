import { Router } from 'express';
import OrdersController from '../controllers/orders.controller'

const ordersRoutes = Router();

ordersRoutes.get('/', OrdersController.getAll)

export default ordersRoutes;