<template>
  <section id="contact" class="border-t border-slate-200/80 bg-[#fafaf9] py-20 sm:py-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        class="w-full overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xl shadow-slate-200/50"
      >
        <div class="grid grid-cols-1 lg:grid-cols-12">
          <!-- Left: Exsar Brand Info Panel -->
          <div
            class="min-w-0 flex flex-col justify-between bg-gradient-to-br from-exsar-blue-dark via-exsar-blue to-exsar-blue-light p-5 text-white sm:p-10 lg:col-span-5"
          >
            <div>
              <div
                class="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20"
              >
                <span class="h-2 w-2 rounded-full bg-exsar-green" />
                Free Site Visit &amp; Load Audit
              </div>

              <h2 class="font-heading mt-5 text-3xl font-bold tracking-tight sm:text-4xl">
                Request a free consultation &amp; quote.
              </h2>

              <p class="mt-4 text-sm leading-relaxed text-blue-100 sm:text-base">
                Whether you need a dependable Microtech home backup, a high-capacity Sayok hybrid
                inverter, or a complete Adani solar rooftop, our team will prepare a tailored plan.
              </p>
            </div>

            <div class="mt-10 space-y-3.5">
              <div
                class="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-exsar-blue"
                >
                  <Phone class="h-5 w-5" />
                </div>
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                    Speak with an Engineer
                  </p>
                  <div class="mt-0.5 flex flex-wrap items-center gap-x-2.5 text-sm font-semibold text-white">
                    <a href="tel:8281812707" class="transition-colors hover:text-exsar-green">
                      8281812707
                    </a>
                    <span class="text-white/30">|</span>
                    <a href="tel:948884141" class="transition-colors hover:text-exsar-green">
                      948884141
                    </a>
                  </div>
                </div>
              </div>

              <a
                :href="`mailto:${contactEmail}`"
                class="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs transition-colors hover:bg-white/15"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-exsar-blue"
                >
                  <Mail class="h-5 w-5" />
                </div>
                <div class="min-w-0 flex-1">
                  <p class="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                    Email Inquiries
                  </p>
                  <p class="mt-0.5 break-all text-sm font-semibold text-white">
                    {{ contactEmail }}
                  </p>
                </div>
              </a>

              <div
                class="flex items-center gap-3.5 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xs"
              >
                <div
                  class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-exsar-blue"
                >
                  <Clock class="h-5 w-5" />
                </div>
                <div>
                  <p class="text-[11px] font-semibold uppercase tracking-wider text-blue-200">
                    Working Hours
                  </p>
                  <p class="mt-0.5 text-sm font-semibold text-white">
                    Mon – Sat, 9:00 AM – 7:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          <!-- Right: Clean Interactive Quote Form -->
          <div class="min-w-0 p-5 sm:p-10 lg:col-span-7">
            <div v-if="submitted" class="flex h-full flex-col items-center justify-center py-12 text-center">
              <div
                class="flex h-16 w-16 items-center justify-center rounded-full bg-exsar-blue-soft text-exsar-blue"
              >
                <CheckCircle2 class="h-8 w-8" />
              </div>
              <h3 class="font-heading mt-5 text-2xl font-bold text-slate-900">
                Opening WhatsApp
              </h3>
              <p class="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                Thank you, <strong>{{ form.name }}</strong>. Your quote request for
                <strong>{{ form.interest }}</strong> is ready to send to our team on WhatsApp.
              </p>
              <div class="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <a
                  :href="whatsappUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-exsar-blue px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-exsar-blue-dark sm:w-auto"
                >
                  <MessageCircle class="h-4 w-4 text-exsar-green" />
                  Open WhatsApp Again
                </a>
                <button
                  type="button"
                  class="w-full rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-exsar-blue hover:text-exsar-blue sm:w-auto"
                  @click="resetForm"
                >
                  Send Another Inquiry
                </button>
              </div>
            </div>

            <form v-else class="space-y-6" @submit.prevent="handleSubmit">
              <div>
                <span class="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Select Product / Solution
                </span>
                <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    v-for="option in productOptions"
                    :key="option.value"
                    type="button"
                    class="flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-all"
                    :class="
                      form.interest === option.value
                        ? 'border-exsar-blue bg-exsar-blue-soft text-exsar-blue ring-1 ring-exsar-blue/30'
                        : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:border-slate-300 hover:bg-white'
                    "
                    @click="form.interest = option.value"
                  >
                    <span>{{ option.label }}</span>
                    <span
                      class="h-2 w-2 rounded-full transition-colors"
                      :class="form.interest === option.value ? 'bg-exsar-blue' : 'bg-slate-300'"
                    />
                  </button>
                </div>
              </div>

              <div class="grid gap-5 sm:grid-cols-2">
                <div>
                  <label for="name" class="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Full Name
                  </label>
                  <input
                    id="name"
                    v-model="form.name"
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    class="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-exsar-blue focus:bg-white focus:ring-2 focus:ring-exsar-blue/15"
                  />
                </div>
                <div>
                  <label for="phone" class="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    v-model="form.phone"
                    type="tel"
                    required
                    placeholder="e.g. 82818 12707"
                    class="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-exsar-blue focus:bg-white focus:ring-2 focus:ring-exsar-blue/15"
                  />
                </div>
              </div>

              <div>
                <label for="email" class="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email Address <span class="font-normal normal-case text-slate-400">(Optional)</span>
                </label>
                <input
                  id="email"
                  v-model="form.email"
                  type="email"
                  placeholder="you@example.com"
                  class="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-exsar-blue focus:bg-white focus:ring-2 focus:ring-exsar-blue/15"
                />
              </div>

              <div>
                <label for="notes" class="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Project Details / Load Requirements
                </label>
                <textarea
                  id="notes"
                  v-model="form.notes"
                  rows="3"
                  placeholder="Tell us about your roof area, monthly electricity bill, or backup needs..."
                  class="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-exsar-blue focus:bg-white focus:ring-2 focus:ring-exsar-blue/15"
                />
              </div>

              <button
                type="submit"
                class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-exsar-blue px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-exsar-blue-dark"
              >
                <MessageCircle class="h-4 w-4 shrink-0 text-exsar-green" />
                <span>Send Quote via WhatsApp</span>
                <ArrowRight class="h-4 w-4 shrink-0" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { Phone, Mail, Clock, CheckCircle2, ArrowRight, MessageCircle } from 'lucide-vue-next'

