<template>
  <Inverters @select-brand="handleSelectBrand" />
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Inverters — Sayok & Microtech | Exsar Power Solutions',
  description:
    'Explore precision hybrid solar inverters from Sayok and dependable home UPS & solar PCUs from Microtech, installed by Exsar Power Solutions.',
})

const { selectBrand } = useQuotePrefill()

function handleSelectBrand(brand: string) {
  selectBrand(brand)
}
</script>
