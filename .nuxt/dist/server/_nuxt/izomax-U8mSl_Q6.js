import { _ as __nuxt_component_0 } from "./nuxt-link-GS68twfD.js";
import { defineComponent, resolveDirective, withCtx, createTextVNode, mergeProps, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrGetDirectiveProps, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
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
const _imports_0 = publicAssetsURL("/images/oem24.webp");
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "izomax",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Izomax AOGV in Nigeria | Live Flange Isolation | T Triangle",
      meta: [{
        name: "description",
        content: "T Triangle Limited works with Izomax to bring the AOGV Add On Gate Valve to Nigeria: positive isolation at a live flange, with no shutdown, no hot work and no permanent change."
      }],
      script: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            ["What is an AOGV?", "AOGV stands for Add On Gate Valve. It is a patented Izomax tool that is fitted around an existing flange joint and inserts a mechanical spade between the flanges, isolating one side while the process system stays live."],
            ["Who is Izomax?", "Izomax is a mechanical pipe and pipeline isolation specialist based in Stavanger, Norway, with offices in Houston and Aberdeen. It reports more than 350 AOGV projects on six continents."],
            ["Can a valve be replaced without shutting down the plant?", "Often, yes. If there is a suitable flange upstream of the valve, an AOGV can isolate the line at that flange so the valve can be removed and replaced while the rest of the system keeps running."],
            ["Does the AOGV need hot work or welding?", "No. Nothing is welded, cut or drilled, and no fitting is left on the pipe when the tool is removed."],
            ["What sizes and pressure classes does it cover?", "Izomax publishes a fleet of more than 70 tool sizes from 3/4 inch to 36 inch, in pressure classes 150 to 2500, with custom sizes available."],
            ["How is the AOGV different from hot tapping and line stopping?", "A hot tap and line stop needs a fitting welded to the pipe and a hole cut in it, and the fitting stays there. The AOGV uses a flange joint that already exists and leaves the plant as it was."],
            ["Can every flange be isolated this way?", "No. Each joint is assessed first for size, class, flange type, condition, bolting and access. The feasibility review decides whether the AOGV is suitable."],
            ["Has the AOGV been used in Nigeria?", "Izomax has announced a major AOGV project offshore Nigeria, awarded in August 2026."],
            ["How do I arrange an AOGV isolation in Nigeria?", "Contact T Triangle Limited with the flange details and the work you need to do. T Triangle will arrange the feasibility review with Izomax and manage the local delivery."]
          ].map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
          }))
        })
      }]
    });
    const problems = [
      ["A valve is stuck, seized or damaged and must be replaced", "Shutting down and draining the system upstream of it"],
      ["A heat exchanger, compressor or vessel has no block valve at its nozzle", "Taking the whole unit or train out of service"],
      ["A tie in is needed on a live line", "Hot tapping and line stopping, with welded fittings left on the pipe"],
      ["A relief valve or instrument needs work and cannot be isolated", "Deferring the work to the next turnaround"]
    ];
    const gains = [
      ["No shutdown for the job", "The isolation is made at the flange while the rest of the system stays in service"],
      ["Positive isolation", "A mechanical spade sits between the flanges, as a blind would"],
      ["No hot work", "Nothing is welded, cut or drilled"],
      ["No draining or venting of the live side", "Only the section being worked on is made safe"],
      ["No permanent change", "The tool leaves no fitting behind and the plant returns to its original condition"],
      ["Wide coverage", "A fleet of more than 70 tool sizes, from 3/4 inch to 36 inch and pressure classes 150 to 2500"]
    ];
    const steps = [
      ["Feasibility review", "The flange size, class, type, condition, bolting, access and process conditions are assessed to confirm the joint is suitable."],
      ["Plan and risk assess", "A method statement and risk assessment are agreed with the operator's technical authority, and the correct tool is mobilised."],
      ["Fit the tool", "The AOGV is installed around the existing flanged connection while the system remains live."],
      ["Insert the spade", "A mechanical spade is driven into the joint and the isolation is verified as leak tight."],
      ["Do the work", "The valve, exchanger, compressor or pipe section on the isolated side is repaired or replaced."],
      ["Remove and reseal", "The spade is withdrawn, the tool is removed, and the flange is closed with a new gasket and bolting, then tested."]
    ];
    const facts = [
      ["Projects completed", "More than 350, on six continents"],
      ["Tool fleet", "More than 70 sizes"],
      ["Size range", "3/4 inch to 36 inch, with custom sizes offered"],
      ["Pressure classes", "150, 300, 600, 900, 1500 and 2500"],
      ["Service conditions", "High pressure through to cryogenic service"],
      ["QHSE incidents reported", "Zero"]
    ];
    const applications = [
      "Replacing a stuck, passing or damaged valve on a live system",
      "Isolating a heat exchanger so a bundle can be repaired or replaced",
      "Compressor maintenance without stopping the facility",
      "Relief valve repairs that would otherwise shut down a platform",
      "Tie ins and brownfield modifications without hot tapping",
      "FPSO seawater, gas and process lines",
      "LNG plant, refinery and chemical plant isolations"
    ];
    const stages = [
      ["Scoping", "Site survey, flange and bolting data, photographs and access checks for the feasibility review"],
      ["Planning", "Method statement, risk assessment and permit preparation with the operator"],
      ["Mobilisation", "Import logistics, local content compliance, accommodation and site access for the tool and crew"],
      ["Execution support", "Nigerian crew for flange management, controlled bolting and leak testing around the isolation"],
      ["Reinstatement", "New gasket and bolting, joint testing and a signed handover record"]
    ];
    const toolbox = [
      ["A passing isolation valve", "Valvetight DBB Saver vacuum lock"],
      ["A stuck valve, or equipment with no block valve, at a flange", "Izomax AOGV positive isolation"],
      ["No valve and no flange", "Inline isolation or line plugging"]
    ];
    const faqs = [
      ["What is an AOGV?", "AOGV stands for Add On Gate Valve. It is a patented Izomax tool that is fitted around an existing flange joint and inserts a mechanical spade between the flanges, isolating one side while the process system stays live."],
      ["Who is Izomax?", "Izomax is a mechanical pipe and pipeline isolation specialist based in Stavanger, Norway, with offices in Houston and Aberdeen. It reports more than 350 AOGV projects on six continents."],
      ["Can a valve be replaced without shutting down the plant?", "Often, yes. If there is a suitable flange upstream of the valve, an AOGV can isolate the line at that flange so the valve can be removed and replaced while the rest of the system keeps running."],
      ["Does the AOGV need hot work or welding?", "No. Nothing is welded, cut or drilled, and no fitting is left on the pipe when the tool is removed."],
      ["What sizes and pressure classes does it cover?", "Izomax publishes a fleet of more than 70 tool sizes from 3/4 inch to 36 inch, in pressure classes 150 to 2500, with custom sizes available."],
      ["How is the AOGV different from hot tapping and line stopping?", "A hot tap and line stop needs a fitting welded to the pipe and a hole cut in it, and the fitting stays there. The AOGV uses a flange joint that already exists and leaves the plant as it was."],
      ["Can every flange be isolated this way?", "No. Each joint is assessed first for size, class, flange type, condition, bolting and access. The feasibility review decides whether the AOGV is suitable."],
      ["Has the AOGV been used in Nigeria?", "Izomax has announced a major AOGV project offshore Nigeria, awarded in August 2026."],
      ["How do I arrange an AOGV isolation in Nigeria?", "Contact T Triangle Limited with the flange details and the work you need to do. T Triangle will arrange the feasibility review with Izomax and manage the local delivery."]
    ];
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<main${ssrRenderAttrs(_attrs)}><nav aria-label="Breadcrumb" class="bg-[#12352c] px-5 pt-32 text-xs font-semibold uppercase tracking-[.16em] text-white/55 sm:px-8"><div class="container-x border-b border-white/10 pb-5">`);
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
      _push(`<span class="mx-3 text-[#CB3332]">&gt;</span><span class="text-white">Izomax</span></div></nav><section class="relative overflow-hidden bg-[#12352c] text-white"><div class="absolute inset-y-0 right-0 hidden w-[46%] bg-[#205044] lg:block"></div><div class="container-x relative grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1.18fr_.82fr]"><div><img${ssrRenderAttr("src", _imports_0)} alt="Izomax AOGV Add On Gate Valve installed on a flanged connection in a live process line" class="mb-8 h-14 w-auto rounded-sm bg-white px-4 py-2"><h1 class="max-w-4xl text-5xl leading-[.94] !text-white sm:text-7xl">Izomax AOGV in Nigeria: positive isolation at a live flange, without a shutdown</h1><p class="mt-8 max-w-3xl text-lg leading-8 text-white/75">Sometimes there is no valve where the isolation is needed, or the valve that is there is stuck or cannot be trusted. T Triangle Limited works with Izomax to bring the AOGV Add On Gate Valve to operators in Nigeria, creating a mechanical barrier inside an existing flange joint while the system stays live.</p><div class="mt-9 flex flex-wrap gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact?service=specialised-oem&technology=Izomax%20AOGV",
        class: "btn btn-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Enquire About Izomax`);
          } else {
            return [
              createTextVNode("Enquire About Izomax")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact?service=specialised-oem&technology=AOGV%20feasibility%20review",
        class: "btn btn-ghost"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Request a Feasibility Review`);
          } else {
            return [
              createTextVNode("Request a Feasibility Review")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "relative hidden h-[430px] lg:block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 150)))}><div class="absolute left-1/2 top-1/2 h-3 w-[430px] -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] bg-white/25"></div><div class="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] rounded-full border-[26px] border-white/80"></div><div class="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] rounded-full border-[10px] border-[#CB3332]"></div><p class="absolute bottom-10 right-0 w-64 border-l-2 border-[#CB3332] pl-5 text-xs font-bold uppercase tracking-[.18em] text-white/70">Existing flange<br>Mechanical spade<br>Live process stays running</p></div></div></section><section class="section"><div class="container-x"><div class="grid gap-8 lg:grid-cols-[.7fr_1.3fr] lg:items-end"><div><p class="eyebrow">The isolation gap</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-[#205044] sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>The problem: no isolation point where you need one</h2></div><p${ssrRenderAttrs(mergeProps({ class: "max-w-2xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>Maintenance needs a safe isolation, and plants are not always built with one in the right place.</p></div><div class="mt-12 overflow-hidden border-y border-slate-300"><div class="hidden grid-cols-[1.1fr_.9fr] border-b border-slate-300 bg-slate-50 py-3 text-xs font-bold uppercase tracking-[.16em] text-[#CB3332] md:grid"><span class="px-5">The situation</span><span class="px-5">What it normally forces</span></div><!--[-->`);
      ssrRenderList(problems, (row, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: row[0],
          class: "grid border-b border-slate-300 last:border-b-0 md:grid-cols-[1.1fr_.9fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)))}><h3 class="px-5 py-6 text-base text-[#205044] md:border-r md:border-slate-300">${ssrInterpolate(row[0])}</h3><p class="px-5 pb-6 text-sm leading-6 text-slate-600 md:py-6">${ssrInterpolate(row[1])}</p></article>`);
      });
      _push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "mt-6 border-l-4 border-[#CB3332] pl-5 text-base font-semibold text-[#205044]" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Each route costs production, and several add hot work or permanent changes to the plant.</p></div></section><section class="bg-[#eef3f0] py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "max-w-4xl text-4xl text-[#205044] sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>The answer: a gate valve you add to the flange</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-5xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>The AOGV is a patented tool that Izomax fits around an existing flanged connection in a live process system. It then inserts a mechanical spade into the joint, creating a secure barrier between the two flanges. Work proceeds on the isolated side, and when it is finished the tool is removed and the flange is closed with a new gasket and bolting.</p><div class="mt-12 grid gap-px bg-slate-300 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(gains, (gain, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: gain[0],
          class: "min-h-52 bg-white p-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 40)))}><span class="font-display text-3xl font-bold text-[#205044]/20">0${ssrInterpolate(i + 1)}</span><h3 class="mt-5 text-xl text-[#205044]">${ssrInterpolate(gain[0])}</h3><p class="mt-3 text-sm leading-7 text-slate-600">${ssrInterpolate(gain[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-[#205044] sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>How an AOGV isolation is carried out</h2><div class="relative mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(steps, (step, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: step[0],
          class: "group border border-slate-200 bg-white p-7 transition hover:border-[#205044] hover:shadow-lg"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)))}><span class="inline-grid h-12 w-12 place-items-center rounded-full bg-[#205044] font-display text-xl font-bold text-white">${ssrInterpolate(i + 1)}</span><h3 class="mt-6 text-xl text-[#205044]">${ssrInterpolate(step[0])}</h3><p class="mt-3 text-sm leading-7 text-slate-600">${ssrInterpolate(step[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="bg-[#205044] py-20 text-white sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Izomax and the AOGV at a glance</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-4xl text-lg leading-8 text-white/75" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 70)))}>Izomax is a mechanical pipe and pipeline isolation specialist based in Stavanger, Norway, with offices in Houston and Aberdeen. The figures below are as published by Izomax.</p><div class="mt-12 grid border-l border-t border-white/20 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
      ssrRenderList(facts, (fact, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: fact[0],
          class: "min-h-44 border-b border-r border-white/20 p-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 35)))}><p class="text-xs font-bold uppercase tracking-[.16em] text-[#ef7472]">${ssrInterpolate(fact[0])}</p><p class="mt-5 text-2xl font-semibold leading-8 !text-white">${ssrInterpolate(fact[1])}</p></article>`);
      });
      _push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "mt-8 max-w-5xl border-l-2 border-[#CB3332] pl-5 text-base leading-7 text-white/75" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Izomax has announced a major AOGV project offshore Nigeria, awarded in August 2026, and has published projects on FPSOs, LNG plants, refineries and offshore platforms.</p></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p class="eyebrow">Applications</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-[#205044] sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Where the AOGV is used</h2></div><ul${ssrRenderAttrs(mergeProps({ class: "grid gap-px bg-slate-200 sm:grid-cols-2" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}><!--[-->`);
      ssrRenderList(applications, (application) => {
        _push(`<li class="relative min-h-24 bg-[#eef3f0] px-6 py-5 pl-12 text-sm font-semibold leading-6 text-[#205044]"><span class="absolute left-6 top-6 text-[#CB3332]">●</span>${ssrInterpolate(application)}</li>`);
      });
      _push(`<!--]--></ul></div></section><section class="bg-brand-dark py-20 text-white sm:py-24"><div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><div><p class="text-xs font-bold uppercase tracking-[.16em] text-[#ef7472]">Selection</p><h2${ssrRenderAttrs(mergeProps({ class: "mt-4 text-4xl !text-white sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>When it is the right tool</h2></div><div${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 100))}><p class="text-lg leading-8 text-white/75">The AOGV needs an existing flanged joint at the point of isolation, and that joint must pass a feasibility review. Where the problem is a passing valve with a usable bleed point, a vacuum lock isolation may be simpler. Where there is no flange at all, an inline plug or line stop is the alternative. T Triangle helps the operator choose between them.</p></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "max-w-4xl text-4xl text-[#205044] sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Izomax technology, with T Triangle on the ground</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-5xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 70)))}>T Triangle Limited works with Izomax to deliver AOGV isolations for operators in Nigeria. Izomax supplies the tool, the engineering and its specialist technicians. T Triangle supplies the local side of the job, under one point of contact.</p><div class="mt-12 border-t border-slate-300"><div class="hidden grid-cols-[.28fr_1.72fr] border-b border-slate-300 py-3 text-xs font-bold uppercase tracking-[.16em] text-[#CB3332] md:grid"><span>Stage</span><span>What T Triangle does</span></div><!--[-->`);
      ssrRenderList(stages, (stage, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: stage[0],
          class: "grid border-b border-slate-300 py-5 md:grid-cols-[.28fr_1.72fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 50)))}><h3 class="text-base text-[#205044]">${ssrInterpolate(stage[0])}</h3><p class="mt-2 text-sm leading-6 text-slate-600 md:mt-0">${ssrInterpolate(stage[1])}</p></article>`);
      });
      _push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "mt-8 max-w-5xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>T Triangle is 100% Nigerian owned, NCDMB registered, a registered NipeX vendor and a registered vendor of Nigeria LNG and Shell Nigeria, with certified ISO 9001, ISO 14001 and ISO 45001 management systems.</p></div></section><section class="bg-[#eef3f0] py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-[#205044] sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Part of a complete safe isolation toolbox</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-5xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 70)))}>T Triangle offers more than one way to isolate without a shutdown, and recommends the one that fits the problem. Explore `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/safe-isolation-solutions",
        class: "font-semibold text-[#205044] underline decoration-[#CB3332] underline-offset-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Safe Isolation Solutions`);
          } else {
            return [
              createTextVNode("Safe Isolation Solutions")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`, `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/flange-management-services",
        class: "font-semibold text-[#205044] underline decoration-[#CB3332] underline-offset-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Flange Management Services`);
          } else {
            return [
              createTextVNode("Flange Management Services")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`, `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/bolting-torquing-solutions",
        class: "font-semibold text-[#205044] underline decoration-[#CB3332] underline-offset-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Bolting and Torquing Solutions`);
          } else {
            return [
              createTextVNode("Bolting and Torquing Solutions")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` and `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/about",
        class: "font-semibold text-[#205044] underline decoration-[#CB3332] underline-offset-4"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`About Us`);
          } else {
            return [
              createTextVNode("About Us")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`.</p><div class="mt-10 overflow-hidden border border-slate-300 bg-white"><!--[-->`);
      ssrRenderList(toolbox, (row, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: row[0],
          class: "grid border-b border-slate-300 last:border-b-0 md:grid-cols-[.55fr_1.45fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)))}><p class="px-6 py-6 text-sm font-semibold text-slate-700 md:border-r md:border-slate-300">${ssrInterpolate(row[0])}</p>`);
        if (i === 0) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/oem/valvetight",
            class: "px-6 py-6 font-semibold text-[#205044] transition hover:text-[#CB3332]"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(row[1])}`);
              } else {
                return [
                  createTextVNode(toDisplayString(row[1]), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        } else if (i === 1) {
          _push(`<p class="px-6 py-6 font-semibold text-[#205044]">${ssrInterpolate(row[1])}</p>`);
        } else {
          _push(`<p class="px-6 py-6 font-semibold text-[#205044]">${ssrInterpolate(row[1])}</p>`);
        }
        _push(`</article>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-[#205044] sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Frequently asked questions</h2><div class="mt-10 border-t border-slate-300"><!--[-->`);
      ssrRenderList(faqs, (faq, i) => {
        _push(`<details${ssrRenderAttrs(mergeProps({
          key: faq[0],
          class: "group border-b border-slate-300"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 35)))}><summary class="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg font-semibold text-[#205044] marker:hidden">${ssrInterpolate(faq[0])}<span class="font-display text-3xl text-[#CB3332] transition group-open:rotate-45">+</span></summary><p class="max-w-4xl pb-7 pr-10 leading-7 text-slate-600">${ssrInterpolate(faq[1])}</p></details>`);
      });
      _push(`<!--]--></div></div></section></main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/oem/izomax.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=izomax-U8mSl_Q6.js.map
