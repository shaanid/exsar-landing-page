<template>
  <section id="estimator" class="border-t border-slate-200/80 bg-white py-20 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        class="overflow-hidden rounded-3xl border border-exsar-blue/20 bg-gradient-to-br from-exsar-blue-dark via-exsar-blue to-exsar-blue-light p-6 text-white shadow-xl sm:p-10 lg:p-12"
      >
        <div class="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div class="min-w-0 lg:col-span-6">
            <span
              class="inline-flex items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25"
            >
              Quick System Sizing
            </span>
            <h2 class="font-heading mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Find the right power setup in seconds.
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              Select your property type and monthly electricity spend to get an instant
              recommendation combining Adani panels with a Sayok or Microtech inverter.
            </p>

            <div class="mt-8 space-y-6">
              <div>
                <label class="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Property Type
                </label>
                <div class="mt-2.5 grid grid-cols-3 gap-2 sm:gap-2.5">
                  <button
                    v-for="p in propertyTypes"
                    :key="p.id"
                    type="button"
                    class="rounded-xl border px-2 py-2.5 text-xs font-semibold transition-all sm:px-3 sm:text-sm"
                    :class="
                      property === p.id
                        ? 'border-exsar-green bg-white/15 text-white'
                        : 'border-white/15 bg-white/5 text-blue-100 hover:bg-white/10'
                    "
                    @click="property = p.id"
                  >
                    {{ p.label }}
                  </button>
                </div>
              </div>

              <div>
                <div class="flex items-center justify-between">
                  <label class="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Monthly Electricity Bill
                  </label>
                  <span class="font-heading text-lg font-bold text-exsar-green">
                    ₹{{ monthlyBill.toLocaleString('en-IN') }}
                  </span>
                </div>
                <input
                  v-model.number="monthlyBill"
                  type="range"
                  min="2000"
                  max="25000"
                  step="500"
                  class="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/20 accent-exsar-green"
                />
                <div class="mt-1.5 flex justify-between text-xs text-slate-400">
                  <span>₹2,000</span>
                  <span>₹12,000</span>
                  <span>₹25,000+</span>
                </div>
              </div>
            </div>
          </div>

          <div class="min-w-0 lg:col-span-6">
            <div class="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8">
              <p class="text-xs font-semibold uppercase tracking-wider text-exsar-green">
                Recommended Exsar Configuration
              </p>
              <div class="mt-3 flex items-baseline gap-2">
                <span class="font-heading text-4xl font-extrabold text-white">
                  {{ recommendation.kw }} kW
                </span>
                <span class="text-sm text-slate-300">Solar &amp; Backup System</span>
              </div>

              <div class="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                <div class="flex items-center justify-between gap-4">
                  <span class="text-slate-400">Solar Panels</span>
                  <span class="text-right font-semibold text-white">{{ recommendation.panels }}</span>
                </div>
                <div class="flex items-center justify-between gap-4">
                  <span class="text-slate-400">Recommended Inverter</span>
                  <span class="text-right font-semibold text-white">{{ recommendation.inverter }}</span>
                </div>
                <div class="flex items-center justify-between gap-4">
                  <span class="text-slate-400">Estimated Roof Area</span>
                  <span class="text-right font-semibold text-white">{{ recommendation.roofArea }} sq. ft.</span>
                </div>
                <div class="flex items-center justify-between gap-4">
                  <span class="text-slate-400">Est. Annual Savings</span>
                  <span class="text-right font-semibold text-exsar-green">
                    ₹{{ recommendation.annualSavings.toLocaleString('en-IN') }} / yr
                  </span>
                </div>
              </div>

              <NuxtLink
                to="/contact"
                class="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-exsar-blue transition-colors hover:bg-exsar-blue-soft"
                @click="$emit('applyEstimate', recommendation.summary)"
              >
                Get Exact Quote for {{ recommendation.kw }} kW Setup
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
import { ArrowRight } from 'lucide-vue-next'

defineEmits<{
  applyEstimate: [summary: string]
}>()

const property = ref<'home' | 'office' | 'commercial'>('home')
const monthlyBill = ref(5500)

const propertyTypes = [
  { id: 'home' as const, label: 'Home' },
  { id: 'office' as const, label: 'Office / Shop' },
  { id: 'commercial' as const, label: 'Commercial' },
]

const recommendation = computed(() => {
  const baseKw = Math.max(1, Math.round((monthlyBill.value / 1500) * 2) / 2)
  const kw = Math.min(15, baseKw)
  const panelCount = Math.ceil((kw * 1000) / 545)
  const inverter =
    property.value === 'home' && kw <= 3
      ? `Microtech ${Math.ceil(kw)} kVA Solar PCU`
      : `Sayok ${Math.ceil(kw)} kVA Hybrid Inverter`
  const panels = `${panelCount} × Adani 545W Mono PERC`
  const roofArea = Math.round(kw * 95)
  const annualSavings = Math.round(monthlyBill.value * 12 * 0.78)

  return {
    kw,
    panels,
    inverter,
    roofArea,
    annualSavings,
    summary: `${kw} kW System (${panels} + ${inverter})`,
  }
})
</script>
