<template>
  <Contact
    :prefilled-interest="selectedBrand"
    :prefilled-notes="estimateNotes"
  />
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Get a Free Quote & Contact | Exsar Power Solutions',
  description:
    'Request a free site visit, load audit, and tailored solar or inverter quote from Exsar Power Solutions.',
})

const { selectedBrand, estimateNotes } = useQuotePrefill()
</script>
