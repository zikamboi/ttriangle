<script setup lang="ts">
useHead({ title: 'More OEM & Technology Partners | T Triangle Limited' })
</script>
<template>
  <div>
    <PageHero
      eyebrow="Our Partner Network"
      title="More OEM & technology partners."
      text="Explore additional technology partners in our network. Visit our specialised OEM services page to view the six featured OEM profiles."
    />
    <section class="section">
      <div class="container-x">
        <div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          <div
            v-for="(partner, i) in additionalPartnerLogos"
            :key="partner.image"
            v-reveal="(i % 5) * 50"
            class="grid aspect-[4/3] place-items-center border border-slate-200 bg-white p-5 transition hover:border-brand hover:shadow-lg sm:p-7"
          >
            <img :src="partner.image" :alt="partner.alt" loading="lazy" class="max-h-full max-w-full object-contain" />
          </div>
        </div>
        <div class="mt-12 text-center">
          <p class="font-display text-2xl font-semibold uppercase text-brand">And many more.</p>
          <NuxtLink to="/oem" class="btn btn-outline mt-6">Explore Specialised OEM Services</NuxtLink>
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
