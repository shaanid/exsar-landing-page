<template>
  <section id="process" class="border-t border-slate-200/80 bg-[#fafaf9] py-20 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-semibold uppercase tracking-widest text-exsar-blue">
          Why Exsar Power Solutions
        </p>
        <h2 class="font-heading mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Engineered cleanly, installed seamlessly.
        </h2>
        <p class="mt-3 text-base text-slate-600">
          From initial load audit to net-metering and after-sales care, we handle every detail.
        </p>
      </div>

      <div class="mt-14 grid gap-6 md:grid-cols-3">
        <div
          v-for="(step, idx) in steps"
          :key="step.title"
          class="rounded-3xl border border-slate-200 bg-white p-7"
        >
          <div class="flex items-center justify-between">
            <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-exsar-blue-soft text-exsar-blue">
              <component :is="step.icon" class="h-5 w-5" />
            </div>
            <span class="font-heading text-sm font-bold text-slate-300">0{{ idx + 1 }}</span>
          </div>
          <h3 class="font-heading mt-5 text-lg font-bold text-slate-900">{{ step.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ step.description }}</p>
        </div>
      </div>

      <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div
          v-for="pillar in pillars"
          :key="pillar.title"
          class="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-5"
        >
          <ShieldCheck class="mt-0.5 h-5 w-5 shrink-0 text-exsar-blue" />
          <div>
            <p class="text-sm font-semibold text-slate-900">{{ pillar.title }}</p>
            <p class="mt-1 text-xs leading-relaxed text-slate-500">{{ pillar.detail }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ClipboardCheck, Wrench, Headphones, ShieldCheck } from 'lucide-vue-next'

const steps = [
  {
    title: 'Site & Load Assessment',
    icon: ClipboardCheck,
    description:
      'Our engineers inspect roof orientation, shade profile, and appliance load to pair the right Adani panels with Sayok or Microtech inverters.',
  },
  {
    title: 'Precision Installation',
    icon: Wrench,
    description:
      'Weatherproof mounting structures, neat concealed cabling, DC/AC surge protection, and clean commissioning in as little as 48 hours.',
  },
  {
    title: 'Warranty & Lifetime Care',
    icon: Headphones,
    description:
      'Full manufacturer warranty registration, periodic health checks, and responsive local support whenever you need us.',
  },
]

const pillars = [
  {
    title: '100% Genuine Hardware',
    detail: 'Direct authorized sourcing for Sayok, Microtech & Adani Solar.',
  },
  {
    title: 'Neat Cabling & Safety',
    detail: 'Proper earthing, lightning arresters, and weather-sealed conduits.',
  },
  {
    title: 'Transparent Pricing',
    detail: 'Clear itemized quotes with zero hidden installation charges.',
  },
  {
    title: 'Fast Local Support',
    detail: 'Dedicated service team for maintenance and warranty claims.',
  },
]
</script>
