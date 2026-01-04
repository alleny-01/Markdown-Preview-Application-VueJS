<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'
import { marked } from 'marked'
import { Copy, Download, RefreshCw, Eye, Edit3 } from 'lucide-vue-next'
import LoadingSpinner from './LoadingSpinner.vue'
import { DEFAULT_MARKDOWN } from '../constants'
import '../styles/MarkdownEditor.css'

marked.setOptions({ breaks: true, gfm: true })

const markdown = ref(DEFAULT_MARKDOWN)
const renderedHtml = ref(marked.parse(DEFAULT_MARKDOWN))
const isLoading = ref(false)
const copySuccess = ref(false)
let timer: ReturnType<typeof setTimeout>

watch(markdown, (newVal) => {
  if (newVal.length > 5000) isLoading.value = true
  
  clearTimeout(timer)
  timer = setTimeout(async () => {
    try {
      renderedHtml.value = await marked.parse(newVal)
    } catch (error) {
      renderedHtml.value = '<p style="color: red;">Error parsing markdown</p>'
    } finally {
      isLoading.value = false
    }
  }, 100)
}, { immediate: true })

onUnmounted(() => clearTimeout(timer))

const handleCopyHtml = async () => {
  await navigator.clipboard.writeText(renderedHtml.value as string)
  copySuccess.value = true
  setTimeout(() => copySuccess.value = false, 2000)
}

const handleDownloadHtml = () => {
  const blob = new Blob([renderedHtml.value as string], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'markdown-preview.html'
  a.click()
  URL.revokeObjectURL(url)
}
</script>

<template>
  <div class="markdown-editor">
    <header class="markdown-editor__header">
      <div class="markdown-editor__header-content">
        <h1 class="markdown-editor__title">
          <Eye class="markdown-editor__title-icon" /> Markdown Preview
        </h1>
        <div class="markdown-editor__actions">
          <button class="markdown-editor__button markdown-editor__button--secondary" @click="markdown = DEFAULT_MARKDOWN">
            <RefreshCw :size="18" /> Reset
          </button>
          <button class="markdown-editor__button markdown-editor__button--secondary" @click="handleCopyHtml">
            <Copy :size="18" /> {{ copySuccess ? 'Copied!' : 'Copy HTML' }}
          </button>
          <button class="markdown-editor__button markdown-editor__button--primary" @click="handleDownloadHtml">
            <Download :size="18" /> Download
          </button>
        </div>
      </div>
    </header>

    <main class="markdown-editor__main">
      <div class="markdown-editor__container">
        <section class="markdown-editor__panel">
          <div class="markdown-editor__panel-header markdown-editor__panel-title"><Edit3 class="markdown-editor__panel-icon"/> Editor</div>
          <textarea v-model="markdown" class="markdown-editor__textarea" spellcheck="false" />
        </section>

        <section class="markdown-editor__panel">
          <div class="markdown-editor__panel-header markdown-editor__panel-title"><Eye class="markdown-editor__panel-icon"/> Preview</div>
          <LoadingSpinner v-if="isLoading" />
          <div v-else class="markdown-editor__preview" v-html="renderedHtml" />
        </section>
      </div>
    </main>
  </div>
</template>
