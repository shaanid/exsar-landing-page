<template>
  <section id="panels" class="border-t border-slate-200/80 bg-[#fafaf9] py-20 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="mx-auto max-w-2xl text-center">
        <p class="text-xs font-semibold uppercase tracking-widest text-exsar-blue">
          Solar Generation
        </p>
        <h2 class="font-heading mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Adani Solar Panels
        </h2>
        <p class="mt-3 text-base text-slate-600">
          High-yield monocrystalline PERC and N-Type TOPCon modules engineered for extreme heat,
          low-light performance, and decades of dependable output.
        </p>
      </div>

      <div class="mt-12 grid gap-6 md:grid-cols-3">
        <div
          v-for="panel in panelSeries"
          :key="panel.name"
          class="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all hover:-translate-y-0.5 hover:border-exsar-blue/40 hover:shadow-md"
        >
          <div>
            <div class="flex items-center justify-between">
              <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-exsar-blue-soft text-exsar-blue">
                <component :is="panel.icon" class="h-5 w-5" />
              </div>
              <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {{ panel.wattage }}
              </span>
            </div>

            <h3 class="font-heading mt-5 text-xl font-bold text-slate-900">
              {{ panel.name }}
            </h3>
            <p class="mt-2.5 text-sm leading-relaxed text-slate-600">
              {{ panel.summary }}
            </p>

            <dl class="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm">
              <div class="flex justify-between">
                <dt class="text-slate-500">Cell Technology</dt>
                <dd class="font-semibold text-slate-900">{{ panel.tech }}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-slate-500">Module Efficiency</dt>
                <dd class="font-semibold text-exsar-blue">{{ panel.efficiency }}</dd>
              </div>
              <div class="flex justify-between">
                <dt class="text-slate-500">Linear Warranty</dt>
                <dd class="font-semibold text-slate-900">{{ panel.warranty }}</dd>
              </div>
            </dl>
          </div>

          <NuxtLink
            to="/contact"
            class="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-exsar-blue hover:bg-exsar-blue hover:text-white"
            @click="$emit('selectBrand', `Adani ${panel.name}`)"
          >
            Request Pricing
            <ArrowRight class="h-4 w-4" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Sun, Layers, Building2, ArrowRight } from 'lucide-vue-next'

defineEmits<{
  selectBrand: [brand: string]
}>()

const panelSeries = [
  {
    name: 'Adani Eternal Mono PERC',
    wattage: '540W – 555W',
    tech: 'Monocrystalline PERC',
    efficiency: 'Up to 21.5%',
    warranty: '25 Years',
    icon: Sun,
    summary:
      'Versatile half-cut cell modules designed for residential rooftops with superior shade tolerance and minimal degradation.',
  },
  {
    name: 'Adani Shine Bifacial',
    wattage: '545W – 580W',
    tech: 'Dual-Glass Bifacial',
    efficiency: 'Up to 22.4%',
    warranty: '30 Years',
    icon: Layers,
    summary:
      'Captures reflected sunlight from the rear side as well, boosting total daily energy yield on elevated or bright roofs.',
  },
  {
    name: 'Adani N-Type TOPCon',
    wattage: '575W – 600W+',
    tech: 'N-Type TOPCon',
    efficiency: 'Up to 22.8%',
    warranty: '30 Years',
    icon: Building2,
    summary:
      'Next-generation commercial-grade panels with ultra-low temperature coefficient for peak output even in peak summer heat.',
  },
]
</script>
