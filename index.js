import express from "express";
import db from "./services/database.js";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import productRoute from "./routes/productRoute.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(bodyParser.json());
app.use(productRoute);

app.get("/", (req, res) => {
    console.log(`GET /`);
    res.status(200).json({ message: "OK" });
});

// app.get("/products", async (req, res) => {
//     console.log(`GET /products`);
//     try {
//         const products = await db.query("SELECT * FROM products");
//         return res.status(200).json(products.rows);
//     } catch (error) {
//         console.error("Error fetching products:", error);
//         return res.status(500).json({ error: "Internal Server Error" });
//     }
// });

// app.post("/products", async (req, res) => {
//     console.log(`POST /products`);
//     const body = req.body;
//     console.log(body);

//     try {
//         if (!(body.id && body.name && body.price)) {
//             //return res.status(400).json({ error: "Missing required fields" });
//             return res.status(400).json({
//                 error: "La cucaracha, la cucaracha, ya no puede caminar",
//             });
//         }

//         await db.query({
//             text: `INSERT INTO products (id, name, price, "typeId", "brandId") VALUES ($1, $2, $3, $4, $5)`,
//             values: [body.id, body.name, body.price, body.typeId, body.brandId],
//         });

//         body.createDate = new Date().toISOString();
//         return res.status(201).json(body);
//     } catch (error) {
//         console.error("Error creating product:", error);
//         return res.status(500).json({ error: "Internal Server Error" });
//     }
// });

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}...`);
});
