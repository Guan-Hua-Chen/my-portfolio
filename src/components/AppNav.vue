<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { ArrowUpRight, Github, Menu, X } from 'lucide-vue-next';
import sail from '../assets/sail.svg';
import { navSections, profile } from '../data/skills';
import { useScrollSpy } from '../composables/useScrollSpy';

const { activeSection, scrolled } = useScrollSpy(navSections.map(({ id }) => id));
const menuOpen = ref(false);
const trigger = ref<HTMLButtonElement>();

function dismiss() {
  if (!menuOpen.value) return;
  menuOpen.value = false;
  trigger.value?.focus();
}

function closeOutside(event: Event) {
  if (menuOpen.value && !trigger.value?.closest('header')?.contains(event.target as Node)) {
    menuOpen.value = false;
  }
}

onMounted(() => {
  document.addEventListener('pointerdown', closeOutside);
  document.addEventListener('focusin', closeOutside);
});
onUnmounted(() => {
  document.removeEventListener('pointerdown', closeOutside);
  document.removeEventListener('focusin', closeOutside);
});
</script>

<template>
  <header :class="{ solid: scrolled || menuOpen }" @keydown.esc="dismiss">
    <div class="wrap bar">
      <RouterLink class="brand" to="#home" @click="menuOpen = false">
        <img :src="sail" alt="" width="38" height="38" />
        {{ profile.alias }}
      </RouterLink>
      <button
        ref="trigger"
        class="menu"
        aria-controls="navigation"
        :aria-label="menuOpen ? '关闭导航' : '打开导航'"
        :aria-expanded="menuOpen"
        @click="menuOpen = !menuOpen"
      >
        <component :is="menuOpen ? X : Menu" :size="23" aria-hidden="true" />
      </button>
      <nav id="navigation" aria-label="主导航" :class="{ open: menuOpen }">
        <RouterLink
          v-for="section in navSections"
          :key="section.id"
          :to="'#' + section.id"
          custom
          v-slot="{ href, navigate }"
        >
          <a
            :href="href"
            :aria-current="activeSection === section.id ? 'location' : undefined"
            @click="menuOpen = false; navigate($event)"
          >{{ section.label }}</a>
        </RouterLink>
      </nav>
      <a class="github" :href="profile.github" target="_blank" rel="noopener noreferrer" @click="menuOpen = false">
        <Github :size="18" aria-hidden="true" /> GitHub <ArrowUpRight :size="15" aria-hidden="true" />
      </a>
    </div>
  </header>
</template>

<style scoped>
header {
  position: fixed; inset-inline: 0;
  top: 0;
  z-index: 5;
  transition: background .25s, box-shadow .25s;
}
header.solid {
  background: #fffffff5;
  box-shadow: 0 1px 0 var(--line);
}
.bar, .brand, .github, nav { display: flex; align-items: center; }
.bar { height: 76px; justify-content: space-between; }
.brand { gap: 10px; font: 750 23px/1 Arial, sans-serif; letter-spacing: -.8px; }

.github { background: #ffffff8c; font-size: 14px; font-weight: 600; gap: 8px; border: 1px solid var(--outline); padding: 9px 15px; border-radius: 100px; }
.github:hover { background: var(--ink); color: white; }
nav { gap: clamp(24px, 3.3vw, 52px); }
nav a { position: relative; font-size: 15px; font-weight: 500; color: #374960; padding: 10px 0; }
nav a:hover, nav a[aria-current] { color: var(--blue); }
nav a[aria-current]::after {
  content: ''; position: absolute; bottom: 0; left: 50%; transform: translateX(-50%);
  width: 22px; height: 3px; background: var(--accent); border-radius: 3px;
}
.menu { display: none; }
@media (max-width: 760px) {
  .bar { height: 64px; }
  .brand { font-size: 21px; gap: 8px; }
  .brand img { width: 32px; height: 32px; }
  .github { margin-left: auto; font-size: 13px; gap: 5px; padding: 7px 11px; }
  .menu { order: 1; display: grid; place-items: center; margin: 0 -8px 0 6px; width: 42px; height: 42px; }
  nav { display: none; position: absolute; inset: 100% 0 auto; padding: 14px 0 20px; background: white; box-shadow: 0 16px 18px #11395f12; }
  nav.open { display: flex; flex-direction: column; gap: 6px; }
}
</style>
