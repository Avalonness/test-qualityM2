import express, {Request, Response} from "express";
const cors = require("cors");
const createProductController = require("../module/product/createProduct/createProduct.controller")
const updateProductController = require("../module/product/updateProduct/updateProduct.controller")

export function buildApp() {
    const app = express();
    app.use(cors());
    app.use(express.json());

    app.get('/api/health', (req: Request, res: Response)=> {
        res.send('OK');
    });

    app.use("/api/product", createProductController);
    app.use("/api/product", updateProductController);


    return app;
}
