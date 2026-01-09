import db from "../services/database.js";

export async function getAllProducts(req, res) {
    console.log(`GET /products`);
    try {
        const products = await db.query(`
            SELECT 
                p."pdId",
                p."pdName",
                p."pdPrice",
                p."pdRemark",
                pt."pdTypeName",
                b."brandName"
            FROM products p
            LEFT JOIN "pdTypes" pt ON p."pdTypeId" = pt."pdTypeId"
            LEFT JOIN brands b ON p."brandId" = b."brandId"
        `);
        return res.status(200).json(products.rows);
    } catch (error) {
        console.error("Error fetching products:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

export async function getProductById(req, res) {
    console.log(`GET /products/${req.params.id}`);
    try {
        const result = await db.query({
            text: `
                SELECT 
                    p."pdId",
                    p."pdName",
                    p."pdPrice",
                    p."pdRemark",
                    pt."pdTypeName",
                    b."brandName"
                FROM products p
                LEFT JOIN "pdTypes" pt ON p."pdTypeId" = pt."pdTypeId"
                LEFT JOIN brands b ON p."brandId" = b."brandId"
                WHERE p."pdId" = $1
            `,
            values: [req.params.id],
        });

        if (result.rows.length === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        return res.status(200).json(result.rows[0]);
    } catch (error) {
        console.error("Error fetching product:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

export async function postProduct(req, res) {
    console.log(`POST /products`);
    const body = req.body;
    console.log(body);

    try {
        if (!(body.pdId && body.pdName && body.pdPrice)) {
            //return res.status(400).json({ error: "Missing required fields" });
            return res.status(400).json({
                error: "La cucaracha, la cucaracha, ya no puede caminar",
            });
        }

        await db.query({
            text: `INSERT INTO products ("pdId", "pdName", "pdPrice", "pdTypeId", "brandId") VALUES ($1, $2, $3, $4, $5)`,
            values: [body.pdId, body.pdName, body.pdPrice, body.pdTypeId, body.brandId],
        });

        body.createDate = new Date().toISOString();
        return res.status(201).json(body);
    } catch (error) {
        console.error("Error creating product:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

export async function putProduct(req, res) {
    console.log(`PUT /products/${req.params.id}`);
    const body = req.body;
    console.log(body);

    try {
        const result = await db.query({
            text: `UPDATE products SET "pdName" = $1, "pdPrice" = $2, "pdRemark" = $3, "pdTypeId" = $4, "brandId" = $5 WHERE "pdId" = $6`,
            values: [body.pdName, body.pdPrice, body.pdRemark, body.pdTypeId, body.brandId, req.params.id],
        });

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        // Fetch and return updated product
        const updated = await db.query({
            text: `
                SELECT 
                    p."pdId",
                    p."pdName",
                    p."pdPrice",
                    p."pdRemark",
                    pt."pdTypeName",
                    b."brandName"
                FROM products p
                LEFT JOIN "pdTypes" pt ON p."pdTypeId" = pt."pdTypeId"
                LEFT JOIN brands b ON p."brandId" = b."brandId"
                WHERE p."pdId" = $1
            `,
            values: [req.params.id],
        });

        const response = updated.rows[0];
        response.updateDate = new Date().toISOString();
        return res.status(200).json(response);
    } catch (error) {
        console.error("Error updating product:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

export async function deleteProduct(req, res) {
    console.log(`DELETE /products/${req.params.id}`);

    try {
        const result = await db.query({
            text: `DELETE FROM products WHERE "pdId" = $1`,
            values: [req.params.id],
        });

        if (result.rowCount === 0) {
            return res.status(404).json({ error: "Product not found" });
        }

        return res.status(204).send();
    } catch (error) {
        console.error("Error deleting product:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}

export async function getProductsByBrand(req, res) {
    console.log(`GET /products/brands/${req.params.id}`);
    try {
        const products = await db.query({
            text: `
                SELECT 
                    p."pdId",
                    p."pdName",
                    p."pdPrice",
                    p."pdRemark",
                    pt."pdTypeName",
                    b."brandName"
                FROM products p
                LEFT JOIN "pdTypes" pt ON p."pdTypeId" = pt."pdTypeId"
                LEFT JOIN brands b ON p."brandId" = b."brandId"
                WHERE p."brandId" = $1
            `,
            values: [req.params.id],
        });
        return res.status(200).json(products.rows);
    } catch (error) {
        console.error("Error fetching products by brand:", error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
}
