import { _ as _sfc_main$2 } from "./PageHero-50EXF4Hu.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-GS68twfD.js";
import { defineComponent, resolveDirective, mergeProps, withCtx, createTextVNode, toDisplayString, useSSRContext, ref, createVNode, unref } from "vue";
import { ssrRenderAttrs, ssrGetDirectiveProps, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { _ as __nuxt_component_3 } from "./CtaBand-FfgJ1isL.js";
import { c as contact, f as featuredProjects, b as projectGroups } from "./site-Cy2F9peH.js";
import { u as useHead } from "./v3-w9sd3xiW.js";
import "./HeroArt-WO2S4mBO.js";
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
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ProjectFeature",
  __ssrInlineRender: true,
  props: {
    project: {},
    index: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "group grid items-center lg:grid-cols-12" }, _attrs, ssrGetDirectiveProps(_ctx, _directive_reveal, __props.index % 3 * 90)))}><div class="${ssrRenderClass([__props.index % 2 ? "lg:col-start-6 lg:col-span-7" : "lg:col-start-1 lg:col-span-7", "relative overflow-hidden bg-brand-dark lg:row-start-1"])}"><img${ssrRenderAttr("src", __props.project.image)}${ssrRenderAttr("alt", __props.project.imageAlt)} loading="lazy" class="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105"><div class="absolute inset-0 bg-gradient-to-t from-brand-dark/45 via-transparent to-transparent"></div><span class="absolute bottom-3 left-5 font-display text-7xl font-bold leading-none text-white/80 sm:bottom-5 sm:left-7 sm:text-8xl">${ssrInterpolate(String(__props.index + 1).padStart(2, "0"))}</span></div><div class="${ssrRenderClass([__props.index % 2 ? "lg:col-start-1 lg:col-span-6 lg:-mr-16" : "lg:col-start-7 lg:col-span-6 lg:-ml-16", "relative z-10 -mt-8 bg-brand-mist p-7 shadow-xl sm:p-10 lg:row-start-1 lg:mt-0 lg:p-12"])}">`);
      if (__props.project.category || __props.project.service) {
        _push(`<p class="text-xs font-bold uppercase tracking-[0.2em] text-brand-red">${ssrInterpolate(__props.project.category || __props.project.service)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<h3 class="mt-4 font-display text-3xl font-semibold uppercase leading-tight text-brand sm:text-4xl">${ssrInterpolate(__props.project.title)}</h3>`);
      if (__props.project.client) {
        _push(`<dl class="mt-6 grid gap-3 border-y border-slate-300 py-5 sm:grid-cols-2"><div><dt class="text-xs font-bold uppercase tracking-wider text-brand-red">Client</dt><dd class="mt-1 text-sm text-slate-700">${ssrInterpolate(__props.project.client)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-brand-red">Location</dt><dd class="mt-1 text-sm text-slate-700">${ssrInterpolate(__props.project.location)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-brand-red">Period</dt><dd class="mt-1 text-sm text-slate-700">${ssrInterpolate(__props.project.period)}</dd></div><div><dt class="text-xs font-bold uppercase tracking-wider text-brand-red">Service</dt><dd class="mt-1 text-sm">`);
        if (__props.project.serviceSlug) {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: `/services/${__props.project.serviceSlug}`,
            class: "font-semibold text-brand-red"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(__props.project.service)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(__props.project.service), 1)
                ];
              }
            }),
            _: 1
          }, _parent));
        } else {
          _push(`<span class="text-slate-700">${ssrInterpolate(__props.project.service)}</span>`);
        }
        _push(`</dd></div></dl>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.project.need) {
        _push(`<div class="mt-6 space-y-5"><div><h4 class="font-bold text-brand">The need</h4><p class="mt-1 leading-7 text-slate-600">${ssrInterpolate(__props.project.need)}</p></div><div><h4 class="font-bold text-brand">What we did</h4><p class="mt-1 leading-7 text-slate-600">${ssrInterpolate(__props.project.did)}</p></div><div><h4 class="font-bold text-brand">The outcome</h4><p class="mt-1 leading-7 text-slate-600">${ssrInterpolate(__props.project.outcome)}</p></div></div>`);
      } else if (__props.project.summary) {
        _push(`<p class="mt-5 max-w-xl leading-7 text-slate-600">${ssrInterpolate(__props.project.summary)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></article>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ProjectFeature.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const projectImages = Array.from({ length: 10 }, (_, index) => ({
      src: `/images/service-photos/field${index + 1}.webp`,
      alt: `T Triangle project image ${index + 1}`
    }));
    const galleryOpen = ref(false);
    const selectedProjectImage = ref(projectImages[0]);
    useHead({
      title: "Oil and Gas Engineering Projects in Nigeria | T Triangle Limited",
      meta: [{ name: "description", content: "See T Triangle's project work for Nigeria LNG, Shell, ExxonMobil, Seplat and others: valve interlocks, safe isolation without shutdown, FPSO integrity, fabrication and supply." }],
      script: [{
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            ["What kind of projects does T Triangle Limited carry out?", "Valve interlock supply and installation, safe isolation of live plant, asset integrity and engineered access, valve supply and repair, steel fabrication and hot dip galvanising, process and pipeline services, power and instrumentation work, and specialist procurement."],
            ["Which companies has T Triangle worked for?", "Clients include Nigeria LNG, Shell companies in Nigeria, ExxonMobil, NNPC E&P Limited, Seplat Energy, Saipem, Daewoo and Tecnimont, served directly or through their main contractors."],
            ["Has T Triangle worked on NLNG Train 7?", "Yes. T Triangle supplied valve interlock systems and single key locks, surveyed 442 valve topworks, and fabricated and galvanised steel for the Train 7 Project."],
            ["Can T Triangle repair or maintain equipment without a plant shutdown?", "In many cases, yes. At Nigeria LNG a damaged 30 inch flange was isolated with the DBB Saver so that the repair did not need a shutdown."],
            ["Does T Triangle work offshore?", "Yes. Our offshore work includes the Bonga and Usan FPSOs and fabrication and installation support on board offshore support vessels."],
            ["Where does T Triangle operate?", "From Lagos and Port Harcourt in Nigeria, with a branch in Walvis Bay, Namibia, and an affiliate in Luanda, Angola."],
            ["How do I discuss a project with T Triangle?", `Send the scope, the location and your timeline to ${contact.email} or call ${contact.ng.phone}.`]
          ].map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer }
          }))
        })
      }]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_PageHero = _sfc_main$2;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ProjectFeature = _sfc_main$1;
      const _component_CtaBand = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_PageHero, {
        eyebrow: "HOME  >  PROJECTS",
        title: "Selected project work: engineering delivered for Nigeria's energy operators",
        text: "From NLNG Train 7 to the Bonga and Usan FPSOs, T Triangle Limited delivers valve interlocks, safe isolation without shutdown, asset integrity, fabrication and specialist supply for operators and EPC contractors. These are some of the jobs our clients have trusted us with."
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<button type="button" class="btn btn-red mt-8" aria-haspopup="dialog"${_scopeId}>Project Images</button>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: "/projects/all",
              class: "btn btn-ghost mt-8"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`View All Projects`);
                } else {
                  return [
                    createTextVNode("View All Projects")
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
          } else {
            return [
              createVNode("button", {
                type: "button",
                class: "btn btn-red mt-8",
                "aria-haspopup": "dialog",
                onClick: ($event) => galleryOpen.value = true
              }, "Project Images", 8, ["onClick"]),
              createVNode(_component_NuxtLink, {
                to: "/projects/all",
                class: "btn btn-ghost mt-8"
              }, {
                default: withCtx(() => [
                  createTextVNode("View All Projects")
                ]),
                _: 1
              })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<section class="section"><div class="container-x"><h2 class="text-4xl sm:text-5xl">Our track record at a glance</h2><div class="mt-8 grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-5"><div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">26+</strong><p class="mt-2 text-sm">Completed projects</p></div><div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">13+</strong><p class="mt-2 text-sm">Active projects</p></div><div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">12+</strong><p class="mt-2 text-sm">Major clients</p></div><div class="border-b border-slate-200 p-6 sm:border-r lg:border-b-0"><strong class="block font-display text-5xl text-brand-red">98%</strong><p class="mt-2 text-sm">On time delivery</p></div><div class="p-6"><strong class="block font-display text-5xl text-brand-red">Since 2017</strong><p class="mt-2 text-sm">100% Nigerian owned, with offices in Lagos, Port Harcourt, Walvis Bay and Luanda</p></div></div><h2 class="mt-16 text-4xl sm:text-5xl">Who we deliver for</h2><p class="mt-5 max-w-5xl text-lg leading-8 text-slate-700">Our work is carried out for operators, EPC contractors and industrial groups, directly or through their main contractors. They include Nigeria LNG, Shell companies in Nigeria (SPDC, SNEPCo and Shell Nigeria Gas), ExxonMobil, NNPC E&amp;P Limited, Seplat Energy, Saipem, Daewoo, Tecnimont, Dangote Refinery, Egbin Power and Flour Mills of Nigeria.</p></div></section><section class="section bg-brand-mist"><div class="container-x"><h2 class="text-4xl sm:text-5xl">Featured projects</h2><p class="mt-5 max-w-4xl text-lg text-slate-700">Six jobs that show how we work: specialist technology, a trained Nigerian team and delivery inside a live plant or a running project.</p><div class="mt-12 space-y-16"><!--[-->`);
      ssrRenderList(unref(featuredProjects), (project, i) => {
        _push(ssrRenderComponent(_component_ProjectFeature, {
          key: project.title,
          project,
          index: i
        }, null, _parent));
      });
      _push(`<!--]--></div></div></section><section class="section"><div class="container-x"><h2 class="text-4xl sm:text-5xl">More project work</h2><p class="mt-5 text-lg text-slate-700">A wider selection of completed and current jobs, grouped by the kind of work.</p><div class="mt-10 space-y-14"><!--[-->`);
      ssrRenderList(unref(projectGroups), (group) => {
        _push(`<div><h3 class="text-2xl text-brand">${ssrInterpolate(group.title)}</h3><div class="mt-5 overflow-x-auto border-t-2 border-brand"><table class="w-full min-w-[760px] text-left"><thead><tr class="border-b border-slate-300 text-xs uppercase tracking-wider text-brand"><th class="py-4 pr-4">Project</th><th class="py-4 pr-4">Client</th><th class="py-4 pr-4">Year</th><th class="py-4">What we did</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(group.projects, (row) => {
          _push(`<tr class="border-b border-slate-200 align-top"><td class="py-5 pr-4 font-semibold">${ssrInterpolate(row[0])}</td><td class="py-5 pr-4">${ssrInterpolate(row[1])}</td><td class="py-5 pr-4">${ssrInterpolate(row[2])}</td><td class="py-5 text-slate-600">${ssrInterpolate(row[3])}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div></div>`);
      });
      _push(`<!--]--></div></div></section><section class="section bg-brand-dark text-white"><div class="container-x"><h2 class="text-4xl !text-white sm:text-5xl">How we deliver</h2><ul class="mt-8 space-y-4"><!--[-->`);
      ssrRenderList(["Quality control at every stage of the job", "A dedicated project manager and one point of contact for the client", "Real time reporting and open communication", "Lessons learned recorded and carried into the next job", "Certified ISO 9001, ISO 14001 and ISO 45001 management systems"], (item) => {
        _push(`<li class="flex gap-3"><span class="text-brand-red">▲</span><span>${ssrInterpolate(item)}</span></li>`);
      });
      _push(`<!--]--></ul><h2 class="mt-14 text-4xl !text-white sm:text-5xl">Related T Triangle services</h2><p class="mt-5 max-w-5xl text-white/75">Each project above was delivered through one of our service lines.</p></div></section><section class="section"><div class="container-x"><h2 class="text-4xl sm:text-5xl">Frequently asked questions</h2><div class="mt-8 space-y-5"><!--[-->`);
      ssrRenderList([
        ["What kind of projects does T Triangle Limited carry out?", "Valve interlock supply and installation, safe isolation of live plant, asset integrity and engineered access, valve supply and repair, steel fabrication and hot dip galvanising, process and pipeline services, power and instrumentation work, and specialist procurement."],
        ["Which companies has T Triangle worked for?", "Clients include Nigeria LNG, Shell companies in Nigeria, ExxonMobil, NNPC E&P Limited, Seplat Energy, Saipem, Daewoo and Tecnimont, served directly or through their main contractors."],
        ["Has T Triangle worked on NLNG Train 7?", "Yes. T Triangle supplied valve interlock systems and single key locks, surveyed 442 valve topworks, and fabricated and galvanised steel for the Train 7 Project."],
        ["Can T Triangle repair or maintain equipment without a plant shutdown?", "In many cases, yes. At Nigeria LNG a damaged 30 inch flange was isolated with the DBB Saver so that the repair did not need a shutdown."],
        ["Does T Triangle work offshore?", "Yes. Our offshore work includes the Bonga and Usan FPSOs and fabrication and installation support on board offshore support vessels."],
        ["Where does T Triangle operate?", "From Lagos and Port Harcourt in Nigeria, with a branch in Walvis Bay, Namibia, and an affiliate in Luanda, Angola."],
        ["How do I discuss a project with T Triangle?", `Send the scope, the location and your timeline to ${unref(contact).email} or call ${unref(contact).ng.phone}.`]
      ], (faq) => {
        _push(`<article class="border-t border-slate-200 pt-5"><h3 class="font-bold">${ssrInterpolate(faq[0])}</h3><p class="mt-2 text-slate-600">${ssrInterpolate(faq[1])}</p></article>`);
      });
      _push(`<!--]--></div></div></section>`);
      _push(ssrRenderComponent(_component_CtaBand, null, null, _parent));
      if (galleryOpen.value) {
        _push(`<div class="fixed inset-0 z-[100] flex items-center justify-center bg-brand-dark/95 p-4 sm:p-8" role="dialog" aria-modal="true" aria-label="Project images"><div class="relative max-h-[92vh] w-full max-w-6xl overflow-y-auto bg-white p-4 shadow-2xl sm:p-6"><button type="button" class="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-brand-dark text-2xl text-white" aria-label="Close project images"> × </button><h2 class="pr-14 font-display text-3xl text-brand sm:text-4xl">Project Images</h2><div class="mt-5 overflow-hidden bg-brand-dark"><img${ssrRenderAttr("src", selectedProjectImage.value.src)}${ssrRenderAttr("alt", selectedProjectImage.value.alt)} class="max-h-[58vh] w-full object-contain"></div><div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5"><!--[-->`);
        ssrRenderList(unref(projectImages), (image) => {
          _push(`<button type="button" class="${ssrRenderClass([selectedProjectImage.value.src === image.src ? "border-brand-red" : "border-transparent hover:border-brand", "overflow-hidden border-2 bg-brand-dark transition"])}"${ssrRenderAttr("aria-label", `View ${image.alt}`)}><img${ssrRenderAttr("src", image.src)}${ssrRenderAttr("alt", image.alt)} loading="lazy" class="aspect-[4/3] w-full object-cover"></button>`);
        });
        _push(`<!--]--></div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=index-C0gbHHls.js.map
