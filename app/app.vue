<template>
  <div class="min-h-screen overflow-x-hidden bg-[#fafaf9] text-slate-900">
    <NuxtRouteAnnouncer />
    <Navbar />
    <main>
      <Hero />
      <Inverters @select-brand="handleSelectBrand" />
      <Panels @select-brand="handleSelectBrand" />
      <Estimator @apply-estimate="handleApplyEstimate" />
      <Process />
      <Contact
        :prefilled-interest="selectedBrand"
        :prefilled-notes="estimateNotes"
      />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const selectedBrand = ref('')
const estimateNotes = ref('')

function handleSelectBrand(brand: string) {
  selectedBrand.value = brand
}

function handleApplyEstimate(summary: string) {
  selectedBrand.value = 'Complete Solar System (Adani + Inverter)'
  estimateNotes.value = summary
}
</script>
