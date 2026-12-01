<script setup lang="ts">
useHead({
  title: 'Ovolifts Pipe Rack Jacks in Nigeria | CUPS Repair | T Triangle',
  meta: [
    {
      name: 'description',
      content: 'T Triangle Limited delivers Ovolifts engineered line lifting in Nigeria, so corrosion under pipe supports is inspected and repaired while the line stays in service.'
    }
  ],
  script: [
    {
      type: 'application/ld+json',
      children: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [
          ['What is Ovolifts?', 'Ovolifts, LLC is a Houston based company that designs pipe rack jacks and lift engineering for inspecting and repairing pipe touchpoints on lines that are in service. T Triangle Limited delivers Ovolifts solutions in Nigeria.'],
          ['What is corrosion under pipe supports (CUPS)?', 'It is external corrosion at the point where a pipe rests on its support, also called touchpoint corrosion or contact point corrosion. It is hard to detect and treat because the damaged area is hidden between the pipe and the support.'],
          ['Can a pipe be lifted while it is in service?', 'Yes, when the lift is engineered. A stress analysis confirms that the lift height and sequence keep pipe stress within allowable limits, and a written lift plan controls the job. Some lines or conditions will not be suitable, and the analysis is what decides that.'],
          ['How high is the pipe lifted?', 'Ovolifts jacks typically lift up to 6 inches (about 150 mm), which is enough to expose the touchpoint for inspection, blasting, coating and support repair. Greater heights are assessed project by project.'],
          ['What pipe sizes can be lifted?', 'The Uni Jack lifts single lines up to 8 inch diameter. The Multi Jack and Mega Jack lift larger and multiple lines, with published capacities of 10 tonnes and 20 tonnes or more from a single support beam.'],
          ['Is a crane needed?', 'No. The jacks mount on the existing support and are operated hydraulically from a safe distance, and the lifted pipe is secured as a static support with no suspended load.'],
          ['Has this been done in Nigeria?', 'Yes. T Triangle used Ovolifts engineered access on the 20 inch and 36 inch export pipelines of the SNEPCo Bonga FPSO in 2025 to 2026, and supplied Ovolifts jacks with training for the ExxonMobil Usan FPSO campaign in 2025.'],
          ['Can we buy or rent Ovolifts jacks through T Triangle?', 'Yes. Contact T Triangle for supply of jacks, a jack and crew service, or a full touchpoint survey and remediation campaign.']
        ].map(([question, answer]) => ({
          '@type': 'Question',
          name: question,
          acceptedAnswer: { '@type': 'Answer', text: answer }
        }))
      })
    }
  ]
})

const gains = [
  ['No shutdown for the repair', 'The line is lifted on stream after an engineered review, so inspection and remediation proceed while it keeps producing'],
  ['People kept away from the load', 'Lifting is hydraulic and remotely operated, with the crew at a safe distance'],
  ['No suspended load', 'Once lifted, the pipe is secured on the jack as a static temporary support, so work beneath it is safe'],
  ['No cranes', 'Jacks mount on the existing support, removing crane cost, footprint and lifting hazards'],
  ['Faster campaigns', 'Several lines across several supports can be lifted in a single operation'],
  ['Planned work, not emergencies', 'A touchpoint programme finds and fixes wall loss before it becomes a leak']
]

const liftSteps = [
  ['Survey.', 'We walk the rack, record every touchpoint, and develop isometrics of the lines and supports.'],
  ['Stress analysis.', 'Ovolifts engineers check that the planned lift heights and sequence keep pipe stress within allowable limits.'],
  ['Lift plan.', 'A written plan sets the jack positions, lift heights, hydraulic pressures and method statement for the job.'],
  ['Lift.', 'The jacks raise the line hydraulically and remotely, typically by up to 6 inches (about 150 mm), and lock it in place.'],
  ['Inspect and repair.', 'With the touchpoint exposed, our crew inspects, blasts, coats and repairs the pipe and the support.'],
  ['Lower and record.', 'The line is lowered onto its renewed support and the client receives a signed record for every touchpoint.']
]

const jacks = [
  ['Uni Jack', 'One line at a time, up to 8 inch diameter; light and portable, and fits where adjacent lines are only 1 inch apart', '750 kg, 1,000 kg and 1,500 kg for the 4, 6 and 8 inch models'],
  ['Multi Jack', 'Medium lifts from a single support beam', '22,000 lb (about 10 tonnes) or more'],
  ['Mega Jack', 'Large single lines or several lines together, from a single support beam', '44,000 lb (about 20 tonnes) or more']
]

