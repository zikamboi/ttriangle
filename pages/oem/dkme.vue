<script setup lang="ts">
import { useHead } from '#imports'
useHead({
  title: 'DKME Heat Exchangers in Nigeria | T Triangle Limited',
  meta: [{
    name: 'description',
    content: 'T Triangle Limited works with DKME of Korea to supply shell and tube heat exchangers, tube bundles, reboilers and pressure vessels to LNG, refinery and gas plants in Nigeria.'
  }],
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        ['Who is DKME?', 'DKME Co., Ltd. is a Korean manufacturer of heat exchangers, pressure vessels, reactors, columns and boilers, founded in 1981 as Daekyung Machinery and Engineering and based in Ulsan. It traded as KIB Plug Energy for a period from 2023 and is listed on the Korea Exchange.'],
        ['What does DKME manufacture?', 'Shell and tube heat exchangers and replacement tube bundles, pressure vessels, reactors, columns and towers, heat recovery steam generators and industrial boilers.'],
        ['Is DKME certified to ASME?', 'Yes. DKME holds ASME Certificates of Authorization for the S, U and U2 stamps at its three Ulsan plants, and a National Board R stamp, together with ISO 9001, ISO 14001, ISO 45001 and ISO 3834 certification.'],
        ['Has DKME supplied equipment to Nigeria before?', 'Yes. DKME lists supplies to Nigeria LNG, NLNG Train 7, Dangote Refinery, Escravos GTL and the Usan FPSO among its references.'],
        ['Can a tube bundle be replaced without replacing the whole heat exchanger?', 'Often, yes. Where the shell is still fit for service, a new bundle can be built to the original dimensions and installed in the existing shell during a shutdown.'],
        ['What information is needed for a quotation?', 'The equipment data sheet, general arrangement and tube sheet drawings, the nameplate details, the design code and materials, and any inspection findings. A site check of nozzles and supports confirms the fit.'],
        ['How do I order DKME equipment in Nigeria?', 'Contact T Triangle Limited with the details of the unit. T Triangle will obtain the technical and commercial offer from DKME and manage delivery and site support.']
      ].map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    })
  }]
})

const problems = [
  ['Tubes thin, foul or leak', 'Lost heat duty, product off specification and repeated tube plugging'],
  ['A bundle or shell reaches its corrosion limit', 'An unplanned outage if it fails before a replacement is on site'],
  ['The original manufacturer is hard to reach or no longer supports the unit', 'Long delays in drawings, materials and approvals'],
  ['Replacement must match existing nozzles, supports and piping', 'Costly site modification if the new unit does not fit'],
  ['Lead times run to many months', 'Replacement must be ordered well before the shutdown that installs it']
]

const gains = [
  ['Replacement that fits', 'New bundles, shells and complete units engineered to the existing duty, dimensions and connections'],
  ['Recognised certification', 'ASME S, U and U2 stamps at three Ulsan plants, with ISO 9001, PED and other approvals'],
  ['Materials for severe service', 'Fabrication in stainless steel, clad steel and titanium for corrosive duties'],
  ['One source from design to test', 'Design, fabrication, machining, inspection and repair under a single quality programme'],
  ['A local point of contact', 'T Triangle manages enquiry, documentation, logistics and site support in Nigeria']
]

const equipment = [
  ['Shell and tube heat exchangers', 'Coolers, condensers, heaters, reboilers and feed and effluent exchangers'],
  ['Replacement tube bundles', 'Like for like renewal of the bundle inside an existing shell'],
  ['Pressure vessels', 'Separators, drums, scrubbers and accumulators'],
  ['Reactors, columns and towers', 'Process units for refining, gas processing and petrochemicals'],
  ['Heat recovery steam generators and boilers', 'HRSGs and industrial, cogeneration and auxiliary boilers'],
  ['Licensed exchanger designs', 'Helixchanger and breech lock closure heat exchangers']
]

const certifications = [
  'ASME Certificates of Authorization for the S, U and U2 stamps at its Ulsan 1, 2 and 3 plants',
  'National Board R stamp for repairs',
  'ISO 9001 quality management, ISO 14001 environmental management and ISO 45001 occupational health and safety',
  'ISO 3834 welding quality certification',
  'PED approval for Europe and a manufacturing licence for China',
  'In house machining, including CNC deep hole drilling of tube plates to 1,000 mm depth'
]

