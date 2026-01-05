<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <h1 class="title">{{ title }}</h1>
</template>

<style scoped>
.title {
  font-size: 2rem;
  font-weight: 500;
  color: var(--text-color);
  margin: 0;
  text-align: center;
}
</style>
