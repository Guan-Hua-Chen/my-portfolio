<script setup lang="ts">
import { project } from '../../data/works';
import SkillTagList from '../ui/SkillTagList.vue';
import VirtualListDemo from '../ui/VirtualListDemo.vue';
</script>

<template>
  <section id="works" class="block-section" aria-labelledby="project-title">
    <div class="wrap">
      <h2 id="project-title">项目实践 <span lang="en">Project</span></h2>
      <article class="columns">
        <div>
          <p class="role">{{ project.role }} · {{ project.period }}</p>
          <h3>{{ project.title }}</h3>
          <p class="summary">{{ project.desc }}</p>
          <SkillTagList :tags="project.tags" />
          <dl>
            <div v-for="[name, detail] in project.notes" :key="name">
              <dt>{{ name }}</dt>
              <dd>{{ detail }}</dd>
            </div>
          </dl>
        </div>
        <VirtualListDemo />
      </article>
    </div>
  </section>
</template>

<style scoped>
.role { color: var(--blue); font-size: 15px; font-weight: 600; margin-bottom: 12px; }
.summary { margin: 14px 0 18px; }
dl div { margin-top: 20px; font-size: 15px; line-height: 1.8; }
dt { font-weight: 600; }
dd { margin-top: 3px; color: var(--muted); }
</style>
