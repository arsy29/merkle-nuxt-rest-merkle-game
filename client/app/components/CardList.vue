<script setup lang="ts">
defineProps({
	list: {
		type: Array,
		default: () => [],
	},
	itemKey: {
		type: String,
		required: true,
	},
});
</script>

<style lang="scss">
</style>

<template>
	<div class="card-list row gap-4">
		<div
			v-for="item in list"
			:key="item[itemKey]"
			class="card-list__item col-sm-12 col-md-6 col-3">
			<slot :item="item"></slot>
		</div>
	</div>
</template>