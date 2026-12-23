<template>
  <header
    class="sticky top-0 z-50 border-b border-slate-200/80 bg-[#fafaf9]/90 backdrop-blur-md"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
      <a href="#" class="flex items-center gap-2.5 group">
        <div
          class="flex h-9 w-9 items-center justify-center rounded-xl bg-exsar-blue text-white shadow-sm transition-transform group-hover:scale-105"
        >
          <Zap class="h-5 w-5 text-exsar-green" />
        </div>
        <div class="leading-tight">
          <span class="font-heading block text-base font-extrabold tracking-tight text-exsar-blue">
            E<span class="text-exsar-green">X</span>SAR
          </span>
          <span class="block text-[10px] font-semibold uppercase tracking-widest text-slate-500">
            Power Solutions
          </span>
        </div>
      </a>

      <nav class="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
        <a href="#inverters" class="transition-colors hover:text-exsar-blue">Inverters</a>
        <a href="#panels" class="transition-colors hover:text-exsar-blue">Solar Panels</a>
        <a href="#estimator" class="transition-colors hover:text-exsar-blue">System Sizing</a>
        <a href="#process" class="transition-colors hover:text-exsar-blue">How It Works</a>
      </nav>

      <div class="hidden items-center gap-3 md:flex">
        <a
          href="#contact"
          class="inline-flex items-center gap-2 rounded-full bg-exsar-blue px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-exsar-blue-dark"
        >
          Get Free Quote
          <ArrowRight class="h-4 w-4" />
        </a>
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
        <a href="#inverters" class="py-1.5" @click="mobileOpen = false">Inverters (Sayok &amp; Microtech)</a>
        <a href="#panels" class="py-1.5" @click="mobileOpen = false">Solar Panels (Adani)</a>
        <a href="#estimator" class="py-1.5" @click="mobileOpen = false">System Sizing</a>
        <a href="#process" class="py-1.5" @click="mobileOpen = false">How It Works</a>
        <a
          href="#contact"
          class="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-exsar-blue px-5 py-2.5 text-sm font-semibold text-white"
          @click="mobileOpen = false"
        >
          Get Free Quote
          <ArrowRight class="h-4 w-4" />
        </a>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Zap, ArrowRight, Menu, X } from 'lucide-vue-next'

const mobileOpen = ref(false)
</script>
