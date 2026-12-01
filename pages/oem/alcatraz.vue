<script setup lang="ts">
useHead({
  title: 'Alcatraz Valve Interlocks in Nigeria | T Triangle Limited',
  meta: [{
    name: 'description',
    content: 'T Triangle Limited supplies, installs and supports Alcatraz valve interlocks in Nigeria and Namibia, enforcing the correct valve sequence on pig traps, PSVs and critical isolations.'
  }],
  script: [{
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        ['What is a valve interlock?', 'A valve interlock is a keyed mechanical lock fitted to a valve. The valve can only be operated with the correct coded key, and the lock releases the next key only when the valve is in the required position, so a set of valves can only be operated in one safe order.'],
        ['Who is Alcatraz Interlocks?', 'Alcatraz Interlocks is a Dutch manufacturer of mechanical, electro mechanical and digital process safety products, founded in 1993, based in Rijen, the Netherlands, and part of the Indutrade group.'],
        ['Who supplies Alcatraz interlocks in Nigeria?', 'T Triangle Limited is the exclusive agent for Alcatraz Interlocks in Nigeria and is listed by Alcatraz as its representative for Nigeria and Namibia. T Triangle surveys, supplies, installs and maintains the systems.'],
        ['Where are valve interlocks normally fitted?', 'On pig launchers and receivers, pressure relief valve changeovers, fired heaters, tank farm manifolds, pump isolations, loading arms, and deluge and inert gas systems.'],
        ['Do interlocks replace the emergency shutdown or burner management system?', 'No. Interlocks are an additional mechanical layer of protection. They secure the manual valves around instrumented systems and do not replace them.'],
        ['Can interlocks be fitted to existing valves?', 'Yes. Alcatraz interlocks are an add on design. They mount on existing valves, gearboxes and actuators with no hot work and no change to the pressure boundary.'],
        ['Do mechanical interlocks need power?', 'No. The mechanical function needs no electricity, instrument air or software. Solenoid interlocks and PILOT digital oversight are optional additions where a control system permissive or an audit trail is wanted.'],
        ['What are Alcatraz interlocks made of?', '316L stainless steel, electropolished as standard, and fire test certified to ANSI / API 607.'],
        ['Has T Triangle installed Alcatraz interlocks in Nigeria?', 'Yes. T Triangle supplied interlock systems for NLNG Train 7 after surveying 442 valve topworks, 147 solenoid interlocks for the Port Harcourt refinery rehabilitation, and interlocks with sequence control units for 5 pig trap systems on the AKK pipeline project.']
      ].map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer }
      }))
    })
  }]
})

const wrongRows = [
  ['The wrong order', 'A relief valve is isolated before its standby is in service; a pig trap door is opened before the trap is vented and drained'],
  ['The wrong valve', 'One of several valves that look alike is operated by mistake during a line up or changeover'],
  ['The wrong end state', 'Equipment returns to service with a valve left open or closed when it should not be'],
  ['Lost control of locks', 'Car seals and padlocks are removed, lost, or recorded in a register nobody audits'],
  ['Knowledge in a few heads', 'The real procedure lives with a few senior operators, not in the plant']
]

const gains = [
  ['Steps cannot be skipped or reordered', 'Each lock releases the next key only when its valve is in the correct state'],
  ['An extra layer of protection', 'Interlocks act on the manual valves that instrumented safety systems cannot see or control'],
  ['Nothing to power or patch', 'The mechanical function needs no electricity, instrument air or software'],
  ['Retrofit without hot work', 'Locks mount on existing valves, gearboxes and actuators, with no change to the pressure boundary'],
  ['Plant status at a glance', 'The key cabinet shows which systems are in use and which are in their safe state'],
  ['Simpler procedures', 'Long written instructions become a short, guided key sequence']
]

const keySteps = [
  ['Take the key.', 'The start key is issued from the key cabinet in the control room. Its empty slot shows that the system is in use.'],
  ['Open the standby.', 'The key unlocks the standby inlet valve. Opening it traps that key and frees the next one.'],
  ['Close the duty.', 'The freed key fits only the duty valve, which can now be closed and locked for maintenance.'],
  ['Return the key.', 'The final key goes back to the cabinet and proves that every earlier step was done.']
]

