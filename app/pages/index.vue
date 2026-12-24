<template>
  <div>
    <Hero />
    <Inverters @select-brand="selectBrand" />
    <Panels @select-brand="selectBrand" />
    <Estimator @apply-estimate="applyEstimate" />
    <Process />
    <Contact
      :prefilled-interest="selectedBrand"
      :prefilled-notes="estimateNotes"
    />
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Exsar Power Solutions | Sayok & Microtech Inverters, Adani Solar Panels',
  description:
    'Exsar Power Solutions delivers reliable solar and backup power systems featuring Sayok and Microtech inverters and Adani solar panels for homes and businesses.',
})

const { selectedBrand, estimateNotes, selectBrand, applyEstimate } = useQuotePrefill()
</script>
