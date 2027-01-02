export async function rates(req, res) {
    let data;
    try {
        const response = await fetch('https://open.er-api.com/v6/latest/KZT', {
            signal: AbortSignal.timeout(5000)
        });
        if (!response.ok) throw new Error('Upstream error');
        data = await response.json();
        const valid = ['USD', 'EUR'].every(key =>
            Number.isFinite(data?.rates?.[key]) && data.rates[key] > 0);
        if (!valid || data.base_code !== 'KZT') throw new Error('Invalid rates');
    } catch {
        return res.status(502).json({ error: 'Exchange rates unavailable' });
    }
    const { USD, EUR } = data.rates;
    return res.json({ base: 'KZT', rates: { USD, EUR } });
}
