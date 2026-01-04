<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'
import '../styles/ErrorBoundary.css'

const hasError = ref(false)
const errorMsg = ref('')

onErrorCaptured((err) => {
  hasError.value = true
  errorMsg.value = err.toString()
  return false
})

const reload = () => window.location.reload()
</script>

<template>
  <div v-if="hasError" class="error-boundary" role="alert">
    <div class="error-boundary__container">
      <div class="error-boundary__icon">⚠️</div>
      <h1 class="error-boundary__title">Something went wrong</h1>
      <p class="error-boundary__message">
        We encountered an unexpected error. Please try refreshing the page.
      </p>
      <details class="error-boundary__details">
        <summary class="error-boundary__summary">Error details</summary>
        <pre class="error-boundary__error-text">{{ errorMsg }}</pre>
      </details>
      <button class="error-boundary__button" @click="reload">Reload Page</button>
    </div>
  </div>
  <slot v-else />
</template>