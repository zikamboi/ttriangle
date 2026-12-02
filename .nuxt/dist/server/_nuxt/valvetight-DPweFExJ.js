import { _ as __nuxt_component_0 } from "./nuxt-link-GS68twfD.js";
import { _ as __nuxt_component_1 } from "./HeroArt-WO2S4mBO.js";
import { defineComponent, resolveDirective, withCtx, createTextVNode, mergeProps, createVNode, openBlock, createBlock, Fragment, renderList, withDirectives, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrGetDirectiveProps, ssrRenderAttr, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { publicAssetsURL } from "#internal/nuxt/paths";
import { u as useHead } from "./v3-w9sd3xiW.js";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ufo/dist/index.mjs";
import "../server.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ofetch/dist/node.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/hookable/dist/index.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/unctx/dist/index.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/defu/dist/defu.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/@unhead/vue/dist/index.mjs";
const _imports_0 = publicAssetsURL("/images/service-photos/valves7.webp");
const _imports_1 = publicAssetsURL("/images/service-photos/valves8.webp");
const _imports_2 = publicAssetsURL("/images/service-photos/valves6.webp");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "valvetight",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Valvetight DBB Saver in Nigeria | Safe Isolation | T Triangle",
      meta: [{
        name: "description",
        content: "T Triangle Limited delivers the Valvetight DBB Saver in Nigeria: a monitored vacuum lock that allows safe work behind passing valves without a plant shutdown."
      }],
      script: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            ["What is the Valvetight DBB Saver?", "It is a vacuum control unit made by Valvetight BV of the Netherlands. It creates and monitors a vacuum lock in the bleed volume of an isolation, so that leakage past a passing valve cannot reach the work side."],
            ["What is a passing valve?", "A passing valve is a closed valve that still lets some process fluid leak through its seat. If the valve is being relied on as an isolation, that leakage makes downstream work unsafe."],
            ["Can I work behind a leaking valve without shutting down the plant?", "In many cases, yes. With a DBB Saver holding and monitoring a vacuum lock in the bleed volume, downstream work can proceed without widening the isolation. Each case is engineered and risk assessed with the operator first."],
            ["Does it work on a single valve, or only on double block and bleed?", "Both. It works between two block valves, and between the two seats of most single ball, plug and gate valves that have a body cavity bleed."],
            ["Does the DBB Saver repair the valve?", "No. It is a temporary, monitored isolation, not a repair. Nothing is injected into the valve, so its condition is unchanged, and it can be repaired or replaced at a planned opportunity."],
            ["Which fluids can it be used on?", "Gases such as natural gas and hydrogen, liquefied gases such as LNG, LPG and ammonia, and liquids such as crude oil, kerosene and naphtha, including multiphase media."],
            ["Is it certified for hazardous areas?", "Yes. The DBB Saver is ATEX and IECEx certified and is used onshore, offshore and subsea."],
            ["Has the DBB Saver been used in Nigeria?", "Yes. T Triangle used it at Nigeria LNG, Bonny Island, in 2026 to isolate the GTS24 slug catcher for 30 inch flange repairs, avoiding the plant shutdown that conventional isolation would have required."],
            ["Who provides Valvetight services in Nigeria?", "T Triangle Limited is Valvetight's authorized service provider in Nigeria, with offices in Lagos and Port Harcourt."]
          ].map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
          }))
        })
      }]
    });
    const gains = [
      ["No shutdown for the job", "The existing isolation is made tight, so the isolation boundary does not have to grow"],
      ["Proof that the isolation is holding", "The vacuum lock and the valve leak rate are measured continuously for as long as the isolation is in place"],
      ["Early warning", "Alarms sound at the valve and are sent to the work site and the control room if leakage exceeds the unit's capacity"],
      ["Lower emissions", "Avoiding a wider isolation avoids the depressurising and flaring that go with it, and any remaining emissions are recorded"],
      ["Valves left untouched", "Nothing is greased or injected, so valve condition and performance are not affected"]
    ];
    const process = [
      ["Isolation review.", "We study the P&ID, the valve types, the bleed points and the known or suspected leak rate with the operator."],
      ["Hook up design.", "A hook up schematic sets where the unit connects, where the evacuated medium is vented, and how alarms reach the work site and control room."],
      ["Connect and pull the vacuum.", "The unit is connected to the bleed point or points and the vacuum lock is established."],
      ["Prove and monitor.", "The vacuum and the leak rate are measured continuously, with alarms on site and remote."],
      ["Do the work.", "The downstream joint is opened, and the maintenance is completed behind a monitored isolation."],
      ["Reinstate.", "T Triangle crews close the joint with controlled bolting and leak testing, the unit is disconnected, and the valves are returned to service."]
    ];
    const capabilities = [
      ["Line size", "Any diameter; the manufacturer states no minimum or maximum"],
      ["Pressure rating", "Any pressure class"],
      ["Valve arrangement", "Double block and bleed pairs, and most single ball, plug and gate valves"],
      ["Bleed points", "Several at once, including mixed diameters and pressure classes"],
      ["Gases", "Natural gas, hydrogen, carbon monoxide and other wet or dry gases"],
      ["Liquefied gases", "LNG, LPG, ammonia and other cryogenic or pressurized liquefied gases"],
      ["Liquids", "Crude oil, kerosene, naphtha and multiphase media"],
      ["Location", "Onshore, offshore and subsea, with ATEX and IECEx certification"],
      ["Availability", "Standard units held in stock by Valvetight for fast response and emergency service"]
    ];
    const history = [
      ["Deployments", "More than 1,000"],
      ["Accidents", "Zero"],
      ["Success rate on projects with a previously known leak rate", "100%"]
    ];
    const projects = [
      ["Safe isolation of the GTS24 slug catcher", "Nigeria LNG", "DBB Saver vacuum lock isolation so that damaged 30 inch flanges could be repaired", "The plant shutdown that conventional isolation would have required was avoided", "2026"],
      ["Pig trap isolation design", "Nigeria LNG", "DBB Saver hook up schematic for the NLNG pig trap", "Isolation method engineered and documented for the trap", "2026"]
    ];
    const applications = [
      "Passing block valves ahead of maintenance on compressors, pumps, filters, meters and heat exchangers",
      "Pig launchers and receivers isolated by a single valve",
      "Riser and export line valves on platforms and FPSOs",
      "Tie in points and expansion connections on live pipelines",
      "LNG, LPG and gas plant isolations during turnarounds and unplanned repairs",
      "Storage tanks and compressor stations",
      "Confined space entry where the upstream isolation must be proven"
    ];
    const faqs = [
      ["What is the Valvetight DBB Saver?", "It is a vacuum control unit made by Valvetight BV of the Netherlands. It creates and monitors a vacuum lock in the bleed volume of an isolation, so that leakage past a passing valve cannot reach the work side."],
      ["What is a passing valve?", "A passing valve is a closed valve that still lets some process fluid leak through its seat. If the valve is being relied on as an isolation, that leakage makes downstream work unsafe."],
      ["Can I work behind a leaking valve without shutting down the plant?", "In many cases, yes. With a DBB Saver holding and monitoring a vacuum lock in the bleed volume, downstream work can proceed without widening the isolation. Each case is engineered and risk assessed with the operator first."],
      ["Does it work on a single valve, or only on double block and bleed?", "Both. It works between two block valves, and between the two seats of most single ball, plug and gate valves that have a body cavity bleed."],
      ["Does the DBB Saver repair the valve?", "No. It is a temporary, monitored isolation, not a repair. Nothing is injected into the valve, so its condition is unchanged, and it can be repaired or replaced at a planned opportunity."],
      ["Which fluids can it be used on?", "Gases such as natural gas and hydrogen, liquefied gases such as LNG, LPG and ammonia, and liquids such as crude oil, kerosene and naphtha, including multiphase media."],
      ["Is it certified for hazardous areas?", "Yes. The DBB Saver is ATEX and IECEx certified and is used onshore, offshore and subsea."],
      ["Has the DBB Saver been used in Nigeria?", "Yes. T Triangle used it at Nigeria LNG, Bonny Island, in 2026 to isolate the GTS24 slug catcher for 30 inch flange repairs, avoiding the plant shutdown that conventional isolation would have required."],
      ["Who provides Valvetight services in Nigeria?", "T Triangle Limited is Valvetight's authorized service provider in Nigeria, with offices in Lagos and Port Harcourt."]
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_HeroArt = __nuxt_component_1;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<main${ssrRenderAttrs(_attrs)}><nav aria-label="Breadcrumb" class="bg-brand-dark px-5 pt-32 text-xs font-semibold uppercase tracking-[.16em] text-white/55 sm:px-8"><div class="container-x border-b border-white/10 pb-5">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/oem",
        class: "transition hover:text-white"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Specialised OEM Services`);
          } else {
            return [
              createTextVNode("Specialised OEM Services")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<span class="mx-3 text-brand-red">&gt;</span><span class="text-white">Valvetight BV</span></div></nav><section class="relative min-h-[620px] overflow-hidden bg-brand-dark text-white">`);
      _push(ssrRenderComponent(_component_HeroArt, null, null, _parent));
      _push(`<div class="absolute inset-0 opacity-20" style="${ssrRenderStyle({ "background-image": "linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)", "background-size": "72px 72px" })}"></div><div class="container-x relative grid min-h-[620px] items-center gap-10 pb-16 pt-12 lg:grid-cols-[1.3fr_.7fr]"><div><h1 class="max-w-5xl text-5xl leading-[.92] !text-white sm:text-7xl lg:text-[5.75rem]"> Valvetight DBB Saver in Nigeria: safe work behind passing valves, without a shutdown </h1><p class="mt-8 max-w-3xl text-lg leading-8 text-white/75"> When an isolation valve passes, the job behind it usually waits for a shutdown. T Triangle Limited deploys the Valvetight DBB Saver, a monitored vacuum lock that stops leakage reaching the work side, so maintenance goes ahead while the plant keeps running. </p></div><div${ssrRenderAttrs(mergeProps({ class: "relative hidden min-h-[430px] overflow-hidden border border-white/15 lg:block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 150)))}><img${ssrRenderAttr("src", _imports_0)} alt="Valvetight DBB Saver unit deployed in an operating plant" class="absolute inset-0 h-full w-full object-cover"><div class="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent"></div><div class="absolute bottom-7 left-7 border-l-2 border-brand-red pl-4 text-xs font-bold uppercase tracking-[.18em] text-white/80">Monitored vacuum lock</div></div></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><div><p class="eyebrow">Passing valve isolation</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>The problem: the valve you are relying on is leaking</h2></div><div${ssrRenderAttrs(mergeProps({ class: "text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}><p>Equipment is isolated with valves, and the work takes place directly behind them or behind a blind flange fitted there. Either way, the isolation valves must not leak. Often they do, and the operator is left with poor choices:</p><ul class="mt-6 space-y-3 border-t border-slate-200"><!--[-->`);
      ssrRenderList(["Widen the isolation boundary and shut down the plant, platform or pipeline", "Defer the maintenance to the next turnaround", "Inject sealant and accept the risk of a sudden blow through", "Rely on personal protective equipment, the last line of defence"], (item) => {
        _push(`<li class="border-b border-slate-200 py-4 pl-7 text-base"><span class="mr-4 text-brand-red">▲</span>${ssrInterpolate(item)}</li>`);
      });
      _push(`<!--]--></ul><p class="mt-6">Each option costs production, raises risk, or both.</p></div></div></section><section class="bg-brand-mist py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>The answer: a vacuum lock in the bleed volume</h2><div class="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_.72fr]"><div${ssrRenderAttrs(mergeProps({ class: "space-y-5 text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}><p>The DBB Saver creates, maintains, controls and monitors a vacuum in the bleed volume between two sealing surfaces. That volume can be the space between two block valves in a classic double block and bleed arrangement, or the cavity between the two seats of a single ball, plug or gate valve.</p><p>While the vacuum lock is held, any leakage past the upstream seal is drawn away and cannot pass to the work side. The evacuated medium is vented safely to a flare system, through the unit&#39;s vent stack onshore, or by hose overboard offshore. Safe work downstream becomes possible without enlarging the isolation.</p></div><figure${ssrRenderAttrs(mergeProps({ class: "overflow-hidden border border-slate-300 bg-white p-3" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))}><img${ssrRenderAttr("src", _imports_1)} alt="Vacuum isolation equipment connected to a live process valve installation" loading="lazy" class="h-[330px] w-full object-cover"></figure></div><div class="mt-12 border-t border-slate-300"><div class="grid grid-cols-[.7fr_1.3fr] border-b border-slate-300 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>What the operator gains</span><span>How</span></div><!--[-->`);
      ssrRenderList(gains, (gain, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: gain[0],
          class: "grid gap-3 border-b border-slate-300 py-6 md:grid-cols-[.7fr_1.3fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)))}><h3 class="text-lg text-brand">${ssrInterpolate(gain[0])}</h3><p class="text-sm leading-6 text-slate-600">${ssrInterpolate(gain[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>How a DBB Saver isolation is carried out</h2><div class="mt-12 grid gap-px bg-slate-300 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(process, (step, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: step[0],
          class: "min-h-64 bg-white p-7 sm:p-8"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 55)))}><span class="font-display text-6xl font-bold text-brand/15">0${ssrInterpolate(i + 1)}</span><h3 class="mt-6 text-xl text-brand">${ssrInterpolate(step[0])}</h3><p class="mt-3 text-sm leading-7 text-slate-600">${ssrInterpolate(step[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="overflow-hidden bg-brand-dark py-20 text-white sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>One unit for any isolation case</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-4xl text-lg leading-8 text-white/70" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>The same standard unit is used across an asset. These are the manufacturer&#39;s published capabilities.</p><div class="mt-12 grid border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(capabilities, (item, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: item[0],
          class: "min-h-44 border-b border-r border-white/15 p-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 40)))}><h3 class="text-base !text-brand-red">${ssrInterpolate(item[0])}</h3><p class="mt-4 text-sm leading-6 text-white/65">${ssrInterpolate(item[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>What the DBB Saver does not do</h2><p${ssrRenderAttrs(mergeProps({ class: "text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}>We say this plainly, because safe isolation depends on it. The DBB Saver makes it safe to work behind a passing valve; it does not repair the valve. The isolation is temporary and lasts only while the unit is connected and the valves are locked closed. Every unit has a capacity, and the alarm exists to warn if leakage exceeds it. Each application is engineered and risk assessed with the operator&#39;s technical authority before work starts.</p></div></section><section class="bg-brand-mist py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>A record built on more than 1,000 deployments</h2><div class="mt-8 grid items-center gap-8 lg:grid-cols-[.72fr_1.28fr]"><figure${ssrRenderAttrs(mergeProps({ class: "overflow-hidden border border-slate-300 bg-white p-3" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}><img${ssrRenderAttr("src", _imports_2)} alt="Valvetight field deployment team working around a pressure process installation" loading="lazy" class="h-[330px] w-full object-cover"></figure><p${ssrRenderAttrs(mergeProps({ class: "text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 120)))}>Valvetight was founded in the Netherlands in 2014 by Jeroen Pronk, a former oil and gas asset manager, and began commercial operations in 2016. It has offices in Weerselo, the Netherlands, and Abu Dhabi, UAE.</p></div><div class="mt-10 grid gap-px bg-slate-300 md:grid-cols-3"><!--[-->`);
      ssrRenderList(history, (item, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: item[0],
          class: "bg-white p-7 sm:p-8"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 70)))}><p class="text-xs font-bold uppercase tracking-[.16em] text-brand-red">${ssrInterpolate(item[0])}</p><p class="mt-4 font-display text-4xl font-bold text-brand">${ssrInterpolate(item[1])}</p></article>`);
      });
      _push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "mt-8 max-w-5xl text-base leading-7 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Published Valvetight references include a platform isolation for a turnaround on Shell UK&#39;s Leman Alpha, single valve pig trap isolation for Saudi Aramco, safe work behind a 36 inch riser valve for Neptune Energy, and a severely passing 56 inch single ball valve on the Gascade OPAL pipeline. Valvetight states that Shell has approved the method for use on its assets worldwide.</p></div></section><section class="bg-brand py-20 text-white sm:py-24"><div class="container-x grid gap-10 lg:grid-cols-[.72fr_1.28fr]"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Valvetight technology, delivered by T Triangle</h2><p${ssrRenderAttrs(mergeProps({ class: "text-lg leading-8 text-white/80 lg:border-l lg:border-white/20 lg:pl-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}>T Triangle Limited is Valvetight&#39;s authorized service provider in Nigeria. Valvetight supplies the DBB Saver unit, the operating procedure and specialist support. T Triangle supplies the isolation review, the hook up design, the trained Nigerian crew, the bolting and leak testing that close the job, and the local content compliance, under one contract and one point of contact.</p></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Proven at Nigeria LNG, Bonny Island</h2>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/projects",
        class: "mt-12 block overflow-hidden border border-slate-300"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<div class="hidden grid-cols-[1.05fr_.48fr_1.25fr_1fr_.28fr] border-b border-slate-300 bg-brand-dark px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid"${_scopeId}><span${_scopeId}>Project</span><span${_scopeId}>Client</span><span${_scopeId}>What we delivered</span><span${_scopeId}>Result</span><span${_scopeId}>Period</span></div><!--[-->`);
            ssrRenderList(projects, (project, i) => {
              _push2(`<article${ssrRenderAttrs(mergeProps({
                key: project[0],
                class: "grid gap-3 border-b border-slate-200 px-5 py-6 last:border-b-0 hover:bg-brand-mist md:grid-cols-[1.05fr_.48fr_1.25fr_1fr_.28fr] md:items-start md:px-6"
              }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))}${_scopeId}><h3 class="text-base text-brand"${_scopeId}>${ssrInterpolate(project[0])}</h3><p class="text-sm font-semibold"${_scopeId}>${ssrInterpolate(project[1])}</p><p class="text-sm leading-6 text-slate-600"${_scopeId}>${ssrInterpolate(project[2])}</p><p class="text-sm leading-6 text-slate-600"${_scopeId}>${ssrInterpolate(project[3])}</p><p class="text-xs font-bold uppercase tracking-wider text-brand-red"${_scopeId}>${ssrInterpolate(project[4])}</p></article>`);
            });
            _push2(`<!--]-->`);
          } else {
            return [
              createVNode("div", { class: "hidden grid-cols-[1.05fr_.48fr_1.25fr_1fr_.28fr] border-b border-slate-300 bg-brand-dark px-6 py-4 text-xs font-bold uppercase tracking-wider text-white md:grid" }, [
                createVNode("span", null, "Project"),
                createVNode("span", null, "Client"),
                createVNode("span", null, "What we delivered"),
                createVNode("span", null, "Result"),
                createVNode("span", null, "Period")
              ]),
              (openBlock(), createBlock(Fragment, null, renderList(projects, (project, i) => {
                return withDirectives((openBlock(), createBlock("article", {
                  key: project[0],
                  class: "grid gap-3 border-b border-slate-200 px-5 py-6 last:border-b-0 hover:bg-brand-mist md:grid-cols-[1.05fr_.48fr_1.25fr_1fr_.28fr] md:items-start md:px-6"
                }, [
                  createVNode("h3", { class: "text-base text-brand" }, toDisplayString(project[0]), 1),
                  createVNode("p", { class: "text-sm font-semibold" }, toDisplayString(project[1]), 1),
                  createVNode("p", { class: "text-sm leading-6 text-slate-600" }, toDisplayString(project[2]), 1),
                  createVNode("p", { class: "text-sm leading-6 text-slate-600" }, toDisplayString(project[3]), 1),
                  createVNode("p", { class: "text-xs font-bold uppercase tracking-wider text-brand-red" }, toDisplayString(project[4]), 1)
                ])), [
                  [_directive_reveal, i * 60]
                ]);
              }), 64))
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></section><section class="bg-brand-mist py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Where the DBB Saver is used</h2><div class="mt-10 grid gap-3 md:grid-cols-2"><!--[-->`);
      ssrRenderList(applications, (application) => {
        _push(`<p${ssrRenderAttrs(mergeProps({
          key: application,
          class: "border border-brand/15 bg-white px-5 py-5 pl-10 text-sm font-semibold text-brand-dark"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><span class="mr-4 text-brand-red">▲</span>${ssrInterpolate(application)}</p>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Related T Triangle services</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-5xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}> The DBB Saver is one part of our `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/safe-isolation-solutions",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`safe isolation toolbox`);
          } else {
            return [
              createTextVNode("safe isolation toolbox")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`. Where a passing valve cannot isolate reliably and there is a suitable flange upstream, we can also assess `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/oem/izomax",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Izomax AOGV positive isolation`);
          } else {
            return [
              createTextVNode("Izomax AOGV positive isolation")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`. Where no valve exists to isolate behind, we work with specialist line and flange isolation technologies, and our own crews complete the `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/flange-management-services",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`flange management`);
          } else {
            return [
              createTextVNode("flange management")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`, `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/bolting-torquing-solutions",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`controlled bolting`);
          } else {
            return [
              createTextVNode("controlled bolting")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` and `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/pressure-test-solutions",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`pressure testing`);
          } else {
            return [
              createTextVNode("pressure testing")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` on every opened joint. </p></div></section><section class="section bg-brand-mist"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Frequently asked questions</h2><div class="mt-10 border-t border-slate-300"><!--[-->`);
      ssrRenderList(faqs, (faq, i) => {
        _push(`<details${ssrRenderAttrs(mergeProps({
          key: faq[0],
          class: "group border-b border-slate-300"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 35)))}><summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-brand-dark marker:hidden">${ssrInterpolate(faq[0])}<span class="font-display text-3xl text-brand-red transition group-open:rotate-45">+</span></summary><p class="max-w-4xl pb-7 pr-10 leading-7 text-slate-600">${ssrInterpolate(faq[1])}</p></details>`);
      });
      _push(`<!--]--></div></div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/oem/valvetight.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=valvetight-DPweFExJ.js.map
