const decodedUrls = new Set<string>();
const inflight = new Map<string, Promise<void>>();
const retained = new Map<string, HTMLImageElement>();

/** Returns true once the browser has fetched and decoded this image URL in the current session. */
export function isImageReady(url: string): boolean {
	return Boolean(url) && decodedUrls.has(url);
}

/**
 * Prefetches and decodes an image off the main thread once per URL.
 * Retaining the Image instance keeps the decoded bitmap warm so swapping `img.src` is instant.
 */
export function warmImage(url: string): Promise<void> {
	if (!url || decodedUrls.has(url)) return Promise.resolve();

	const existing = inflight.get(url);
	if (existing) return existing;

	const img = new Image();
	img.decoding = 'async';
	img.src = url;
	retained.set(url, img);

	const task = (
		typeof img.decode === 'function'
			? img.decode()
			: new Promise<void>((resolve, reject) => {
					if (img.complete) {
						resolve();
						return;
					}
					img.onload = () => resolve();
					img.onerror = () => reject(new Error('Image load failed'));
				})
	)
		.then(() => {
			decodedUrls.add(url);
		})
		.catch(() => {
			retained.delete(url);
		})
		.finally(() => {
			inflight.delete(url);
		});

	inflight.set(url, task);
	return task;
}
