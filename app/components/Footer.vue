<template>
  <footer class="border-t border-slate-200 bg-[#fafaf9] py-10">
    <div class="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
      <div class="flex flex-col gap-2">
        <NuxtLink to="/" aria-label="Exsar Power Solutions Home">
          <BrandLogo size="sm" />
        </NuxtLink>
        <p class="text-xs text-slate-500">Sayok · Microtech · Adani Solar · 8281812707 / 948884141</p>
      </div>

      <div class="flex flex-wrap gap-6 text-xs font-medium text-slate-500">
        <NuxtLink to="/" class="hover:text-slate-900">Home</NuxtLink>
        <NuxtLink to="/inverters" class="hover:text-slate-900">Inverters</NuxtLink>
        <NuxtLink to="/panels" class="hover:text-slate-900">Solar Panels</NuxtLink>
        <NuxtLink to="/estimator" class="hover:text-slate-900">Sizing Calculator</NuxtLink>
        <NuxtLink to="/process" class="hover:text-slate-900">How It Works</NuxtLink>
        <NuxtLink to="/contact" class="hover:text-slate-900">Contact</NuxtLink>
      </div>

      <p class="text-xs text-slate-400">
        © {{ new Date().getFullYear() }} Exsar Power Solutions. All rights reserved.
      </p>
    </div>
  </footer>
</template>

<script setup lang="ts">
</script>
