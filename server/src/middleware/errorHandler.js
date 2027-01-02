export function errorHandler(err, req, res, next) {
    if (err.status === 400) {
        return res.status(400).json({ error: 'Invalid JSON' });
    }

    if (err.code === '23505') {
        return res.status(409).json({ error: 'Already exists' });
    }

    if (err.code === '23503') {
        return res.status(400).json({ error: 'Referenced row does not exist' });
    }

    console.error(err);
    return res.status(500).json({ error: 'Server error' });
}