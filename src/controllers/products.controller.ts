import { RequestHandler, Request, Response } from "express";
import productsService from "../services/products.service";

const create:RequestHandler = async (req, res): Promise<Response> => {
    const createdProduct = await productsService.create(req.body);
    return res.status(201).json(createdProduct)
}

const getAll:RequestHandler = async (_req, res): Promise<Response> => {
    const productsList = await productsService.getAll();
    return res.status(200).json(productsList);
};

export default {
    create,
    getAll
}