<script setup lang="ts">
import moment from 'moment';

const props = defineProps({
	review: {
		type: Object,
		required: true,
	},
});

const rating = computed(() => (
	props.review.rating.toLocaleString('en-US', {
		maximumFractionDigits: 1,
		minimumFractionDigits: 1,
	})
));
const updatedAt = computed(() => (
	moment(props.review.updatedAt).fromNow()
));
</script>

<template>
	<div class="review-card bg-black padding-4 border-radius-2">
		<div class="review-card__header row gap-4 align-center margin-bottom-2">
			<div
				class="text-h3 font-bold text-yellow"
				:aria-label="rating"
				tabIndex="0">
				{{rating}}
			</div>
			<div class="column">
				<div
					class="text-h5 font-bold margin-bottom-1"
					:aria-label="review.user?.username"
					tabIndex="0">
					{{ review.user?.username }}
				</div>
				<div
					class="text-captions font-thin text-light"
					:aria-label="updatedAt"
					tabIndex="0">
					{{ updatedAt }}
				</div>
			</div>
		</div>
		<div class="divider-1 margin-bottom-4"></div>
		<div
			class="text-h6 text-light"
			:aria-label="review.review_text"
			tabIndex="0">
			{{ review.review_text }}
		</div>
	</div>
</template>