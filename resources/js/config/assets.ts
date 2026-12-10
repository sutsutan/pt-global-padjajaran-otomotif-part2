export function getAssetBaseUrl(): string {
    if (typeof document !== 'undefined') {
        const meta = document.querySelector('meta[name="assets-base"]');
        const content = meta?.getAttribute('content');
        if (content) {
            return content.replace(/\/+$/, '');
        }
    }
    return '/assets';
}

export function getEncodedAssetUrl(...segments: string[]): string {
    const base = getAssetBaseUrl();
    const encoded = segments
        .filter(Boolean)
        .map((segment) => encodeURIComponent(segment))
        .join('/');
    return `${base}/${encoded}`;
}
