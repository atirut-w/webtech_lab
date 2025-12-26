import express from "express";
import {
    getAllProducts,
    postProduct,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/products", getAllProducts);
router.post("/products", postProduct);

export default router;
