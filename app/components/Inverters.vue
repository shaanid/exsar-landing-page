<template>
  <section id="inverters" class="border-t border-slate-200/80 bg-white py-20 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div class="max-w-2xl">
          <p class="text-xs font-semibold uppercase tracking-widest text-exsar-blue">
            Power Conversion &amp; Backup
          </p>
          <h2 class="font-heading mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Precision Inverters from Sayok &amp; Microtech
          </h2>
          <p class="mt-3 text-base text-slate-600">
            Choose between heavy-duty hybrid solar inverters and ultra-reliable home UPS systems,
            professionally matched to your load profile.
          </p>
        </div>

        <div class="grid w-full grid-cols-3 rounded-full border border-slate-200 bg-slate-50 p-1 sm:inline-flex sm:w-auto">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="rounded-full px-3 py-1.5 text-xs font-semibold transition-all sm:px-4 sm:text-sm"
            :class="
              activeTab === tab.id
                ? 'bg-exsar-blue text-white shadow-xs'
                : 'text-slate-600 hover:text-exsar-blue'
            "
            @click="activeTab = tab.id"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>

      <div class="mt-10 grid grid-cols-1 items-stretch gap-8 sm:mt-12 lg:grid-cols-12">
        <div class="min-w-0 lg:col-span-5">
          <div
            class="relative flex h-full min-h-[260px] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 p-2 shadow-xs lg:min-h-[360px]"
          >
            <img
              src="/images/inverter-system.jpg"
              alt="Wall-mounted modern solar hybrid inverter and battery storage system"
              class="aspect-[4/3] h-full w-full flex-1 rounded-2xl object-cover lg:aspect-auto"
            />
            <div
              class="mt-2 flex items-center justify-between gap-3 rounded-2xl bg-exsar-blue px-4 py-3 text-white"
            >
              <div>
                <p class="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                  Authorized Sales &amp; Service
                </p>
                <p class="text-sm font-semibold">Pure Sine Wave · MPPT · Lithium Ready</p>
              </div>
              <span class="h-2.5 w-2.5 shrink-0 rounded-full bg-exsar-green" />
            </div>
          </div>
        </div>

        <div class="min-w-0 flex flex-col justify-between gap-5 lg:col-span-7">
          <div
            v-for="brand in visibleBrands"
            :key="brand.id"
            class="flex-1 rounded-3xl border border-slate-200 bg-[#fafaf9] p-6 transition-all hover:border-exsar-blue/40 hover:bg-white hover:shadow-md"
          >
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span
                  class="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
                  :class="brand.badgeClass"
                >
                  {{ brand.tag }}
                </span>
                <h3 class="font-heading mt-3 text-2xl font-bold text-slate-900">
                  {{ brand.name }}
                </h3>
              </div>
              <span class="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {{ brand.capacityRange }}
              </span>
            </div>

            <p class="mt-3 text-sm leading-relaxed text-slate-600">
              {{ brand.description }}
            </p>

            <ul class="mt-5 grid gap-2.5 sm:grid-cols-2">
              <li
                v-for="feat in brand.features"
                :key="feat"
                class="flex items-center gap-2 text-sm text-slate-700"
              >
                <CheckCircle2 class="h-4 w-4 shrink-0 text-exsar-blue" />
                <span>{{ feat }}</span>
              </li>
            </ul>

            <div class="mt-6 flex items-center justify-between border-t border-slate-200/80 pt-5">
              <span class="text-xs font-medium text-slate-500">
                Ideal for: <strong class="text-slate-800">{{ brand.idealFor }}</strong>
              </span>
              <NuxtLink
                to="/contact"
                class="inline-flex items-center gap-1.5 text-sm font-semibold text-exsar-blue hover:text-exsar-blue-dark"
                @click="$emit('selectBrand', brand.name)"
              >
                Inquire {{ brand.shortName }}
                <ArrowRight class="h-4 w-4" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { CheckCircle2, ArrowRight } from 'lucide-vue-next'

defineEmits<{
  selectBrand: [brand: string]
}>()

const activeTab = ref<'all' | 'sayok' | 'microtech'>('all')

const tabs = [
  { id: 'all' as const, label: 'All Inverters' },
  { id: 'sayok' as const, label: 'Sayok' },
  { id: 'microtech' as const, label: 'Microtech' },
]

const brands = [
  {
    id: 'sayok',
    shortName: 'Sayok',
    name: 'Sayok Solar & Hybrid Inverters',
    tag: 'High-Efficiency Hybrid & MPPT',
    badgeClass: 'bg-exsar-blue-soft text-exsar-blue',
    capacityRange: '1 kVA – 15 kVA',
    description:
      'Built for modern solar-first homes and commercial setups, Sayok inverters deliver pure sine wave output, rapid grid-to-battery changeover, and intelligent MPPT solar harvesting.',
    features: [
      'Pure sine wave output for sensitive appliances',
      'Built-in smart MPPT solar charge controller',
      'Zero-lag automatic changeover (<10ms)',
      'Lithium & tubular battery compatibility',
    ],
    idealFor: 'Solar Rooftops, Villas & Offices',
  },
  {
    id: 'microtech',
    shortName: 'Microtech',
    name: 'Microtech Power & Solar PCUs',
    tag: 'Trusted Backup & Smart UPS',
    badgeClass: 'bg-sky-100 text-sky-800',
    capacityRange: '800 VA – 10 kVA',
    description:
      'Renowned for everyday durability and intelligent battery care, Microtech inverters keep essential appliances, workstations, and retail spaces running smoothly through power cuts.',
    features: [
      'Microcontroller-based smart overload protection',
      'Fast battery charging in low-voltage areas',
      'Solar PCU & standard home UPS variants',
      'Low harmonic distortion & silent operation',
    ],
    idealFor: 'Homes, Clinics & Retail Shops',
  },
]

const visibleBrands = computed(() => {
  if (activeTab.value === 'all') return brands
  return brands.filter((b) => b.id === activeTab.value)
})
</script>
