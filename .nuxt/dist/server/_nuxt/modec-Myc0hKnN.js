import { _ as __nuxt_component_0 } from "./nuxt-link-GS68twfD.js";
import { _ as __nuxt_component_1 } from "./HeroArt-WO2S4mBO.js";
import { defineComponent, resolveDirective, withCtx, createTextVNode, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrGetDirectiveProps, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { u as useHead } from "./v3-w9sd3xiW.js";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ufo/dist/index.mjs";
import "../server.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/hookable/dist/index.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/unctx/dist/index.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/h3/dist/index.mjs";
import "vue-router";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/defu/dist/defu.mjs";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "modec",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({
      title: "Modec Portable Valve Actuators in Nigeria | T Triangle Limited",
      meta: [{
        name: "description",
        content: "T Triangle Limited supplies and supports Modec portable valve actuators in Nigeria: pneumatic ATEX and battery tools that open and close manual valves faster and more safely."
      }],
      script: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            ["What is a portable valve actuator?", "It is a hand held powered tool that fits onto a manual valve handwheel or stem and turns it for the operator, with a reaction arm to take the torque. One tool can be used on many valves."],
            ["Is Modec the same company as MODEC, the FPSO contractor?", "No. Modec is a French manufacturer of portable valve actuators and pneumatic motors, based near Valence. MODEC, Inc. is a separate Japanese company that builds and operates floating production systems."],
            ["Can a portable valve actuator be used in a hazardous area?", "Yes, with the right model. Modec pneumatic actuators are certified ATEX II 2 GD and produce no heat, spark or smoke. The ATEX certification does not apply when the digital revolution counter is fitted."],
            ["How much torque can a Modec actuator deliver?", "Up to 1,000 Nm (740 lb ft) on the HL83 pneumatic, JA73 battery and PY68 petrol models, and up to 850 Nm (630 lb ft) on the MC89 battery model."],
            ["Will a powered tool damage the valve?", "The tool is set to a maximum torque before use, by regulating air pressure on pneumatic models or electronically on battery models, so it cannot apply more than the valve is rated for."],
            ["Which valves can it operate?", "Gate, globe and gearbox operated valves and others with a handwheel, key or exposed stem. Adaptors are available for different handwheel sizes and shapes, including tapered handwheels."],
            ["How long does the battery last?", "The MC89 runs on two 18 V lithium ion batteries that give up to one hour of continuous use, according to the manufacturer."],
            ["Who supplies Modec portable valve actuators in Nigeria?", "T Triangle Limited is an authorised service provider for Modec in Nigeria, supplying the tools, adaptors, training and field support from Lagos and Port Harcourt."]
          ].map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
          }))
        })
      }]
    });
    const difficulties = [
      ["Hundreds of turns on large gate valves and gearboxes", "Slow line ups, long shutdowns and delayed start ups"],
      ["High effort on stiff or seized valves", "Strain injuries, cheater bars and damaged handwheels or stems"],
      ["Valves in pits, at height or in awkward positions", "Operators working in poor postures and unsafe places"],
      ["Valves left unexercised because moving them is a chore", "Valves that will not move when they are needed in an emergency"],
      ["Fixed actuators are not justified on every valve", "Critical but seldom used valves stay manual"]
    ];
    const gains = [
      ["Safer operators", "The tool, not the person, delivers the torque, and a reaction arm holds it"],
      ["Faster valve operation", "Powered rotation replaces hundreds of manual turns"],
      ["Protected valves", "Maximum torque is limited, by air supply pressure on pneumatic models and electronically on battery models"],
      ["Use in hazardous areas", "The pneumatic range is ATEX certified and produces no heat, spark or smoke"],
      ["One tool, many valves", "Adaptors fit different handwheels, keys and valve types"],
      ["Valves that get exercised", "Routine operation becomes quick enough to do on schedule"]
    ];
    const usageSteps = [
      ["Choose the drive", "Pneumatic where plant air is available or the area is hazardous; battery where the operator needs to move freely; petrol engine for remote sites with no power."],
      ["Fit the adaptor", "A universal adaptor or drive plate couples the tool to the handwheel, key or stem."],
      ["Set the torque limit", "The maximum torque is set to suit the valve, so the tool cannot overload it."],
      ["Brace the reaction arm", "The arm rests against a fixed point and takes the reaction torque."],
      ["Operate", "The operator runs the valve open or closed, with a revolution counter available to record the turns."]
    ];
    const range = [
      ["HL83", "Compressed air", "1,000 Nm (740 lb ft)", "Hazardous areas: ATEX II 2 GD certified, with no heat, spark or smoke; resistant to jamming and stall"],
      ["HL83C", "Compressed air", "Up to 952 Nm", "The compact pneumatic version, with torque set by air supply pressure"],
      ["MC89", "Two 18 V lithium ion batteries", "850 Nm (630 lb ft)", "Everyday duties indoors or outdoors, with up to one hour of continuous use and speeds from 0 to 169 rpm"],
      ["JA73", "Battery electric", "1,000 Nm (740 lb ft)", "Higher torque battery work, with an integrated electronic torque and power limiter and four power settings"],
      ["PY68", "Petrol engine", "1,000 Nm (740 lb ft)", "Remote locations with no air or power supply"]
    ];
    const applications = [
      "Large gate and globe valves, and gearbox operated valves, on process units and pipelines",
      "Valve line ups during shutdowns, turnarounds, commissioning and start up",
      "Routine valve exercising, so that isolation valves move when they are needed",
      "Tank farm, terminal and manifold valves",
      "Offshore platforms and FPSOs, where manual effort and access are both limited",
      "Fire water and deluge system isolation valves",
      "Water treatment, power generation, mining and pulp and paper plants"
    ];
    const stages = [
      ["Valve survey", "List the valves to be covered, with size, type, handwheel dimensions, turns and estimated torque"],
      ["Selection", "Match the actuator model, drive head, adaptors and reaction arm to that list and to the area classification"],
      ["Supply", "Modec actuators, kits and spares, delivered with documentation"],
      ["Demonstration and training", "On site demonstration, and operator training in safe use and torque setting"],
      ["Service", "Deployment with trained operators for shutdowns and valve exercising campaigns, plus maintenance of the tools"]
    ];
    const faqs = [
      ["What is a portable valve actuator?", "It is a hand held powered tool that fits onto a manual valve handwheel or stem and turns it for the operator, with a reaction arm to take the torque. One tool can be used on many valves."],
      ["Is Modec the same company as MODEC, the FPSO contractor?", "No. Modec is a French manufacturer of portable valve actuators and pneumatic motors, based near Valence. MODEC, Inc. is a separate Japanese company that builds and operates floating production systems."],
      ["Can a portable valve actuator be used in a hazardous area?", "Yes, with the right model. Modec pneumatic actuators are certified ATEX II 2 GD and produce no heat, spark or smoke. The ATEX certification does not apply when the digital revolution counter is fitted."],
      ["How much torque can a Modec actuator deliver?", "Up to 1,000 Nm (740 lb ft) on the HL83 pneumatic, JA73 battery and PY68 petrol models, and up to 850 Nm (630 lb ft) on the MC89 battery model."],
      ["Will a powered tool damage the valve?", "The tool is set to a maximum torque before use, by regulating air pressure on pneumatic models or electronically on battery models, so it cannot apply more than the valve is rated for."],
      ["Which valves can it operate?", "Gate, globe and gearbox operated valves and others with a handwheel, key or exposed stem. Adaptors are available for different handwheel sizes and shapes, including tapered handwheels."],
      ["How long does the battery last?", "The MC89 runs on two 18 V lithium ion batteries that give up to one hour of continuous use, according to the manufacturer."],
      ["Who supplies Modec portable valve actuators in Nigeria?", "T Triangle Limited is an authorised service provider for Modec in Nigeria, supplying the tools, adaptors, training and field support from Lagos and Port Harcourt."]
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
      _push(`<span class="mx-3 text-brand-red">&gt;</span><span class="text-white">Modec</span></div></nav><section class="relative min-h-[640px] overflow-hidden bg-brand-dark text-white">`);
      _push(ssrRenderComponent(_component_HeroArt, null, null, _parent));
      _push(`<div class="absolute inset-0 opacity-20" style="${ssrRenderStyle({ "background-image": "linear-gradient(90deg,rgba(255,255,255,.12) 1px,transparent 1px)", "background-size": "72px 72px" })}"></div><div class="container-x relative grid min-h-[640px] items-center gap-10 pb-16 pt-12 lg:grid-cols-[1.35fr_.65fr]"><div><h1 class="max-w-5xl text-5xl leading-[.92] !text-white sm:text-7xl lg:text-[5.75rem]">Modec portable valve actuators in Nigeria: safer, faster operation of manual valves</h1><p class="mt-8 max-w-3xl text-lg leading-8 text-white/75">A large manual valve can take hundreds of handwheels turns to open or close. T Triangle Limited supplies and supports Modec portable valve actuators, which let one operator drive the handwheel with a powered, torque-controlled tool.</p><div class="mt-9 flex flex-wrap gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact?service=specialised-oem&technology=Modec",
        class: "btn btn-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Enquire About Modec`);
          } else {
            return [
              createTextVNode("Enquire About Modec")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact?service=specialised-oem&technology=Modec%20demonstration",
        class: "btn btn-ghost"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Request a Demonstration`);
          } else {
            return [
              createTextVNode("Request a Demonstration")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div${ssrRenderAttrs(mergeProps({ class: "relative hidden min-h-[430px] border border-white/15 lg:block" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 150)))}><div class="absolute left-8 right-8 top-[48%] h-3 bg-brand-red"></div><div class="absolute left-1/2 top-[48%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border-[18px] border-white/85"><div class="absolute inset-5 rounded-full border-4 border-brand-red"></div></div><div class="absolute bottom-8 left-1/2 w-[300px] -translate-x-1/2 text-center text-xs font-bold uppercase tracking-[.18em] text-white/55">Powered valve operation</div></div></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><div><p class="eyebrow">Operating challenge</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>The problem: valves that are hard work to operate</h2></div><div${ssrRenderAttrs(ssrGetDirectiveProps(_ctx, _directive_reveal, 100))}><p class="text-lg leading-8 text-slate-700">Many valves on a plant are manual, and some are seldom moved. When they must be operated, the work falls on people.</p><div class="mt-8"><div class="grid grid-cols-[.72fr_1.28fr] border-b border-slate-300 pb-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>The difficulty</span><span>What it leads to</span></div><!--[-->`);
      ssrRenderList(difficulties, (row, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: row[0],
          class: "grid gap-3 border-b border-slate-300 py-5 md:grid-cols-[.72fr_1.28fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)))}><h3 class="text-base text-brand">${ssrInterpolate(row[0])}</h3><p class="text-sm leading-6 text-slate-600">${ssrInterpolate(row[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></div></section><section class="bg-brand-mist py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>The answer: a powered tool the operator carries to the valve</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-5xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>A portable valve actuator is a handheld drive that fits onto the valve handwheel or stem and turns it for the operator. A reaction arm takes the torque, so the operator guides the tool and does not fight the valve. One tool serves many valves, which avoids the cost of fitting a permanent actuator to each one.</p><div class="mt-12 border-t border-slate-300"><div class="grid grid-cols-[.72fr_1.28fr] border-b border-slate-300 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>What the operator gains</span><span>How</span></div><!--[-->`);
      ssrRenderList(gains, (gain, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: gain[0],
          class: "grid gap-3 border-b border-slate-300 py-6 md:grid-cols-[.72fr_1.28fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)))}><h3 class="text-lg text-brand">${ssrInterpolate(gain[0])}</h3><p class="text-sm leading-6 text-slate-600">${ssrInterpolate(gain[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>How a portable valve actuator is used</h2><div class="mt-12 grid gap-px bg-slate-300 md:grid-cols-2 lg:grid-cols-5"><!--[-->`);
      ssrRenderList(usageSteps, (step, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: step[0],
          class: "min-h-64 bg-white p-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 55)))}><span class="font-display text-6xl font-bold text-brand/15">0${ssrInterpolate(i + 1)}</span><h3 class="mt-6 text-xl text-brand">${ssrInterpolate(step[0])}</h3><p class="mt-3 text-sm leading-7 text-slate-600">${ssrInterpolate(step[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="overflow-hidden bg-brand-dark py-20 text-white sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-6xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>The Modec range</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-5 text-sm font-semibold uppercase tracking-[.16em] text-brand-red" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 70)))}>Figures are the manufacturer&#39;s published values.</p><div class="mt-12 overflow-hidden border border-white/15"><div class="hidden grid-cols-[.55fr_.75fr_.75fr_2fr] border-b border-white/15 bg-white/5 px-6 py-4 text-xs font-bold uppercase tracking-wider text-brand-red md:grid"><span>Model</span><span>Power source</span><span>Maximum torque</span><span>Best suited to</span></div><!--[-->`);
      ssrRenderList(range, (item, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: item[0],
          class: "grid gap-3 border-b border-white/15 px-5 py-6 last:border-b-0 md:grid-cols-[.55fr_.75fr_.75fr_2fr] md:px-6"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 45)))}><h3 class="text-xl !text-white">${ssrInterpolate(item[0])}</h3><p class="text-sm text-white/70">${ssrInterpolate(item[1])}</p><p class="font-bold text-brand-red">${ssrInterpolate(item[2])}</p><p class="text-sm leading-6 text-white/70">${ssrInterpolate(item[3])}</p></article>`);
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><div><p class="eyebrow">Accessories</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>One tool, ready for the valve</h2></div><p${ssrRenderAttrs(mergeProps({ class: "text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}>Torque reaction arms, right angle and banjo drive heads, universal handwheel adaptors including a version for tapered handwheels, valve keys and a digital revolution counter. Modec also offers Modec Connect, a monitoring service for manual valves.</p></div></section><section class="bg-brand-mist py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Where portable valve actuators are used</h2><ul${ssrRenderAttrs(mergeProps({ class: "mt-12 grid gap-px bg-slate-300 md:grid-cols-2" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}><!--[-->`);
      ssrRenderList(applications, (item, i) => {
        _push(`<li class="flex min-h-28 items-start gap-5 bg-white px-6 py-7"><span class="font-display text-3xl font-bold text-brand-red/70">0${ssrInterpolate(i + 1)}</span><p class="text-sm leading-7 text-slate-700">${ssrInterpolate(item)}</p></li>`);
      });
      _push(`<!--]--></ul></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-[.72fr_1.28fr]"><div><p class="eyebrow">The manufacturer</p><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>About Modec</h2></div><p${ssrRenderAttrs(mergeProps({ class: "text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 100)))}>Modec is a French manufacturer of portable valve actuators and pneumatic motors, based at Beaumont lès Valence, France, with a United States office in Cambridge, Massachusetts. The company reports more than 30 years of experience in its technologies and exports 80% of its production to five continents.</p></div></section><section class="bg-brand py-20 text-white sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl !text-white sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Modec tools, supplied and supported by T Triangle</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-5xl text-lg leading-8 text-white/80" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}>T Triangle Limited is an authorised service provider for Modec in Nigeria. We help operators choose the right tool, supply it with the correct adaptors, and support it in the field.</p><div class="mt-12 border-t border-white/20"><div class="grid grid-cols-[.72fr_1.28fr] border-b border-white/20 py-3 text-xs font-bold uppercase tracking-[.16em] text-brand-red"><span>Stage</span><span>What T Triangle does</span></div><!--[-->`);
      ssrRenderList(stages, (stage, i) => {
        _push(`<article${ssrRenderAttrs(mergeProps({
          key: stage[0],
          class: "grid gap-3 border-b border-white/20 py-6 md:grid-cols-[.72fr_1.28fr]"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 50)))}><h3 class="text-base !text-white">${ssrInterpolate(stage[0])}</h3><p class="text-sm leading-6 text-white/70">${ssrInterpolate(stage[1])}</p></article>`);
      });
      _push(`<!--]--></div><p${ssrRenderAttrs(mergeProps({ class: "mt-8 max-w-5xl text-base leading-7 text-white/75" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>T Triangle is 100% Nigerian owned, NCDMB registered, with certified ISO 9001, ISO 14001 and ISO 45001 management systems.</p></div></section><section class="bg-brand-mist py-20 sm:py-24"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Related T Triangle services</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-6 max-w-5xl text-lg leading-8 text-slate-700" }, ssrGetDirectiveProps(_ctx, _directive_reveal, 80)))}> Portable actuation is part of our wider valve work. From our Lagos workshop and with field crews we `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/valve-optimisation-solutions",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`repair, test and certify valves`);
          } else {
            return [
              createTextVNode("repair, test and certify valves")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`, supply new valves and spares from our OEM partners, `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/oem/alcatraz",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`fit Alcatraz interlocks`);
          } else {
            return [
              createTextVNode("fit Alcatraz interlocks")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(` where a valve sequence must be enforced, and `);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services/safe-isolation-solutions",
        class: "font-semibold text-brand-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`isolate safely behind passing valves`);
          } else {
            return [
              createTextVNode("isolate safely behind passing valves")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`. </p></div></section><section class="section"><div class="container-x"><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl text-brand sm:text-5xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Frequently asked questions</h2><div class="mt-10 border-t border-slate-300"><!--[-->`);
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/oem/modec.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=modec-Myc0hKnN.js.map
