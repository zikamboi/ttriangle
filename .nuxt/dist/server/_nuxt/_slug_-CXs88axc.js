import { _ as _sfc_main$1 } from "./PageHero-CgMd3ERL.js";
import { d as useRoute, s as services, e as createError, u as useHead, _ as __nuxt_component_1, c as contact } from "../server.mjs";
import { _ as _sfc_main$2 } from "./AppImage-CHurOmBK.js";
import { _ as __nuxt_component_3 } from "./CtaBand-5AhvBxK3.js";
import { defineComponent, resolveDirective, unref, withCtx, createTextVNode, openBlock, createBlock, Fragment, mergeProps, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate, ssrGetDirectiveProps, ssrRenderAttr } from "vue/server-renderer";
import "./HeroArt-CtZ0CuIV.js";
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
  __name: "[slug]",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const s = services.find((x) => x.slug === route.params.slug);
    if (!s) throw createError({ statusCode: 404, statusMessage: "Service not found", fatal: true });
    useHead(s.slug === "equipment-rental" ? {
      title: "Oil and Gas Equipment Rental in Nigeria | T Triangle Limited",
      meta: [{ name: "description", content: "Rent air compressors, hydrostatic test units, pump spreads, torque tools and water jetting units in Nigeria, delivered from Lagos or Port Harcourt, with or without operators." }],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Equipment Rental Services",
            provider: { "@type": "Organization", name: "T Triangle Limited" },
            areaServed: "Nigeria",
            description: s.intro
          })
        },
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: s.faqs?.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer }
            }))
          })
        }
      ]
    } : {
      title: `${s.name} | T Triangle Limited`,
      meta: [{ name: "description", content: s.short || s.intro?.slice(0, 160) }],
      script: [{
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: s.short || s.intro?.slice(0, 160),
          provider: { "@type": "Organization", name: "T Triangle Limited", url: "https://ttriangleltd.com" },
          areaServed: ["Nigeria", "Namibia", "Angola"]
        })
      }]
    });
    services.filter((x) => x.slug !== s.slug).slice(0, 3);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_PageHero = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_1;
      const _component_AppImage = _sfc_main$2;
      const _component_CtaBand = __nuxt_component_3;
      const _directive_reveal = resolveDirective("reveal");
      if (unref(s)) {
        _push(`<div${ssrRenderAttrs(_attrs)}>`);
        _push(ssrRenderComponent(_component_PageHero, {
          eyebrow: unref(s).slug === "equipment-rental" ? "OUR SERVICES  >  EQUIPMENT RENTAL SERVICES" : "Our Services",
          title: unref(s).headline,
          text: unref(s).slug === "equipment-rental" ? unref(s).intro : void 0
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              if (unref(s).slug === "equipment-rental") {
                _push2(`<!--[--><!--]-->`);
              } else {
                _push2(ssrRenderComponent(_component_NuxtLink, {
                  to: `/contact?service=${unref(s).slug}`,
                  class: "btn btn-red mt-8"
                }, {
                  default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                    if (_push3) {
                      _push3(`Discuss This Solution`);
                    } else {
                      return [
                        createTextVNode("Discuss This Solution")
                      ];
                    }
                  }),
                  _: 1
                }, _parent2, _scopeId));
              }
            } else {
              return [
                unref(s).slug === "equipment-rental" ? (openBlock(), createBlock(Fragment, { key: 0 }, [], 64)) : (openBlock(), createBlock(_component_NuxtLink, {
                  key: 1,
                  to: `/contact?service=${unref(s).slug}`,
                  class: "btn btn-red mt-8"
                }, {
                  default: withCtx(() => [
                    createTextVNode("Discuss This Solution")
                  ]),
                  _: 1
                }, 8, ["to"]))
              ];
            }
          }),
          _: 1
        }, _parent));
        if (unref(s).slug === "equipment-rental") {
          _push(`<!--[--><section class="section"><div class="container-x"><h2 class="text-4xl sm:text-5xl">The problem: the job needs the equipment for weeks, not for years</h2><p class="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Shutdowns, pre commissioning campaigns and emergency repairs need heavy equipment for a short time. Buying it ties up capital and leaves it idle, while a unit that arrives late or fails on site can hold up the whole job.</p><div class="mt-10"><div class="grid grid-cols-2 border-b-2 border-brand pb-3 text-sm font-bold uppercase tracking-wider text-brand"><span>What goes wrong</span><span>What it costs you</span></div><!--[-->`);
          ssrRenderList(unref(s).rentalProblemRows, (row) => {
            _push(`<div class="grid gap-2 border-b border-slate-200 py-5 sm:grid-cols-2"><p class="font-semibold">${ssrInterpolate(row[0])}</p><p class="text-slate-600">${ssrInterpolate(row[1])}</p></div>`);
          });
          _push(`<!--]--></div></div></section><section class="section bg-brand-mist"><div class="container-x"><h2 class="text-4xl sm:text-5xl">The answer: a maintained fleet, rented the way our own crews use it</h2><p class="mt-5 max-w-4xl text-lg leading-8 text-slate-700">The equipment we rent out is the equipment our own process and pipeline crews work with. It is maintained, tagged and framed for site use, and it comes with the records an inspector will ask for.</p><div class="mt-10"><div class="grid grid-cols-2 border-b-2 border-brand pb-3 text-sm font-bold uppercase tracking-wider text-brand"><span>What you get</span><span>What it means on site</span></div><!--[-->`);
          ssrRenderList(unref(s).rentalBenefitRows, (row) => {
            _push(`<div class="grid gap-2 border-b border-slate-200 py-5 sm:grid-cols-2"><p class="font-semibold">${ssrInterpolate(row[0])}</p><p class="text-slate-600">${ssrInterpolate(row[1])}</p></div>`);
          });
          _push(`<!--]--></div></div></section><section id="equipment-list" class="section scroll-mt-24"><div class="container-x"><h2 class="text-4xl sm:text-5xl">Equipment available for rental</h2><p class="mt-5 max-w-4xl text-lg leading-8 text-slate-700">Our rental fleet is built around the equipment that process, pipeline and shutdown work calls for most often. Availability depends on the unit, the rental period and the site, so please confirm with us before you plan around a specific item.</p><div class="mt-10 overflow-x-auto border-t-2 border-brand"><table class="w-full min-w-[760px] text-left"><thead><tr class="border-b border-slate-300 text-xs uppercase tracking-wider text-brand"><th class="py-4 pr-4">Category</th><th class="py-4 pr-4">Equipment</th><th class="py-4">Typical uses</th></tr></thead><tbody><!--[-->`);
          ssrRenderList(unref(s).rentalEquipment, (row) => {
            _push(`<tr class="border-b border-slate-200 align-top"><td class="py-5 pr-4 font-semibold">${ssrInterpolate(row[0])}</td><td class="py-5 pr-4">${ssrInterpolate(row[1])}</td><td class="py-5 text-slate-600">${ssrInterpolate(row[2])}</td></tr>`);
          });
          _push(`<!--]--></tbody></table></div><p class="mt-6 font-semibold">Air compressors, test units and pump units are mounted in certified lifting frames for site and offshore mobilisation.</p><h3 class="mt-12 text-3xl">Need something that is not on the list?</h3><p class="mt-4 max-w-4xl text-lg text-slate-700">Tell us the duty, the specification and the dates. If the unit you need is not in our own fleet, we will check what can be sourced for the period and confirm the options before you commit.</p></div></section><section class="section bg-brand-mist"><div class="container-x"><h2 class="text-4xl sm:text-5xl">How equipment rental works</h2><ol class="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
          ssrRenderList(unref(s).rentalHow, (step, i) => {
            _push(`<li class="border-t-4 border-brand bg-white p-6"><span class="font-display text-4xl font-bold text-brand-red">0${ssrInterpolate(i + 1)}</span><p class="mt-3 text-slate-700">${ssrInterpolate(step)}</p></li>`);
          });
          _push(`<!--]--></ol></div></section><section class="section"><div class="container-x grid gap-12 lg:grid-cols-2"><div><h2 class="text-4xl sm:text-5xl">What to send us for a quick answer</h2><ul class="mt-7 space-y-3"><!--[-->`);
          ssrRenderList(unref(s).rentalSend, (item) => {
            _push(`<li class="flex gap-3"><span class="mt-1 text-brand-red">▲</span><span>${ssrInterpolate(item)}</span></li>`);
          });
          _push(`<!--]--></ul></div><div><h2 class="text-4xl sm:text-5xl">Where rental equipment is used</h2><div class="mt-7 border-t-2 border-brand"><!--[-->`);
          ssrRenderList(unref(s).rentalApplications, (row) => {
            _push(`<div class="grid gap-2 border-b border-slate-200 py-4 sm:grid-cols-2"><p class="font-semibold">${ssrInterpolate(row[0])}</p><p class="text-slate-600">${ssrInterpolate(row[1])}</p></div>`);
          });
          _push(`<!--]--></div></div></div></section><section class="section bg-brand-dark text-white"><div class="container-x"><h2 class="text-4xl !text-white sm:text-5xl">Why rent from T Triangle</h2><div class="mt-10 border-t-2 border-white/30"><!--[-->`);
          ssrRenderList(unref(s).rentalReasons, (row) => {
            _push(`<div class="grid gap-2 border-b border-white/20 py-5 sm:grid-cols-2"><p class="font-semibold">${ssrInterpolate(row[0])}</p><p class="text-white/70">${ssrInterpolate(row[1])}</p></div>`);
          });
          _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2 class="text-4xl sm:text-5xl">Related T Triangle services</h2><p class="mt-5 max-w-5xl text-lg text-slate-700">Many clients rent the equipment and have our crews do the work. Rental units support our `);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/services/pressure-test-solutions",
            class: "font-semibold text-brand-red"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Pressure Test Solutions`);
              } else {
                return [
                  createTextVNode("Pressure Test Solutions")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`, `);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/services/flange-management-services",
            class: "font-semibold text-brand-red"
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
            class: "font-semibold text-brand-red"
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
          _push(`, `);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/services/fluid-transfer-solutions",
            class: "font-semibold text-brand-red"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`Fluid Transfer Solutions`);
              } else {
                return [
                  createTextVNode("Fluid Transfer Solutions")
                ];
              }
            }),
            _: 1
          }, _parent));
          _push(`, `);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/services/safe-isolation-solutions",
            class: "font-semibold text-brand-red"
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
          _push(` and `);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/oem",
            class: "font-semibold text-brand-red"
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
          _push(`.</p><h2 class="mt-16 text-4xl sm:text-5xl">Frequently asked questions</h2><div class="mt-8 space-y-5"><!--[-->`);
          ssrRenderList(unref(s).faqs, (faq) => {
            _push(`<article class="border-t border-slate-200 pt-5"><h3 class="font-bold">${ssrInterpolate(faq.question)}</h3><p class="mt-2 text-slate-600">${ssrInterpolate(faq.answer)}</p></article>`);
          });
          _push(`<!--]--></div></div></section><!--]-->`);
        } else {
          _push(`<section class="section"><div class="container-x grid gap-8 lg:gap-12 lg:grid-cols-[1.2fr_.8fr]"><div><h2${ssrRenderAttrs(mergeProps({ class: "text-4xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>${ssrInterpolate(unref(s).name)}</h2><p${ssrRenderAttrs(mergeProps({ class: "mt-4 whitespace-pre-line text-slate-600" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>${ssrInterpolate(unref(s).intro)}</p>`);
          if (unref(s).pumpRange) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Our Centrifugal Pump Range</h3><div class="mt-5 space-y-4"><!--[-->`);
            ssrRenderList(unref(s).pumpRange, (pump) => {
              _push(`<div class="border-l-2 border-brand-red pl-4"><h4 class="font-bold">${ssrInterpolate(pump.title)}</h4><p class="mt-1 text-sm text-slate-600">${ssrInterpolate(pump.text)}</p></div>`);
            });
            _push(`<!--]--></div></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).jointSelection) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Why joint specific selection matters</h3><p class="mt-3 text-slate-600">${ssrInterpolate(unref(s).jointSelection)}</p></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).flangeCondition) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Why flange condition matters</h3><p class="mt-3 text-slate-600">${ssrInterpolate(unref(s).flangeCondition)}</p></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).touchpointAccess) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">What is touchpoint access creation?</h3><p class="mt-3 text-slate-600">${ssrInterpolate(unref(s).touchpointAccess)}</p></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).touchpointBenefits) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Why operators choose this approach</h3><ul class="mt-4 space-y-3"><!--[-->`);
            ssrRenderList(unref(s).touchpointBenefits, (benefit, i) => {
              _push(`<li${ssrRenderAttrs(mergeProps({
                key: benefit,
                class: "flex gap-3"
              }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))}><span class="mt-1 text-brand-red">▲</span><span>${ssrInterpolate(benefit)}</span></li>`);
            });
            _push(`<!--]--></ul></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).isolationCases) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">When is a specialist isolation solution needed?</h3><ul class="mt-4 space-y-3"><!--[-->`);
            ssrRenderList(unref(s).isolationCases, (isolationCase, i) => {
              _push(`<li${ssrRenderAttrs(mergeProps({
                key: isolationCase,
                class: "flex gap-3"
              }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))}><span class="mt-1 text-brand-red">▲</span><span>${ssrInterpolate(isolationCase)}</span></li>`);
            });
            _push(`<!--]--></ul></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).isolationTechnologies) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Our safe isolation technologies</h3><div class="mt-5 space-y-5"><!--[-->`);
            ssrRenderList(unref(s).isolationTechnologies, (technology) => {
              _push(`<div class="border-l-2 border-brand-red pl-4"><h4 class="font-bold">${ssrInterpolate(technology.title)}</h4><p class="mt-2 text-sm text-slate-600">${ssrInterpolate(technology.text)}</p></div>`);
            });
            _push(`<!--]--></div>`);
            if (unref(s).slug === "safe-isolation-solutions") {
              _push(ssrRenderComponent(_component_NuxtLink, {
                to: "/oem/izomax",
                class: "mt-6 inline-flex font-semibold text-brand-red"
              }, {
                default: withCtx((_, _push2, _parent2, _scopeId) => {
                  if (_push2) {
                    _push2(` Explore Izomax AOGV positive isolation `);
                  } else {
                    return [
                      createTextVNode(" Explore Izomax AOGV positive isolation ")
                    ];
                  }
                }),
                _: 1
              }, _parent));
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).testRequirements) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">When is pressure testing required?</h3><ul class="mt-4 space-y-3"><!--[-->`);
            ssrRenderList(unref(s).testRequirements, (requirement, i) => {
              _push(`<li${ssrRenderAttrs(mergeProps({
                key: requirement,
                class: "flex gap-3"
              }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))}><span class="mt-1 text-brand-red">▲</span><span>${ssrInterpolate(requirement)}</span></li>`);
            });
            _push(`<!--]--></ul></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<h3${ssrRenderAttrs(mergeProps({ class: "mt-10 text-2xl" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>Scope of support</h3><ul class="mt-4 space-y-3"><!--[-->`);
          ssrRenderList(unref(s).scope, (x, i) => {
            _push(`<li${ssrRenderAttrs(mergeProps({
              key: x,
              class: "flex gap-3"
            }, ssrGetDirectiveProps(_ctx, _directive_reveal, i * 60)))}><span class="mt-1 text-brand-red">▲</span><span>${ssrInterpolate(x)}</span></li>`);
          });
          _push(`<!--]--></ul>`);
          if (unref(s).howWeWork) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">How we work</h3><p class="mt-3 whitespace-pre-line text-slate-600">${ssrInterpolate(unref(s).howWeWork)}</p></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10 bg-brand-mist p-6" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="font-bold">What to include in your enquiry</h3>`);
          if (!unref(s).enquiryDetails) {
            _push(`<p class="mt-2 text-sm text-slate-600">${ssrInterpolate(unref(s).enquiry)}</p>`);
          } else {
            _push(`<ol class="mt-4 space-y-3 text-sm text-slate-600"><!--[-->`);
            ssrRenderList(unref(s).enquiryDetails, (detail, i) => {
              _push(`<li class="flex gap-3"><span class="font-bold text-brand">${ssrInterpolate(i + 1)}.</span><span>${ssrInterpolate(detail)}</span></li>`);
            });
            _push(`<!--]--></ol>`);
          }
          _push(`</div>`);
          if (unref(s).faqs) {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Frequently asked questions</h3><div class="mt-5 space-y-5"><!--[-->`);
            ssrRenderList(unref(s).faqs, (faq) => {
              _push(`<div class="border-t border-slate-200 pt-5"><h4 class="font-bold">${ssrInterpolate(faq.question)}</h4><p class="mt-2 text-sm text-slate-600">${ssrInterpolate(faq.answer)}</p></div>`);
            });
            _push(`<!--]--></div></div>`);
          } else {
            _push(`<!---->`);
          }
          if (unref(s).slug === "compressed-air-solutions") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Request a quote</h3><p class="mt-3 text-slate-600"> Send your compressed air requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else if (unref(s).slug === "valve-optimisation-solutions") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Request Valve Support</h3><p class="mt-3 text-slate-600"> Send your valve requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else if (unref(s).slug === "fluid-transfer-solutions") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/contact?service=fluid-transfer-solutions",
              class: "btn btn-red"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`Send Your Enquiry`);
                } else {
                  return [
                    createTextVNode("Send Your Enquiry")
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(`<p class="mt-5 text-slate-600"> Send your Fluid Transfer Solutions requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else if (unref(s).slug === "bolting-torquing-solutions") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Request a Quote</h3><p class="mt-3 text-slate-600"> Send your Bolting and Torquing Solutions requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else if (unref(s).slug === "flange-management-services") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/contact?service=flange-management-services",
              class: "btn btn-red"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`Send an enquiry`);
                } else {
                  return [
                    createTextVNode("Send an enquiry")
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/oem/dkme",
              class: "ml-4 inline-flex font-semibold text-brand-red"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`Explore DKME heat exchanger support`);
                } else {
                  return [
                    createTextVNode("Explore DKME heat exchanger support")
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(`<h3 class="mt-8 text-2xl">Request a quotation</h3><p class="mt-3 text-slate-600"> Send your Flange Management Services requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else if (unref(s).slug === "pressure-test-solutions") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Request a pressure test quotation</h3><p class="mt-3 text-slate-600"> Send your Pressure Test Solutions requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else if (unref(s).slug === "touchpoint-engineering-access-creation") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}>`);
            if (unref(s).touchpointApplications) {
              _push(`<div class="mb-8"><h3 class="text-2xl">Where it applies</h3><p class="mt-3 text-slate-600">${ssrInterpolate(unref(s).touchpointApplications)}</p></div>`);
            } else {
              _push(`<!---->`);
            }
            _push(`<p class="text-slate-600"> All work is carried out within the approved scope, method statement and permit requirements of each project. </p><h3 class="mt-8 text-2xl">Request touchpoint support</h3><p class="mt-3 text-slate-600"> Send your Touchpoint Engineering and Access Creation requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else if (unref(s).slug === "safe-isolation-solutions") {
            _push(`<div${ssrRenderAttrs(mergeProps({ class: "mt-10" }, ssrGetDirectiveProps(_ctx, _directive_reveal)))}><h3 class="text-2xl">Request safe isolation support</h3>`);
            _push(ssrRenderComponent(_component_NuxtLink, {
              to: "/oem/dkme",
              class: "mt-3 inline-flex font-semibold text-brand-red"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(`Explore DKME replacement equipment support`);
                } else {
                  return [
                    createTextVNode("Explore DKME replacement equipment support")
                  ];
                }
              }),
              _: 1
            }, _parent));
            _push(`<p class="mt-3 text-slate-600"> Send your Safe Isolation Solutions requirement to <a${ssrRenderAttr("href", `mailto:${unref(contact).email}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).email)}</a> or call <a${ssrRenderAttr("href", `tel:${unref(contact).ng.phone.replace(/\s/g, "")}`)} class="font-semibold text-brand-red">${ssrInterpolate(unref(contact).ng.phone)}</a>. Our team will review it and respond with a suitable offer. </p></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">`);
          _push(ssrRenderComponent(_component_AppImage, {
            src: unref(s).detailImages[0],
            alt: unref(s).name,
            class: "aspect-[4/3] min-w-0",
            hint: "Add first service image in utils/site.ts"
          }, null, _parent));
          _push(ssrRenderComponent(_component_AppImage, {
            src: unref(s).detailImages[1],
            alt: `${unref(s).name} supporting image`,
            class: "aspect-[4/3] min-w-0",
            hint: "Add second service image in utils/site.ts"
          }, null, _parent));
          _push(`</div></div></section>`);
        }
        _push(ssrRenderComponent(_component_CtaBand, null, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/services/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=_slug_-CXs88axc.js.map
