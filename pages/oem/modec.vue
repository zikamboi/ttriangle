<script setup lang="ts">
useHead({
  title: 'Modec Portable Valve Actuators in Nigeria | T Triangle Limited',
  meta: [{
    name: 'description',
    content: 'T Triangle Limited supplies and supports Modec portable valve actuators in Nigeria: pneumatic ATEX and battery tools that open and close manual valves faster and more safely.'
  }],
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        ['What is a portable valve actuator?', 'It is a hand held powered tool that fits onto a manual valve handwheel or stem and turns it for the operator, with a reaction arm to take the torque. One tool can be used on many valves.'],
        ['Is Modec the same company as MODEC, the FPSO contractor?', 'No. Modec is a French manufacturer of portable valve actuators and pneumatic motors, based near Valence. MODEC, Inc. is a separate Japanese company that builds and operates floating production systems.'],
        ['Can a portable valve actuator be used in a hazardous area?', 'Yes, with the right model. Modec pneumatic actuators are certified ATEX II 2 GD and produce no heat, spark or smoke. The ATEX certification does not apply when the digital revolution counter is fitted.'],
        ['How much torque can a Modec actuator deliver?', 'Up to 1,000 Nm (740 lb ft) on the HL83 pneumatic, JA73 battery and PY68 petrol models, and up to 850 Nm (630 lb ft) on the MC89 battery model.'],
        ['Will a powered tool damage the valve?', 'The tool is set to a maximum torque before use, by regulating air pressure on pneumatic models or electronically on battery models, so it cannot apply more than the valve is rated for.'],
        ['Which valves can it operate?', 'Gate, globe and gearbox operated valves and others with a handwheel, key or exposed stem. Adaptors are available for different handwheel sizes and shapes, including tapered handwheels.'],
        ['How long does the battery last?', 'The MC89 runs on two 18 V lithium ion batteries that give up to one hour of continuous use, according to the manufacturer.'],
        ['Who supplies Modec portable valve actuators in Nigeria?', 'T Triangle Limited is an authorised service provider for Modec in Nigeria, supplying the tools, adaptors, training and field support from Lagos and Port Harcourt.']
      ].map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    })
  }]
})

const difficulties = [
  ['Hundreds of turns on large gate valves and gearboxes', 'Slow line ups, long shutdowns and delayed start ups'],
  ['High effort on stiff or seized valves', 'Strain injuries, cheater bars and damaged handwheels or stems'],
  ['Valves in pits, at height or in awkward positions', 'Operators working in poor postures and unsafe places'],
  ['Valves left unexercised because moving them is a chore', 'Valves that will not move when they are needed in an emergency'],
  ['Fixed actuators are not justified on every valve', 'Critical but seldom used valves stay manual']
]

const gains = [
  ['Safer operators', 'The tool, not the person, delivers the torque, and a reaction arm holds it'],
  ['Faster valve operation', 'Powered rotation replaces hundreds of manual turns'],
  ['Protected valves', 'Maximum torque is limited, by air supply pressure on pneumatic models and electronically on battery models'],
  ['Use in hazardous areas', 'The pneumatic range is ATEX certified and produces no heat, spark or smoke'],
  ['One tool, many valves', 'Adaptors fit different handwheels, keys and valve types'],
  ['Valves that get exercised', 'Routine operation becomes quick enough to do on schedule']
]

const usageSteps = [
  ['Choose the drive', 'Pneumatic where plant air is available or the area is hazardous; battery where the operator needs to move freely; petrol engine for remote sites with no power.'],
  ['Fit the adaptor', 'A universal adaptor or drive plate couples the tool to the handwheel, key or stem.'],
  ['Set the torque limit', 'The maximum torque is set to suit the valve, so the tool cannot overload it.'],
  ['Brace the reaction arm', 'The arm rests against a fixed point and takes the reaction torque.'],
  ['Operate', 'The operator runs the valve open or closed, with a revolution counter available to record the turns.']
]

