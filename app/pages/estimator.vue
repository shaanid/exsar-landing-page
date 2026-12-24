<template>
  <Estimator @apply-estimate="handleApplyEstimate" />
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'System Sizing Calculator | Exsar Power Solutions',
  description:
    'Calculate the right solar and backup system size for your home, office, or commercial space in seconds.',
})

const { applyEstimate } = useQuotePrefill()

function handleApplyEstimate(summary: string) {
  applyEstimate(summary)
}
</script>
