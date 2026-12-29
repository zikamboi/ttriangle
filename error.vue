<script setup lang="ts">
const error = useError()
const statusCode = computed(() => error.value?.statusCode || 404)
</script>

<template>
  <div class="flex min-h-screen flex-col bg-brand-mist text-slate-700">
    <header class="border-b bg-white">
      <div class="container-x flex h-20 items-center justify-between">
        <NuxtLink to="/" aria-label="T Triangle Limited home"><Logo class="text-brand-dark" /></NuxtLink>
        <NuxtLink to="/contact" class="btn btn-red !py-3">Request a Quote</NuxtLink>
      </div>
    </header>
    <main class="container-x flex flex-1 items-center py-20">
      <div class="max-w-2xl">
        <p class="eyebrow">Error {{ statusCode }}</p>
        <h1 class="text-5xl sm:text-7xl">Page not found</h1>
        <p class="mt-6 text-lg">The page you requested does not exist or may have moved. You can return to the homepage or explore our services.</p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink to="/" class="btn btn-red">Go to Homepage</NuxtLink>
          <NuxtLink to="/services" class="btn btn-outline">Explore Services</NuxtLink>
          <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="btn btn-outline">{{ contact.ng.phone }}</a>
        </div>
      </div>
    </main>
    <AppFooter />
  </div>
</template>
