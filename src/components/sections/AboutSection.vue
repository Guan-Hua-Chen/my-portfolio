<script setup lang="ts">
import { ref } from 'vue';
import { GraduationCap, Briefcase } from 'lucide-vue-next';
import { useTagCloud } from '../../composables/useTagCloud';
import { skillCategories, education, internshipTimeline } from '../../data/skills';
import { skillIconsHTML } from '../../data/skillIcons';
import SkillTagList from '../ui/SkillTagList.vue';

const tagCloudRef = ref<HTMLElement | null>(null);

useTagCloud({
  containerRef: tagCloudRef,
  texts: skillIconsHTML,
});
</script>

<template>
  <section id="about" class="min-h-screen flex items-center py-24 px-6 md:px-12 relative">
    <div class="max-w-7xl mx-auto w-full space-y-16">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div class="space-y-8 reveal-on-scroll">
          <h2 class="text-4xl md:text-5xl lg:text-6xl font-serif font-bold italic text-orange-200">
            关于我
          </h2>
          <div class="space-y-6 opacity-60 font-light leading-relaxed md:text-lg">
            <p>
              我是一名 27 届应届毕业生，也是一名充满热情的前端开发者，致力于构建直观、美观且响应迅速的用户界面。
            </p>
            <p>
              具备扎实的前端基础，熟悉 Vue 3 与 React 生态及 Vite 工程化体系；在实习中参与 LLM Agent
              平台与安全监控可视化平台建设，覆盖 LangGraph 编排、RAG 知识增强、SSE 流式渲染与前端性能优化。
            </p>
          </div>

          <div class="glass-panel rounded-2xl p-6 space-y-4">
            <h3
              class="flex items-center gap-2 text-[10px] uppercase tracking-widest text-orange-400 font-bold"
            >
              <GraduationCap class="w-4 h-4" />
              教育经历
            </h3>
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <p class="text-base font-semibold">{{ education.school }}</p>
              <p class="text-[11px] font-mono opacity-50">{{ education.period }}</p>
            </div>
            <p class="text-xs opacity-60">{{ education.major }}</p>
            <p class="text-[11px] leading-relaxed opacity-50">
              主修课程：{{ education.courses.join(' / ') }}
            </p>
            <ul class="space-y-1.5 pt-3 border-t border-white/5">
              <li
                v-for="award in education.awards"
                :key="award"
                class="flex gap-2 text-[11px] opacity-60"
              >
                <span class="mt-[0.45rem] h-px w-3 shrink-0 bg-orange-400/70"></span>
                <span>{{ award }}</span>
              </li>
            </ul>
          </div>

          <div class="space-y-4">
            <h3
              class="flex items-center gap-2 text-[10px] uppercase tracking-widest text-orange-400 font-bold"
            >
              <Briefcase class="w-4 h-4" />
              实习经历
            </h3>
            <ul class="space-y-4">
              <li
                v-for="item in internshipTimeline"
                :key="item.org"
                class="flex flex-wrap items-baseline justify-between gap-2 border-l border-white/10 pl-4"
              >
                <div>
                  <p class="text-sm">{{ item.org }}</p>
                  <p class="text-[11px] opacity-50">{{ item.role }}</p>
                </div>
                <p class="text-[11px] font-mono opacity-50">{{ item.period }}</p>
              </li>
            </ul>
          </div>
        </div>

        <div
          class="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden glass-panel flex items-center justify-center group flex-col text-center px-6 reveal-on-scroll"
        >
          <div
            class="absolute inset-0 bg-gradient-to-tr from-orange-400/5 to-transparent z-0 transition-opacity duration-500 group-hover:opacity-75"
          ></div>
          <div
            ref="tagCloudRef"
            class="tagcloud-wrapper z-10 w-full h-full flex items-center justify-center"
          ></div>
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-6">
        <div
          v-for="category in skillCategories"
          :key="category.name"
          class="glass-panel rounded-2xl p-6 space-y-4 reveal-on-scroll hover:-translate-y-2 transition-transform duration-300"
        >
          <component :is="category.icon" class="w-7 h-7 text-orange-400" />
          <h3 class="text-[10px] uppercase tracking-widest text-orange-400 font-bold">
            {{ category.name }}
          </h3>
          <SkillTagList :tags="category.items" />
        </div>
      </div>
    </div>
  </section>
</template>