const range = [
  ['HL83', 'Compressed air', '1,000 Nm (740 lb ft)', 'Hazardous areas: ATEX II 2 GD certified, with no heat, spark or smoke; resistant to jamming and stall'],
  ['HL83C', 'Compressed air', 'Up to 952 Nm', 'The compact pneumatic version, with torque set by air supply pressure'],
  ['MC89', 'Two 18 V lithium ion batteries', '850 Nm (630 lb ft)', 'Everyday duties indoors or outdoors, with up to one hour of continuous use and speeds from 0 to 169 rpm'],
  ['JA73', 'Battery electric', '1,000 Nm (740 lb ft)', 'Higher torque battery work, with an integrated electronic torque and power limiter and four power settings'],
  ['PY68', 'Petrol engine', '1,000 Nm (740 lb ft)', 'Remote locations with no air or power supply']
]

const applications = [
  'Large gate and globe valves, and gearbox operated valves, on process units and pipelines',
  'Valve line ups during shutdowns, turnarounds, commissioning and start up',
  'Routine valve exercising, so that isolation valves move when they are needed',
  'Tank farm, terminal and manifold valves',
  'Offshore platforms and FPSOs, where manual effort and access are both limited',
  'Fire water and deluge system isolation valves',
  'Water treatment, power generation, mining and pulp and paper plants'
]

const stages = [
  ['Valve survey', 'List the valves to be covered, with size, type, handwheel dimensions, turns and estimated torque'],
  ['Selection', 'Match the actuator model, drive head, adaptors and reaction arm to that list and to the area classification'],
  ['Supply', 'Modec actuators, kits and spares, delivered with documentation'],
  ['Demonstration and training', 'On site demonstration, and operator training in safe use and torque setting'],
  ['Service', 'Deployment with trained operators for shutdowns and valve exercising campaigns, plus maintenance of the tools']
]

const faqs = [
  ['What is a portable valve actuator?', 'It is a hand held powered tool that fits onto a manual valve handwheel or stem and turns it for the operator, with a reaction arm to take the torque. One tool can be used on many valves.'],
  ['Is Modec the same company as MODEC, the FPSO contractor?', 'No. Modec is a French manufacturer of portable valve actuators and pneumatic motors, based near Valence. MODEC, Inc. is a separate Japanese company that builds and operates floating production systems.'],
  ['Can a portable valve actuator be used in a hazardous area?', 'Yes, with the right model. Modec pneumatic actuators are certified ATEX II 2 GD and produce no heat, spark or smoke. The ATEX certification does not apply when the digital revolution counter is fitted.'],
  ['How much torque can a Modec actuator deliver?', 'Up to 1,000 Nm (740 lb ft) on the HL83 pneumatic, JA73 battery and PY68 petrol models, and up to 850 Nm (630 lb ft) on the MC89 battery model.'],
  ['Will a powered tool damage the valve?', 'The tool is set to a maximum torque before use, by regulating air pressure on pneumatic models or electronically on battery models, so it cannot apply more than the valve is rated for.'],
  ['Which valves can it operate?', 'Gate, globe and gearbox operated valves and others with a handwheel, key or exposed stem. Adaptors are available for different handwheel sizes and shapes, including tapered handwheels.'],
  ['How long does the battery last?', 'The MC89 runs on two 18 V lithium ion batteries that give up to one hour of continuous use, according to the manufacturer.'],
  ['Who supplies Modec portable valve actuators in Nigeria?', 'T Triangle Limited is an authorised service provider for Modec in Nigeria, supplying the tools, adaptors, training and field support from Lagos and Port Harcourt.']
]
</script>

