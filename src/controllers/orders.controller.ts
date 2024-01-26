import { RequestHandler, Response } from "express";
import ordersService from "../services/orders.service";

const getAll:RequestHandler = async (_req, res): Promise<Response> => {
    const responseObject = await ordersService.getAll();
    return res.status(responseObject.status).json(responseObject.data);
};

export default {
    getAll
}