const repairScope = [
  'Close inspection and wall thickness measurement at the touchpoint',
  'Abrasive blasting to bare metal and recoating',
  'Fitting wear pads or new low contact pipe supports',
  'Composite wrap repair where a temporary repair is appropriate',
  'Clamps or split sleeves where a permanent mechanical repair is needed',
  'Repair or replacement of supports, shoes and saddles',
  'Realignment of lines displaced by liquid hammer',
  'Rope access for touchpoints that cannot be reached from grade or scaffold'
]

const projects = [
  ['Bonga FPSO export line touchpoint remediation', 'SNEPCo', 'Ovolifts engineered access for touchpoint corrosion remediation on the 20 inch and 36-inch export pipelines, with full survey and isometric development of the export line touchpoints', '2025 to 2026'],
  ['Usan FPSO CUPS remediation campaign', 'ExxonMobil', 'Supply of Ovolifts jacks, with training of personnel in lifting tool use and stress analysis', '2025']
]

const applications = [
  'FPSO and platform topsides, including export and flare lines',
  'LNG and gas plant pipe racks',
  'Refineries and petrochemical plants',
  'Tank farms and marine terminals',
  'Pipelines on sleepers and pipe bridges',
  'Cable trays that need lifting for support repair'
]

const faqs = [
  ['What is Ovolifts?', 'Ovolifts, LLC is a Houston based company that designs pipe rack jacks and lift engineering for inspecting and repairing pipe touchpoints on lines that are in service. T Triangle Limited delivers Ovolifts solutions in Nigeria.'],
  ['What is corrosion under pipe supports (CUPS)?', 'It is external corrosion at the point where a pipe rests on its support, also called touchpoint corrosion or contact point corrosion. It is hard to detect and treat because the damaged area is hidden between the pipe and the support.'],
  ['Can a pipe be lifted while it is in service?', 'Yes, when the lift is engineered. A stress analysis confirms that the lift height and sequence keep pipe stress within allowable limits, and a written lift plan controls the job. Some lines or conditions will not be suitable, and the analysis is what decides that.'],
  ['How high is the pipe lifted?', 'Ovolifts jacks typically lift up to 6 inches (about 150 mm), which is enough to expose the touchpoint for inspection, blasting, coating and support repair. Greater heights are assessed project by project.'],
  ['What pipe sizes can be lifted?', 'The Uni Jack lifts single lines up to 8 inch diameter. The Multi Jack and Mega Jack lift larger and multiple lines, with published capacities of 10 tonnes and 20 tonnes or more from a single support beam.'],
  ['Is a crane needed?', 'No. The jacks mount on the existing support and are operated hydraulically from a safe distance, and the lifted pipe is secured as a static support with no suspended load.'],
  ['Has this been done in Nigeria?', 'Yes. T Triangle used Ovolifts engineered access on the 20 inch and 36 inch export pipelines of the SNEPCo Bonga FPSO in 2025 to 2026, and supplied Ovolifts jacks with training for the ExxonMobil Usan FPSO campaign in 2025.'],
  ['Can we buy or rent Ovolifts jacks through T Triangle?', 'Yes. Contact T Triangle for supply of jacks, a jack and crew service, or a full touchpoint survey and remediation campaign.']
]
</script>

