import { API } from '~/utility/config/index';

export const useGamesService = function() {
	const config = useRuntimeConfig();

	const getGamesByDateRange = function(input: {
		from: string;
		to: string;
		sortBy: string;
	}) {
		return useAsyncData(
			`games-by-date-range`,
			async (_nuxt, { signal }) => {
				const response = await $fetch(`${config.public.apiHost}:${config.public.apiPort}/api/v1/games/by-date-range?from=${input.from}&to=${input.to}`, { signal });
				if (input.sortBy.value === 'release_date') {
					const result = await Promise.all(
						response.ids.slice(0, 15).map((id) => (
							Promise.all([
								$fetch(`${config.public.apiHost}:${config.public.apiPort}/api/v1/games/${id}`, { signal }),
								$fetch(`${config.public.apiHost}:${config.public.apiPort}/api/v1/games/${id}/stats`, { signal }),
							])
						)),
					);
					return result.map(([details, stats]) => ({
						...details.data,
						stats: stats.data,
					}));
				}
				const stats = await Promise.all(
					response.ids.map((id) => (
						$fetch(`${config.public.apiHost}:${config.public.apiPort}/api/v1/games/${id}/stats`, { signal })
					)),
				);
				const result = await Promise.all(
					stats
						.toSorted((a, b) => (b.data.average_rating - a.data.average_rating))
						.slice(0, 15)
						.map((node) => (Promise.all([
							$fetch(`${config.public.apiHost}:${config.public.apiPort}/api/v1/games/${node.data.id}`, { signal }),
							node,
						])))
				);
				return result.map(([details, stats]) => ({
					...details.data,
					stats: stats.data,
				}));
			},
			{
				watch: [ input.sortBy ],
			},
		);
	};

	const getGameDetails = function(gameId: string) {
		return useAsyncData(
			`game-${gameId}`,
			async (_next, { signal }) => {
				const [details, stats] = await Promise.all([
					$fetch(`${config.public.apiHost}:${config.public.apiPort}/api/v1/games/${gameId}`, { signal }),
					$fetch(`${config.public.apiHost}:${config.public.apiPort}/api/v1/games/${gameId}/stats`, { signal }),
				]);
				return {
					...details.data,
					stats: stats.data,
				};
			}
		);
	};

	return {
		getGamesByDateRange,
		getGameDetails,
	};
};

