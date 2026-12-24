<script setup lang="ts">
import { useHead } from '#imports'
import { ref } from 'vue'
import { contact, featuredProjects, projectGroups } from '../../utils/site'

const projectImages = Array.from({ length: 15 }, (_, index) => ({
  src: `/images/service-photos/${index < 10 ? 'field' : 'feild'}${index + 1}.webp`,
  alt: `T Triangle project image ${index + 1}`
}))
const galleryOpen = ref(false)
const selectedProjectImage = ref(projectImages[0])

const openProjectImage = (image: (typeof projectImages)[number]) => {
  selectedProjectImage.value = image
}

const closeGallery = () => {
  galleryOpen.value = false
  selectedProjectImage.value = projectImages[0]
}

useHead({
  title: 'Oil and Gas Engineering Projects in Nigeria | T Triangle Limited',
  meta: [{ name: 'description', content: 'See T Triangle\'s project work for Nigeria LNG, Shell, ExxonMobil, Seplat and others: valve interlocks, safe isolation without shutdown, FPSO integrity, fabrication and supply.' }],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        ['What kind of projects does T Triangle Limited carry out?', 'Valve interlock supply and installation, safe isolation of live plant, asset integrity and engineered access, valve supply and repair, steel fabrication and hot dip galvanising, process and pipeline services, power and instrumentation work, and specialist procurement.'],
        ['Which companies has T Triangle worked for?', 'Clients include Nigeria LNG, Shell companies in Nigeria, ExxonMobil, NNPC E&P Limited, Seplat Energy, Saipem, Daewoo and Tecnimont, served directly or through their main contractors.'],
        ['Has T Triangle worked on NLNG Train 7?', 'Yes. T Triangle supplied valve interlock systems and single key locks, surveyed 442 valve topworks, and fabricated and galvanised steel for the Train 7 Project.'],
        ['Can T Triangle repair or maintain equipment without a plant shutdown?', 'In many cases, yes. At Nigeria LNG a damaged 30 inch flange was isolated with the DBB Saver so that the repair did not need a shutdown.'],
        ['Does T Triangle work offshore?', 'Yes. Our offshore work includes the Bonga and Usan FPSOs and fabrication and installation support on board offshore support vessels.'],
        ['Where does T Triangle operate?', 'From Lagos and Port Harcourt in Nigeria, with a branch in Walvis Bay, Namibia, and an affiliate in Luanda, Angola.'],
        ['How do I discuss a project with T Triangle?', `Send the scope, the location and your timeline to ${contact.email} or call ${contact.ng.phone}.`]
      ].map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    })
  }]
})
</script>

