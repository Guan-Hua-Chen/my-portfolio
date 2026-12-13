<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next';
import type { Internship } from '../../types';
import SkillTagList from './SkillTagList.vue';

defineProps<{ experience: Internship }>();
</script>

<template>
  <article>
    <div class="meta">
      <span class="badge"><component :is="experience.icon" :size="26" aria-hidden="true" /></span>
      <div>
        <h3>{{ experience.org }}</h3>
        <p>{{ experience.role }}</p>
      </div>
      <span class="date">{{ experience.period }}</span>
    </div>
    <h4>{{ experience.title }}</h4>
    <p class="summary">{{ experience.desc }}</p>
    <SkillTagList :tags="experience.tags" />
    <details>
      <summary>
        <span class="more">展开技术细节</span><span class="less">收起技术细节</span>
        <ChevronDown :size="17" aria-hidden="true" />
      </summary>
      <p class="company">{{ experience.company }}</p>
      <dl>
        <div v-for="[name, detail] in experience.highlights" :key="name">
          <dt>{{ name }}</dt>
          <dd>{{ detail }}</dd>
        </div>
      </dl>
    </details>
  </article>
</template>

<style scoped>
article {
  --tint: #eef6ff; --action: var(--blue);
  padding: clamp(24px, 2.65vw, 38px);
  background: linear-gradient(150deg, var(--tint), white 55%);
  border-radius: 23px; border: 1px solid var(--line);
}
article:nth-child(even) {
  --tint: #e9faf7; --tag-bg: #e9f8f4; --tag-color: #206755; --action: #137667;
  border-color: #d6ede7;
}
.meta { display: flex; align-items: center; gap: 14px; }
.badge {
  display: grid; place-items: center; color: var(--action); background: white;
  width: 52px; height: 52px; border-radius: 16px; box-shadow: 0 4px 16px #1b619713;
}
.meta p, .company { color: var(--muted); font-size: 14px; }
.date { margin-left: auto; font: 14px/1.4 Consolas, monospace; color: var(--muted); }
h4 { font-size: clamp(18px, 1.55vw, 22px); margin: 27px 0 10px; }
.summary { margin-bottom: 20px; }
summary {
  cursor: pointer; display: flex; align-items: center; justify-content: space-between;
  color: var(--action); margin: 24px 0 -9px; padding: 17px 0 8px;
  border-top: 1px solid var(--line); font-size: 14px; font-weight: 600;
}
summary::-webkit-details-marker { display: none; }
.less, details[open] .more { display: none; }
details[open] .less { display: inline; }
details[open] svg { transform: rotate(180deg); }
.company { margin-top: 18px; }
dl div { margin-top: 16px; font-size: 15px; line-height: 1.85; }
dt { font-weight: 600; }
dd { color: var(--muted); }
@media (max-width: 960px) {
  .meta { flex-wrap: wrap; column-gap: 12px; row-gap: 8px; }
  .date { font-size: 13px; }
  .badge { width: 42px; height: 42px; border-radius: 12px; }
}
@media (max-width: 390px) {
  .date { width: 100%; margin-left: 54px; }
  h4 { margin-top: 18px; }
}
</style>
