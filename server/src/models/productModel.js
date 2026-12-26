let products = [
    { id: 1, title: "T-shirt", price: 17, category: "mens-shirts" },
    { id: 2, title: "Dress", price: 30, category: "womens-dresses" },
    { id: 3, title: "Shoes", price: 40, category: "mens-shoes" }
];

let nextId = 4;

export function getAll() {
    return products;
}

export function getById(id) {
    return products.find(p => p.id === id);
}

export function create(data) {
    const product = {
        id: nextId++,
        title: data.title,
        price: data.price,
        category: data.category
    };

    products.push(product);
    return product;
}

export function update(id, data) {
    const product = getById(id);

    if (!product) return null;

    product.title = data.title;
    product.price = data.price;
    product.category = data.category;

    return product;
}

export function remove(id) {
    products = products.filter(p => p.id !== id);
}