<template>
  <div>
    <PageHero
      eyebrow="HOME  >  PROJECTS"
      title="Selected project work: engineering delivered for Nigeria's energy operators"
      text="From NLNG Train 7 to the Bonga and Usan FPSOs, T Triangle Limited delivers valve interlocks, safe isolation without shutdown, asset integrity, fabrication and specialist supply for operators and EPC contractors. These are some of the jobs our clients have trusted us with."
    >
      <button type="button" class="btn btn-red mt-8" aria-haspopup="dialog" @click="galleryOpen = true">Project Images</button>
      <NuxtLink to="/projects/all" class="btn btn-ghost mt-8">View All Projects</NuxtLink>
    </PageHero>
    <section class="section">
      <div class="container-x">
        <h2 class="text-4xl sm:text-5xl">Our track record at a glance</h2>
        <div class="mt-8 grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-5">
          <div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">26+</strong><p class="mt-2 text-sm">Completed projects</p></div>
          <div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">13+</strong><p class="mt-2 text-sm">Active projects</p></div>
          <div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">12+</strong><p class="mt-2 text-sm">Major clients</p></div>
          <div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">98%</strong><p class="mt-2 text-sm">On time delivery</p></div>
          <div class="p-6"><strong class="block font-display text-5xl text-brand-red">Since 2017</strong><p class="mt-2 text-sm">100% Nigerian owned, with offices in Lagos, Port Harcourt, Walvis Bay and Luanda</p></div>
        </div>
        <h2 class="mt-16 text-4xl sm:text-5xl">Who we deliver for</h2>
        <p class="mt-5 max-w-5xl text-lg leading-8 text-slate-700">Our work is carried out for operators, EPC contractors and industrial groups, directly or through their main contractors. They include Nigeria LNG, Shell companies in Nigeria (SPDC, SNEPCo and Shell Nigeria Gas), ExxonMobil, NNPC E&P Limited, Seplat Energy, Saipem, Daewoo, Tecnimont, Dangote Refinery, Egbin Power and Flour Mills of Nigeria.</p>
      </div>
    </section>
    <section class="section bg-brand-mist">
      <div class="container-x">
        <h2 class="text-4xl sm:text-5xl">Featured projects</h2>
        <p class="mt-5 max-w-4xl text-lg text-slate-700">Six jobs that show how we work: specialist technology, a trained Nigerian team and delivery inside a live plant or a running project.</p>
        <div class="mt-12 space-y-16">
          <ProjectFeature v-for="(project, i) in featuredProjects" :key="project.title" :project="project" :index="i" />
        </div>
      </div>
    </section>
    <section class="section">
      <div class="container-x">
        <h2 class="text-4xl sm:text-5xl">More project work</h2>
        <p class="mt-5 text-lg text-slate-700">A wider selection of completed and current jobs, grouped by the kind of work.</p>
        <div class="mt-10 space-y-14">
          <div v-for="group in projectGroups" :key="group.title">
            <h3 class="text-2xl text-brand">{{ group.title }}</h3>
            <div class="mt-5 overflow-x-auto border-t-2 border-brand">
              <table class="w-full min-w-[760px] text-left"><thead><tr class="border-b border-slate-300 text-xs uppercase tracking-wider text-brand"><th class="py-4 pr-4">Project</th><th class="py-4 pr-4">Client</th><th class="py-4 pr-4">Year</th><th class="py-4">What we did</th></tr></thead><tbody><tr v-for="row in group.projects" :key="row[0]" class="border-b border-slate-200 align-top"><td class="py-5 pr-4 font-semibold">{{ row[0] }}</td><td class="py-5 pr-4">{{ row[1] }}</td><td class="py-5 pr-4">{{ row[2] }}</td><td class="py-5 text-slate-600">{{ row[3] }}</td></tr></tbody></table>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section class="section bg-brand-dark text-white">
      <div class="container-x">
        <h2 class="text-4xl !text-white sm:text-5xl">How we deliver</h2>
        <ul class="mt-8 space-y-4"><li v-for="item in ['Quality control at every stage of the job','A dedicated project manager and one point of contact for the client','Real time reporting and open communication','Lessons learned recorded and carried into the next job','Certified ISO 9001, ISO 14001 and ISO 45001 management systems']" :key="item" class="flex gap-3"><span class="text-brand-red">▲</span><span>{{ item }}</span></li></ul>
        <h2 class="mt-14 text-4xl !text-white sm:text-5xl">Related T Triangle services</h2>
        <p class="mt-5 max-w-5xl text-white/75">Each project above was delivered through one of our service lines.</p>
      </div>
    </section>
    <section class="section">
      <div class="container-x">
        <h2 class="text-4xl sm:text-5xl">Frequently asked questions</h2>
        <div class="mt-8 space-y-5">
          <article v-for="faq in [
            ['What kind of projects does T Triangle Limited carry out?', 'Valve interlock supply and installation, safe isolation of live plant, asset integrity and engineered access, valve supply and repair, steel fabrication and hot dip galvanising, process and pipeline services, power and instrumentation work, and specialist procurement.'],
            ['Which companies has T Triangle worked for?', 'Clients include Nigeria LNG, Shell companies in Nigeria, ExxonMobil, NNPC E&P Limited, Seplat Energy, Saipem, Daewoo and Tecnimont, served directly or through their main contractors.'],
            ['Has T Triangle worked on NLNG Train 7?', 'Yes. T Triangle supplied valve interlock systems and single key locks, surveyed 442 valve topworks, and fabricated and galvanised steel for the Train 7 Project.'],
            ['Can T Triangle repair or maintain equipment without a plant shutdown?', 'In many cases, yes. At Nigeria LNG a damaged 30 inch flange was isolated with the DBB Saver so that the repair did not need a shutdown.'],
            ['Does T Triangle work offshore?', 'Yes. Our offshore work includes the Bonga and Usan FPSOs and fabrication and installation support on board offshore support vessels.'],
            ['Where does T Triangle operate?', 'From Lagos and Port Harcourt in Nigeria, with a branch in Walvis Bay, Namibia, and an affiliate in Luanda, Angola.'],
            ['How do I discuss a project with T Triangle?', `Send the scope, the location and your timeline to ${contact.email} or call ${contact.ng.phone}.`]
          ]" :key="faq[0]" class="border-t border-slate-200 pt-5"><h3 class="font-bold">{{ faq[0] }}</h3><p class="mt-2 text-slate-600">{{ faq[1] }}</p></article>
        </div>
      </div>
    </section>
    
    <CtaBand />

    <div
      v-if="galleryOpen"
      class="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/95 p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Project images"
      @click.self="closeGallery"
      @keydown.esc="closeGallery"
    >
      <div class="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto bg-white p-4 shadow-2xl sm:p-6">
        <button
          type="button"
          class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark text-2xl text-white"
          aria-label="Close project images"
          @click="closeGallery"
        >
          &times;
        </button>

        <h2 class="pr-14 font-display text-3xl text-brand sm:text-4xl">Project Images</h2>
        <div class="mt-5 overflow-hidden bg-brand-dark">
          <img
            :src="selectedProjectImage.src"
            :alt="selectedProjectImage.alt"
            class="max-h-[58vh] w-full object-contain"
          />
        </div>
        <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <button
            v-for="image in projectImages"
            :key="image.src"
            type="button"
            class="overflow-hidden border-2 bg-brand-dark transition"
            :class="selectedProjectImage.src === image.src ? 'border-brand-red' : 'border-transparent hover:border-brand'"
            :aria-label="`View ${image.alt}`"
            @click="openProjectImage(image)"
          >
            <img :src="image.src" :alt="image.alt" loading="lazy" class="aspect-[4/3] w-full object-cover" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
