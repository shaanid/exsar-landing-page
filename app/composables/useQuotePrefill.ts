export function useQuotePrefill() {
  const selectedBrand = useState<string>('quote-selected-brand', () => '')
  const estimateNotes = useState<string>('quote-estimate-notes', () => '')

  function selectBrand(brand: string) {
    selectedBrand.value = brand
  }

  function applyEstimate(summary: string) {
    selectedBrand.value = 'Complete Solar System (Adani + Inverter)'
    estimateNotes.value = summary
  }

  function clearPrefill() {
    selectedBrand.value = ''
    estimateNotes.value = ''
  }

  return {
    selectedBrand,
    estimateNotes,
    selectBrand,
    applyEstimate,
    clearPrefill,
  }
}
