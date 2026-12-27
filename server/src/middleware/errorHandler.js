export function errorHandler(err, req, res, next) {
    if (err.status === 400) {
        return res.status(400).json({ error: 'Invalid JSON' });
    }

    console.error(err);
    res.status(500).json({ error: 'Server error' });
}