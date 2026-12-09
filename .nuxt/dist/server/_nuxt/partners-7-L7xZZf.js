import { _ as _sfc_main$1 } from "./PageHero-50EXF4Hu.js";
import { _ as __nuxt_component_0 } from "./nuxt-link-GS68twfD.js";
import { _ as __nuxt_component_3 } from "./CtaBand-BIgvDhwd.js";
import { a as additionalPartnerLogos } from "./site-CwlwEVqn.js";
import { defineComponent, resolveDirective, unref, mergeProps, withCtx, createTextVNode, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrGetDirectiveProps, ssrRenderAttr } from "vue/server-renderer";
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
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "partners",
  __ssrInlineRender: true,
  setup(__props) {
    useHead({ title: "More OEM & Technology Partners | T Triangle Limited" });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_PageHero = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      const _component_CtaBand = __nuxt_component_3;
      const _directive_reveal = resolveDirective("reveal");
      _push(`<div${ssrRenderAttrs(_attrs)}>`);
      _push(ssrRenderComponent(_component_PageHero, {
        eyebrow: "Our Partner Network",
        title: "More OEM & technology partners.",
        text: "Explore additional technology partners in our network. Visit our specialised OEM services page to view the six featured OEM profiles."
      }, null, _parent));
      _push(`<section class="section"><div class="container-x"><div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5"><!--[-->`);
      ssrRenderList("additionalPartnerLogos" in _ctx ? _ctx.additionalPartnerLogos : unref(additionalPartnerLogos), (partner, i) => {
        _push(`<div${ssrRenderAttrs(mergeProps({
          key: partner.image,
          class: "grid aspect-[4/3] place-items-center border border-slate-200 bg-white p-5 transition hover:border-brand hover:shadow-lg sm:p-7"
        }, ssrGetDirectiveProps(_ctx, _directive_reveal, i % 5 * 50)))}><img${ssrRenderAttr("src", partner.image)}${ssrRenderAttr("alt", partner.alt)} loading="lazy" class="max-h-full max-w-full object-contain"></div>`);
      });
      _push(`<!--]--></div><div class="mt-12 text-center"><p class="font-display text-2xl font-semibold uppercase text-brand">And many more.</p>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/oem",
        class: "btn btn-outline mt-6"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Explore Specialised OEM Services`);
          } else {
            return [
              createTextVNode("Explore Specialised OEM Services")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div></section>`);
      _push(ssrRenderComponent(_component_CtaBand, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/partners.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=partners-7-L7xZZf.js.map
