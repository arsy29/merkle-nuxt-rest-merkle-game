<script setup lang="ts">
import { useGamesService } from '~/utility/services/games/games.service';

const router = useRouter(); 
const sortBy = ref('release_date');
const { getGamesByDateRange } = useGamesService();

const { data: games } = await getGamesByDateRange({
  from: '2015-01-01',
  to: '2017-12-31',
  sortBy,
});
</script>

<template>
  <div class="home-page full-width bg-black text-white">
    <Section class="padding-top-5 padding-bottom-5">
      <div class="home-page__control d-flex justify-end align-center margin-bottom-4">
        <div
          class="text-body font-medium margin-right-2"
          aria-label="Sort By"
          id="sort-by-label">
          Sort By:
        </div>
        <select
          class="padding-1 text-body border-radius-1"
          style="outline: none;"
          aria-describedby="sort-by-label"
          v-model="sortBy">
          <option value="release_date" aria-label="Release Date">Release Date</option>
          <option value="ave_rating" aria-label="Average Rating">Average Rating</option>
        </select>
      </div>
      <CardList
        :list="games"
        itemKey="data.id">
        <template #default="props">
          <CardItem
            :game="props.item">
          </CardItem>
        </template>
      </CardList>
    </Section>
  </div>
</template>