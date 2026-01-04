<script setup lang="ts">
import ErrorBoundary from './components/ErrorBoundary.vue'
import './styles/App.css'
</script>

<template>
  <ErrorBoundary>
    <router-view />
    <footer class="app__footer">
      <p class="app__footer-text">
        Copyright &copy; 2026 Allen Enuma.
      </p>
    </footer>
  </ErrorBoundary>
</template>