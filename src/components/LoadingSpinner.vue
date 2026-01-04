<script setup lang="ts">
import '../styles/LoadingSpinner.css'
</script>

<template>
  <div class="loading-spinner" role="status" aria-live="polite">
    <div class="loading-spinner__circle"></div>
    <span class="loading-spinner__text">Rendering markdown...</span>
  </div>
</template>