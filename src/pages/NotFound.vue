<script setup lang="ts">
import { Home } from 'lucide-vue-next'
import '../styles/NotFound.css'
</script>

<template>
  <div class="not-found">
    <div class="not-found__container">
      <div class="not-found__code">404</div>
      <h1 class="not-found__title">Page Not Found</h1>
      <p class="not-found__description">
        The page you are looking for does not exist or has been moved.
      </p>
      <router-link to="/" class="not-found__button">
        <Home :size="18" aria-hidden="true" />
        Back to Home
      </router-link>
    </div>
  </div>
</template>