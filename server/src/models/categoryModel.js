import { pool } from '../db.js';

export async function findAll() {
    const result = await pool.query(
        'SELECT id, slug, name FROM categories ORDER BY id'
    );

    return result.rows;
}

export async function findById(id) {
    const result = await pool.query(
        'SELECT id, slug, name FROM categories WHERE id = $1',
        [id]
    );

    return result.rows[0] ?? null;
}

export async function create({ slug, name }) {
    const result = await pool.query(
        `INSERT INTO categories (slug, name)
         VALUES ($1, $2)
         RETURNING id, slug, name`,
        [slug, name]
    );

    return result.rows[0];
}

export async function update(id, { slug, name }) {
    const result = await pool.query(
        `UPDATE categories
         SET slug = $1, name = $2
         WHERE id = $3
         RETURNING id, slug, name`,
        [slug, name, id]
    );

    return result.rows[0] ?? null;
}

export async function remove(id) {
    const result = await pool.query(
        'DELETE FROM categories WHERE id = $1',
        [id]
    );

    return result.rowCount === 1;
}