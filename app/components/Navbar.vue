<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/80 bg-[#fafaf9]/90 backdrop-blur-md"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <NuxtLink to="/" aria-label="Exsar Power Solutions Home">
        <BrandLogo />
      </NuxtLink>

      <nav class="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
        <NuxtLink to="/" exact-active-class="font-semibold text-exsar-blue" class="transition-colors hover:text-exsar-blue">Home</NuxtLink>
        <NuxtLink to="/inverters" active-class="font-semibold text-exsar-blue" class="transition-colors hover:text-exsar-blue">Inverters</NuxtLink>
        <NuxtLink to="/panels" active-class="font-semibold text-exsar-blue" class="transition-colors hover:text-exsar-blue">Solar Panels</NuxtLink>
        <NuxtLink to="/estimator" active-class="font-semibold text-exsar-blue" class="transition-colors hover:text-exsar-blue">System Sizing</NuxtLink>
        <NuxtLink to="/process" active-class="font-semibold text-exsar-blue" class="transition-colors hover:text-exsar-blue">How It Works</NuxtLink>
      </nav>

      <div class="hidden items-center gap-3 md:flex">
        <NuxtLink
          to="/contact"
          class="inline-flex items-center gap-2 rounded-full bg-exsar-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-exsar-blue-dark"
        >
          Get Free Quote
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>

      <button
        type="button"
        class="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
        aria-label="Toggle navigation menu"
        @click="mobileOpen = !mobileOpen"
      >
        <Menu v-if="!mobileOpen" class="h-5 w-5" />
        <X v-else class="h-5 w-5" />
      </button>
    </div>

    <div
      v-if="mobileOpen"
      class="border-t border-slate-200 bg-white px-4 py-4 md:hidden"
    >
      <div class="flex flex-col gap-3 text-sm font-medium text-slate-700">
        <NuxtLink to="/" exact-active-class="font-semibold text-exsar-blue" class="py-1.5" @click="mobileOpen = false">Home</NuxtLink>
        <NuxtLink to="/inverters" active-class="font-semibold text-exsar-blue" class="py-1.5" @click="mobileOpen = false">Inverters (Sayok &amp; Microtech)</NuxtLink>
        <NuxtLink to="/panels" active-class="font-semibold text-exsar-blue" class="py-1.5" @click="mobileOpen = false">Solar Panels (Adani)</NuxtLink>
        <NuxtLink to="/estimator" active-class="font-semibold text-exsar-blue" class="py-1.5" @click="mobileOpen = false">System Sizing</NuxtLink>
        <NuxtLink to="/process" active-class="font-semibold text-exsar-blue" class="py-1.5" @click="mobileOpen = false">How It Works</NuxtLink>
        <NuxtLink
          to="/contact"
          class="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-exsar-blue px-5 py-2.5 text-sm font-semibold text-white"
          @click="mobileOpen = false"
        >
          Get Free Quote
          <ArrowRight class="h-4 w-4" />
        </NuxtLink>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, Menu, X } from 'lucide-vue-next'

const mobileOpen = ref(false)
</script>
