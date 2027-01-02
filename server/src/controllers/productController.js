import * as Product from "../models/productModel.js";

export async function list(req, res) {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    if (!Number.isInteger(page) || page <= 0 ||
        !Number.isInteger(limit) || limit <= 0) {
        return res.status(400).json({ error: "Invalid pagination" });
    }

    const products = await Product.findAll(page, limit);

    return res.status(200).json(products);
}

export async function getOne(req, res) {
    const id = Number(req.params.id);

    const product = await Product.findById(id);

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
    const id = Number(req.params.id);

    if (!isValid(req.body)) {
        return res.status(400).json({ error: "Invalid data" });
    }

    const product = await Product.update(id, req.body);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(product);
}

export async function remove(req, res) {
    const id = Number(req.params.id);

    const product = await Product.remove(id);

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.sendStatus(204);
}