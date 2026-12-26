let products = [
    {
        id: 1,
        name: "Basic cotton tee",
        category: "mens-shirts",
        price: 8670,
        image: "photo/blacktshirt1.jpg",
        images: ["photo/blacktshirt1.jpg"]
    },
    {
        id: 2,
        name: "Relaxed linen shirt",
        category: "mens-shirts",
        price: 12450,
        image: "photo/blacktshirt2.jpg",
        images: ["photo/blacktshirt2.jpg"]
    }
];

let nextId = 3;

export function findAll() {
    return products;
}

export function findById(id) {
    return products.find(p => p.id === id);
}

export function create(data) {
    const product = { ...data, id: nextId++ };
    products.push(product);
    return product;
}

export function update(id, data) {
    const product = findById(id);

    if (!product) {
        return null;
    }

    Object.assign(product, data, { id });
    return product;
}

export function remove(id) {
    products = products.filter(p => p.id !== id);
}