const range = [
  ['QL quarter turn interlock', 'Locks lever operated ball, plug and butterfly valves from 1/4 inch to 8 inch, open, closed or both'],
  ['DML multi turn interlock', 'Locks gate, globe and gearbox operated valves through a handwheel adapter, open, closed or both'],
  ['DL door and bolt lock', 'Brings switchgear, doors, hatches and closures into the same key sequence'],
  ['Key cabinet (CAB)', 'Stores the operating keys in uniquely coded positions, with tag plates that show system status'],
  ['Key exchange box (KEB)', 'Links valves, switches, doors and loading stations into one enforced sequence'],
  ['Sequence control unit (SCU)', 'Mechanically programmed unit for non linear routines such as pig launching and receiving'],
  ['Solenoid interlocks', 'Electro mechanical locks that release only on a permissive signal from the plant control system'],
  ['PILOT digital oversight', 'Process oversight cabinet and keyless interlocks, with a live process screen in the control room and on an ATEX tablet'],
  ['Eco Drive and Eco Lock', 'Portable pneumatic or electric drive for hard to operate valves, up to 952 Nm with multiplier, with a keyed lock that joins it to the interlock sequence'],
  ['Remote valve control', 'Cable driven operation of valves in hard to reach or hazardous locations']
]

const applications = [
  ['Pig launchers and receivers', 'Opening the closure door while the trap is under pressure or holds liquid'],
  ['Pressure relief valves', 'Isolating both relief paths during a changeover, or leaving a spare isolated after maintenance'],
  ['Fired heaters and furnaces', 'Taking fuel, purge or isolation steps out of order'],
  ['Storage tanks and manifolds', 'Wrong line up, product mixing or overfilling'],
  ['Pumps and compressors', 'Starting against a closed valve or running dry'],
  ['Loading bays and arms', 'Loading, coupling or vehicle movement out of sequence'],
  ['Deluge and inert gas systems', 'Protection left isolated after maintenance'],
  ['Maintenance isolations', 'Equipment opened while still connected to pressure, steam or hydrocarbon']
]

const stages = [
  ['Survey', 'Site walkdown, P&ID and procedure review, and precise measurement of every valve topworks so that each lock fits first time'],
  ['Design', 'Interlock schedule, key logic and cabinet layout agreed with operations and HSE'],
  ['Supply', 'Alcatraz locks, key cabinets, sequence control units and solenoid interlocks, with full material certification'],
  ['Install and commission', 'Fitting, functional testing of every sequence, and as built documentation'],
  ['Train and sustain', 'Operator training, key management procedure, periodic audit, spares and upgrades']
]

const projects = [
  ['NLNG Train 7, Bonny Island', 'Saipem / Daewoo', 'Valve interlock systems and single key locks, with a site survey of 442 valve topworks', '2025 to 2026'],
  ['Port Harcourt refinery rehabilitation', 'Tecnimont Nigeria', '147 Alcatraz solenoid interlocks, supplied in lots of 107 and 40', '2023'],
  ['AKK pipeline project', 'Project contractor', 'Alcatraz interlocks with sequence control units for 5 pig trap systems', '2023']
]

