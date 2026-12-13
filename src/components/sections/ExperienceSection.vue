<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { internships } from '../../data/works';
import ExperienceCard from '../ui/ExperienceCard.vue';

const section = ref<HTMLElement>();
let collapsed: HTMLDetailsElement[] = [];

function expandForPrint() {
  if (!section.value || collapsed.length) return;
  collapsed = Array.from(section.value.querySelectorAll<HTMLDetailsElement>('details:not([open])'));
  collapsed.forEach((item) => { item.open = true; });
}

function restoreDetails() {
  collapsed.forEach((item) => { item.open = false; });
  collapsed = [];
}

onMounted(() => {
  window.addEventListener('beforeprint', expandForPrint);
  window.addEventListener('afterprint', restoreDetails);
});
onUnmounted(() => {
  window.removeEventListener('beforeprint', expandForPrint);
  window.removeEventListener('afterprint', restoreDetails);
});
</script>

<template>
  <section ref="section" id="experience" class="block-section" aria-labelledby="experience-title">
    <div class="wrap">
      <h2 id="experience-title">实习经历 <span lang="en">Experience</span></h2>
      <div class="stories">
        <ExperienceCard v-for="item in internships" :key="item.org" :experience="item" />
      </div>
    </div>
  </section>
</template>
