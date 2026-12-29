import { d as useRoute, c as contact, _ as __nuxt_component_1, j as __nuxt_component_0, k as nav, s as services, a as _export_sfc, l as __nuxt_component_1$1 } from "../server.mjs";
import { _ as _sfc_main$2 } from "./AppImage-CHurOmBK.js";
import { defineComponent, ref, watch, computed, mergeProps, unref, withCtx, createVNode, createTextVNode, toDisplayString, useSSRContext } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderComponent, ssrRenderList, ssrRenderStyle, ssrRenderSlot } from "vue/server-renderer";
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
  __name: "AppHeader",
  __ssrInlineRender: true,
  setup(__props) {
    const scrolled = ref(false), open = ref(false), progress = ref(0);
    const route = useRoute();
    watch(() => route.fullPath, () => open.value = false);
    watch(open, (v) => false);
    const solid = computed(() => scrolled.value || open.value);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1;
      const _component_Logo = __nuxt_component_0;
      const _component_AppImage = _sfc_main$2;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: ["fixed inset-x-0 top-0 z-50 transition duration-300", unref(solid) ? "bg-white text-brand-dark shadow-lg" : "text-white"]
      }, _attrs))}><div class="${ssrRenderClass(["hidden overflow-hidden bg-brand-dark text-xs text-white/80 transition-all duration-300 lg:block", unref(scrolled) ? "max-h-0" : "max-h-10"])}"><div class="container-x flex h-10 items-center justify-between"><span>Lagos, Nigeria · Walvis Bay, Namibia</span><span class="flex gap-6"><a${ssrRenderAttr("href", `tel:${("contact" in _ctx ? _ctx.contact : unref(contact)).ng.phone.replace(/\s/g, "")}`)} class="hover:text-white">${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).ng.phone)}</a><a${ssrRenderAttr("href", `mailto:${("contact" in _ctx ? _ctx.contact : unref(contact)).email}`)} class="hover:text-white">${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).email)}</a></span></div></div><div class="container-x flex h-20 items-center justify-between">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        "aria-label": "T Triangle Limited home"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Logo, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Logo)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="hidden items-center gap-7 text-[13px] font-semibold uppercase tracking-wider xl:flex"><!--[-->`);
      ssrRenderList("nav" in _ctx ? _ctx.nav : unref(nav), (n) => {
        _push(`<!--[-->`);
        if (n.children) {
          _push(`<div class="group relative">`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: n.to,
            class: "block py-7 transition hover:text-brand-red"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(n.label)} <span class="text-[9px]"${_scopeId}>▼</span>`);
              } else {
                return [
                  createTextVNode(toDisplayString(n.label) + " ", 1),
                  createVNode("span", { class: "text-[9px]" }, "▼")
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`<div class="invisible absolute -left-20 top-full w-[40rem] translate-y-2 border-t-4 border-brand-red bg-white p-4 normal-case tracking-normal text-brand-dark opacity-0 shadow-2xl transition duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"><div class="grid grid-cols-2 gap-1"><!--[-->`);
          ssrRenderList("services" in _ctx ? _ctx.services : unref(services), (s, i) => {
            _push(ssrRenderComponent(_component_NuxtLink, {
              key: s.slug,
              to: `/services/${s.slug}`,
              class: "flex min-w-0 items-center gap-3 p-3 text-[13px] font-medium transition hover:bg-brand-mist hover:text-brand-red"
            }, {
              default: withCtx((_, _push2, _parent2, _scopeId) => {
                if (_push2) {
                  _push2(ssrRenderComponent(_component_AppImage, {
                    class: "aspect-[4/3] h-12 w-16 shrink-0",
                    src: s.image,
                    alt: s.name
                  }, null, _parent2, _scopeId));
                  _push2(`<span class="shrink-0 font-display text-lg font-bold text-brand-red"${_scopeId}>0${ssrInterpolate(i + 1)}</span><span class="min-w-0"${_scopeId}>${ssrInterpolate(s.name.split(" (")[0])}</span>`);
                } else {
                  return [
                    createVNode(_component_AppImage, {
                      class: "aspect-[4/3] h-12 w-16 shrink-0",
                      src: s.image,
                      alt: s.name
                    }, null, 8, ["src", "alt"]),
                    createVNode("span", { class: "shrink-0 font-display text-lg font-bold text-brand-red" }, "0" + toDisplayString(i + 1), 1),
                    createVNode("span", { class: "min-w-0" }, toDisplayString(s.name.split(" (")[0]), 1)
                  ];
                }
              }),
              _: 2
            }, _parent));
          });
          _push(`<!--]--></div></div></div>`);
        } else {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: n.to,
            class: "relative py-2 transition hover:text-brand-red",
            "active-class": "!text-brand-red"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(n.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(n.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        }
        _push(`<!--]-->`);
      });
      _push(`<!--]-->`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/contact",
        class: "btn btn-red !py-3"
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
      _push(`</nav><button class="xl:hidden" aria-label="Menu"><svg class="h-8 w-8" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">`);
      if (!unref(open)) {
        _push(`<path d="M4 7h16M4 12h16M4 17h16"></path>`);
      } else {
        _push(`<path d="M6 6l12 12M18 6L6 18"></path>`);
      }
      _push(`</svg></button></div><div class="absolute inset-x-0 bottom-0 h-[3px] bg-brand-red" style="${ssrRenderStyle({ width: unref(progress) + "%" })}"></div>`);
      if (unref(open)) {
        _push(`<div class="fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-brand-dark px-6 pb-10 pt-4 text-white xl:hidden"><!--[-->`);
        ssrRenderList("nav" in _ctx ? _ctx.nav : unref(nav), (n) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: n.to,
            to: n.to,
            class: "block border-b border-white/10 py-4 font-display text-2xl uppercase"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(n.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(n.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--><p class="mt-5 text-xs font-semibold uppercase tracking-[.2em] text-white/45">Our Services</p><div class="mt-3 grid grid-cols-1 gap-2 text-sm text-white/80 sm:grid-cols-2"><!--[-->`);
        ssrRenderList("services" in _ctx ? _ctx.services : unref(services), (s) => {
          _push(ssrRenderComponent(_component_NuxtLink, {
            key: s.slug,
            to: `/services/${s.slug}`,
            class: "flex min-w-0 items-center gap-3 border border-white/10 p-2 transition hover:bg-white/5"
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(ssrRenderComponent(_component_AppImage, {
                  class: "aspect-[4/3] h-12 w-16 shrink-0",
                  src: s.image,
                  alt: s.name
                }, null, _parent2, _scopeId));
                _push2(`<span class="min-w-0"${_scopeId}>${ssrInterpolate(s.name.split(" (")[0])}</span>`);
              } else {
                return [
                  createVNode(_component_AppImage, {
                    class: "aspect-[4/3] h-12 w-16 shrink-0",
                    src: s.image,
                    alt: s.name
                  }, null, 8, ["src", "alt"]),
                  createVNode("span", { class: "min-w-0" }, toDisplayString(s.name.split(" (")[0]), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/contact",
          class: "btn btn-red mt-8 w-full"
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
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppHeader.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_AppHeader = _sfc_main$1;
  const _component_AppFooter = __nuxt_component_1$1;
  _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen flex-col" }, _attrs))}>`);
  _push(ssrRenderComponent(_component_AppHeader, null, null, _parent));
  _push(`<main id="main-content" class="flex-1" tabindex="-1">`);
  ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
  _push(`</main>`);
  _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
  _push(`</div>`);
}
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const _default = /* @__PURE__ */ _export_sfc(_sfc_main, [["ssrRender", _sfc_ssrRender]]);
export {
  _default as default
};
//# sourceMappingURL=default-8KNsra9f.js.map