const faqs = [
  ['What is a valve interlock?', 'A valve interlock is a keyed mechanical lock fitted to a valve. The valve can only be operated with the correct coded key, and the lock releases the next key only when the valve is in the required position, so a set of valves can only be operated in one safe order.'],
  ['Who is Alcatraz Interlocks?', 'Alcatraz Interlocks is a Dutch manufacturer of mechanical, electro mechanical and digital process safety products, founded in 1993, based in Rijen, the Netherlands, and part of the Indutrade group.'],
  ['Who supplies Alcatraz interlocks in Nigeria?', 'T Triangle Limited is the exclusive agent for Alcatraz Interlocks in Nigeria and is listed by Alcatraz as its representative for Nigeria and Namibia. T Triangle surveys, supplies, installs and maintains the systems.'],
  ['Where are valve interlocks normally fitted?', 'On pig launchers and receivers, pressure relief valve changeovers, fired heaters, tank farm manifolds, pump isolations, loading arms, and deluge and inert gas systems.'],
  ['Do interlocks replace the emergency shutdown or burner management system?', 'No. Interlocks are an additional mechanical layer of protection. They secure the manual valves around instrumented systems and do not replace them.'],
  ['Can interlocks be fitted to existing valves?', 'Yes. Alcatraz interlocks are an add on design. They mount on existing valves, gearboxes and actuators with no hot work and no change to the pressure boundary.'],
  ['Do mechanical interlocks need power?', 'No. The mechanical function needs no electricity, instrument air or software. Solenoid interlocks and PILOT digital oversight are optional additions where a control system permissive or an audit trail is wanted.'],
  ['What are Alcatraz interlocks made of?', '316L stainless steel, electropolished as standard, and fire test certified to ANSI / API 607.'],
  ['Has T Triangle installed Alcatraz interlocks in Nigeria?', 'Yes. T Triangle supplied interlock systems for NLNG Train 7 after surveying 442 valve topworks, 147 solenoid interlocks for the Port Harcourt refinery rehabilitation, and interlocks with sequence control units for 5 pig trap systems on the AKK pipeline project.']
]
</script>