<template>
  <main>
    <nav aria-label="Breadcrumb" class="bg-brand-dark px-5 pt-32 text-xs font-semibold uppercase tracking-[.16em] text-white/55 sm:px-8">
      <div class="container-x border-b border-white/10 pb-5">
        <NuxtLink to="/oem" class="transition hover:text-white">Specialised OEM Services</NuxtLink>
        <span class="mx-3 text-brand-red">&gt;</span>
        <span class="text-white">Modec</span>
      </div>
    </nav>

    <section class="relative min-h-[640px] overflow-hidden bg-brand-dark text-white">
      <HeroArt />
      <div class="absolute inset-0 opacity-20" style="background-image:linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px);background-size:72px 72px"></div>
      <div class="container-x relative grid min-h-[640px] items-center gap-10 pb-16 pt-12 lg:grid-cols-[1.35fr_.65fr]">
        <div>
          
          <h1 class="max-w-5xl text-5xl leading-[.92] !text-white sm:text-7xl lg:text-[5.75rem]">Modec portable valve actuators in Nigeria: safer, faster operation of manual valves</h1>
          <p class="mt-8 max-w-3xl text-lg leading-8 text-white/75">A large manual valve can take hundreds of handwheels turns to open or close. T Triangle Limited supplies and supports Modec portable valve actuators, which let one operator drive the handwheel with a powered, torque-controlled tool.</p>
          <div class="mt-9 flex flex-wrap gap-4">
            <NuxtLink to="/contact?service=specialised-oem&amp;technology=Modec" class="btn btn-red">Enquire About Modec</NuxtLink>
            <NuxtLink to="/contact?service=specialised-oem&amp;technology=Modec%20demonstration" class="btn btn-ghost">Request a Demonstration</NuxtLink>
          </div>
        </div>
        <div v-reveal="150" class="relative hidden min-h-[430px] border border-white/15 lg:block">
          <div class="absolute left-8 right-8 top-[48%] h-3 bg-brand-red"></div>
          <div class="absolute left-1/2 top-[48%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-[18px] border-white/85"><div class="absolute inset-5 rounded-full border-4 border-brand-red"></div></div>
          <div class="absolute bottom-8 left-1/2 w-[300px] -translate-x-1/2 text-center text-xs font-bold uppercase tracking-[.18em] text-white/55">Powered valve operation</div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><p class="eyebrow">Operating challenge</p><h2 v-reveal class="text-4xl text-brand sm:text-5xl">The problem: valves that are hard work to operate</h2></div>
        <div v-reveal="100">
          <p class="text-lg leading-8 text-slate-700">Many valves on a plant are manual, and some are seldom moved. When they must be operated, the work falls on people.</p>
          <div class="mt-8">
            <div class="grid grid-cols-[.72fr_1.28fr] border-b border-slate-300 pb-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>The difficulty</span><span>What it leads to</span></div>
            <article v-for="(row, i) in difficulties" :key="row[0]" v-reveal="i * 45" class="grid gap-3 border-b border-slate-300 py-5 md:grid-cols-[.72fr_1.28fr]"><h3 class="text-base text-brand">{{ row[0] }}</h3><p class="text-sm leading-6 text-slate-600">{{ row[1] }}</p></article>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">The answer: a powered tool the operator carries to the valve</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">A portable valve actuator is a handheld drive that fits onto the valve handwheel or stem and turns it for the operator. A reaction arm takes the torque, so the operator guides the tool and does not fight the valve. One tool serves many valves, which avoids the cost of fitting a permanent actuator to each one.</p>
        <div class="mt-12 border-t border-slate-300">
          <div class="grid grid-cols-[.72fr_1.28fr] border-b border-slate-300 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>What the operator gains</span><span>How</span></div>
          <article v-for="(gain, i) in gains" :key="gain[0]" v-reveal="i * 45" class="grid gap-3 border-b border-slate-300 py-6 md:grid-cols-[.72fr_1.28fr]"><h3 class="text-lg text-brand">{{ gain[0] }}</h3><p class="text-sm leading-6 text-slate-600">{{ gain[1] }}</p></article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-6xl">How a portable valve actuator is used</h2>
        <div class="mt-12 grid gap-px bg-slate-300 md:grid-cols-2 lg:grid-cols-5">
          <article v-for="(step, i) in usageSteps" :key="step[0]" v-reveal="i * 55" class="min-h-64 bg-white p-7"><span class="font-display text-6xl font-bold text-brand/15">0{{ i + 1 }}</span><h3 class="mt-6 text-xl text-brand">{{ step[0] }}</h3><p class="mt-3 text-sm leading-7 text-slate-600">{{ step[1] }}</p></article>
        </div>
      </div>
    </section>

    <section class="overflow-hidden bg-brand-dark py-20 text-white sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl !text-white sm:text-6xl">The Modec range</h2>
        <p v-reveal="70" class="mt-5 text-sm font-semibold uppercase tracking-[.16em] text-brand-red">Figures are the manufacturer's published values.</p>
        <div class="mt-12 overflow-hidden border border-white/15">
          <div class="hidden grid-cols-[.55fr_.75fr_.75fr_2fr] border-b border-white/15 bg-white/5 px-6 py-4 text-xs font-bold uppercase tracking-wider text-brand-red md:grid"><span>Model</span><span>Power source</span><span>Maximum torque</span><span>Best suited to</span></div>
          <article v-for="(item, i) in range" :key="item[0]" v-reveal="i * 45" class="grid gap-3 border-b border-white/15 px-5 py-6 last:border-b-0 md:grid-cols-[.55fr_.75fr_.75fr_2fr] md:px-6"><h3 class="text-xl !text-white">{{ item[0] }}</h3><p class="text-sm text-white/70">{{ item[1] }}</p><p class="font-bold text-brand-red">{{ item[2] }}</p><p class="text-sm leading-6 text-white/70">{{ item[3] }}</p></article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><p class="eyebrow">Accessories</p><h2 v-reveal class="text-4xl text-brand sm:text-5xl">One tool, ready for the valve</h2></div>
        <p v-reveal="100" class="text-lg leading-8 text-slate-700">Torque reaction arms, right angle and banjo drive heads, universal handwheel adaptors including a version for tapered handwheels, valve keys and a digital revolution counter. Modec also offers Modec Connect, a monitoring service for manual valves.</p>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Where portable valve actuators are used</h2>
        <ul v-reveal="80" class="mt-12 grid gap-px bg-slate-300 md:grid-cols-2">
          <li v-for="(item, i) in applications" :key="item" class="flex min-h-28 items-start gap-5 bg-white px-6 py-7"><span class="font-display text-3xl font-bold text-brand-red/70">0{{ i + 1 }}</span><p class="text-sm leading-7 text-slate-700">{{ item }}</p></li>
        </ul>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><p class="eyebrow">The manufacturer</p><h2 v-reveal class="text-4xl text-brand sm:text-5xl">About Modec</h2></div>
        <p v-reveal="100" class="text-lg leading-8 text-slate-700">Modec is a French manufacturer of portable valve actuators and pneumatic motors, based at Beaumont lès Valence, France, with a United States office in Cambridge, Massachusetts. The company reports more than 30 years of experience in its technologies and exports 80% of its production to five continents.</p>
      </div>
    </section>

    <section class="bg-brand py-20 text-white sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl !text-white sm:text-5xl">Modec tools, supplied and supported by T Triangle</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-white/80">T Triangle Limited is an authorised service provider for Modec in Nigeria. We help operators choose the right tool, supply it with the correct adaptors, and support it in the field.</p>
        <div class="mt-12 border-t border-white/20">
          <div class="grid grid-cols-[.72fr_1.28fr] border-b border-white/20 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>Stage</span><span>What T Triangle does</span></div>
          <article v-for="(stage, i) in stages" :key="stage[0]" v-reveal="i * 50" class="grid gap-3 border-b border-white/20 py-6 md:grid-cols-[.72fr_1.28fr]"><h3 class="text-base !text-white">{{ stage[0] }}</h3><p class="text-sm leading-6 text-white/70">{{ stage[1] }}</p></article>
        </div>
        <p v-reveal class="mt-8 max-w-5xl text-base leading-7 text-white/75">T Triangle is 100% Nigerian owned, NCDMB registered, with certified ISO 9001, ISO 14001 and ISO 45001 management systems.</p>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Related T Triangle services</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
          Portable actuation is part of our wider valve work. From our Lagos workshop and with field crews we
          <NuxtLink to="/services/valve-optimisation-solutions" class="font-semibold text-brand-red">repair, test and certify valves</NuxtLink>,
          supply new valves and spares from our OEM partners,
          <NuxtLink to="/oem/alcatraz" class="font-semibold text-brand-red">fit Alcatraz interlocks</NuxtLink>
          where a valve sequence must be enforced, and
          <NuxtLink to="/services/safe-isolation-solutions" class="font-semibold text-brand-red">isolate safely behind passing valves</NuxtLink>.
        </p>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Frequently asked questions</h2>
        <div class="mt-10 border-t border-slate-300">
          <details v-for="(faq, i) in faqs" :key="faq[0]" v-reveal="i * 35" class="group border-b border-slate-300">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-brand-dark marker:hidden">{{ faq[0] }}<span class="font-display text-3xl text-brand-red transition group-open:rotate-45">+</span></summary>
            <p class="max-w-4xl pb-7 pr-10 leading-7 text-slate-600">{{ faq[1] }}</p>
          </details>
        </div>
      </div>
    </section>
  </main>
</template>
