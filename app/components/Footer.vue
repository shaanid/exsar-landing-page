<template>
  <footer class="border-t border-slate-200 bg-[#fafaf9] py-10">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
      <div class="flex items-center gap-2.5">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-exsar-blue text-white">
          <Zap class="h-4 w-4 text-exsar-green" />
        </div>
        <div>
          <p class="font-heading text-sm font-extrabold text-exsar-blue">
            E<span class="text-exsar-green">X</span>SAR Power Solutions
          </p>
          <p class="text-xs text-slate-500">Sayok · Microtech · Adani Solar · 8281812707 / 948884141</p>
        </div>
      </div>

      <div class="flex flex-wrap gap-6 text-xs font-medium text-slate-500">
        <a href="#inverters" class="hover:text-slate-900">Inverters</a>
        <a href="#panels" class="hover:text-slate-900">Solar Panels</a>
        <a href="#estimator" class="hover:text-slate-900">Sizing Calculator</a>
        <a href="#contact" class="hover:text-slate-900">Contact</a>
      </div>

      <p class="text-xs text-slate-400">
        © {{ new Date().getFullYear() }} Exsar Power Solutions. All rights reserved.
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Zap } from 'lucide-vue-next'
</script>