<template>
  <main>
    <nav aria-label="Breadcrumb" class="bg-brand-dark px-5 pt-32 text-xs font-semibold uppercase tracking-[.16em] text-white/55 sm:px-8">
      <div class="container-x border-b border-white/10 pb-5">
        <NuxtLink to="/oem" class="transition hover:text-white">Specialised OEM Services</NuxtLink>
        <span class="mx-3 text-brand-red">&gt;</span>
        <span class="text-white">Alcatraz Interlocks</span>
      </div>
    </nav>

    <section class="relative min-h-[620px] overflow-hidden bg-brand-dark text-white">
      <HeroArt />
      <div class="absolute inset-0 opacity-20" style="background-image:linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px);background-size:72px 72px"></div>
      <div class="container-x relative grid min-h-[620px] items-center gap-10 pb-16 pt-12 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <h1 class="max-w-5xl text-5xl leading-[.92] !text-white sm:text-7xl lg:text-[5.75rem]">Alcatraz valve interlocks in Nigeria: the right valve, in the right order, every time</h1>
          <p class="mt-8 max-w-3xl text-lg leading-8 text-white/75">Written procedures rely on people getting every step right, on every shift. T Triangle Limited supplies, installs and supports Alcatraz Interlocks, which turn a safety critical valve procedure into a mechanical sequence that cannot be done out of order.</p>
          <div class="mt-9 flex flex-wrap gap-4">
            <NuxtLink to="/contact?service=specialised-oem&amp;technology=Alcatraz%20Interlocks" class="btn btn-red">Enquire About Alcatraz</NuxtLink>
            <NuxtLink to="/contact?service=specialised-oem&amp;technology=Interlock%20survey" class="btn btn-ghost">Request an Interlock Survey</NuxtLink>
          </div>
        </div>
        <div v-reveal="150" class="relative hidden min-h-[430px] border border-white/15 lg:block">
          <div class="absolute left-8 right-8 top-[47%] h-16 border-y-4 border-brand-red bg-white/10"></div>
          <div class="absolute left-1/2 top-[47%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border-8 border-brand-red bg-brand-dark"><span class="absolute inset-0 grid place-items-center font-display text-2xl font-bold">KEY</span></div>
          <div class="absolute bottom-7 left-1/2 w-[280px] -translate-x-1/2 text-center text-xs font-bold uppercase tracking-[.18em] text-white/55">One sequence / one safe order</div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><p class="eyebrow">Process safety</p><h2 v-reveal class="text-4xl text-brand sm:text-5xl">The problem: procedures that exist only on paper</h2></div>
        <div v-reveal="100">
          <p class="text-lg leading-8 text-slate-700">On a process plant the danger is often not a failed valve. It is a sound valve operated at the wrong moment.</p>
          <div class="mt-8">
            <div class="grid grid-cols-[.72fr_1.28fr] border-b border-slate-300 pb-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>What goes wrong</span><span>What it looks like on the plant</span></div>
            <article v-for="(row, i) in wrongRows" :key="row[0]" v-reveal="i * 45" class="grid gap-3 border-b border-slate-300 py-5 md:grid-cols-[.72fr_1.28fr]"><h3 class="text-base text-brand">{{ row[0] }}</h3><p class="text-sm leading-6 text-slate-600">{{ row[1] }}</p></article>
          </div>
          <p class="mt-6 text-base font-semibold text-brand-dark">Training, permits and supervision reduce these errors. They do not remove them.</p>
        </div>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">The answer: safety by design</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">An Alcatraz interlock is a keyed lock fitted to a valve. The valve can only be moved when the correct coded key is inserted, and it only releases the next key once it is locked in the required position. Chain the locks together and the procedure becomes the only way the keys will work.</p>
        <div class="mt-12 border-t border-slate-300">
          <div class="grid grid-cols-[.72fr_1.28fr] border-b border-slate-300 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>What the operator gains</span><span>How</span></div>
          <article v-for="(gain, i) in gains" :key="gain[0]" v-reveal="i * 45" class="grid gap-3 border-b border-slate-300 py-6 md:grid-cols-[.72fr_1.28fr]"><h3 class="text-lg text-brand">{{ gain[0] }}</h3><p class="text-sm leading-6 text-slate-600">{{ gain[1] }}</p></article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-6xl">How key interlocking enforces a sequence</h2>
        <p v-reveal="80" class="mt-6 max-w-4xl text-lg leading-8 text-slate-700">The example is a changeover between twin relief valves, where the vessel must never be left unprotected.</p>
        <div class="mt-12 grid gap-px bg-slate-300 md:grid-cols-2 lg:grid-cols-4">
          <article v-for="(step, i) in keySteps" :key="step[0]" v-reveal="i * 55" class="min-h-64 bg-white p-7"><span class="font-display text-6xl font-bold text-brand/15">0{{ i + 1 }}</span><h3 class="mt-6 text-xl text-brand">{{ step[0] }}</h3><p class="mt-3 text-sm leading-7 text-slate-600">{{ step[1] }}</p></article>
        </div>
        <p v-reveal class="mt-8 max-w-4xl text-base leading-7 text-slate-700">Returning the plant to service runs the keys back in the opposite order. Each system is designed from the plant's own P&IDs and operating procedure.</p>
      </div>
    </section>

    <section class="overflow-hidden bg-brand-dark py-20 text-white sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl !text-white sm:text-6xl">The Alcatraz range</h2>
        <div class="mt-12 grid gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-3">
          <article v-for="(item, i) in range" :key="item[0]" v-reveal="i * 35" class="min-h-52 bg-brand-dark p-7"><span class="font-display text-4xl font-bold text-brand-red">0{{ i + 1 }}</span><h3 class="mt-6 text-lg !text-white">{{ item[0] }}</h3><p class="mt-3 text-sm leading-6 text-white/65">{{ item[1] }}</p></article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Built for hydrocarbon service</h2>
        <ul v-reveal="100" class="grid gap-px bg-slate-200 sm:grid-cols-2">
          <li v-for="item in ['Manufactured in 316L stainless steel and electropolished as standard to ASTM B912','Fire test certified to ANSI / API 607','Process locking items compliant with ISO 14119:2024','Material certification to 2.1, 2.2 and 3.1 for the quality dossier','Add on design, with no hot work required','Splined handwheel connection, sliding levers and key positions sealed against ingress']" :key="item" class="relative bg-brand-mist px-5 py-5 pl-10 text-sm leading-6 text-slate-700"><span class="absolute left-5 text-brand-red">▲</span>{{ item }}</li>
        </ul>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Where interlocks are used</h2>
        <div class="mt-12 border-t border-slate-300">
          <div class="grid grid-cols-[.72fr_1.28fr] border-b border-slate-300 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>Plant area</span><span>Error it prevents</span></div>
          <article v-for="(item, i) in applications" :key="item[0]" v-reveal="i * 45" class="grid gap-3 border-b border-slate-300 py-5 md:grid-cols-[.72fr_1.28fr]"><h3 class="text-base text-brand">{{ item[0] }}</h3><p class="text-sm leading-6 text-slate-600">{{ item[1] }}</p></article>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
        <div><p class="eyebrow">The manufacturer</p><h2 v-reveal class="text-4xl text-brand sm:text-5xl">About Alcatraz Interlocks</h2></div>
        <p v-reveal="100" class="text-lg leading-8 text-slate-700">Alcatraz Interlocks was founded in 1993 and is headquartered in Rijen, the Netherlands, with a commercial and technical office in Ahmedabad, India. Since 2012 it has been part of Indutrade AB, a Swedish technology group listed on the Stockholm Stock Exchange. Alcatraz reports that operators in more than 55 countries use its products, supported by sales and service partners in more than 35 countries.</p>
      </div>
    </section>

    <section class="bg-brand py-20 text-white sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl !text-white sm:text-5xl">Alcatraz technology, delivered by T Triangle</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-white/80">T Triangle Limited is the exclusive agent for Alcatraz Interlocks in Nigeria and is the representative listed by Alcatraz for Nigeria and Namibia. We take full local responsibility for the system, from first survey to after sales support.</p>
        <div class="mt-12 border-t border-white/20">
          <div class="grid grid-cols-[.72fr_1.28fr] border-b border-white/20 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>Stage</span><span>What T Triangle does</span></div>
          <article v-for="(stage, i) in stages" :key="stage[0]" v-reveal="i * 50" class="grid gap-3 border-b border-white/20 py-6 md:grid-cols-[.72fr_1.28fr]"><h3 class="text-base !text-white">{{ stage[0] }}</h3><p class="text-sm leading-6 text-white/70">{{ stage[1] }}</p></article>
        </div>
        <p v-reveal class="mt-8 max-w-5xl text-lg leading-8 text-white/75">Four T Triangle engineers have been trained by Alcatraz Interlocks and now carry out valve topworks data collection on our projects. T Triangle is 100% Nigerian owned, NCDMB registered, a registered NipeX vendor and a registered vendor of Nigeria LNG and Shell Nigeria, with certified ISO 9001, ISO 14001 and ISO 45001 management systems.</p>
      </div>
    </section>

    <section class="section">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-6xl">Proven on Nigeria's largest projects</h2>
        <NuxtLink to="/projects" class="mt-12 block overflow-hidden border border-slate-300">
          <div class="hidden grid-cols-[1.15fr_.55fr_1.55fr_.35fr] border-b border-slate-300 bg-brand-dark px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid"><span>Project</span><span>Client</span><span>What we delivered</span><span>Period</span></div>
          <article v-for="(project, i) in projects" :key="project[0]" v-reveal="i * 60" class="grid gap-3 border-b border-slate-200 px-5 py-6 last:border-b-0 hover:bg-brand-mist md:grid-cols-[1.15fr_.55fr_1.55fr_.35fr] md:items-start md:px-6"><h3 class="text-base text-brand">{{ project[0] }}</h3><p class="text-sm font-semibold">{{ project[1] }}</p><p class="text-sm leading-6 text-slate-600">{{ project[2] }}</p><p class="text-xs font-bold uppercase tracking-wider text-brand-red">{{ project[3] }}</p></article>
        </NuxtLink>
      </div>
    </section>

    <section class="bg-brand-mist py-20 sm:py-24">
      <div class="container-x">
        <h2 v-reveal class="text-4xl text-brand sm:text-5xl">Related T Triangle services</h2>
        <p v-reveal="80" class="mt-6 max-w-5xl text-lg leading-8 text-slate-700">
          Interlocks are one part of our valve integrity and process safety work. The same team supports
          <NuxtLink to="/services/valve-optimisation-solutions" class="font-semibold text-brand-red">Valve Optimisation Solutions</NuxtLink>,
          <NuxtLink to="/services/safe-isolation-solutions" class="font-semibold text-brand-red">Safe Isolation Solutions</NuxtLink>,
          <NuxtLink to="/oem" class="font-semibold text-brand-red">Specialised OEM Services</NuxtLink>, and
          <NuxtLink to="/about" class="font-semibold text-brand-red">About Us</NuxtLink>. The same team supplies valves from our OEM partners, repairs and tests valves in our Lagos workshop, and delivers safe isolation behind passing valves.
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
