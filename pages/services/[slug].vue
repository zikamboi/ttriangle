<script setup lang="ts">
import { createError, useHead, useRoute } from '#imports'
import { contact, services } from '../../utils/site'

const route = useRoute()
const s = services.find(x => x.slug === route.params.slug)
if (!s) throw createError({ statusCode: 404, statusMessage: 'Service not found', fatal: true })
useHead(s.slug === 'equipment-rental' ? {
  title: 'Oil and Gas Equipment Rental in Nigeria | T Triangle Limited',
  meta: [{ name: 'description', content: 'Rent air compressors, hydrostatic test units, pump spreads, torque tools and water jetting units in Nigeria, delivered from Lagos or Port Harcourt, with or without operators.' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Equipment Rental Services',
        provider: { '@type': 'Organization', name: 'T Triangle Limited' },
        areaServed: 'Nigeria',
        description: s.intro
      })
    },
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: s.faqs?.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer }
        }))
      })
    }
  ]
} : {
  title: `${s.name} | T Triangle Limited`,
  meta: [{ name: 'description', content: s.short || s.intro?.slice(0, 160) }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.name,
      description: s.short || s.intro?.slice(0, 160),
      provider: { '@type': 'Organization', name: 'T Triangle Limited', url: 'https://ttriangleltd.com' },
      areaServed: ['Nigeria', 'Namibia', 'Angola']
    })
  }]
})
const related = services.filter(x => x.slug !== s.slug).slice(0, 3)
</script>
<template>
  <div v-if="s">
    <PageHero :eyebrow="s.slug === 'equipment-rental' ? 'OUR SERVICES  >  EQUIPMENT RENTAL SERVICES' : 'Our Services'" :title="s.headline" :text="s.slug === 'equipment-rental' ? s.intro : undefined">
      <template v-if="s.slug === 'equipment-rental'"> 
      </template>
      <NuxtLink v-else :to="`/contact?service=${s.slug}`" class="btn btn-red mt-8">Discuss This Solution</NuxtLink>
    </PageHero>
    <template v-if="s.slug === 'equipment-rental'">
      <section class="section">
        <div class="container-x">
          <h2 class="text-4xl sm:text-5xl">The problem: the job needs the equipment for weeks, not for years</h2>
          <p class="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Shutdowns, pre commissioning campaigns and emergency repairs need heavy equipment for a short time. Buying it ties up capital and leaves it idle, while a unit that arrives late or fails on site can hold up the whole job.</p>
          <div class="mt-10">
            <div class="grid grid-cols-2 border-b-2 border-brand pb-3 text-sm font-bold uppercase tracking-wider text-brand"><span>What goes wrong</span><span>What it costs you</span></div>
            <div v-for="row in s.rentalProblemRows" :key="row[0]" class="grid gap-2 border-b border-slate-200 py-5 sm:grid-cols-2">
              <p class="font-semibold">{{ row[0] }}</p><p class="text-slate-600">{{ row[1] }}</p>
            </div>
          </div>
        </div>
      </section>
      <section class="section bg-brand-mist">
        <div class="container-x">
          <h2 class="text-4xl sm:text-5xl">The answer: a maintained fleet, rented the way our own crews use it</h2>
          <p class="mt-5 max-w-4xl text-lg leading-8 text-slate-700">The equipment we rent out is the equipment our own process and pipeline crews work with. It is maintained, tagged and framed for site use, and it comes with the records an inspector will ask for.</p>
          <div class="mt-10">
            <div class="grid grid-cols-2 border-b-2 border-brand pb-3 text-sm font-bold uppercase tracking-wider text-brand"><span>What you get</span><span>What it means on site</span></div>
            <div v-for="row in s.rentalBenefitRows" :key="row[0]" class="grid gap-2 border-b border-slate-200 py-5 sm:grid-cols-2">
              <p class="font-semibold">{{ row[0] }}</p><p class="text-slate-600">{{ row[1] }}</p>
            </div>
          </div>
        </div>
      </section>
      <section id="equipment-list" class="section scroll-mt-24">
        <div class="container-x">
          <h2 class="text-4xl sm:text-5xl">Equipment available for rental</h2>
          <p class="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Our rental fleet is built around the equipment that process, pipeline and shutdown work calls for most often. Availability depends on the unit, the rental period and the site, so please confirm with us before you plan around a specific item.</p>
          <div class="mt-10 overflow-x-auto border-t-2 border-brand">
            <table class="w-full min-w-[760px] text-left">
              <thead><tr class="border-b border-slate-300 text-xs uppercase tracking-wider text-brand"><th class="py-4 pr-4">Category</th><th class="py-4 pr-4">Equipment</th><th class="py-4">Typical uses</th></tr></thead>
              <tbody><tr v-for="row in s.rentalEquipment" :key="row[1]" class="border-b border-slate-200 align-top"><td class="py-5 pr-4 font-semibold">{{ row[0] }}</td><td class="py-5 pr-4">{{ row[1] }}</td><td class="py-5 text-slate-600">{{ row[2] }}</td></tr></tbody>
            </table>
          </div>
          <p class="mt-6 font-semibold">Air compressors, test units and pump units are mounted in certified lifting frames for site and offshore mobilisation.</p>
          <h3 class="mt-12 text-3xl">Need something that is not on the list?</h3>
          <p class="mt-4 max-w-4xl text-lg text-slate-700">Tell us the duty, the specification and the dates. If the unit you need is not in our own fleet, we will check what can be sourced for the period and confirm the options before you commit.</p>
        </div>
      </section>
      <section class="section bg-brand-mist">
        <div class="container-x">
          <h2 class="text-4xl sm:text-5xl">How equipment rental works</h2>
          <ol class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"><li v-for="(step, i) in s.rentalHow" :key="step" class="border-t-4 border-brand bg-white p-6"><span class="font-display text-4xl font-bold text-brand-red">0{{ i + 1 }}</span><p class="mt-3 text-slate-700">{{ step }}</p></li></ol>
        </div>
      </section>
      <section class="section">
        <div class="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 class="text-4xl sm:text-5xl">What to send us for a quick answer</h2>
            <ul class="mt-7 space-y-3"><li v-for="item in s.rentalSend" :key="item" class="flex gap-3"><span class="mt-1 text-brand-red">▲</span><span>{{ item }}</span></li></ul>
          </div>
          <div>
            <h2 class="text-4xl sm:text-5xl">Where rental equipment is used</h2>
            <div class="mt-7 border-t-2 border-brand"><div v-for="row in s.rentalApplications" :key="row[0]" class="grid gap-2 border-b border-slate-200 py-4 sm:grid-cols-2"><p class="font-semibold">{{ row[0] }}</p><p class="text-slate-600">{{ row[1] }}</p></div></div>
          </div>
        </div>
      </section>
      <section class="section bg-brand-dark text-white">
        <div class="container-x">
          <h2 class="text-4xl !text-white sm:text-5xl">Why rent from T Triangle</h2>
          <div class="mt-10 border-t-2 border-white/30"><div v-for="row in s.rentalReasons" :key="row[0]" class="grid gap-2 border-b border-white/20 py-5 sm:grid-cols-2"><p class="font-semibold">{{ row[0] }}</p><p class="text-white/70">{{ row[1] }}</p></div></div>
        </div>
      </section>
      <section class="section">
        <div class="container-x">
          <h2 class="text-4xl sm:text-5xl">Related T Triangle services</h2>
          <p class="mt-5 max-w-5xl text-lg text-slate-700">Many clients rent the equipment and have our crews do the work. Rental units support our <NuxtLink to="/services/pressure-test-solutions" class="font-semibold text-brand-red">Pressure Test Solutions</NuxtLink>, <NuxtLink to="/services/flange-management-services" class="font-semibold text-brand-red">Flange Management Services</NuxtLink>, <NuxtLink to="/services/bolting-torquing-solutions" class="font-semibold text-brand-red">Bolting and Torquing Solutions</NuxtLink>, <NuxtLink to="/services/fluid-transfer-solutions" class="font-semibold text-brand-red">Fluid Transfer Solutions</NuxtLink>, <NuxtLink to="/services/safe-isolation-solutions" class="font-semibold text-brand-red">Safe Isolation Solutions</NuxtLink> and <NuxtLink to="/oem" class="font-semibold text-brand-red">Specialised OEM Services</NuxtLink>.</p>
          <h2 class="mt-16 text-4xl sm:text-5xl">Frequently asked questions</h2>
          <div class="mt-8 space-y-5"><article v-for="faq in s.faqs" :key="faq.question" class="border-t border-slate-200 pt-5"><h3 class="font-bold">{{ faq.question }}</h3><p class="mt-2 text-slate-600">{{ faq.answer }}</p></article></div>
        </div>
      </section>
      
    </template>
    <section v-else class="section">
      <div class="container-x grid gap-8 lg:gap-12 lg:grid-cols-[1.2fr_.8fr]">
        <div>
          <h2 v-reveal class="text-4xl">{{ s.name }}</h2>
          <p v-reveal class="mt-4 whitespace-pre-line text-slate-600">{{ s.intro }}</p>
          <div v-if="s.pumpRange" v-reveal class="mt-10">
            <h3 class="text-2xl">Our Centrifugal Pump Range</h3>
            <div class="mt-5 space-y-4">
              <div v-for="pump in s.pumpRange" :key="pump.title" class="border-l-2 border-brand-red pl-4">
                <h4 class="font-bold">{{ pump.title }}</h4>
                <p class="mt-1 text-sm text-slate-600">{{ pump.text }}</p>
              </div>
            </div>
          </div>
          <div v-if="s.jointSelection" v-reveal class="mt-10">
            <h3 class="text-2xl">Why joint specific selection matters</h3>
            <p class="mt-3 text-slate-600">{{ s.jointSelection }}</p>
          </div>
          <div v-if="s.flangeCondition" v-reveal class="mt-10">
            <h3 class="text-2xl">Why flange condition matters</h3>
            <p class="mt-3 text-slate-600">{{ s.flangeCondition }}</p>
          </div>
          <div v-if="s.touchpointAccess" v-reveal class="mt-10">
            <h3 class="text-2xl">What is touchpoint access creation?</h3>
            <p class="mt-3 text-slate-600">{{ s.touchpointAccess }}</p>
          </div>
          <div v-if="s.touchpointBenefits" v-reveal class="mt-10">
            <h3 class="text-2xl">Why operators choose this approach</h3>
            <ul class="mt-4 space-y-3">
              <li v-for="(benefit, i) in s.touchpointBenefits" :key="benefit" v-reveal="i * 60" class="flex gap-3">
                <span class="mt-1 text-brand-red">▲</span>
                <span>{{ benefit }}</span>
              </li>
            </ul>
          </div>
          <div v-if="s.isolationCases" v-reveal class="mt-10">
            <h3 class="text-2xl">When is a specialist isolation solution needed?</h3>
            <ul class="mt-4 space-y-3">
              <li v-for="(isolationCase, i) in s.isolationCases" :key="isolationCase" v-reveal="i * 60" class="flex gap-3">
                <span class="mt-1 text-brand-red">▲</span>
                <span>{{ isolationCase }}</span>
              </li>
            </ul>
          </div>
          <div v-if="s.isolationTechnologies" v-reveal class="mt-10">
            <h3 class="text-2xl">Our safe isolation technologies</h3>
            <div class="mt-5 space-y-5">
              <div v-for="technology in s.isolationTechnologies" :key="technology.title" class="border-l-2 border-brand-red pl-4">
                <h4 class="font-bold">{{ technology.title }}</h4>
                <p class="mt-2 text-sm text-slate-600">{{ technology.text }}</p>
              </div>
            </div>
            <NuxtLink v-if="s.slug === 'safe-isolation-solutions'" to="/oem/izomax" class="mt-6 inline-flex font-semibold text-brand-red">
              Explore Izomax AOGV positive isolation
            </NuxtLink>
          </div>
          <div v-if="s.testRequirements" v-reveal class="mt-10">
            <h3 class="text-2xl">When is pressure testing required?</h3>
            <ul class="mt-4 space-y-3">
              <li v-for="(requirement, i) in s.testRequirements" :key="requirement" v-reveal="i * 60" class="flex gap-3">
                <span class="mt-1 text-brand-red">▲</span>
                <span>{{ requirement }}</span>
              </li>
            </ul>
          </div>
          <h3 v-reveal class="mt-10 text-2xl">Scope of support</h3>
          <ul class="mt-4 space-y-3">
            <li v-for="(x, i) in s.scope" :key="x" v-reveal="i * 60" class="flex gap-3"><span class="mt-1 text-brand-red">▲</span><span>{{ x }}</span></li>
          </ul>
          <div v-if="s.howWeWork" v-reveal class="mt-10">
            <h3 class="text-2xl">How we work</h3>
            <p class="mt-3 whitespace-pre-line text-slate-600">{{ s.howWeWork }}</p>
          </div>
          <div v-reveal class="mt-10 bg-brand-mist p-6">
            <h3 class="font-bold">What to include in your enquiry</h3>
            <p v-if="!s.enquiryDetails" class="mt-2 text-sm text-slate-600">{{ s.enquiry }}</p>
            <ol v-else class="mt-4 space-y-3 text-sm text-slate-600">
              <li v-for="(detail, i) in s.enquiryDetails" :key="detail" class="flex gap-3">
                <span class="font-bold text-brand">{{ i + 1 }}.</span>
                <span>{{ detail }}</span>
              </li>
            </ol>
          </div>
          <div v-if="s.faqs" v-reveal class="mt-10">
            <h3 class="text-2xl">Frequently asked questions</h3>
            <div class="mt-5 space-y-5">
              <div v-for="faq in s.faqs" :key="faq.question" class="border-t border-slate-200 pt-5">
                <h4 class="font-bold">{{ faq.question }}</h4>
                <p class="mt-2 text-sm text-slate-600">{{ faq.answer }}</p>
              </div>
            </div>
          </div>
          <div v-if="s.slug === 'compressed-air-solutions'" v-reveal class="mt-10">
            <h3 class="text-2xl">Request a quote</h3>
            <p class="mt-3 text-slate-600">
              Send your compressed air requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
          <div v-else-if="s.slug === 'valve-optimisation-solutions'" v-reveal class="mt-10">
            <h3 class="text-2xl">Request Valve Support</h3>
            <p class="mt-3 text-slate-600">
              Send your valve requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
          <div v-else-if="s.slug === 'fluid-transfer-solutions'" v-reveal class="mt-10">
            <NuxtLink to="/contact?service=fluid-transfer-solutions" class="btn btn-red">Send Your Enquiry</NuxtLink>
            <p class="mt-5 text-slate-600">
              Send your Fluid Transfer Solutions requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
          <div v-else-if="s.slug === 'bolting-torquing-solutions'" v-reveal class="mt-10">
            <h3 class="text-2xl">Request a Quote</h3>
            <p class="mt-3 text-slate-600">
              Send your Bolting and Torquing Solutions requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
          <div v-else-if="s.slug === 'flange-management-services'" v-reveal class="mt-10">
            <NuxtLink to="/contact?service=flange-management-services" class="btn btn-red">Send an enquiry</NuxtLink>
            <NuxtLink to="/oem/dkme" class="ml-4 inline-flex font-semibold text-brand-red">Explore DKME heat exchanger support</NuxtLink>
            <h3 class="mt-8 text-2xl">Request a quotation</h3>
            <p class="mt-3 text-slate-600">
              Send your Flange Management Services requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
          <div v-else-if="s.slug === 'pressure-test-solutions'" v-reveal class="mt-10">
            <h3 class="text-2xl">Request a pressure test quotation</h3>
            <p class="mt-3 text-slate-600">
              Send your Pressure Test Solutions requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
          <div v-else-if="s.slug === 'touchpoint-engineering-access-creation'" v-reveal class="mt-10">
            <div v-if="s.touchpointApplications" class="mb-8">
              <h3 class="text-2xl">Where it applies</h3>
              <p class="mt-3 text-slate-600">{{ s.touchpointApplications }}</p>
            </div>
            <p class="text-slate-600">
              All work is carried out within the approved scope, method statement and permit requirements of each project.
            </p>
            <h3 class="mt-8 text-2xl">Request touchpoint support</h3>
            <p class="mt-3 text-slate-600">
              Send your Touchpoint Engineering and Access Creation requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
          <div v-else-if="s.slug === 'safe-isolation-solutions'" v-reveal class="mt-10">
            <h3 class="text-2xl">Request safe isolation support</h3>
            <NuxtLink to="/oem/dkme" class="mt-3 inline-flex font-semibold text-brand-red">Explore DKME replacement equipment support</NuxtLink>
            <p class="mt-3 text-slate-600">
              Send your Safe Isolation Solutions requirement to
              <a :href="`mailto:${contact.email}`" class="font-semibold text-brand-red">{{ contact.email }}</a>
              or call
              <a :href="`tel:${contact.ng.phone.replace(/\s/g, '')}`" class="font-semibold text-brand-red">{{ contact.ng.phone }}</a>.
              Our team will review it and respond with a suitable offer.
            </p>
          </div>
        </div>
        <div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <AppImage :src="s.detailImages[0]" :alt="s.name" class="aspect-[4/3] min-w-0" hint="Add first service image in utils/site.ts" />
          <AppImage :src="s.detailImages[1]" :alt="`${s.name} supporting image`" class="aspect-[4/3] min-w-0" hint="Add second service image in utils/site.ts" />
        </div>
      </div>
    </section>
    <CtaBand />
  </div>
</template>