<template>
  <main>
    <nav aria-label="Breadcrumb" class="bg-brand-dark px-5 pt-32 text-xs font-semibold uppercase tracking-[.16em] text-white/55 sm:px-8">
      <div class="container-x border-b border-white/10 pb-5">
        <NuxtLink to="/oem" class="transition hover:text-white">Specialised OEM Services</NuxtLink>
        <span class="mx-3 text-brand-red">&gt;</span>
        <span class="text-white">Ovolifts</span>
      </div>
    </nav>

    <section class="relative overflow-hidden bg-brand-dark pb-16 pt-12 text-white sm:pb-24 sm:pt-16">
      <HeroArt />
      <div class="container-x relative grid items-center gap-12 lg:grid-cols-[1.25fr_.75fr]">
        <div>
          <h1 class="max-w-5xl text-5xl leading-[.92] !text-white sm:text-7xl lg:text-[5.75rem]">
            Ovolifts in Nigeria: live line lifting for corrosion under pipe supports
          </h1>
          <p class="mt-8 max-w-3xl text-lg leading-8 text-white/75">
            T Triangle Limited brings Ovolifts engineered touchpoint access to Nigeria and Africa. We lift live pipelines safely off their supports so that hidden corrosion can be inspected and repaired while the line stays in service.
          </p>
          <div class="mt-9 flex flex-wrap gap-4">
            <NuxtLink to="/contact?service=specialised-oem&amp;technology=OVOLIFTS" class="btn btn-red">Enquire About Ovolifts</NuxtLink>
            <NuxtLink to="/contact?service=specialised-oem&amp;technology=Touchpoint%20survey" class="btn btn-ghost">Request a Touchpoint Survey</NuxtLink>
          </div>
        </div>
        <div v-reveal="150" class="relative hidden min-h-[420px] border border-white/15 lg:block">
          <div class="absolute left-0 right-0 top-[45%] h-20 border-y-4 border-brand-red bg-white/10"></div>
          <div class="absolute bottom-16 left-1/2 h-36 w-24 -translate-x-1/2 border-x-8 border-b-8 border-brand-red bg-brand/70"></div>
          <div class="absolute bottom-[154px] left-1/2 h-10 w-44 -translate-x-1/2 border-4 border-brand-red bg-brand-dark"></div>
          <div class="absolute bottom-8 left-1/2 w-[290px] -translate-x-1/2 text-center text-xs font-bold uppercase tracking-[.18em] text-white/55">Hydraulic lift access</div>
          <div class="absolute right-5 top-5 border border-white/20 px-4 py-3 text-right">
            <span class="block font-display text-4xl font-bold text-brand-red">6 in</span>
            <span class="block text-xs uppercase tracking-wider text-white/55">Typical lift</span>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div>
          <p class="eyebrow">Hidden integrity risk</p>
          <h2 v-reveal class="text-4xl text-brand sm:text-5xl">The problem: corrosion where nobody can see it</h2>
        </div>
        <div v-reveal="100" class="space-y-6 text-lg leading-8 text-slate-700">
          <p>Every pipe rests on supports, and the contact point between pipe and support is where trouble hides. Water collects there, protective pads fail, the pipe moves with temperature and flow, and the coating wears through. The result is corrosion under pipe supports, known as CUPS, touchpoint corrosion or contact point corrosion.</p>
          <p>The difficulty is access. The damaged area sits underneath the pipe, pressed against the support, so it cannot be properly inspected, blasted or coated unless the line is lifted. On a producing plant, FPSO or terminal, that has usually meant waiting for a shutdown, while the wall loss continues.</p>
        </div>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">The answer: Ovolifts engineered touchpoint access</h2>
        <p v-reveal="80" class="mt-6 max-w-4xl text-lg leading-8 text-slate-700">Ovolifts, LLC of Houston, Texas designs pipe rack jacks and lift engineering for one purpose: safe access to pipe touchpoints on lines that are in service. T Triangle delivers that capability locally, with Ovolifts engineering behind every lift.</p>

        <div class="mt-12">
          <div class="grid grid-cols-[.7fr_1.3fr] border-b border-slate-300 pb-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red">
            <span>What the operator gains</span><span>How</span>
          </div>
          <article v-for="(gain, i) in gains" :key="gain[0]" v-reveal="i * 45" class="grid gap-3 border-b border-slate-300 py-6 md:grid-cols-[.7fr_1.3fr]">
            <h3 class="text-lg text-brand">{{ gain[0] }}</h3>
            <p class="text-sm leading-6 text-slate-600">{{ gain[1] }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-6xl">How a live line lift works</h2>
        <div class="mt-12 grid gap-px bg-slate-300 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="(step, i) in liftSteps" :key="step[0]" v-reveal="i * 55" class="min-h-64 bg-white p-7 sm:p-8">
            <span class="font-display text-6xl font-bold text-brand/15">0{{ i + 1 }}</span>
            <h3 class="mt-6 text-xl text-brand">{{ step[0] }}</h3>
            <p class="mt-3 text-sm leading-7 text-slate-600">{{ step[1] }}</p>
          </article>
        </div>
      </div>
    </section>

    <section class="overflow-hidden bg-brand-dark py-20 text-white sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl !text-white sm:text-6xl">The Ovolifts pipe rack jack range</h2>
        <p v-reveal="80" class="mt-6 max-w-4xl text-lg leading-8 text-white/70">Three purpose built jacks cover everything from a single small bore line to several large lines at once. Capacities are the manufacturer's published figures.</p>
        <div class="mt-12 grid gap-px bg-white/15 lg:grid-cols-3">
          <article v-for="(jack, i) in jacks" :key="jack[0]" v-reveal="i * 80" class="min-h-72 bg-brand-dark p-7 sm:p-8">
            <span class="font-display text-5xl font-bold text-brand-red">0{{ i + 1 }}</span>
            <h3 class="mt-8 text-2xl !text-white">{{ jack[0] }}</h3>
            <p class="mt-4 text-sm leading-7 text-white/65">{{ jack[1] }}</p>
            <p class="mt-6 border-t border-white/15 pt-5 text-sm font-bold text-brand-red">{{ jack[2] }}</p>
          </article>
        </div>
        <p v-reveal class="mt-10 max-w-4xl text-lg leading-8 text-white/75">The same jacks lift cable trays as well as piping. T Triangle supplies jacks for purchase or deploys them with a trained crew, and provides training in tool use for client personnel.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div>
          <p class="eyebrow">Repair and remediation</p>
          <h2 v-reveal class="text-4xl text-brand sm:text-5xl">What T Triangle does once the line is lifted</h2>
        </div>
        <div v-reveal="100">
          <p class="text-lg leading-8 text-slate-700">The lift creates the access. The repair is where the asset is protected, and it is carried out by T Triangle crews.</p>
          <div class="mt-8 grid gap-px bg-slate-200 sm:grid-cols-2">
            <p v-for="item in repairScope" :key="item" class="relative bg-brand-mist px-5 py-5 pl-10 text-sm leading-6 text-slate-700"><span class="absolute left-5 text-brand-red">▲</span>{{ item }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-brand py-20 text-white sm:py-24">
      <div class="container-x grid gap-10 lg:grid-cols-[.72fr_1.28fr]">
        <h2 v-reveal class="text-4xl !text-white sm:text-5xl">Ovolifts technology, delivered by Nigerian crews</h2>
        <div v-reveal="100" class="lg:border-l lg:border-white/20 lg:pl-10">
          <p class="text-lg leading-8 text-white/80">T Triangle Limited is the Ovolifts service provider in Nigeria. Ovolifts supplies the jacks, the stress analysis and the lift plan. T Triangle supplies the survey, the trained Nigerian crew, the remediation work and the local content compliance, under one contract and one point of contact.</p>
          <p class="mt-6 border-l-4 border-brand-red pl-5 text-base font-semibold text-white">T Triangle is 100% Nigerian owned, with certified ISO 9001, ISO 14001 and ISO 45001 management systems.</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-6xl">Proven on producing assets offshore Nigeria</h2>
        <NuxtLink to="/projects" class="mt-12 block">
          <div class="overflow-hidden border border-slate-300">
            <div class="hidden grid-cols-[1.15fr_.55fr_1.55fr_.35fr] border-b border-slate-300 bg-brand-dark px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid">
              <span>Project</span><span>Client</span><span>What we delivered</span><span>Period</span>
            </div>
            <article v-for="(project, i) in projects" :key="project[0]" v-reveal="i * 60" class="grid gap-3 border-b border-slate-200 px-5 py-6 last:border-b-0 hover:bg-brand-mist md:grid-cols-[1.15fr_.55fr_1.55fr_.35fr] md:items-start md:px-6">
              <h3 class="text-base text-brand">{{ project[0] }}</h3>
              <p class="text-sm font-semibold">{{ project[1] }}</p>
              <p class="text-sm leading-6 text-slate-600">{{ project[2] }}</p>
              <p class="text-xs font-bold uppercase tracking-wider text-brand-red">{{ project[3] }}</p>
            </article>
          </div>
        </NuxtLink>
        <p v-reveal class="mt-8 max-w-4xl text-lg font-semibold leading-8 text-brand-dark">On Bonga, main deck lifting and touchpoint remediation were carried out on a producing FPSO by Nigerian crews, with Ovolifts as foreign technical partner.</p>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Where engineered touchpoint access applies</h2>
        <div class="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          <p v-for="application in applications" :key="application" v-reveal class="border border-brand/15 bg-white px-5 py-5 text-sm font-semibold text-brand-dark">{{ application }}</p>
        </div>
        <p v-reveal="100" class="mt-8 max-w-4xl text-lg leading-8 text-slate-700">It is the right method when inspection finds wall loss at supports, when pads or shoes have failed, when liquid hammer has moved a line, or when a life extension study calls for a full touchpoint survey.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Related T Triangle services</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
          Engineered <NuxtLink to="/services/touchpoint-engineering-access-creation" class="font-semibold text-brand-red">touchpoint access</NuxtLink> sits alongside our
          <NuxtLink to="/services/safe-isolation-solutions" class="font-semibold text-brand-red">safe isolation</NuxtLink>,
          <NuxtLink to="/services/flange-management-services" class="font-semibold text-brand-red">flange management</NuxtLink>,
          <NuxtLink to="/services/bolting-torquing-solutions" class="font-semibold text-brand-red">bolting</NuxtLink> and
          <NuxtLink to="/services/pressure-test-solutions" class="font-semibold text-brand-red">pressure testing services</NuxtLink>,
          so one mobilisation can clear several repairs that would otherwise wait for a shutdown.
        </p>
      </div>
    </section>

    <section class="section bg-brand-mist">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Frequently asked questions</h2>
        <div class="mt-10 border-t border-slate-300">
          <details v-for="(faq, i) in faqs" :key="faq[0]" v-reveal="i * 35" class="group border-b border-slate-300">
            <summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-brand-dark marker:hidden">
              {{ faq[0] }}<span class="font-display text-3xl text-brand-red transition group-open:rotate-45">+</span>
            </summary>
            <p class="max-w-4xl pb-7 pr-10 leading-7 text-slate-600">{{ faq[1] }}</p>
          </details>
        </div>
      </div>
    </section>

   
  </main>
</template>
