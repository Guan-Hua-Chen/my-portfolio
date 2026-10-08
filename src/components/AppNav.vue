<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { Menu, X } from 'lucide-vue-next';
import { navSections } from '../data/skills';

defineProps<{
  activeSection: string;
  showBackground: boolean;
}>();

const emit = defineEmits<{
  (e: 'navigate', id: string): void;
}>();

const menuOpen = ref(false);
const toggleMenu = () => {
  menuOpen.value = !menuOpen.value;
};

const onNavigate = (id: string) => {
  menuOpen.value = false;
  emit('navigate', id);
};

const closeMenu = () => {
  menuOpen.value = false;
};

/** 移动端下拉面板：Escape 关闭，回到桌面断点后自动收起 */
const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape') closeMenu();
};

const onResize = () => {
  if (window.innerWidth >= 768) closeMenu();
};

onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('resize', onResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('resize', onResize);
});
</script>

<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 h-20 w-full flex items-center justify-between px-6 md:px-12 transition-all duration-500"
    :class="
      showBackground || menuOpen
        ? 'bg-[#0c0c0c]/90 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/50'
        : 'bg-transparent border-transparent'
    "
  >
    <div
      class="text-2xl font-serif italic tracking-tighter cursor-pointer hover:text-orange-300 transition-colors"
      @click="onNavigate('home')"
    >
      Hgcheni.
    </div>

    <button
      type="button"
      class="md:hidden text-[#f4f1ea] uppercase text-xs tracking-widest cursor-pointer active:text-orange-400 transition-colors flex items-center gap-2"
      :aria-expanded="menuOpen"
      aria-controls="mobile-nav-panel"
      @click="toggleMenu"
    >
      <Menu v-if="!menuOpen" class="w-4 h-4" aria-hidden="true" />
      <X v-else class="w-4 h-4" aria-hidden="true" />
      {{ menuOpen ? '关闭' : '菜单' }}
    </button>

    <div class="hidden md:flex gap-8 text-xs uppercase tracking-widest font-semibold opacity-60">
      <button
        v-for="section in navSections"
        :key="section.id"
        @click="onNavigate(section.id)"
        :class="{
          'opacity-100 border-b border-orange-400': activeSection === section.id,
        }"
        class="hover:opacity-100 transition-all hover:-translate-y-0.5 pb-1"
      >
        {{ section.label }}
      </button>
    </div>

    <Transition name="menu-drop">
      <div
        v-if="menuOpen"
        id="mobile-nav-panel"
        class="md:hidden absolute top-full inset-x-0 bg-[#0c0c0c]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/50 flex flex-col py-2"
      >
        <button
          v-for="section in navSections"
          :key="section.id"
          type="button"
          @click="onNavigate(section.id)"
          :class="
            activeSection === section.id
              ? 'text-orange-400 border-orange-400'
              : 'text-[#f4f1ea] opacity-60'
          "
          class="text-left px-6 py-4 text-xs uppercase tracking-widest font-semibold border-l-2 border-transparent hover:opacity-100 hover:border-orange-400/60 transition-all"
        >
          {{ section.label }}
        </button>
      </div>
    </Transition>
  </nav>
</template>

<style scoped>
.menu-drop-enter-active,
.menu-drop-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.menu-drop-enter-from,
.menu-drop-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
