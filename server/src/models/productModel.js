import { pool } from "../db.js";

const selectProducts = `
    SELECT p.id, p.name, p.price, p.image,
           c.slug AS category,
           ARRAY(
               SELECT image_url
               FROM product_images
               WHERE product_id = p.id
               ORDER BY sort_order
           ) AS images
    FROM products p
    JOIN categories c ON p.category_id = c.id
`;

export async function findAll(page = 1, limit = 10) {
    const offset = (page - 1) * limit;

    const result = await pool.query(
        selectProducts + " ORDER BY p.id LIMIT $1 OFFSET $2",
        [limit, offset]
    );

    const count = await pool.query(
        "SELECT COUNT(*) AS total FROM products"
    );

    return {
        data: result.rows,
        page,
        limit,
        total: Number(count.rows[0].total)
    };
}

export async function findById(id) {
    const result = await pool.query(
        selectProducts + " WHERE p.id = $1",
        [id]
    );

    return result.rows[0];
}

async function saveProduct(data, id) {
    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const category = await client.query(
            "SELECT id FROM categories WHERE slug = $1",
            [data.category]
        );

        if (category.rows.length === 0) {
            const error = new Error("Invalid category");
            error.code = "23503";
            throw error;
        }

        const categoryId = category.rows[0].id;

        if (id === undefined) {
            const result = await client.query(
                `INSERT INTO products (name, category_id, price, image)
                 VALUES ($1, $2, $3, $4)
                 RETURNING id`,
                [data.name, categoryId, data.price, data.image]
            );

            id = result.rows[0].id;
        } else {
            const result = await client.query(
                `UPDATE products
                 SET name = $1, category_id = $2,
                     price = $3, image = $4
                 WHERE id = $5`,
                [data.name, categoryId, data.price, data.image, id]
            );

            if (result.rowCount === 0) {
                await client.query("ROLLBACK");
                return null;
            }

            await client.query(
                "DELETE FROM product_images WHERE product_id = $1",
                [id]
            );
        }

        for (let i = 0; i < data.images.length; i++) {
            await client.query(
                `INSERT INTO product_images (product_id, image_url, sort_order)
                 VALUES ($1, $2, $3)`,
                [id, data.images[i], i]
            );
        }

        await client.query("COMMIT");

        return { ...data, id };
    } catch (error) {
        await client.query("ROLLBACK");
        throw error;
    } finally {
        client.release();
    }
}

export async function create(data) {
    return saveProduct(data);
}

export async function update(id, data) {
    return saveProduct(data, id);
}

export async function remove(id) {
    const result = await pool.query(
        "DELETE FROM products WHERE id = $1 RETURNING id",
        [id]
    );

    return result.rows[0];
}
