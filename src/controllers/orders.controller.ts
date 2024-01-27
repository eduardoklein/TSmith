import { RequestHandler, Response } from "express";
import ordersService from "../services/orders.service";

const getAll:RequestHandler = async (_req, res): Promise<Response> => {
    const responseObject = await ordersService.getAll();
    return res.status(responseObject.status).json(responseObject.data);
};

const create:RequestHandler = async (req, res) => {
  const { productIds, userId } = req.body;
  await ordersService.create(productIds, userId)
  res.status(201).json({ userId, productIds })
};

export default {
    getAll,
    create
}