<script setup lang="ts">
import { GraduationCap, MapPin } from 'lucide-vue-next';
import { education, skillCategories } from '../../data/skills';
import SkillTagList from '../ui/SkillTagList.vue';
</script>

<template>
  <section id="about" class="block-section" aria-labelledby="about-title">
    <div class="wrap">
      <h2 id="about-title">关于我 <span lang="en">About me</span></h2>
      <div class="columns">
        <div class="education">
          <p class="route"><MapPin :size="18" aria-hidden="true" /> 从{{ education.hometown }}到辽宁大连</p>
          <h3>{{ education.school }}</h3>
          <p class="major"><GraduationCap :size="20" aria-hidden="true" />{{ education.major }} · {{ education.degree }} · {{ education.english }}</p>
          <p class="period">{{ education.start }} — {{ education.end }}</p>
          <p class="summary">学物联网让我习惯从两头看问题。比如按下录音键，我既关心界面有没有立刻给出反馈，也想知道声音是怎样被采集、转写和保存的。</p>
          <p class="courses">在校课程包括{{ education.courses.join('、') }}。</p>
        </div>
        <div class="skills">
          <div v-for="category in skillCategories" :key="category.name" class="category">
            <h4><component :is="category.icon" :size="20" aria-hidden="true" />{{ category.name }}</h4>
            <p>{{ category.summary }}</p>
            <SkillTagList :tags="category.items" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.major, .route, h4 { display: flex; align-items: center; gap: 9px; }
.route { color: var(--blue); margin-bottom: 15px; font-size: 15px; }
.major { margin: 12px 0 5px; font-size: 15px; }
.period { color: var(--muted); font: 14px/1.6 Consolas, monospace; }
.summary { margin-block: 20px 12px; }
.courses, .category p { font-size: 15px; line-height: 1.8; color: var(--muted); }
svg { color: var(--accent); flex-shrink: 0; }
.category p { margin: 8px 0 12px; }
.category + .category { padding-top: 22px; margin-top: 22px; border-top: 1px solid var(--line); }
@media (min-width: 961px) and (min-height: 640px) {
  .education { position: sticky; top: 115px; }
}
</style>
