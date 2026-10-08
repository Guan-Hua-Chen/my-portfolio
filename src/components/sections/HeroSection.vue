<script setup lang="ts">
import { Github } from 'lucide-vue-next';
import avatarImg from '../../assets/avator.webp';
import heroCodeImg from '../../assets/hero-code.webp';
import heroHardwareImg from '../../assets/hero-hardware.webp';

const emit = defineEmits<{
  (e: 'navigate', id: string): void;
}>();
</script>

<template>
  <section
    id="home"
    class="min-h-screen flex flex-col justify-center relative px-6 md:px-12 pt-20"
  >
    <div class="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-12 items-center">
      <div class="shrink-0 md:flex-1 animate-fade-in-up md:text-left text-center z-10 w-full reveal-on-scroll">
        <span
          class="inline-block text-orange-400 font-semibold text-sm tracking-widest uppercase mb-4"
        >
          前端开发 & AI探索者
        </span>
        <h1
          class="text-5xl sm:text-6xl md:text-[90px] lg:text-[110px] leading-[0.85] font-serif font-bold italic mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-200 to-orange-400"
        >
          个人<br />开发者
        </h1>
        <p
          class="max-w-md mx-auto md:mx-0 text-lg text-orange-100 opacity-60 leading-relaxed font-light mb-8"
        >
          在代码与创意的交汇处，编织无缝的全栈网页体验。
        </p>
        <div class="flex items-center justify-center md:justify-start gap-6">
          <button
            @click="emit('navigate', 'works')"
            class="px-8 py-4 bg-orange-400 text-black font-bold uppercase text-xs tracking-widest hover:bg-orange-300 transition-all rounded-full hover:scale-105 active:scale-95 shadow-lg shadow-orange-500/20"
          >
            查看作品
          </button>
          <div class="h-[1px] w-12 bg-white/20 hidden md:block transition-all hover:w-16"></div>
          <a
            href="https://github.com/Guan-Hua-Chen"
            target="_blank"
            class="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center opacity-60 hover:opacity-100 hover:scale-110 hover:border-orange-400 hover:text-orange-400 transition-all"
          >
            <Github class="w-5 h-5" />
          </a>
        </div>
      </div>

      <div
        class="flex w-full shrink-0 md:flex-1 justify-center items-center relative animate-fade-in-up mt-16 sm:mt-24 md:mt-0 pb-12 md:pb-0 px-4 md:px-0"
      >
        <div
          class="relative w-full max-w-[260px] sm:max-w-[280px] md:max-w-[300px] aspect-[3/4] min-h-[260px]"
        >
          <div
            class="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent rounded-[30px] -rotate-6 transform scale-105 blur-sm z-0 transition-transform duration-500 hover:rotate-[-8deg]"
          ></div>

          <!-- 移动端 z 序提高，避免边角装饰压住主肖像 -->
          <div
            class="absolute inset-0 rounded-2xl overflow-hidden glass-panel border border-white/10 z-20 md:z-10 transform rotate-3 transition-all duration-500 hover:rotate-1 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,157,92,0.2)]"
          >
            <img
              :src="avatarImg"
              alt="个人开发者头像"
              class="w-full h-full object-cover opacity-90 transition-all duration-700 hover:scale-105"
              width="600"
              height="800"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </div>

          <div
            class="absolute -bottom-6 -left-4 w-28 h-28 sm:-bottom-8 sm:-left-12 sm:w-40 sm:h-40 rounded-2xl overflow-hidden glass-panel border border-white/10 z-10 md:z-20 pointer-events-none md:pointer-events-auto transform -rotate-6 transition-all duration-500 hover:rotate-0 hover:scale-110 shadow-xl"
          >
            <img
              :src="heroCodeImg"
              alt="Code"
              class="w-full h-full object-cover opacity-80"
              width="320"
              height="320"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div
            class="absolute -top-4 -right-3 w-24 h-24 sm:-top-6 sm:-right-8 sm:w-32 sm:h-32 rounded-full overflow-hidden glass-panel border border-white/10 z-10 md:z-20 pointer-events-none md:pointer-events-auto transform rotate-12 transition-all duration-500 hover:rotate-0 hover:scale-110 shadow-xl"
          >
            <img
              :src="heroHardwareImg"
              alt="Hardware"
              class="w-full h-full object-cover opacity-80"
              width="256"
              height="256"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </div>
    <div
      class="absolute bottom-10 right-6 md:right-12 gap-4 opacity-50 hidden sm:flex animate-bounce"
    >
      <div class="vertical-text text-[10px] tracking-widest uppercase font-mono">向下滚动</div>
    </div>
  </section>
</template>
