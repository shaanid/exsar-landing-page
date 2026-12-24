<template>
  <div class="inline-flex items-center gap-2.5 group">
    <svg
      :class="size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      class="shrink-0 drop-shadow-xs transition-transform duration-200 group-hover:scale-105"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="exsar-bg" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1a4ba3" />
          <stop offset="55%" stop-color="#0e347b" />
          <stop offset="100%" stop-color="#09255a" />
        </linearGradient>
        <linearGradient id="exsar-bolt" x1="14" y1="7" x2="26" y2="33" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#6ee787" />
          <stop offset="100%" stop-color="#3bb54a" />
        </linearGradient>
      </defs>

      <!-- Rounded squircle badge -->
      <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#exsar-bg)" />
      <rect x="1.5" y="1.5" width="37" height="37" rx="10.5" stroke="white" stroke-opacity="0.14" />

      <!-- Subtle solar arc ring -->
      <path
        d="M29.5 20C29.5 25.2467 25.2467 29.5 20 29.5C14.7533 29.5 10.5 25.2467 10.5 20C10.5 14.7533 14.7533 10.5 20 10.5"
        stroke="white"
        stroke-opacity="0.24"
        stroke-width="1.75"
        stroke-linecap="round"
      />
      <!-- Solar node dot -->
      <circle cx="27.5" cy="12.5" r="1.75" fill="#6ee787" />

      <!-- Sharp modern energy bolt -->
      <path
        d="M21.8 8.5L13.5 21.1H19.6L17.9 31.5L26.5 18.6H20.3L21.8 8.5Z"
        fill="url(#exsar-bolt)"
      />
    </svg>

    <div class="leading-tight">
      <span
        class="font-heading block font-extrabold tracking-tight text-exsar-blue"
        :class="size === 'sm' ? 'text-sm' : 'text-[17px]'"
      >
        E<span class="text-exsar-green">X</span>SAR
      </span>
      <span
        class="block font-semibold uppercase text-slate-500"
        :class="size === 'sm' ? 'text-[9px] tracking-[0.18em]' : 'text-[10px] tracking-[0.2em]'"
      >
        Power Solutions
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: 'sm' | 'md'
  }>(),
  {
    size: 'md',
  },
)
</script>
