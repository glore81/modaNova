import * as Product from "../models/productModel.js";


export function list(req, res) {
    let products = Product.findAll();

    if (req.query.category) {
        products = products.filter(
            p => p.category === req.query.category
        );
    }

    if (req.query.search) {
        products = products.filter(
            p => p.name.toLowerCase().includes(
                String(req.query.search).toLowerCase()
            )
        );
    }

    return res.status(200).json(products);
}

export async function getOne(req, res) {
    const product = await Product.findById(Number(req.params.id));

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(product);
}

function isValid(data) {
    return data &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        typeof data.category === "string" &&
        data.category.trim() !== "" &&
        Number.isInteger(data.price) &&
        data.price >= 0 &&
        typeof data.image === "string" &&
        data.image.trim() !== "" &&
        Array.isArray(data.images) &&
        data.images.every(img =>
            typeof img === "string" && img.trim() !== ""
        );
}

export async function create(req, res) {
    if (!isValid(req.body)) {
        return res.status(400).json({ error: "Invalid data" });
    }

    const product = await Product.create(req.body);

    return res.status(201)
        .location(`/api/products/${product.id}`)
        .json(product);
}

export async function update(req, res) {
    if (!isValid(req.body)) {
        return res.status(400).json({ error: "Invalid data" });
    }

const product = await Product.update(
        Number(req.params.id), req.body
    );

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(product);
}

export async function remove(req, res) {
    const id = Number(req.params.id);

    const product = await Product.findById(id);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    await Product.remove(id);

    return res.sendStatus(204);
}