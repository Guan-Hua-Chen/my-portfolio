<script setup lang="ts">
defineProps<{ tags: string[] }>();
</script>

<template>
  <ul class="tags" aria-label="技术栈">
    <li v-for="tag in tags" :key="tag">{{ tag }}</li>
  </ul>
</template>

<style scoped>
.tags { display: flex; flex-wrap: wrap; gap: 8px; }
li {
  padding: 5px 11px; border-radius: 7px; background: var(--tag-bg, #edf4ff);
  color: var(--tag-color, #375980); font: 500 13px/1.35 Arial, sans-serif;
}
</style>
