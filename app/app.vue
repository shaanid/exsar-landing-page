<template>
  <div class="flex min-h-screen flex-col overflow-x-hidden bg-[#fafaf9] text-slate-900">
    <NuxtRouteAnnouncer />
    <Navbar />
    <main class="flex-1">
      <NuxtPage />
    </main>
    <Footer />
  </div>
</template>
