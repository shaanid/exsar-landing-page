<template>
  <Panels @select-brand="handleSelectBrand" />
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Adani Solar Panels | Exsar Power Solutions',
  description:
    'High-yield Adani monocrystalline PERC, bifacial, and N-Type TOPCon solar panels engineered for decades of dependable output.',
})

const { selectBrand } = useQuotePrefill()

function handleSelectBrand(brand: string) {
  selectBrand(brand)
}
</script>
