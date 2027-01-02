import * as Product from "../models/productModel.js";

// Allowed categories. Keep the same list in client/js/catalogue.js.
const CATEGORIES = ["mens-shirts", "womens-dresses", "trousers", "outerwear", "shoes", "accessories"];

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

export function getOne(req, res) {
    const product = Product.findById(Number(req.params.id));

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(product);
}

function isValid(data) {
    return data &&
        typeof data.name === "string" &&
        data.name.trim() !== "" &&
        CATEGORIES.includes(data.category) &&
        typeof data.price === "number" &&
        data.price >= 0 &&
        typeof data.image === "string" &&
        Array.isArray(data.images) &&
        data.images.every(img => typeof img === "string");
}

export function create(req, res) {
    if (!isValid(req.body)) {
        return res.status(400).json({ error: "Invalid data" });
    }

    const product = Product.create(req.body);

    return res.status(201).json(product);
}

export function update(req, res) {
    if (!isValid(req.body)) {
        return res.status(400).json({ error: "Invalid data" });
    }

    const product = Product.update(
        Number(req.params.id), req.body
    );

    if (!product) {
        return res.status(404).json({ error: "Product not found" });
    }

    return res.status(200).json(product);
}

export function remove(req, res) {
    const id = Number(req.params.id);

    if (!Product.findById(id)) {
        return res.status(404).json({ error: "Product not found" });
    }

    Product.remove(id);

    return res.sendStatus(204);
}