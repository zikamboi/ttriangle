import { _ as __nuxt_component_0 } from "./HeroArt-Chj0iCKI.js";
import { _ as __nuxt_component_0$1 } from "./nuxt-link-GS68twfD.js";
import { defineComponent, resolveDirective, mergeProps, withCtx, createVNode, toDisplayString, openBlock, createBlock, Fragment, renderList, withDirectives, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrGetDirectiveProps, ssrRenderList, ssrInterpolate, ssrRenderAttr } from "vue/server-renderer";
import { u as useHead } from "./v3-w9sd3xiW.js";
import "../server.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/hookable/dist/index.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/unctx/dist/index.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/defu/dist/defu.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ufo/dist/index.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "about",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "About T Triangle Limited | Engineering Company in Nigeria",
      meta: [
        {
          name: "description",
          content: "T Triangle Limited is a 100% Nigerian owned engineering, procurement and technical solutions company serving oil and gas, LNG, marine and power operators across Africa."
        },
        { property: "og:title", content: "About T Triangle Limited: Engineering Africa's Future" },
        { property: "og:description", content: "T Triangle Limited is a 100% Nigerian owned engineering, procurement and technical solutions company serving oil and gas, LNG, marine and power operators across Africa." }
      ],
      script: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "T Triangle Limited",
            url: "https://ttriangle.com",
            email: "info@ttriangleltd.com",
            telephone: "+2349068186433",
            address: {
              "@type": "PostalAddress",
              streetAddress: "32 Modupe Young Street, Thomas Estate, Ajah, Lekki",
              addressLocality: "Lagos",
              addressCountry: "NG"
            },
            taxID: "RC 1449007",
            foundingDate: "2017-10-30"
          })
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              ["What does T Triangle Limited do?", "T Triangle Limited is a Nigerian engineering, procurement, construction and technology solutions company. It provides process and pipeline services, safe isolation, valve interlocks, valve repair, asset integrity, fabrication, power and automation, equipment rental and marine support to energy and industrial operators."],
              ["Is T Triangle Limited an indigenous Nigerian company?", "Yes. T Triangle Limited is 100% owned by Nigerian shareholders, registered with the Corporate Affairs Commission (RC 1449007) and registered with the NCDMB under the NOGICD Act."],
              ["Where is T Triangle Limited located?", "The headquarters and valve workshop are in Lekki, Lagos. The company also has an office and yard in Port Harcourt, a branch office in Walvis Bay, Namibia, and an Angolan entity, T Triangle Energy, in Luanda."],
              ["Which industries does T Triangle serve?", "Oil and gas (upstream, midstream and downstream), LNG, FPSOs and offshore platforms, refineries, petrochemical and gas plants, pipelines, power generation, and industrial and FMCG manufacturing."],
              ["Which OEMs does T Triangle represent in Nigeria?", "T Triangle holds exclusive agencies for Energy Valves, Komoto Valves, Total Valves Control, DVG Automation and Alcatraz Interlocks, is the authorized service provider for the Valvetight DBB Saver, deploys Ovolifts engineered access, and works with STATS Group and Izomax project by project."],
              ["Can a passing valve be isolated without shutting down the plant?", "Yes. T Triangle deploys the Valvetight DBB Saver, which holds a monitored vacuum lock in the bleed volume behind a passing valve so that work downstream can proceed safely. The method was used at Nigeria LNG, Bonny Island, in 2026 without a plant shutdown."],
              ["Can maintenance be carried out without shutting down the plant?", "Often, yes. T Triangle specializes in work that normally waits for a shutdown: isolating behind passing valves, lifting live lines to repair corrosion under pipe supports, and fitting valve interlocks. Each job is engineered and risk assessed with the operator first, and some repairs must still wait for a shutdown."],
              ["How is corrosion under pipe supports repaired on a live line?", "The line is lifted off its support with Ovolifts jacks after an engineering review of the lift, so the touchpoint can be inspected, blasted, coated and the support repaired or replaced. T Triangle used this method on the 20- and 36-inch export pipelines of the Bonga FPSO."],
              ["Is T Triangle Limited ISO certified?", "Yes. The company operates certified ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 management systems."],
              ["How do I request a quotation from T Triangle Limited?", "Send the application, site location, specification and timeline to info@ttriangleltd.com, call +234 906 818 6433, or use the Request a Quote form."]
            ].map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer }
            }))
          })
        }
      ]
    });
    const atGlance = [
      ["Established", "30 October 2017, Lagos, Nigeria"],
      ["Ownership", "100% Nigerian owned, no foreign equity"],
      ["Company registration", "CAC RC 1449007; D&B DUNS 56 137 6296"],
      ["Locations", "Lagos (headquarters and workshop), Port Harcourt (office and yard), Walvis Bay, Namibia (branch), Luanda, Angola (T Triangle Energy)"],
      ["Service lines", "9"],
      ["Projects completed", "26+"],
      ["Management systems", "ISO 9001:2015, ISO 14001:2015, ISO 45001:2018"],
      ["Vendor registrations", "NCDMB, NipeX, Nigeria LNG, Shell Nigeria"]
    ];
    const shutdownCases = [
      ["Isolation valves pass, so the job waits for a shutdown", "Monitored vacuum lock isolation with the Valvetight DBB Saver, then bolting and leak testing of the opened joint", "Nigeria LNG, Bonny Island, 2026"],
      ["Pipe corrodes at its supports where nobody can reach it", "Engineered lift of the live line with Ovolifts jacks, then inspection, blasting, coating and support repair", "SNEPCo Bonga FPSO, 2025 to 2026"],
      ["Valves can be operated in the wrong order", "Alcatraz interlocks that enforce the correct sequence, with survey, installation and key management", "NLNG Train 7, 2025 to 2026"],
      ["No isolation valve exists where one is needed", "Positive isolation at a live flange or inside the line, using specialist isolation tools", "Delivered project by project with technology partners"]
    ];
    const serviceLines = [
      ["Process and pipeline services", "Nitrogen and helium leak testing, nitrogen purging, lube oil and process water flushing, heat exchanger jetting, flange management and controlled bolting, PSV calibration, pipeline recommissioning", "/services/pressure-test-solutions"],
      ["Safe isolation solutions", "Safe isolation of passing valves with the Valvetight DBB Saver, flange isolation with the Izomax AOGV, inline isolation and line plugging with STATS Group technology", "/services/safe-isolation-solutions"],
      ["Valve interlocks and process safety", "Alcatraz mechanical and solenoid interlocks, single key locks, sequence control units, topworks surveys", "/oem"],
      ["Valve repair and optimisation", "Lagos valve workshop with EFCO PS 75 universal test bench and in house machining; survey, repair, automation, testing and spares for the whole valve population", "/services/valve-optimisation-solutions"],
      ["Asset integrity and engineered access", "Ovolifts touchpoint access, corrosion under pipe supports (CUPS) remediation, composite rehabilitation, boroscopic inspection, LDAR, NDT", "/services/touchpoint-engineering-access-creation"],
      ["Fabrication, galvanising and procurement", "Steel fabrication, hot dip galvanising, process skids, insulated and reefer containers, global OEM sourcing and supply chain management", "/services"],
      ["Power, instrumentation and automation", "UPS and battery systems, PLC, SCADA and ICSS integration, metering, ISO/IEC 17025 traceable calibration", "/services"],
      ["Equipment rental", "Air compressors, hydrostatic test units, pump spreads, hydraulic torque tools and water jetting units up to 3,000 bar, with or without operators", "/services/equipment-rental"],
      ["Marine and offshore support", "Vessel based fabrication and installation support, ROV and winch mobilisation, FPSO deck campaigns", "/projects"]
    ];
    const industries = [
      "Onshore oil and gas facilities",
      "LNG plants",
      "FPSOs and offshore platforms",
      "Refineries",
      "Petrochemical and gas plants",
      "Transmission pipelines",
      "Power plants",
      "Industrial, food and FMCG plants"
    ];
    const howWeWork = [
      "Safety as a core value. Every job is planned with job safety analysis, method statements and ISO 45001 certified processes.",
      "Local content with international standards. Nigerian engineers and technicians, trained by our OEM partners, deliver to international codes.",
      "OEM backed technology. Proven technology arrives with the OEM's procedures and factory support behind it.",
      "One accountable partner. One mobilisation, one point of contact, one party answerable for the result.",
      "Minimal downtime. Where a shutdown can be avoided, we engineer the way to avoid it.",
      "Integrity driven performance. Transparent reporting, rigorous quality control and lessons learned on every project."
    ];
    const oemRows = [
      ["Exclusive agencies (valves, automation, interlocks)", "Energy Valves (Italy), Komoto Valves (Korea), Total Valves Control (Netherlands), DVG Automation, Alcatraz Interlocks (Nigeria and Namibia)"],
      ["Safe isolation and engineered access", "Valvetight (DBB Saver) and Ovolifts; STATS Group and Izomax (AOGV) project by project"],
      ["Power, instrumentation and automation", "Huawei, Vertiv, Daniel, Anderson Negele, Glamox, Jotron, Woodcock & Wilson, Weatherford"]
    ];
    const projects = [
      ["NLNG safe isolation, Bonny Island", "Nigeria LNG", "Valvetight DBB Saver isolation of the GTS24 slug catcher for 30 inch flange repairs, with no plant shutdown", "2026"],
      ["NLNG Train 7 valve interlocks", "Saipem / Daewoo", "Interlock systems and single key locks; site survey of 442 valve topworks", "2025 to 2026"],
      ["NLNG Train 7 fabrication", "Daewoo", "Fabrication and hot dip galvanising of insert plates, project fencing, materials supply and equipment foundation", "2021 to 2025"],
      ["Bonga FPSO asset integrity", "SNEPCo", "Ovolifts engineered access for touchpoint corrosion remediation on the 20 and 36 inch export pipelines", "2025 to 2026"],
      ["Bonga FPSO valves and equipment", "SNEPCo", "Alternative Valves worth over USD 4 million with spares support, reefer containers, pumps", "2019 to 2026"],
      ["Usan FPSO CUPS campaign", "ExxonMobil", "Ovolifts jack supply and personnel training", "2025"],
      ["PHRC rehabilitation", "Tecnimont Nigeria", "147 solenoid interlocks", "2023"],
      ["Fugitive emission and LDAR surveys", "Seplat Energy", "Flare measurement at Oben; LDAR and Analyser calibration at Amukpe", "2021, 2023"]
    ];
    const coreValues = [
      ["Customization", "Bespoke solutions for every client, tailored to specific requirements and objectives"],
      ["Responsibility", "Safety is paramount in everything we do, protecting all stakeholders"],
      ["Excellence", "Flawless execution and seamless service delivery on every project"],
      ["Performance", "Industry leading results, ethical conduct and responsible operations"]
    ];
    const locations = [
      ["Lagos, Nigeria", "Headquarters and valve workshop", "32 Modupe Young Street, Thomas Estate, Ajah, Lekki, Lagos"],
      ["Port Harcourt, Nigeria", "Office and equipment yard", "Aberdeen Yard, Trans Amadi Industrial Layout, Port Harcourt, Rivers State"],
      ["Walvis Bay, Namibia", "Branch office", "103, 1st Floor, Nechvile Building, 11th Road, Walvis Bay"],
      ["Luanda, Angola", "T Triangle Energy", "Commercial Complex, Major Kanhangulo Street, Bungo District, Luanda"]
    ];
    const faqs = [
      ["What does T Triangle Limited do?", "T Triangle Limited is a Nigerian engineering, procurement, construction and technology solutions company. It provides process and pipeline services, safe isolation, valve interlocks, valve repair, asset integrity, fabrication, power and automation, equipment rental and marine support to energy and industrial operators."],
      ["Is T Triangle Limited an indigenous Nigerian company?", "Yes. T Triangle Limited is 100% owned by Nigerian shareholders, registered with the Corporate Affairs Commission (RC 1449007) and registered with the NCDMB under the NOGICD Act."],
      ["Where is T Triangle Limited located?", "The headquarters and valve workshop are in Lekki, Lagos. The company also has an office and yard in Port Harcourt, a branch office in Walvis Bay, Namibia, and an Angolan entity, T Triangle Energy, in Luanda."],
      ["Which industries does T Triangle serve?", "Oil and gas (upstream, midstream and downstream), LNG, FPSOs and offshore platforms, refineries, petrochemical and gas plants, pipelines, power generation, and industrial and FMCG manufacturing."],
      ["Which OEMs does T Triangle represent in Nigeria?", "T Triangle holds exclusive agencies for Energy Valves, Komoto Valves, Total Valves Control, DVG Automation and Alcatraz Interlocks, is the authorized service provider for the Valvetight DBB Saver, deploys Ovolifts engineered access, and works with STATS Group and Izomax project by project."],
      ["Can a passing valve be isolated without shutting down the plant?", "Yes. T Triangle deploys the Valvetight DBB Saver, which holds a monitored vacuum lock in the bleed volume behind a passing valve so that work downstream can proceed safely. The method was used at Nigeria LNG, Bonny Island, in 2026 without a plant shutdown."],
      ["Can maintenance be carried out without shutting down the plant?", "Often, yes. T Triangle specializes in work that normally waits for a shutdown: isolating behind passing valves, lifting live lines to repair corrosion under pipe supports, and fitting valve interlocks. Each job is engineered and risk assessed with the operator first, and some repairs must still wait for a shutdown."],
      ["How is corrosion under pipe supports repaired on a live line?", "The line is lifted off its support with Ovolifts jacks after an engineering review of the lift, so the touchpoint can be inspected, blasted, coated and the support repaired or replaced. T Triangle used this method on the 20- and 36-inch export pipelines of the Bonga FPSO."],
      ["Is T Triangle Limited ISO certified?", "Yes. The company operates certified ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 management systems."],
      ["How do I request a quotation from T Triangle Limited?", "Send the application, site location, specification and timeline to info@ttriangleltd.com, call +234 906 818 6433, or use the Request a Quote form."]
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_HeroArt = __nuxt_component_0;
      const _component_NuxtLink = __nuxt_component_0$1;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<main${ssrRenderAttrs(_attrs)}><section class="relative min-h-[620px] overflow-hidden bg-brand-dark text-white">`);
      _push(ssrRenderComponent(_component_HeroArt, null, null, _parent));
      _push(`<div class="absolute inset-0 opacity-20" style="${ssrRenderStyle({ "background-image": "linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)", "background-size": "80px 80px" })}"></div><div class="container-x relative grid min-h-[620px] items-end gap-10 pb-16 pt-44 lg:grid-cols-[1fr_280px] lg:items-center"><div><p class="eyebrow !text-brand-red">About Us</p><h1 class="max-w-5xl text-5xl uppercase leading-[.92] !text-white sm:text-7xl lg:text-[6.25rem]"> Nigerian engineering and technical solutions for Africa&#39;s critical energy infrastructure </h1></div><div${ssrRenderAttrs(mergeProps({ class: "border-l-4 border-brand-red pl-6 text-lg leading-8 text-white/80 lg:mb-2" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 150)))}> T Triangle Limited keeps oil and gas, LNG, marine, power and process plants safe, compliant and producing. Our specialism is maintenance that normally needs a shutdown, done safely while the plant keeps running. </div></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><aside${ssrRenderAttrs(mergeProps({ class: "lg:sticky lg:top-28 lg:self-start" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><p class="eyebrow">Who we are</p><div class="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-slate-200 bg-slate-200"><div class="bg-brand-mist p-5"><strong class="block font-display text-5xl text-brand">26+</strong><span class="text-xs font-semibold uppercase tracking-wider">Projects completed</span></div><div class="bg-brand-mist p-5"><strong class="block font-display text-5xl text-brand">9</strong><span class="text-xs font-semibold uppercase tracking-wider">Service lines</span></div></div></aside><div${ssrRenderAttrs(mergeProps({ class: "space-y-6 text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}><p>T Triangle Limited is a wholly Nigerian owned engineering company in Nigeria, delivering engineering, procurement, construction and technology solutions to the Oil and Gas, Energy, Marine, Construction and Process industries. We work across Nigeria, Namibia, Angola and the wider African market.</p><p>We were incorporated in Lagos on 30 October 2017 with one aim: to give operators a single accountable partner for the work that keeps critical plant running. Today we support assets from pre commissioning through to full scale production, covering engineering, supply, fabrication, commissioning, operations support, maintenance and asset integrity.</p><p>Our model is simple. We combine our own equipment fleet and Lagos workshop with exclusive agencies and service partnerships with international OEMs, and we deliver the work with multidisciplinary Nigerian teams trained by those OEMs. Every engagement is aligned with Nigerian Content requirements and executed to international codes and standards.</p></div></div></section><section class="border-y border-slate-200 bg-brand-mist"><div class="container-x py-16 sm:py-20"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>T Triangle at a glance</h2><div class="mt-10 grid border-l border-t border-slate-300 md:grid-cols-2 lg:grid-cols-4"><!--[-->`);
      ssrRenderList(atGlance, (fact, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: fact[0],
          class: "min-h-44 border-b border-r border-slate-300 p-6 sm:p-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 50)))}><p class="text-xs font-bold uppercase tracking-[.18em] text-brand-red">${ssrInterpolate(fact[0])}</p><p class="mt-4 text-sm leading-6 text-slate-700">${ssrInterpolate(fact[1])}</p></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Our purpose</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-8 max-w-5xl text-3xl leading-tight text-brand-dark sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}>To keep Africa&#39;s critical energy infrastructure safe, compliant and producing, by bringing proven technology and Nigerian capability together under one accountable partner.</p></div></section><section class="overflow-hidden bg-brand-dark py-20 text-white sm:py-28"><div class="container-x"><div class="grid gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><p class="eyebrow !text-brand-red">Our specialism</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Maintenance without a shutdown</h2></div><p${ssrRenderAttrs(mergeProps({ class: "text-lg leading-8 text-white/75" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}>Most plants carry a list of repairs that are waiting for the next shutdown. T Triangle exists to shorten that list. If a job normally needs a shutdown, we look first for a safe, engineered way to do it while the plant keeps producing.</p></div><div class="mt-14 border-t border-white/20"><!--[-->`);
      ssrRenderList(shutdownCases, (item, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: item[0],
          class: "grid gap-5 border-b border-white/20 py-7 md:grid-cols-[.8fr_1.35fr_.65fr] md:items-center"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)))}><h3 class="text-base font-semibold !text-white">${ssrInterpolate(item[0])}</h3><p class="text-sm leading-6 text-white/70">${ssrInterpolate(item[1])}</p><p class="text-xs font-bold uppercase tracking-wider text-brand-red">${ssrInterpolate(item[2])}</p></article>`);
      });
      _push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "mt-10 max-w-4xl text-base leading-7 text-white/75" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Our own crews close every job: flange facing, controlled bolt torquing and tensioning, pressure testing and a signed handover record. We also say plainly what each method does. A vacuum lock makes it safe to work behind a passing valve; it does not repair the valve, and some repairs must still wait for a shutdown.</p></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>What we do</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-4xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>Nine integrated service lines cover the full asset lifecycle. Each is backed by our own equipment, trained Nigerian crews and the relevant OEM partner, and can be deployed on its own or bundled into one shutdown or turnaround campaign.</p><div class="mt-12 grid gap-px bg-slate-200 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(serviceLines, (service, i) => {
        _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
          key: service[0],
          to: service[2],
          class: "group min-h-64 bg-white p-7 transition hover:bg-brand-mist sm:p-8"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)), {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<div class="flex items-start justify-between"${_scopeId}><span class="font-display text-5xl font-bold text-brand/15"${_scopeId}>0${ssrInterpolate(i + 1)}</span><span class="text-brand-red transition group-hover:translate-x-1"${_scopeId}>→</span></div><h3 class="mt-8 text-xl text-brand"${_scopeId}>${ssrInterpolate(service[0])}</h3><p class="mt-3 text-sm leading-6 text-slate-600"${_scopeId}>${ssrInterpolate(service[1])}</p>`);
            } else {
              return [
                createVNode("div", { class: "flex items-start justify-between" }, [
                  createVNode("span", { class: "font-display text-5xl font-bold text-brand/15" }, "0" + toDisplayString(i + 1), 1),
                  createVNode("span", { class: "text-brand-red transition group-hover:translate-x-1" }, "→")
                ]),
                createVNode("h3", { class: "mt-8 text-xl text-brand" }, toDisplayString(service[0]), 1),
                createVNode("p", { class: "mt-3 text-sm leading-6 text-slate-600" }, toDisplayString(service[1]), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></div></section><section class="bg-brand-mist py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Industries we serve</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-4xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>We work wherever reliability and safety decide the outcome: onshore oil and gas facilities, LNG plants, FPSOs and offshore platforms, refineries, petrochemical and gas plants, transmission pipelines, power plants, and industrial, food and FMCG plants.</p><div class="mt-10 flex flex-wrap gap-3"><!--[-->`);
      ssrRenderList(industries, (industry) => {
        _push(`<span${ssrRenderAttrs(mergeProps({
          key: industry,
          class: "border border-brand/20 bg-white px-5 py-3 text-sm font-semibold text-brand-dark"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>${ssrInterpolate(industry)}</span>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>How we work</h2><div class="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(howWeWork, (item, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: item,
          class: "border-t-4 border-brand pt-5"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))}><span class="font-display text-5xl font-bold text-brand-red">0${ssrInterpolate(i + 1)}</span><p class="mt-4 text-base leading-7 text-slate-700">${ssrInterpolate(item)}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="bg-brand text-white"><div class="container-x grid lg:grid-cols-[.65fr_1.35fr]"><div class="py-16 pr-8 sm:py-20"><p class="eyebrow !text-brand-red">OEM network</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Global OEM technology, delivered locally</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 text-white/75" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>Our OEM network gives African operators direct access to certified equipment, technology and factory support, delivered and serviced locally by T Triangle.</p></div><div class="border-t border-white/20 lg:border-l lg:border-t-0 lg:pl-10"><!--[-->`);
      ssrRenderList(oemRows, (row, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: row[0],
          class: "grid gap-4 border-b border-white/20 py-8 sm:grid-cols-[.8fr_1.2fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 80)))}><h3 class="text-base !text-white">${ssrInterpolate(row[0])}</h3><p class="text-sm leading-6 text-white/75">${ssrInterpolate(row[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "max-w-4xl text-4xl text-brand sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>A track record with Africa&#39;s leading operators</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-4xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>Since 2017 we have completed projects for international operators, EPC contractors and industrial groups, with 98% on time delivery across projects completed between 2023 and 2025.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/projects",
        class: "mt-8 block"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="mt-10 overflow-hidden border border-slate-300"${_scopeId}><div class="hidden grid-cols-[1.15fr_.55fr_1.55fr_.35fr] border-b border-slate-300 bg-brand-dark px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid"${_scopeId}><span${_scopeId}>Project</span><span${_scopeId}>Client</span><span${_scopeId}>What we delivered</span><span${_scopeId}>Period</span></div><!--[-->`);
            ssrRenderList(projects, (project, i) => {
              _push2(`<article${ssrRenderAttrs(mergeProps({
                key: project[0],
                class: "grid gap-3 border-b border-slate-200 px-5 py-6 last:border-b-0 hover:bg-brand-mist md:grid-cols-[1.15fr_.55fr_1.55fr_.35fr] md:items-start md:px-6"
              }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 35)))}${_scopeId}><h3 class="text-base text-brand"${_scopeId}>${ssrInterpolate(project[0])}</h3><p class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(project[1])}</p><p class="text-sm leading-6 text-slate-600"${_scopeId}>${ssrInterpolate(project[2])}</p><p class="text-xs font-bold uppercase tracking-wider text-brand-red"${_scopeId}>${ssrInterpolate(project[3])}</p></article>`);
            });
            _push2(`<!--]--></div>`);
          } else {
            return [
              createVNode("div", { class: "mt-10 overflow-hidden border border-slate-300" }, [
                createVNode("div", { class: "hidden grid-cols-[1.15fr_.55fr_1.55fr_.35fr] border-b border-slate-300 bg-brand-dark px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid" }, [
                  createVNode("span", null, "Project"),
                  createVNode("span", null, "Client"),
                  createVNode("span", null, "What we delivered"),
                  createVNode("span", null, "Period")
                ]),
                (openBlock(), createBlock(Fragment, null, renderList(projects, (project, i) => {
                  return withDirectives((openBlock(), createBlock("article", {
                    key: project[0],
                    class: "grid gap-3 border-b border-slate-200 px-5 py-6 last:border-b-0 hover:bg-brand-mist md:grid-cols-[1.15fr_.55fr_1.55fr_.35fr] md:items-start md:px-6"
                  }, [
                    createVNode("h3", { class: "text-base text-brand" }, toDisplayString(project[0]), 1),
                    createVNode("p", { class: "text-sm font-semibold" }, toDisplayString(project[1]), 1),
                    createVNode("p", { class: "text-sm leading-6 text-slate-600" }, toDisplayString(project[2]), 1),
                    createVNode("p", { class: "text-xs font-bold uppercase tracking-wider text-brand-red" }, toDisplayString(project[3]), 1)
                  ])), [
                    [_directive_reveal, i * 35]
                  ]);
                }), 64))
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<p${ssrRenderAttrs(mergeProps({ class: "mt-8 max-w-4xl text-lg font-semibold text-brand-dark" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>We introduced the DBB Saver safe isolation method and Ovolifts engineered access to live assets in Nigeria, for Nigeria LNG and Shell.</p></div></section><section class="section bg-brand-mist"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Nigerian Content, quality and safety</h2><div${ssrRenderAttrs(mergeProps({ class: "mt-8 grid gap-8 text-slate-700 lg:grid-cols-2" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}><p class="text-lg leading-8">T Triangle Limited is 100% owned by Nigerian shareholders and is registered with the Nigerian Content Development and Monitoring Board (NCDMB) as a Nigerian company under the NOGICD Act. We hold Nigerian Content Equipment Certificates (Type 5), and we are a registered NipeX vendor and a registered vendor of Nigeria LNG and Shell Nigeria.</p><p class="text-lg leading-8">Our work is governed by three certified management systems: ISO 9001:2015 for quality, ISO 14001:2015 for environment and ISO 45001:2018 for occupational health and safety. We work to API and ASME standards, operator HSSE requirements and the OEM procedures for every technology we deploy.</p></div><p${ssrRenderAttrs(mergeProps({ class: "mt-8 border-l-4 border-brand-red pl-6 text-lg font-semibold text-brand-dark" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))}>Capability stays in Nigeria. Our Lagos workshop team repairs, tests and certifies valves locally, and four T Triangle engineers trained by Alcatraz Interlocks now lead valve topworks data collection on our projects.</p></div></section><section class="section"><div class="container-x"><div class="grid gap-12 lg:grid-cols-[1fr_1fr]"><div><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Vision</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-xl text-2xl leading-9 text-brand-dark" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>To be Africa&#39;s foremost provider of sustainable, innovative engineering and energy solutions, consistently exceeding industry benchmarks.</p><h2${ssrRenderAttrs(mergeProps({ class: "mt-14 text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}>Mission</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-xl text-2xl leading-9 text-brand-dark" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 160)))}>To serve as your single source partner, delivering complete value chains and cost optimised solutions with a substantial inventory, expert repair and continuous innovation.</p></div><div><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Core values</h2><div class="mt-8 border-t border-slate-300"><!--[-->`);
      ssrRenderList(coreValues, (value, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: value[0],
          class: "grid grid-cols-[.45fr_1.55fr] gap-5 border-b border-slate-300 py-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))}><span class="font-display text-4xl font-bold text-brand/20">0${ssrInterpolate(i + 1)}</span><div><h3 class="text-xl text-brand">${ssrInterpolate(value[0])}</h3><p class="mt-2 text-sm leading-6 text-slate-600">${ssrInterpolate(value[1])}</p></div></article>`);
      });
      _push(`<!--]--></div></div></div></div></section><section class="overflow-hidden bg-brand-dark py-20 text-white sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Where we work</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-5 text-lg text-white/70" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>Four locations in three countries, with one point of contact.</p><div class="mt-12 grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4"><!--[-->`);
      ssrRenderList(locations, (location, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: location[0],
          class: "min-h-64 border-b border-r border-white/15 p-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)))}><span class="font-display text-5xl font-bold text-brand-red">0${ssrInterpolate(i + 1)}</span><h3 class="mt-8 text-xl !text-white">${ssrInterpolate(location[0])}</h3><p class="mt-2 text-xs font-bold uppercase tracking-wider text-brand-red">${ssrInterpolate(location[1])}</p><p class="mt-5 text-sm leading-6 text-white/65">${ssrInterpolate(location[2])}</p></article>`);
      });
      _push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "mt-10 max-w-4xl text-lg leading-8 text-white/75" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>From these bases we support operators in Nigeria&#39;s Niger Delta and deepwater fields, and extend the same supply, offshore support and safe isolation capability to the offshore basins of Namibia and Angola.</p></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Frequently asked questions</h2><div class="mt-10 border-t border-slate-300"><!--[-->`);
      ssrRenderList(faqs, (faq, i) => {
        _push(`<details${ssrRenderAttrs(mergeProps({
          key: faq[0],
          class: "group border-b border-slate-300"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 35)))}><summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-brand-dark marker:hidden">${ssrInterpolate(faq[0])}<span class="font-display text-3xl text-brand-red transition group-open:rotate-45">+</span></summary><p class="max-w-4xl pb-7 pr-10 leading-7 text-slate-600">${ssrInterpolate(faq[1])}</p></details>`);
      });
      _push(`<!--]--></div></div></section><section class="relative overflow-hidden bg-brand py-20 text-white sm:py-24">`);
      _push(ssrRenderComponent(_component_HeroArt, null, null, _parent));
      _push(`<div class="container-x relative grid gap-10 lg:grid-cols-[1.35fr_.65fr] lg:items-end"><div><p class="eyebrow !text-white">Talk to T Triangle</p><h2${ssrRenderAttrs(mergeProps({ class: "max-w-4xl text-4xl !text-white sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Have an equipment, maintenance, shutdown or project requirement?</h2><div${ssrRenderAttrs(mergeProps({ class: "mt-8 max-w-3xl space-y-4 text-lg leading-8 text-white/80" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}><p>Tell us the application, site location, specification and timeline, and our engineers will respond with a solution matched to your asset.</p><p>Carrying a list of repairs that are waiting for the next shutdown? Send it to us and we will tell you which items can be fixed while the plant runs.</p></div></div><div${ssrRenderAttrs(mergeProps({ class: "lg:text-right" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 160)))}><div class="flex flex-wrap gap-4 lg:justify-end">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/lp/quote",
        class: "btn btn-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Request a Quote`);
          } else {
            return [
              createTextVNode("Request a Quote")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn btn-ghost"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Send an Enquiry`);
          } else {
            return [
              createTextVNode("Send an Enquiry")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div><div class="mt-7 space-y-2 text-sm text-white/80"><a${ssrRenderAttr("href", "tel:+2349068186433")} class="block font-semibold">+234 906 818 6433</a><a${ssrRenderAttr("href", "mailto:info@ttriangleltd.com")} class="block font-semibold">info@ttriangleltd.com</a></div></div></div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/about.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=about-DJqz7h0R.js.map
