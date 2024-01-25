import { RequestHandler, Request, Response } from "express";
import productsService from "../services/products.service";

const create:RequestHandler = async (req, res): Promise<Response> => {
    const createdProduct = await productsService.create(req.body);
    console.log(createdProduct);
    return res.status(201).json(createdProduct)
}

export default {
    create
}