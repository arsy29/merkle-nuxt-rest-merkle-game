<script setup lang="ts">
import moment from 'moment';
import { useGamesService } from '~/utility/services/games/games.service';
import { fetchImage } from '~/utility/helpers/fetch-image';

const route = useRoute();
const { getGameDetails } = useGamesService();

const { data: details } = await getGameDetails(route.params.gameId);

const imgUrls = computed(() => (
	details.value?.images?.map(
		(image) => (fetchImage(image.image_url)))
));
const imgUrl = ref(imgUrls.value?.[0]);
const developerLogoUrl = computed(() => (
	fetchImage(details.value?.developer?.logo)
));
const publisherLogoUrl = computed(() => (
	fetchImage(details.value?.publisher?.logo)
));
const releaseDate = computed(() => (
	moment(details.value?.release_date).format('MMM DD, YYYY')
));
const rating = computed(() => (
	details.value?.stats?.average_rating.toLocaleString('en-US', {
		maximumFractionDigits: 1,
		minimumFractionDigits: 1,
	})
));
const developerEstablished = computed(() => (
	`Established: ${ details.value?.developer?.country } (${ details.value?.developer?.founded_year})`
));
const publisherEstablished = computed(() => (
	`Established: ${ details.value?.publisher?.country  } (${ details.value?.publisher?.founded_year })`
));

function setImage(newImageUrl: string) {
	imgUrl.value = newImageUrl;
};
</script>

<style lang="scss" scoped>
.game-details__hero-banner {
	width: 100%;
	aspect-ratio: 5 / 2;
	position: relative;
	background: black;
	display: flex;
}
@media (max-width: 767px) {
	.game-details__hero-banner {
		aspect-ratio: 4 / 3;
	}
}
.game-details__hero-banner > * {
	max-width: 1440px;
	margin-left: max(((100lvw - 1440px) / 2), 0px);
	margin-right: auto;
}
.game-details__hero-banner:after {
	content: '';
	height: 100%;
	width: 100%;
	display: block;
	background: linear-gradient(90deg, rgba(0,0,0,0.95) 5%, #0005 35%, #0000 50%, #0005 65%, rgba(0,0,0,0.95) 98%);
	background-repeat: no-repeat;
	position: absolute;
	top: 0;
	left: max(((100lvw - 1444px) / 2), 0px);
	max-width: 1444px;
}
</style>

<template>
	<div class="game-details-page bg-dark text-white">
		<div class="game-details__hero-banner">
			<img
				:src="imgUrl"
				class="fit"
				style="object-fit: cover;">
			<div class="d-flex gap-2 justify-start"
				style="position: absolute;
					bottom: 16px;
					left: 16px;
					z-index: 9;">
				<img
					v-for="imgUrl, index in imgUrls"
					:key="`img-${index}`"
					:src="imgUrl"
					class="border-radius-2 cursor-pointer"
					style="height: 80px;
						width: 80px;
						object-fit: cover;"
					@click="setImage(imgUrl)">
			</div>
		</div>
		<Section class="padding-top-5 padding-bottom-4">
			<div class="d-flex gap-2 margin-bottom-4 text-light">
				<NuxtLink
					to="/"
					class="text-white"
					aria-label="Home">
					Home
				</NuxtLink> /
				<div
					:aria-label="details.title"
					tabIndex="0">
					{{ details.title }}
				</div>
			</div>
			<div class="d-flex justify-between gap-4 full-width align-start no-wrap">
				<div class="column">
					<div
						class="text-h3 font-bold margin-bottom-2"
						:aria-label="details.title"
						tabIndex="0">
						{{ details.title }}
					</div>
					<div class="d-flex gap-2 align-center">
						<div
							class="text-h6 text-light"
							:aria-label="details?.genre?.name"
							tabIndex="0">
							{{ details?.genre?.name }}
						</div> | 
						<div
							class="text-h6 text-light"
							:aria-label="releaseDate"
							tabIndex="0">
							{{ releaseDate }}
						</div>
					</div>
				</div>
				<div
					class="text-h3 font-bold bg-yellow text-black d-flex justify-center align-center padding-3 border-radius-2"
					:aria-label="rating"
					tabIndex="0">
					{{ rating }}
				</div>
			</div>
		</Section>
		<Section class="padding-top-5 padding-bottom-4">
			<div
				class="text-h4 font-bold margin-bottom-2"
				aria-label="About this game"
				tabIndex="0">
				About this game
			</div>
			<div class="divider-1 margin-bottom-5" />
			<div
				class="text-h6 text-light font-regular padding-top-2 padding-bottom-2 border-radius-2"
				:aria-label="details.description"
				tabIndex="0">
				{{ details.description }}
			</div>
		</Section>
		<Section class="padding-top-5 padding-bottom-4">
			<div class="row gap-4">
				<div class="col-sm-12 col-6">
					<div
						class="text-h4 font-bold margin-bottom-2"
						aria-label="Developer"
						tabIndex="0">
						Developer
					</div>
					<div class="divider-1 margin-bottom-5" />
					<div class="row align-center bg-black padding-4 border-radius-2 no-wrap">
						<img
							v-if="developerLogoUrl"
							:src="developerLogoUrl"
							class="margin-right-4 border-radius-2"
							style="height: 60px;
								width: 60px;" />
						<div
							v-else
							class="bg-secondary border-radius-2 text-h4 justify-center align-center row margin-right-4"
							style="height: 60px;
								width: 60px;">
							{{ details.developer.name.slice(0,2).toUpperCase() }}
						</div>
						<div class="column">
							<div
								class="text-h5 font-bold margin-bottom-2"
								:aria-label="details.developer.name"
								tabIndex="0">
								{{ details.developer.name }}
							</div>
							<div
								class="text-h6 text-light font-light"
								:aria-label="developerEstablished"
								tabIndex="0">
								{{ developerEstablished }}
							</div>
						</div>
					</div>
				</div>
				<div class="col-sm-12 col-6">
					<div
						class="text-h4 font-bold margin-bottom-2"
						aria-label="Publisher"
						tabIndex="0">
						Publisher
					</div>
					<div class="divider-1 margin-bottom-5" />
					<div class="row align-center bg-black padding-4 border-radius-2 no-wrap">
						<img
							v-if="publisherLogoUrl"
							:src="publisherLogoUrl"
							class="margin-right-4 border-radius-2"
							style="height: 60px;
								width: 60px;" />
						<div
							v-else
							class="bg-secondary border-radius-2 text-h4 justify-center align-center row margin-right-4"
							style="height: 60px;
								width: 60px;">
							{{ details.publisher.name.slice(0,2).toUpperCase() }}
						</div>
						<div class="column">
							<div
								class="text-h5 font-bold margin-bottom-2"
								:aria-label="details.publisher.name"
								tabIndex="0">
								{{ details.publisher.name }}
							</div>
							<div
								class="text-h6 text-light font-light"
								:aria-label="publisherEstablished"
								tabIndex="0">
								{{ publisherEstablished }}
							</div>
						</div>
					</div>
				</div>
			</div>
		</Section>
		<Section class="padding-top-5 padding-bottom-5`">
			<div
				class="text-h4 font-bold margin-bottom-2"
				aria-label="Reviews"
				tabIndex="0">
				Reviews
			</div>
			<div class="divider-1 margin-bottom-5" />
			<div class="column gap-4">
				<div 
					v-for="review in details.reviews"
					:key="review.id">
					<ReviewCard
						:review="review">
					</ReviewCard>
				</div>
			</div>
		</Section>
	</div>
</template>