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

app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}...`);
});
