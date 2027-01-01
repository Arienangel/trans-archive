<script setup lang="ts">
import { computed } from 'vue'
import { siDiscord, siFacebook, siGit, siGoogledrive, siGoogleplay, siInternetarchive, siLine, siPlurk, siReddit, siTelegram, siThreads, siX, siYoutube } from 'simple-icons'
import type { SimpleIcon } from 'simple-icons'

const iconMap = { siDiscord, siFacebook, siGit, siGoogledrive, siGoogleplay, siInternetarchive, siLine, siPlurk, siReddit, siTelegram, siThreads, siX, siYoutube } satisfies Record<string, SimpleIcon>

const props = withDefaults(
  defineProps<{
    name: keyof typeof iconMap
    size?: number | string
    colored?: boolean
    darkColor?: string
  }>(),
  {
    size: 24,
    colored: true,
  }
)

const icon = computed(() => iconMap[props.name])

const darkColorMap: Partial<Record<keyof typeof iconMap, string>> = {
  siThreads: '#ffffff',
  siX: '#ffffff',
}
</script>

<template>
  <svg v-if="icon" role="img" viewBox="0 0 24 24" :width="size" :height="size" :aria-label="icon.title"
    class="brand-icon" :style="{
      '--icon-color': colored ? `#${icon.hex}` : 'currentColor',
      '--icon-dark-color': darkColor || darkColorMap[props.name] || (colored ? `#${icon.hex}` : 'currentColor')
    }">
    <path :d="icon.path" />
  </svg>
</template>

<style>
.brand-icon {
  display: inline-block;
  height: 1em;
  width: auto;
  vertical-align: -0.125em;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  fill: var(--icon-color);
}

html.dark .brand-icon {
  fill: var(--icon-dark-color);
}
</style>
