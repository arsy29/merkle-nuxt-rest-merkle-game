export const fetchImage = function(url: string) {
	if (!url) return null;
	const config = useRuntimeConfig();
	return `${config.public.apiHost}:${config.public.apiPort}${url}`;
}