const references = [
  ['Nigeria LNG', 'Heat exchanger tube bundle', '2022'],
  ['NLNG Train 7', 'Vessel', '2021'],
  ['Dangote Refinery', 'Heat exchangers', '2016'],
  ['Escravos GTL', 'Heat exchangers', '2006, 2007, 2011'],
  ['Usan FPSO', 'Heat exchangers', '2008'],
  ['Nigeria LNG expansion', 'Heat exchangers', '1999']
]

const applications = [
  'LNG and gas processing plants',
  'Refineries and gas to liquids plants',
  'Petrochemical and fertiliser plants, including ammonia service',
  'FPSOs and offshore production facilities',
  'Power generation and cogeneration'
]

const stages = [
  ['Enquiry', 'Collect the data sheet, drawings, nameplate details and inspection history of the existing unit'],
  ['Site verification', 'Confirm dimensions, nozzle orientations, supports and access on site, so the replacement fits'],
  ['Offer', 'Technical and commercial proposal from DKME, with delivery schedule and documentation list'],
  ['Manufacture', 'Progress reporting, inspection and test plan follow up, and factory acceptance coordination'],
  ['Delivery', 'Shipping, customs clearance, inland transport and Nigerian Content compliance'],
  ['Installation support', 'Flange management, controlled bolting, pressure testing and leak testing at site']
]

const faqs = [
  ['Who is DKME?', 'DKME Co., Ltd. is a Korean manufacturer of heat exchangers, pressure vessels, reactors, columns and boilers, founded in 1981 as Daekyung Machinery and Engineering and based in Ulsan. It traded as KIB Plug Energy for a period from 2023 and is listed on the Korea Exchange.'],
  ['What does DKME manufacture?', 'Shell and tube heat exchangers and replacement tube bundles, pressure vessels, reactors, columns and towers, heat recovery steam generators and industrial boilers.'],
  ['Is DKME certified to ASME?', 'Yes. DKME holds ASME Certificates of Authorization for the S, U and U2 stamps at its three Ulsan plants, and a National Board R stamp, together with ISO 9001, ISO 14001, ISO 45001 and ISO 3834 certification.'],
  ['Has DKME supplied equipment to Nigeria before?', 'Yes. DKME lists supplies to Nigeria LNG, NLNG Train 7, Dangote Refinery, Escravos GTL and the Usan FPSO among its references.'],
  ['Can a tube bundle be replaced without replacing the whole heat exchanger?', 'Often, yes. Where the shell is still fit for service, a new bundle can be built to the original dimensions and installed in the existing shell during a shutdown.'],
  ['What information is needed for a quotation?', 'The equipment data sheet, general arrangement and tube sheet drawings, the nameplate details, the design code and materials, and any inspection findings. A site check of nozzles and supports confirms the fit.'],
  ['How do I order DKME equipment in Nigeria?', 'Contact T Triangle Limited with the details of the unit. T Triangle will obtain the technical and commercial offer from DKME and manage delivery and site support.']
]
</script>

