<script setup lang="ts">
import { works } from '../../data/works';
import ExperienceCard from '../ui/ExperienceCard.vue';
</script>

<template>
  <section id="works" class="py-24 px-6 md:px-12 relative z-10">
    <div class="max-w-7xl mx-auto">
      <div class="mb-16 reveal-on-scroll">
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif font-bold italic text-orange-200">
          项目与实习经历
        </h2>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
        <ExperienceCard
          v-for="(item, i) in works"
          :key="item.title"
          :experience="item"
          :index="i"
        />
      </div>
    </div>
  </section>
</template>
