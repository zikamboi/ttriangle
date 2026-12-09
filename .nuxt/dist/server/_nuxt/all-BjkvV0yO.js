import { _ as _sfc_main$1 } from "./PageHero-50EXF4Hu.js";
import { _ as __nuxt_component_3 } from "./CtaBand-BxXb1cJt.js";
import { defineComponent, unref, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrInterpolate } from "vue/server-renderer";
import { b as projectGroups } from "./site-Bx2Pdxyt.js";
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
import "./nuxt-link-GS68twfD.js";
import "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/@unhead/vue/dist/index.mjs";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "all",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "More Projects | T Triangle Limited" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_PageHero = _sfc_main$1;
      const _component_CtaBand = __nuxt_component_3;
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_PageHero, {
        eyebrow: "Project Portfolio",
        title: "More project work",
        text: "A wider selection of completed and current jobs, grouped by the kind of work."
      }, null, _parent));
      _push(`<section class="section"><div class="container-x space-y-14"><!--[-->`);
      ssrRenderList(unref(projectGroups), (group) => {
        _push(`<div><h2 class="text-3xl text-brand">${ssrInterpolate(group.title)}</h2><div class="mt-5 overflow-x-auto border-t-2 border-brand"><table class="w-full min-w-[760px] text-left"><thead><tr class="border-b border-slate-300 text-xs uppercase tracking-wider text-brand"><th class="py-4 pr-4">Project</th><th class="py-4 pr-4">Client</th><th class="py-4 pr-4">Year</th><th class="py-4">What we did</th></tr></thead><tbody><!--[-->`);
        ssrRenderList(group.projects, (row) => {
          _push(`<tr class="border-b border-slate-200 align-top"><td class="py-5 pr-4 font-semibold">${ssrInterpolate(row[0])}</td><td class="py-5 pr-4">${ssrInterpolate(row[1])}</td><td class="py-5 pr-4">${ssrInterpolate(row[2])}</td><td class="py-5 text-slate-600">${ssrInterpolate(row[3])}</td></tr>`);
        });
        _push(`<!--]--></tbody></table></div></div>`);
      });
      _push(`<!--]--></div></section>`);
      _push(ssrRenderComponent(_component_CtaBand, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/all.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=all-BjkvV0yO.js.map