<template>
  <main>
    <nav aria-label="Breadcrumb" class="bg-brand-dark px-5 pt-32 text-xs font-semibold uppercase tracking-[.16em] text-white/55 sm:px-8">
      <div class="container-x border-b border-white/10 pb-5">
        <NuxtLink to="/oem" class="transition hover:text-white">Specialised OEM Services</NuxtLink>
        <span class="mx-3 text-brand-red">&gt;</span>
        <span class="text-white">DKME</span>
      </div>
    </nav>

    <section class="relative overflow-hidden bg-[#12352c] text-white">
      <div class="absolute bottom-0 left-0 h-2 w-full bg-[#CB3332]"></div>
      <div class="container-x relative grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          
          <p class="mb-5 text-xs font-bold uppercase tracking-[.22em] text-white/55">Korean process &amp; energy equipment</p>
          <h1 class="max-w-5xl text-5xl leading-[.94] !text-white sm:text-7xl">DKME heat exchangers and pressure vessels in Nigeria: engineered replacements from a proven manufacturer</h1>
          <p class="mt-8 max-w-3xl text-lg leading-8 text-white/75">Heat exchangers, reboilers and pressure vessels wear out, and replacing them is a job for a manufacturer with the codes, materials and record to match. T Triangle Limited works with DKME of Korea, whose equipment already serves LNG, refinery, gas and offshore facilities in Nigeria.</p>
          <div class="mt-9 flex flex-wrap gap-4">
            
          </div>
        </div>

        <div v-reveal="150" class="relative hidden h-[430px] border-l border-white/15 lg:block">
          <div class="absolute left-[10%] right-[8%] top-[38%] h-36 border-[10px] border-white/75">
            <div class="absolute -left-7 top-1/2 h-24 w-7 -translate-y-1/2 border-y-[12px] border-l-[12px] border-white/75"></div>
            <div class="absolute -right-7 top-1/2 h-24 w-7 -translate-y-1/2 border-y-[12px] border-r-[12px] border-white/75"></div>
          </div>
          <div class="absolute left-[17%] right-[15%] top-[38%] mt-[18px] grid grid-cols-8 gap-x-3">
            <span v-for="tube in 8" :key="tube" class="h-1.5 bg-[#CB3332]"></span>
          </div>
          <div class="absolute bottom-16 left-[10%] border-l-2 border-[#CB3332] pl-5 text-xs font-bold uppercase leading-6 tracking-[.18em] text-white/65">Design<br />Fabrication<br />Inspection &amp; test</div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <div class="grid gap-8 lg:grid-cols-[.7fr_1.3fr]">
          <div><p class="eyebrow">Lifecycle risk</p><h2 v-reveal class="text-4xl text-[#205044] sm:text-5xl">The problem: critical equipment at the end of its life</h2></div>
          <p v-reveal="80" class="text-lg leading-8 text-slate-700">Heat transfer and pressure equipment is built to order and sits at the heart of the process. When it degrades, the plant feels it.</p>
        </div>
        <div class="mt-12 grid gap-px overflow-hidden border border-slate-300 bg-slate-300 md:grid-cols-2">
          <article v-for="(row, i) in problems" :key="row[0]" v-reveal="i * 40" class="bg-white p-6 md:p-8" :class="i === problems.length - 1 ? 'md:col-span-2' : ''">
            <p class="text-xs font-bold uppercase tracking-[.16em] text-[#CB3332]">{{ row[0] }}</p>
            <p class="mt-4 text-sm leading-7 text-slate-600">{{ row[1] }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="bg-[#205044] py-20 text-white sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="max-w-5xl text-4xl !text-white sm:text-6xl">The answer: a code certified manufacturer with equipment already in Nigeria</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-white/75">DKME designs and builds heat exchangers, pressure vessels, reactors, columns and boilers for petrochemical and energy plants, from its works in Ulsan, Korea. T Triangle gives Nigerian operators a local route to that capability.</p>
        <div class="mt-12 grid border-l border-t border-white/20 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="(gain, i) in gains" :key="gain[0]" v-reveal="i * 40" class="min-h-52 border-b border-r border-white/20 p-7">
            <span class="font-display text-4xl font-bold text-white/20">0{{ i + 1 }}</span>
            <h3 class="mt-5 text-xl !text-white">{{ gain[0] }}</h3>
            <p class="mt-3 text-sm leading-7 text-white/65">{{ gain[1] }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-[#205044] sm:text-5xl">About DKME</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">DKME Co., Ltd. is a Korean manufacturer of process and energy plant equipment, founded in 1981 as Daekyung Machinery and Engineering and based in Ulsan. It is listed on the Korea Exchange and reports that its products have been supplied to 53 countries.</p>
      </div>
    </section>

    <section class="bg-[#eef3f0] py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-[#205044] sm:text-5xl">What DKME builds</h2>
        <div class="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="(item, i) in equipment" :key="item[0]" v-reveal="i * 40" class="group min-h-52 border-t-4 border-[#205044] bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-[#CB3332]">
            <span class="text-xs font-bold uppercase tracking-[.16em] text-[#CB3332]">0{{ i + 1 }}</span>
            <h3 class="mt-5 text-xl text-[#205044]">{{ item[0] }}</h3>
            <p class="mt-3 text-sm leading-7 text-slate-600">{{ item[1] }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><p class="eyebrow">Quality programme</p><h2 v-reveal class="text-4xl text-[#205044] sm:text-5xl">Codes, certification and quality</h2></div>
        <ul v-reveal="80" class="grid gap-px bg-slate-200 sm:grid-cols-2">
          <li v-for="item in certifications" :key="item" class="relative bg-[#eef3f0] px-6 py-5 pl-11 text-sm leading-6 text-slate-700"><span class="absolute left-6 text-[#CB3332]">•</span>{{ item }}</li>
        </ul>
      </div>
    </section>

    <section class="bg-brand-dark py-20 text-white sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl !text-white sm:text-5xl">DKME equipment already in Nigeria</h2>
        <div class="mt-12 overflow-x-auto">
          <div class="min-w-[700px] border-t border-white/20">
            <div class="grid grid-cols-[1.1fr_1fr_.25fr] border-b border-white/20 py-4 text-xs font-bold uppercase tracking-[.16em] text-[#ef7472]"><span>Project</span><span>Equipment</span><span>Year</span></div>
            <article v-for="(row, i) in references" :key="row[0]" v-reveal="i * 40" class="grid grid-cols-[1.1fr_1fr_.25fr] border-b border-white/20 py-5">
              <h3 class="pr-5 text-base !text-white">{{ row[0] }}</h3><p class="pr-5 text-sm text-white/65">{{ row[1] }}</p><p class="text-sm font-semibold text-white/80">{{ row[2] }}</p>
            </article>
          </div>
        </div>
        <p v-reveal class="mt-8 max-w-5xl border-l-2 border-[#CB3332] pl-5 text-base leading-7 text-white/70">DKME also lists references in Angola, Algeria, Egypt and Libya, including Angola LNG, Egyptian LNG and the Arzew and Skikda LNG plants.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><p class="eyebrow">Operating sectors</p><h2 v-reveal class="text-4xl text-[#205044] sm:text-5xl">Where DKME equipment is used</h2></div>
        <ul v-reveal="80" class="grid gap-px bg-slate-200 sm:grid-cols-2">
          <li v-for="application in applications" :key="application" class="bg-[#eef3f0] px-6 py-5 pl-10 text-sm font-semibold leading-6 text-[#205044]"><span class="mr-3 text-[#CB3332]">•</span>{{ application }}</li>
        </ul>
      </div>
    </section>

    <section class="bg-[#eef3f0] py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="max-w-5xl text-4xl text-[#205044] sm:text-5xl">DKME manufacturing, with T Triangle on the ground</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">T Triangle Limited works with DKME to support operators in Nigeria who need to replace or add heat transfer and pressure equipment. DKME carries the design and manufacture. T Triangle carries the local side of the job, under one point of contact.</p>
        <div class="mt-12 border-t border-slate-300">
          <article v-for="(stage, i) in stages" :key="stage[0]" v-reveal="i * 45" class="grid border-b border-slate-300 py-6 md:grid-cols-[.28fr_1.72fr]">
            <h3 class="text-base text-[#205044]">{{ stage[0] }}</h3><p class="mt-2 text-sm leading-7 text-slate-600 md:mt-0">{{ stage[1] }}</p>
          </article>
        </div>
        <p v-reveal class="mt-8 max-w-5xl text-lg leading-8 text-slate-700">T Triangle is 100% Nigerian owned, NCDMB registered, a registered NipeX vendor and a registered vendor of Nigeria LNG and Shell Nigeria, with certified ISO 9001, ISO 14001 and ISO 45001 management systems.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-[#205044] sm:text-5xl">Related T Triangle services</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">Replacing an exchanger is rarely only a supply job. T Triangle's own crews provide heat exchanger jetting, <NuxtLink to="/services/flange-management-services" class="font-semibold text-[#CB3332]">flange management</NuxtLink>, <NuxtLink to="/services/bolting-torquing-solutions" class="font-semibold text-[#CB3332]">controlled bolting</NuxtLink>, nitrogen purging and leak testing, and our <NuxtLink to="/services/pressure-test-solutions" class="font-semibold text-[#CB3332]">pressure testing</NuxtLink> and <NuxtLink to="/services/safe-isolation-solutions" class="font-semibold text-[#CB3332]">safe isolation</NuxtLink> services can keep the rest of the plant running while the unit is changed. <NuxtLink to="/about" class="font-semibold text-[#205044]">About Us</NuxtLink>.</p>
      </div>
    </section>

    <section class="bg-[#eef3f0] py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-[#205044] sm:text-5xl">Frequently asked questions</h2>
        <div class="mt-10 border-t border-slate-300">
          <details v-for="(faq, i) in faqs" :key="faq[0]" v-reveal="i * 35" class="group border-b border-slate-300">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-[#205044] marker:hidden">{{ faq[0] }}<span class="font-display text-3xl text-[#CB3332] transition group-open:rotate-45">+</span></summary>
            <p class="max-w-4xl pb-7 pr-10 leading-7 text-slate-600">{{ faq[1] }}</p>
          </details>
        </div>
      </div>
    </section>

    
  </main>
</template>
