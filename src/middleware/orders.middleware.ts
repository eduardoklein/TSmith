import { RequestHandler } from "express";
import UserModel from "../database/models/user.model";

const validateFields:RequestHandler = async (req, res, next) => {
    const { userId, productIds } = req.body;
    if (!userId) {
        return res.status(400).json({ message: "\"userId\" is required" })
    }
    if (typeof userId !== 'number') {
        return res.status(422).json({ message: "\"userId\" must be a number" })
    }
    const user = await UserModel.findOne({ where: { id: userId } });
    if (!user) {
        return res.status(404).json({ message: "\"userId\" not found" })
    }

    if (!productIds) {
        return res.status(400).json({ message: "\"productIds\" is required" })
    }
    if (!Array.isArray(productIds)) {
        return res.status(422).json({ message: "\"productIds\" must be an array" })
    }
    if (productIds.length === 0) {
        return res.status(422).json({ message: "\"productIds\" must include only numbers" })
    }
    if (!productIds.every((id: any) => typeof id === 'number')) {
        return res.status(422).json({ message: "\"productIds\" must include only numbers" })
    }

    next();
}

export default { 
    validateFields
}