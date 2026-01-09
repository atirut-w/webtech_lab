import express from "express";
import {
    getAllProducts,
    getProductById,
    postProduct,
    putProduct,
    deleteProduct,
    getProductsByBrand,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/products", getAllProducts);
router.get("/products/brands/:id", getProductsByBrand);
router.get("/products/:id", getProductById);
router.post("/products", postProduct);
router.put("/products/:id", putProduct);
router.delete("/products/:id", deleteProduct);

export default router;
