import * as Category from '../models/categoryModel.js';

function fields(body) {
    if (typeof body?.name !== 'string' || typeof body.slug !== 'string') return null;
    const name = body.name.trim();
    const slug = body.slug.trim();
    return name && slug && !name.includes('\0') && !slug.includes('\0') ? { name, slug } : null;
}

function missing(res) {
    return res.status(404).json({ error: 'Category not found' });
}

export async function list(req, res) {
    return res.json(await Category.findAll());
}

export async function getOne(req, res) {
    const row = await Category.findById(Number(req.params.id));
    return row ? res.json(row) : missing(res);
}

export async function create(req, res) {
    const data = fields(req.body);
    if (!data) return res.status(400).json({ error: 'Name and slug are required' });
    const row = await Category.create(data);
    return res.status(201).location('/api/categories/' + row.id).json(row);
}

export async function update(req, res) {
    const data = fields(req.body);
    if (!data) return res.status(400).json({ error: 'Name and slug are required' });
    const row = await Category.update(Number(req.params.id), data);
    return row ? res.json(row) : missing(res);
}

export async function remove(req, res) {
    let removed;
    try {
        removed = await Category.remove(Number(req.params.id));
    } catch (err) {
        if (err.code === '23503' || err.code === '23001') {
            return res.status(400).json({ error: 'Category is used by products' });
        }
        throw err;
    }
    return removed ? res.status(204).end() : missing(res);
}
