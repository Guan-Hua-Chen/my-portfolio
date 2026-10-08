<script setup lang="ts">
import { computed, ref } from 'vue';
import { ChevronDown } from 'lucide-vue-next';
import type { Experience } from '../../types';
import { useRouter } from 'vue-router';

const props = defineProps<{
  experience: Experience;
  index: number;
}>();

/** 默认展示的要点条数，超出的部分折叠到「展开全部」后面 */
const COLLAPSED_COUNT = 2;

const expanded = ref(false);

const formatIndex = (i: number) => String(i + 1).padStart(2, '0');

/** 公司 · 角色，两者都没有时整行不渲染 */
const meta = computed(() =>
  [props.experience.org, props.experience.role].filter(Boolean).join(' · ')
);

const highlights = computed(() => props.experience.highlights ?? []);

const hasMoreHighlights = computed(() => highlights.value.length > COLLAPSED_COUNT);

const visibleHighlights = computed(() =>
  expanded.value ? highlights.value : highlights.value.slice(0, COLLAPSED_COUNT)
);

const router = useRouter();

const handleClick = () => {
  if (props.experience.link) {
    router.push(props.experience.link);
  }
};
</script>

<template>
  <div
    class="glass-panel group relative overflow-hidden rounded-2xl flex flex-col h-full reveal-on-scroll"
    :class="experience.link ? 'cursor-pointer' : ''"
    :style="`transition-delay: ${index * 150}ms`"
    @click="handleClick"
  >
    <div
      class="absolute inset-0 bg-gradient-to-b from-transparent to-orange-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
    ></div>

    <div
      class="h-44 md:h-48 relative p-6 transition-all duration-500 z-10 overflow-hidden"
      :class="
        experience.gallery?.length
          ? ''
          : 'bg-gradient-to-br from-orange-500/10 group-hover:from-orange-500/20 to-transparent'
      "
    >
      <template v-if="experience.gallery?.length">
        <div class="absolute inset-0 grid grid-cols-3 gap-px bg-white/10">
          <img
            v-for="(src, gi) in experience.gallery"
            :key="gi"
            :src="src"
            :alt="`${experience.title} 预览 ${gi + 1}`"
            class="w-full h-full object-cover object-top opacity-95 group-hover:opacity-100 transition-opacity"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div
          class="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/55 to-transparent pointer-events-none"
        ></div>
      </template>

      <component
        v-else
        :is="experience.icon"
        class="w-9 h-9 text-orange-400/80 group-hover:text-orange-400 transition-colors"
      />

      <div
        class="absolute top-4 right-4 text-[10px] font-mono text-orange-400/70 group-hover:text-orange-400 transition-colors z-20"
      >
        经历 // {{ formatIndex(index) }}
      </div>
      <div
        class="mt-auto absolute bottom-6 left-6 right-6 transform transition-transform group-hover:translate-x-2 z-20"
      >
        <h3 class="text-2xl font-serif italic leading-tight">{{ experience.title }}</h3>
        <p class="text-xs font-bold tracking-widest text-[#f4f1ea] opacity-50 uppercase mt-1">
          {{ experience.kind }}
        </p>
      </div>
    </div>

    <div class="p-6 flex-1 bg-white/[0.02] flex flex-col justify-between space-y-6 z-10">
      <div class="space-y-4">
        <p v-if="meta" class="text-[11px] font-mono text-orange-400/80">{{ meta }}</p>

        <p class="text-xs leading-relaxed opacity-70 group-hover:opacity-90 transition-opacity">
          {{ experience.desc }}
        </p>

        <ul v-if="highlights.length" class="space-y-2.5 border-t border-white/5 pt-4">
          <li
            v-for="(highlight, hi) in visibleHighlights"
            :key="hi"
            class="flex gap-2 text-[11px] leading-relaxed opacity-70 group-hover:opacity-90 transition-opacity"
          >
            <span class="mt-[0.45rem] h-px w-3 shrink-0 bg-orange-400/70"></span>
            <span>{{ highlight }}</span>
          </li>
        </ul>

        <button
          v-if="hasMoreHighlights"
          type="button"
          :aria-expanded="expanded"
          class="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-orange-400/80 hover:text-orange-400 transition-colors"
          @click.stop="expanded = !expanded"
        >
          <ChevronDown
            class="w-3.5 h-3.5 transition-transform duration-300"
            :class="expanded ? 'rotate-180' : ''"
            aria-hidden="true"
          />
          {{ expanded ? '收起' : `展开全部 ${highlights.length} 条要点` }}
        </button>
      </div>

      <div>
        <div class="flex flex-wrap gap-2 pt-4 mb-6">
          <span
            v-for="tag in experience.tags"
            :key="tag"
            class="px-3 py-1 bg-white/5 group-hover:bg-white/10 group-hover:border-white/20 transition-all rounded-full text-[11px] border border-white/10"
          >
            {{ tag }}
          </span>
        </div>
        <div class="flex justify-between items-center border-t border-white/5 pt-4">
          <span class="text-[10px] font-mono opacity-40 group-hover:opacity-60 transition-opacity">
            {{ experience.period ?? experience.kind }}
          </span>
          <div
            v-if="experience.link"
            class="w-10 h-10 rounded-full border border-orange-400 flex items-center justify-center text-orange-400 group-hover:bg-orange-400 group-hover:text-black group-hover:scale-110 transition-all duration-300"
          >
            →
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
