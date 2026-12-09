<script setup lang="ts">
import moment from 'moment';
import { fetchImage } from '~/utility/helpers/fetch-image';
const MAX_LEN_DESCRIPTION = 150;

const props = defineProps({
	game: {
		type: Object,
		required: true,
	},
});
const imgUrl = computed(() => (
	fetchImage(props.game?.images?.[0]?.image_url)
));
const releaseDate = computed(() => (
	moment(props.game?.release_date).format('MMM DD, YYYY')
));
const averageRating = computed(() => (
	props.game.stats?.average_rating?.toLocaleString('en-US', { maximumFractionDigits: 1,
		minimumFractionDigits: 1,
	})
));
const description = computed(() => (
	props.game.description.slice(0, MAX_LEN_DESCRIPTION) + (props.game.description.length > MAX_LEN_DESCRIPTION ? '...' : '')
));
</script>

<style lang="scss">
</style>

<template>
	<NuxtLink
		:to="`/games/${game.id}`"
		class="card-item column overflow-hidden border-radius-2 cursor-pointer"
		style="
			border: 1px solid grey;
			height: 100%;"
		:aria-label="game.title"
		tabIndex="0">
		<img
			:src="imgUrl"
			class="
				card-item__image"
			style="height: 240px;
				object-fit: cover;" />
		<div class="card-item__details padding-3">
			<div class="d-flex justify-between align-start gap-2 no-wrap  margin-bottom-4">
				<div class="column">
					<div
						class="text-h5 font-bold text-wrap margin-bottom-2"
						:aria-label="game.title"
						tabIndex="0">
						{{ game.title }}
					</div>
					<div
						class="text-captions text-light font-thin text-wrap"
						:aria-label="`${game?.genre?.name} | ${releaseDate}`"
						tabIndex="0">
						<span
							class="font-regular">
							{{ game?.genre?.name }}
						</span> | {{ releaseDate }}
					</div>
				</div>
				<div
					class="text-h4 text-black font-bold bg-yellow padding-2 
					border-radius-2"
					:aria-label="averageRating"
					tabIndex="0">
					{{ averageRating }}
				</div>
			</div>
			<div
				class="text-body text-light margin-bottom-2"
				:aria-label="description"
				tabIndex="0">
				{{ description }}
			</div>
		</div>
		<!-- <div class="margin-top-auto padding-3 row justify-end">
			<NuxtLink
				:to="`/games/${game.id}`"
				class="text-accent cursor-pointer">
				View Game
			</NuxtLink>
		</div> -->
	</NuxtLink>
</template>