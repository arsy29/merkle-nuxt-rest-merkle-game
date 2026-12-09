<script setup lang="ts">
</script>

<style lang="scss" scoped>
</style>

<template>
	<Section
		class="app-header bg-secondary full-width padding-top-2 padding-bottom-2">
		<div class="full-width row justify-between no-wrap">
			<div
				class="text-white text-h3 font-bold margin-right-auto d-none-sm"
				aria-label="Merkle Games"
				tabIndex="0">
				Merkle Games
			</div>
			<div
				class="text-white text-h3 font-bold margin-right-auto d-none-md d-none-lg"
				aria-label="Merkle Games"
				tabIndex="0">
				MG
			</div>
			<div class="actions row gap-2 align-center">
				<NuxtLink to="/" class="text-white font-medium text-h6">
					HOME
				</NuxtLink>
			</div>
		</div>
	</Section>
</template>