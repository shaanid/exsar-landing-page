<template>
  <section class="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24">
    <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div class="min-w-0 lg:col-span-6">
          <div
            class="mb-6 inline-flex items-center gap-2 rounded-full border border-exsar-blue/20 bg-exsar-blue-soft px-3.5 py-1.5 text-xs font-semibold text-exsar-blue"
          >
            <span class="h-2 w-2 rounded-full bg-exsar-green" />
            Authorized Partner: Sayok · Microtech · Adani Solar
          </div>

          <h1
            class="font-heading text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.1]"
          >
            Clean, uninterrupted power for modern spaces.
          </h1>

          <p class="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Exsar Power Solutions engineers reliable solar and backup power systems built around
            high-efficiency <strong class="font-semibold text-slate-800">Adani</strong> solar panels
            and precision <strong class="font-semibold text-slate-800">Sayok</strong> &amp;
            <strong class="font-semibold text-slate-800">Microtech</strong> inverters.
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <NuxtLink
              to="/contact"
              class="inline-flex w-full items-center justify-center gap-2 rounded-full bg-exsar-blue px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-exsar-blue-dark sm:w-auto"
            >
              Request Free Site Survey
              <ArrowRight class="h-4 w-4" />
            </NuxtLink>
            <NuxtLink
              to="/estimator"
              class="inline-flex w-full items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 sm:w-auto"
            >
              Calculate System Size
            </NuxtLink>
          </div>

          <div class="mt-10 grid grid-cols-3 gap-3 border-t border-slate-200 pt-7 sm:gap-6">
            <div>
              <p class="font-heading text-xl font-bold text-slate-900 sm:text-2xl">25 Yrs</p>
              <p class="mt-0.5 text-[11px] font-medium text-slate-500 sm:text-xs">Panel Performance Warranty</p>
            </div>
            <div>
              <p class="font-heading text-xl font-bold text-slate-900 sm:text-2xl">99.2%</p>
              <p class="mt-0.5 text-[11px] font-medium text-slate-500 sm:text-xs">MPPT Conversion Efficiency</p>
            </div>
            <div>
              <p class="font-heading text-xl font-bold text-slate-900 sm:text-2xl">48 Hrs</p>
              <p class="mt-0.5 text-[11px] font-medium text-slate-500 sm:text-xs">Rapid Installation Turnaround</p>
            </div>
          </div>
        </div>

        <div class="min-w-0 lg:col-span-6">
          <div class="relative">
            <div
              class="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-200/60"
            >
              <img
                src="/images/hero-solar.jpg"
                alt="Modern building with Adani monocrystalline solar panels installed by Exsar Power Solutions"
                class="aspect-[4/3] w-full rounded-2xl object-cover"
              />
            </div>

            <div
              class="mt-4 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0"
            >
              <div class="flex items-center gap-3">
                <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-exsar-blue-soft text-exsar-blue">
                  <Sun class="h-5 w-5" />
                </div>
                <div>
                  <p class="text-xs font-medium text-slate-500">Complete Power Ecosystem</p>
                  <p class="text-sm font-semibold text-slate-900">
                    Adani Panels + Sayok / Microtech Inverters
                  </p>
                </div>
              </div>
              <span
                class="hidden rounded-full bg-exsar-blue-soft px-3 py-1 text-xs font-semibold text-exsar-blue sm:inline-block"
              >
                Up to 80% Bill Savings
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Brand Partner Strip -->
      <div class="mt-16 sm:mt-20">
        <p class="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
          Certified Brands We Supply &amp; Install
        </p>
        <div class="grid gap-4 sm:grid-cols-3">
          <NuxtLink
            to="/inverters"
            class="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-exsar-blue/40 hover:shadow-md"
          >
            <div
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-exsar-blue-soft text-exsar-blue transition-colors group-hover:bg-exsar-blue group-hover:text-white"
            >
              <Zap class="h-5 w-5" />
            </div>
            <div>
              <p class="font-heading text-base font-bold text-slate-900">Sayok</p>
              <p class="text-xs font-medium text-slate-500">Hybrid &amp; Solar Inverters</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/inverters"
            class="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-exsar-blue/40 hover:shadow-md"
          >
            <div
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-exsar-blue-soft text-exsar-blue transition-colors group-hover:bg-exsar-blue group-hover:text-white"
            >
              <ShieldCheck class="h-5 w-5" />
            </div>
            <div>
              <p class="font-heading text-base font-bold text-slate-900">Microtech</p>
              <p class="text-xs font-medium text-slate-500">Home UPS &amp; Solar PCUs</p>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/panels"
            class="group flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs transition-all hover:border-exsar-blue/40 hover:shadow-md"
          >
            <div
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-exsar-blue-soft text-exsar-blue transition-colors group-hover:bg-exsar-blue group-hover:text-white"
            >
              <Sun class="h-5 w-5" />
            </div>
            <div>
              <p class="font-heading text-base font-bold text-slate-900">Adani Solar</p>
              <p class="text-xs font-medium text-slate-500">Mono PERC &amp; TOPCon Panels</p>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight, Sun, Zap, ShieldCheck } from 'lucide-vue-next'
</script>
