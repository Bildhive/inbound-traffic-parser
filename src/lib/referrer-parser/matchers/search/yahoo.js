export default function (url, referrer) {
    if (!referrer.hostname || referrer.hostname.indexOf('search.yahoo') === -1) {
        return false;
    }

    if (
        referrer.hostname === 'search.yahoo.com' ||
        referrer.hostname.endsWith('.search.yahoo.com')
    ) {
        const description = { type: 'search', source: 'yahoo' };
        const query = referrer.searchParams.get('q');
        if (query) description.query = query;
        return description;
    }

    return false;
}
