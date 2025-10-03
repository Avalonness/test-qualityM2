import { UpdateProductUsecase } from "./updateProduct.usecase";
import { Request, Response } from "express";

const express = require("express");
const router = express.Router();

router.patch('/product', async (req: Request, res: Response) => {
    const { idProduct, title, description, price } = req.body;

    if (!idProduct || !title || !description || !price) {
        return res.status(400).json({ message: "Missing required fields" });
    }

    const updateProductUseCase = new UpdateProductUsecase();

    try {
        const updatedProduct = await updateProductUseCase.execute({ idProduct, title, description, price });
        return res.status(200).json({ message: "Successful"});
    } catch (error: any) {
        return res.status(400).json({ message: error.message });
    }
});

module.exports = router;
