<script setup lang="ts">
import AppNav from './components/AppNav.vue';
import AppFooter from './components/AppFooter.vue';
</script>

<template>
  <AppNav />
  <main>
    <RouterView />
  </main>
  <AppFooter />
</template>
