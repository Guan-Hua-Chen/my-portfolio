import { onMounted, onUnmounted, ref } from 'vue';

export function useScrollSpy(sectionIds: string[]) {
  const activeSection = ref(sectionIds[0]);

  const scrolled = ref(false);
  const reversedIds = [...sectionIds].reverse();

  function update() {
    scrolled.value = window.scrollY > 30;
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const threshold = window.innerHeight * 0.32;
    for (const id of reversedIds) {
      const section = document.getElementById(id);
      if (section && (bottom || section.getBoundingClientRect().top <= threshold)) {
        activeSection.value = id;
        return;
      }
    }
  }

  onMounted(() => {
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    document.addEventListener('toggle', update, true);
    update();
  });

  onUnmounted(() => {
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
    document.removeEventListener('toggle', update, true);
  });

  return { activeSection, scrolled };
}
