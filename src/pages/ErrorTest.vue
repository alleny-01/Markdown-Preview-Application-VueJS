<script setup lang="ts">
import { ref } from 'vue'
import '../styles/ErrorTest.css'

const shouldError = ref(false)

const triggerError = () => {
  shouldError.value = true
  throw new Error('This is a test error to demonstrate the Error Boundary!')
}
</script>

<template>
  <div class="error-test">
    <div class="error-test__container">
      <h1 class="error-test__title">Error Boundary Test</h1>
      <p class="error-test__description">
        Click the button below to trigger an error and see the Error Boundary in action.
      </p>
      <button
        class="error-test__button"
        @click="triggerError"
        aria-label="Trigger error to test error boundary"
      >
        Trigger Error
      </button>
      <router-link to="/" class="error-test__link">
        Back to Home
      </router-link>
    </div>
  </div>
</template>