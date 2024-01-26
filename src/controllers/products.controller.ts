import { RequestHandler, Request, Response } from "express";
import productsService from "../services/products.service";

const create:RequestHandler = async (req, res): Promise<Response> => {
    const createdProduct = await productsService.create(req.body);
    return res.status(201).json(createdProduct)
}

const getAll:RequestHandler = async (_req, res): Promise<Response> => {
    const responseObject = await productsService.getAll();
    return res.status(responseObject.status).json(responseObject.data);
};

export default {
    create,
    getAll
}