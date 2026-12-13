<script setup lang="ts">
import { ArrowUp, Printer } from 'lucide-vue-next';
import { profile } from '../data/skills';

function printResume() {
  window.print();
}
</script>

<template>
  <footer>
    <div class="wrap">
      <span>© {{ new Date().getFullYear() }} {{ profile.name }}</span>
      <button @click="printResume"><Printer :size="16" aria-hidden="true" />打印简历</button>
      <RouterLink to="#home">返回顶部 <ArrowUp :size="16" aria-hidden="true" /></RouterLink>
    </div>
  </footer>
</template>

<style scoped>
footer { border-top: 1px solid var(--line); background: var(--paper); }
.wrap, button, a { display: flex; align-items: center; gap: 6px; }
.wrap { padding-block: 28px; color: var(--muted); font-size: 14px; }
button { margin-left: auto; margin-right: 24px; }
a:hover, button:hover { color: var(--blue); }
@media (max-width: 400px) {
  .wrap { font-size: 12px; }
  button { margin-right: 8px; }
}
</style>
