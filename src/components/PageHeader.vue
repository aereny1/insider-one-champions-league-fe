<script setup lang="ts">
defineProps<{ title: string }>()
</script>

<template>
  <h1 class="title">{{ title }}</h1>
</template>

<style scoped>
.title {
  font-size: 2em;
  margin-bottom: 1em;
}
</style>
