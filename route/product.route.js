import { Router } from "express";
import productController from "../controller/product.controller.js"

const productRoute = Router();

productRoute.post("/", (req, res) =>
    productController.createProduct(req, res)
);

productRoute.get("/", (req, res) =>
    productController.getAllProducts(req, res)
);

productRoute.get("/:id", (req, res) =>
    productController.getProductById(req, res)
);

productRoute.put("/:id", (req, res) =>
    productController.updateProduct(req, res)
);

productRoute.delete("/:id", (req, res) =>
    productController.deleteProduct(req, res)
);

export default productRoute;