const props = defineProps<{
  prefilledInterest?: string
  prefilledNotes?: string
}>()

const runtimeConfig = useRuntimeConfig()
const contactEmail = runtimeConfig.public.contactEmail
const whatsappNumber = runtimeConfig.public.whatsappNumber

const submitted = ref(false)

const productOptions = [
  {
    label: 'Complete Solar System',
    value: 'Complete Solar System (Adani + Inverter)',
  },
  {
    label: 'Sayok Inverter',
    value: 'Sayok Inverter',
  },
  {
    label: 'Microtech Inverter',
    value: 'Microtech Inverter',
  },
  {
    label: 'Adani Solar Panels',
    value: 'Adani Solar Panels',
  },
]

const form = reactive({
  name: '',
  phone: '',
  email: '',
  interest: 'Complete Solar System (Adani + Inverter)',
  notes: '',
})

const whatsappUrl = computed(() => {
  const lines = [
    '*New Quote Request — Exsar Power Solutions*',
    `Product / Solution: ${form.interest}`,
    form.name ? `Name: ${form.name}` : '',
    form.phone ? `Phone: ${form.phone}` : '',
    form.email ? `Email: ${form.email}` : '',
    form.notes ? `Details: ${form.notes}` : '',
  ].filter(Boolean)

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
})

watch(
  () => props.prefilledInterest,
  (val) => {
    if (!val) return
    if (val.toLowerCase().includes('sayok')) {
      form.interest = 'Sayok Inverter'
    } else if (val.toLowerCase().includes('microtech')) {
      form.interest = 'Microtech Inverter'
    } else if (val.toLowerCase().includes('adani')) {
      form.interest = 'Adani Solar Panels'
    } else {
      form.interest = 'Complete Solar System (Adani + Inverter)'
    }
  },
  { immediate: true },
)

watch(
  () => props.prefilledNotes,
  (val) => {
    if (val) {
      form.notes = `Estimated requirement: ${val}`
    }
  },
  { immediate: true },
)

function handleSubmit() {
  window.open(whatsappUrl.value, '_blank', 'noopener,noreferrer')
  submitted.value = true
}

function resetForm() {
  submitted.value = false
  form.name = ''
  form.phone = ''
  form.email = ''
  form.notes = ''
}
</script>
