import { shallowReactive, reactive, effectScope, getCurrentScope, hasInjectionContext, getCurrentInstance, inject, toRef, shallowRef, isReadonly, isRef, isShallow, isReactive, toRaw, defineAsyncComponent, defineComponent, computed, unref, h, Suspense, nextTick, mergeProps, provide, ref, isVNode, createCommentVNode, Fragment, createElementBlock, cloneVNode, watch, useSSRContext, withCtx, createVNode, resolveComponent, createTextVNode, toDisplayString, onErrorCaptured, onServerPrefetch, resolveDynamicComponent, createApp } from "vue";
import { $fetch } from "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ofetch/dist/node.mjs";
import { baseURL, publicAssetsURL } from "#internal/nuxt/paths";
import { createHooks } from "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/hookable/dist/index.mjs";
import { getContext, executeAsync } from "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/unctx/dist/index.mjs";
import { sanitizeStatusCode, createError as createError$1 } from "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/h3/dist/index.mjs";
import { START_LOCATION, createMemoryHistory, createRouter, useRoute as useRoute$1, RouterView } from "vue-router";
import { defu } from "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/defu/dist/defu.mjs";
import { hasProtocol, isScriptProtocol, joinURL, parseURL, encodePath, decodePath, withQuery, parseQuery, withTrailingSlash, withoutTrailingSlash } from "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/ufo/dist/index.mjs";
import { ssrRenderComponent, ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderSuspense, ssrRenderVNode } from "vue/server-renderer";
import { useHead as useHead$1, useSeoMeta as useSeoMeta$1, headSymbol } from "C:/Users/USER/Downloads/General Triangle/tt3/ttriangle-website/ttriangle/node_modules/@unhead/vue/dist/index.mjs";
if (!globalThis.$fetch) {
  globalThis.$fetch = $fetch.create({
    baseURL: baseURL()
  });
}
if (!("global" in globalThis)) {
  globalThis.global = globalThis;
}
const appLayoutTransition = false;
const nuxtLinkDefaults = { "componentName": "NuxtLink" };
const appId = "nuxt-app";
function getNuxtAppCtx(id = appId) {
  return getContext(id, {
    asyncContext: false
  });
}
const NuxtPluginIndicator = "__nuxt_plugin";
function createNuxtApp(options) {
  let hydratingCount = 0;
  const nuxtApp = {
    _id: options.id || appId || "nuxt-app",
    _scope: effectScope(),
    provide: void 0,
    globalName: "nuxt",
    versions: {
      get nuxt() {
        return "3.21.11";
      },
      get vue() {
        return nuxtApp.vueApp.version;
      }
    },
    payload: shallowReactive({
      ...options.ssrContext?.payload || {},
      data: shallowReactive({}),
      state: reactive({}),
      once: /* @__PURE__ */ new Set(),
      _errors: shallowReactive({})
    }),
    static: {
      data: {}
    },
    runWithContext(fn) {
      if (nuxtApp._scope.active && !getCurrentScope()) {
        return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
      }
      return callWithNuxt(nuxtApp, fn);
    },
    isHydrating: false,
    deferHydration() {
      if (!nuxtApp.isHydrating) {
        return () => {
        };
      }
      hydratingCount++;
      let called = false;
      return () => {
        if (called) {
          return;
        }
        called = true;
        hydratingCount--;
        if (hydratingCount === 0) {
          nuxtApp.isHydrating = false;
          return nuxtApp.callHook("app:suspense:resolve");
        }
      };
    },
    _asyncDataPromises: {},
    _asyncData: shallowReactive({}),
    _payloadRevivers: {},
    ...options
  };
  {
    nuxtApp.payload.serverRendered = true;
  }
  if (nuxtApp.ssrContext) {
    nuxtApp.payload.path = nuxtApp.ssrContext.url;
    nuxtApp.ssrContext.nuxt = nuxtApp;
    nuxtApp.ssrContext.payload = nuxtApp.payload;
    nuxtApp.ssrContext.config = {
      public: nuxtApp.ssrContext.runtimeConfig.public,
      app: nuxtApp.ssrContext.runtimeConfig.app
    };
  }
  nuxtApp.hooks = createHooks();
  nuxtApp.hook = nuxtApp.hooks.hook;
  {
    const contextCaller = async function(hooks, args) {
      for (const hook of hooks) {
        await nuxtApp.runWithContext(() => hook(...args));
      }
    };
    nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, ...args);
  }
  nuxtApp.callHook = nuxtApp.hooks.callHook;
  nuxtApp.provide = (name, value) => {
    const $name = "$" + name;
    defineGetter(nuxtApp, $name, value);
    defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
  };
  defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
  defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
  const runtimeConfig = options.ssrContext.runtimeConfig;
  nuxtApp.provide("config", runtimeConfig);
  return nuxtApp;
}
function registerPluginHooks(nuxtApp, plugin2) {
  if (plugin2.hooks) {
    nuxtApp.hooks.addHooks(plugin2.hooks);
  }
}
async function applyPlugin(nuxtApp, plugin2) {
  if (typeof plugin2 === "function") {
    const { provide: provide2 } = await nuxtApp.runWithContext(() => plugin2(nuxtApp)) || {};
    if (provide2 && typeof provide2 === "object") {
      for (const key in provide2) {
        nuxtApp.provide(key, provide2[key]);
      }
    }
  }
}
async function applyPlugins(nuxtApp, plugins2) {
  const resolvedPlugins = /* @__PURE__ */ new Set();
  const unresolvedPlugins = [];
  const parallels = [];
  let error = void 0;
  let promiseDepth = 0;
  async function executePlugin(plugin2) {
    const unresolvedPluginsForThisPlugin = plugin2.dependsOn?.filter((name) => plugins2.some((p) => p._name === name) && !resolvedPlugins.has(name)) ?? [];
    if (unresolvedPluginsForThisPlugin.length > 0) {
      unresolvedPlugins.push([new Set(unresolvedPluginsForThisPlugin), plugin2]);
    } else {
      const promise = applyPlugin(nuxtApp, plugin2).then(async () => {
        if (plugin2._name) {
          resolvedPlugins.add(plugin2._name);
          await Promise.all(unresolvedPlugins.map(async ([dependsOn, unexecutedPlugin]) => {
            if (dependsOn.has(plugin2._name)) {
              dependsOn.delete(plugin2._name);
              if (dependsOn.size === 0) {
                promiseDepth++;
                await executePlugin(unexecutedPlugin);
              }
            }
          }));
        }
      }).catch((e) => {
        if (!plugin2.parallel && !nuxtApp.payload.error) {
          throw e;
        }
        error ||= e;
      });
      if (plugin2.parallel) {
        parallels.push(promise);
      } else {
        await promise;
      }
    }
  }
  for (const plugin2 of plugins2) {
    if (nuxtApp.ssrContext?.islandContext && plugin2.env?.islands === false) {
      continue;
    }
    registerPluginHooks(nuxtApp, plugin2);
  }
  for (const plugin2 of plugins2) {
    if (nuxtApp.ssrContext?.islandContext && plugin2.env?.islands === false) {
      continue;
    }
    await executePlugin(plugin2);
  }
  await Promise.all(parallels);
  if (promiseDepth) {
    for (let i = 0; i < promiseDepth; i++) {
      await Promise.all(parallels);
    }
  }
  if (error) {
    throw nuxtApp.payload.error || error;
  }
}
// @__NO_SIDE_EFFECTS__
function defineNuxtPlugin(plugin2) {
  if (typeof plugin2 === "function") {
    return plugin2;
  }
  const _name = plugin2._name || plugin2.name;
  delete plugin2.name;
  return Object.assign(plugin2.setup || (() => {
  }), plugin2, { [NuxtPluginIndicator]: true, _name });
}
function callWithNuxt(nuxt, setup, args) {
  const fn = () => setup();
  const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
  {
    return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
  }
}
function tryUseNuxtApp(id) {
  let nuxtAppInstance;
  if (hasInjectionContext()) {
    nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
  }
  nuxtAppInstance ||= getNuxtAppCtx(id).tryUse();
  return nuxtAppInstance || null;
}
function useNuxtApp(id) {
  const nuxtAppInstance = tryUseNuxtApp(id);
  if (!nuxtAppInstance) {
    {
      throw new Error("[nuxt] instance unavailable");
    }
  }
  return nuxtAppInstance;
}
// @__NO_SIDE_EFFECTS__
function useRuntimeConfig(_event) {
  return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
  Object.defineProperty(obj, key, { get: () => val });
}
const LayoutMetaSymbol = /* @__PURE__ */ Symbol("layout-meta");
const PageRouteSymbol = /* @__PURE__ */ Symbol("route");
import.meta.url.replace(/\/app\/.*$/, "/");
const useRouter = () => {
  return useNuxtApp()?.$router;
};
function isScopeWithinInstance(instance) {
  const instanceScope = instance.scope;
  let scope = getCurrentScope();
  while (scope) {
    if (scope === instanceScope) {
      return true;
    }
    scope = scope.parent;
  }
  return false;
}
const useRoute = () => {
  if (hasInjectionContext()) {
    const instance = getCurrentInstance();
    if (!instance || isScopeWithinInstance(instance)) {
      return inject(PageRouteSymbol, useNuxtApp()._route);
    }
  }
  return useNuxtApp()._route;
};
// @__NO_SIDE_EFFECTS__
function defineNuxtRouteMiddleware(middleware) {
  return middleware;
}
const isProcessingMiddleware = () => {
  try {
    if (useNuxtApp()._processingMiddleware) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
};
const HTML_ATTR_UNSAFE_RE = /[&"'<>]/g;
const HTML_ATTR_ENCODE_MAP = {
  "&": "%26",
  '"': "%22",
  "'": "%27",
  "<": "%3C",
  ">": "%3E"
};
function encodeForHtmlAttr(value) {
  return value.replace(HTML_ATTR_UNSAFE_RE, (c) => HTML_ATTR_ENCODE_MAP[c]);
}
const navigateTo = (to, options) => {
  to ||= "/";
  const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
  const isExternalHost = hasProtocol(toPath, { acceptRelative: true });
  const isExternal = options?.external || isExternalHost;
  if (isExternal) {
    if (!options?.external) {
      throw new Error("Navigating to an external URL is not allowed by default. Use `navigateTo(url, { external: true })`.");
    }
    const { protocol } = new URL(toPath, "http://localhost");
    if (protocol && isScriptProtocol(protocol)) {
      throw new Error(`Cannot navigate to a URL with '${protocol}' protocol.`);
    }
  }
  const inMiddleware = isProcessingMiddleware();
  const router = useRouter();
  const nuxtApp = useNuxtApp();
  {
    if (nuxtApp.ssrContext) {
      const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
      const location2 = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
      const redirect = async function(response) {
        await nuxtApp.callHook("app:redirected");
        const encodedHeader = encodeURL(location2, isExternalHost);
        const encodedLoc = encodeForHtmlAttr(encodedHeader);
        nuxtApp.ssrContext["~renderResponse"] = {
          statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
          body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
          headers: { location: encodedHeader }
        };
        return response;
      };
      if (!isExternal && inMiddleware) {
        router.afterEach((final) => final.fullPath === fullPath ? redirect(false) : void 0);
        return to;
      }
      return redirect(!inMiddleware ? void 0 : (
        /* abort route navigation */
        false
      ));
    }
  }
  if (isExternal) {
    nuxtApp._scope.stop();
    if (options?.replace) {
      (void 0).replace(toPath);
    } else {
      (void 0).href = toPath;
    }
    if (inMiddleware) {
      if (!nuxtApp.isHydrating) {
        return false;
      }
      return new Promise(() => {
      });
    }
    return Promise.resolve();
  }
  const encodedTo = typeof to === "string" ? encodeRoutePath(to) : to;
  return options?.replace ? router.replace(encodedTo) : router.push(encodedTo);
};
function resolveRouteObject(to) {
  return withQuery(to.path || "", to.query || {}) + (to.hash || "");
}
function encodeURL(location2, isExternalHost = false) {
  const url = new URL(location2, "http://localhost");
  if (!isExternalHost) {
    const pathname = url.pathname.replace(/^\/{2,}/, "/");
    return pathname + url.search + url.hash;
  }
  if (location2.startsWith("//")) {
    return url.toString().replace(url.protocol, "");
  }
  return url.toString();
}
function encodeRoutePath(url) {
  const parsed = parseURL(url);
  return encodePath(decodePath(parsed.pathname)) + parsed.search + parsed.hash;
}
const NUXT_ERROR_SIGNATURE = "__nuxt_error";
const useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
const showError = (error) => {
  const nuxtError = createError(error);
  try {
    const error2 = /* @__PURE__ */ useError();
    if (false) ;
    error2.value ||= nuxtError;
  } catch {
    throw nuxtError;
  }
  return nuxtError;
};
const isNuxtError = (error) => !!error && typeof error === "object" && NUXT_ERROR_SIGNATURE in error;
const createError = (error) => {
  if (typeof error !== "string" && error.statusText) {
    error.message ??= error.statusText;
  }
  const nuxtError = createError$1(error);
  Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
    value: true,
    configurable: false,
    writable: false
  });
  Object.defineProperty(nuxtError, "status", {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    get: () => nuxtError.statusCode,
    configurable: true
  });
  Object.defineProperty(nuxtError, "statusText", {
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    get: () => nuxtError.statusMessage,
    configurable: true
  });
  return nuxtError;
};
function freezeHead(head) {
  const realPush = head.push;
  head.push = () => ({ dispose: () => {
  }, patch: () => {
  }, _poll: () => {
  } });
  return () => {
    head.push = realPush;
  };
}
const unhead_k2P3m_ZDyjlr2mMYnoDPwavjsDN8hBlk9cFai0bbopU = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:head",
  enforce: "pre",
  setup(nuxtApp) {
    const head = nuxtApp.ssrContext.head;
    if (nuxtApp.ssrContext.islandContext) {
      const unfreeze = freezeHead(head);
      nuxtApp.hooks.hookOnce("app:created", unfreeze);
    }
    nuxtApp.vueApp.use(head);
  }
});
const ROUTE_KEY_PARENTHESES_RE$1 = /(:\w+)\([^)]+\)/g;
const ROUTE_KEY_SYMBOLS_RE$1 = /(:\w+)[?+*]/g;
const ROUTE_KEY_NORMAL_RE$1 = /:\w+/g;
const interpolatePath = (route, match) => {
  return match.path.replace(ROUTE_KEY_PARENTHESES_RE$1, "$1").replace(ROUTE_KEY_SYMBOLS_RE$1, "$1").replace(ROUTE_KEY_NORMAL_RE$1, (r) => route.params[r.slice(1)]?.toString() || "");
};
const generateRouteKey$1 = (routeProps, override) => {
  const matchedRoute = routeProps.route.matched.find((m) => m.components?.default === routeProps.Component.type);
  const source = matchedRoute?.meta.key ?? (matchedRoute && interpolatePath(routeProps.route, matchedRoute));
  return typeof source === "function" ? source(routeProps.route) : source;
};
function toArray$1(value) {
  return Array.isArray(value) ? value : [value];
}
const _wrapInTransition = (props, children) => {
  return { default: () => children.default?.() };
};
const ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
const ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
const ROUTE_KEY_NORMAL_RE = /:\w+/g;
function generateRouteKey(route) {
  const source = route?.meta.key ?? route.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
  return typeof source === "function" ? source(route) : source;
}
function isChangingPage(to, from) {
  if (to === from || from === START_LOCATION) {
    return false;
  }
  if (generateRouteKey(to) !== generateRouteKey(from)) {
    return true;
  }
  const areComponentsSame = to.matched.every(
    (comp, index) => comp.components && comp.components.default === from.matched[index]?.components?.default
  );
  if (areComponentsSame) {
    return false;
  }
  return true;
}
const VALID_TAG_RE = /^[a-z][a-z0-9-]*$/i;
function sanitizeTag(tag, fallback) {
  return tag && VALID_TAG_RE.test(tag) ? tag : fallback;
}
function toArray(value) {
  return Array.isArray(value) ? value : [value];
}
function _mergeTransitionProps(routeProps) {
  const _props = [];
  for (const prop of routeProps) {
    if (!prop) {
      continue;
    }
    _props.push({
      ...prop,
      onAfterLeave: prop.onAfterLeave ? toArray(prop.onAfterLeave) : void 0,
      onBeforeLeave: prop.onBeforeLeave ? toArray(prop.onBeforeLeave) : void 0
    });
  }
  return defu(..._props);
}
const routerOptions0 = {
  scrollBehavior(to, from, savedPosition) {
    const nuxtApp = useNuxtApp();
    const router = useRouter();
    const hashScrollBehaviour = router.options?.scrollBehaviorType ?? "auto";
    if (to.path.replace(/\/$/, "") === from.path.replace(/\/$/, "")) {
      if (from.hash && !to.hash) {
        return { left: 0, top: 0 };
      }
      if (to.hash) {
        return { el: to.hash, top: _getHashElementScrollMarginTop(to.hash), behavior: hashScrollBehaviour };
      }
      return false;
    }
    const routeAllowsScrollToTop = typeof to.meta.scrollToTop === "function" ? to.meta.scrollToTop(to, from) : to.meta.scrollToTop;
    if (routeAllowsScrollToTop === false) {
      return false;
    }
    if (from === START_LOCATION) {
      return _calculatePosition(to, from, savedPosition, hashScrollBehaviour);
    }
    return new Promise((resolve) => {
      const doScroll = () => {
        requestAnimationFrame(() => {
          if (router.currentRoute.value.fullPath !== to.fullPath) {
            resolve(false);
            return;
          }
          resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour));
        });
      };
      nuxtApp.hooks.hookOnce("page:loading:end", () => {
        const transitionPromise = nuxtApp["~transitionPromise"];
        if (transitionPromise) {
          transitionPromise.then(doScroll);
        } else {
          doScroll();
        }
      });
    });
  }
};
function _getHashElementScrollMarginTop(selector) {
  try {
    const elem = (void 0).querySelector(selector);
    if (elem) {
      return (Number.parseFloat(getComputedStyle(elem).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle((void 0).documentElement).scrollPaddingTop) || 0);
    }
  } catch {
  }
  return 0;
}
function _calculatePosition(to, from, savedPosition, defaultHashScrollBehaviour) {
  if (savedPosition) {
    return savedPosition;
  }
  if (to.hash) {
    return {
      el: to.hash,
      top: _getHashElementScrollMarginTop(to.hash),
      behavior: isChangingPage(to, from) ? defaultHashScrollBehaviour : "instant"
    };
  }
  return {
    left: 0,
    top: 0
  };
}
const configRouterOptions = {
  hashMode: false,
  scrollBehaviorType: "auto"
};
const routerOptions = {
  ...configRouterOptions,
  ...routerOptions0
};
const sensitiveMatcher = (m, p) => {
  return [];
};
const foldedMatcher = sensitiveMatcher;
const decodeRoutePath = function decodeRoutePath2(path) {
  if (!path.includes("%")) return path;
  const queryIndex = path.indexOf("?");
  const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
  try {
    return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
  } catch {
    return path;
  }
};
const normalizePath = (path, fold) => {
  if (typeof path !== "string") {
    return path;
  }
  const decoded = decodeRoutePath(path);
  return fold ? decoded.toLowerCase() : decoded;
};
const _routeRulesMatcher = (path) => routerOptions.sensitive ? defu({}, ...sensitiveMatcher("", normalizePath(path, false)).map((r) => r.data).reverse()) : defu({}, ...foldedMatcher("", normalizePath(path, true)).map((r) => r.data).reverse());
const routeRulesMatcher$1 = _routeRulesMatcher;
function getRouteRules(arg) {
  const path = typeof arg === "string" ? arg : arg.path;
  try {
    return routeRulesMatcher$1(path);
  } catch (e) {
    console.error("[nuxt] Error matching route rules.", e);
    return {};
  }
}
const __nuxt_page_meta$1 = { layout: "landing" };
const __nuxt_page_meta = { layout: "landing" };
const _routes = [
  {
    name: "about",
    path: "/about",
    component: () => import("./_nuxt/about-DqzK1twg.js")
  },
  {
    name: "index",
    path: "/",
    component: () => import("./_nuxt/index-CU5hVw7y.js")
  },
  {
    name: "contact",
    path: "/contact",
    component: () => import("./_nuxt/contact-BRfiicHr.js")
  },
  {
    name: "privacy",
    path: "/privacy",
    component: () => import("./_nuxt/privacy-CahN8JLF.js")
  },
  {
    name: "lp-quote",
    path: "/lp/quote",
    meta: __nuxt_page_meta$1 || {},
    component: () => import("./_nuxt/quote-B0FT0DRb.js")
  },
  {
    name: "oem-dkme",
    path: "/oem/dkme",
    component: () => import("./_nuxt/dkme-M_dbLjVD.js")
  },
  {
    name: "partners",
    path: "/partners",
    component: () => import("./_nuxt/partners-D56_5e_r.js")
  },
  {
    name: "lp-slug",
    path: "/lp/:slug()",
    meta: __nuxt_page_meta || {},
    component: () => import("./_nuxt/_slug_-DdfuJOzD.js")
  },
  {
    name: "oem",
    path: "/oem",
    component: () => import("./_nuxt/index-D9J7mRQT.js")
  },
  {
    name: "oem-modec",
    path: "/oem/modec",
    component: () => import("./_nuxt/modec-CkorLk_h.js")
  },
  {
    name: "thank-you",
    path: "/thank-you",
    component: () => import("./_nuxt/thank-you-Ceku8Zsd.js")
  },
  {
    name: "oem-slug",
    path: "/oem/:slug()",
    component: () => import("./_nuxt/_slug_-IdTNLvGu.js")
  },
  {
    name: "oem-izomax",
    path: "/oem/izomax",
    component: () => import("./_nuxt/izomax-XjqUwgX7.js")
  },
  {
    name: "oem-alcatraz",
    path: "/oem/alcatraz",
    component: () => import("./_nuxt/alcatraz-C-vv6tcm.js")
  },
  {
    name: "oem-ovolifts",
    path: "/oem/ovolifts",
    component: () => import("./_nuxt/ovolifts-CXD_gz_I.js")
  },
  {
    name: "projects-all",
    path: "/projects/all",
    component: () => import("./_nuxt/all-DNtkrcks.js")
  },
  {
    name: "insights",
    path: "/insights",
    component: () => import("./_nuxt/index-BBrKQcF3.js")
  },
  {
    name: "oem-valvetight",
    path: "/oem/valvetight",
    component: () => import("./_nuxt/valvetight-C8aToTda.js")
  },
  {
    name: "projects",
    path: "/projects",
    component: () => import("./_nuxt/index-CC0un0VN.js")
  },
  {
    name: "services",
    path: "/services",
    component: () => import("./_nuxt/index-DO_xoATp.js")
  },
  {
    name: "insights-slug",
    path: "/insights/:slug()",
    component: () => import("./_nuxt/_slug_-C-fwynDL.js")
  },
  {
    name: "oem-valvetights",
    path: "/oem/valvetights",
    component: () => import("./_nuxt/valvetights-f5UhnLQD.js")
  },
  {
    name: "services-slug",
    path: "/services/:slug()",
    component: () => import("./_nuxt/_slug_-CXs88axc.js")
  }
];
const validate = /* @__PURE__ */ defineNuxtRouteMiddleware(async (to) => {
  let __temp, __restore;
  if (!to.meta?.validate) {
    return;
  }
  const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
  if (result === true) {
    return;
  }
  const error = createError({
    fatal: false,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    status: result && (result.status || result.statusCode) || 404,
    // eslint-disable-next-line @typescript-eslint/no-deprecated
    statusText: result && (result.statusText || result.statusMessage) || `Page Not Found: ${to.fullPath}`,
    data: {
      path: to.fullPath
    }
  });
  return error;
});
const manifest_45route_45rule = /* @__PURE__ */ defineNuxtRouteMiddleware((to) => {
  {
    return;
  }
});
const globalMiddleware = [
  validate,
  manifest_45route_45rule
];
const namedMiddleware = {};
Object.assign(/* @__PURE__ */ Object.create(null), {});
const pageIslandRoutes = Object.assign(/* @__PURE__ */ Object.create(null), {});
const plugin = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:router",
  enforce: "pre",
  async setup(nuxtApp) {
    let __temp, __restore;
    let routerBase = (/* @__PURE__ */ useRuntimeConfig()).app.baseURL;
    const history = routerOptions.history?.(routerBase) ?? createMemoryHistory(routerBase);
    const routes = routerOptions.routes ? ([__temp, __restore] = executeAsync(() => routerOptions.routes(_routes)), __temp = await __temp, __restore(), __temp) ?? _routes : _routes;
    let startPosition;
    const router = createRouter({
      ...routerOptions,
      scrollBehavior: (to, from, savedPosition) => {
        if (from === START_LOCATION) {
          startPosition = savedPosition;
          return;
        }
        if (routerOptions.scrollBehavior) {
          router.options.scrollBehavior = routerOptions.scrollBehavior;
          if ("scrollRestoration" in (void 0).history) {
            const unsub = router.beforeEach(() => {
              unsub();
              (void 0).history.scrollRestoration = "manual";
            });
          }
          return routerOptions.scrollBehavior(to, START_LOCATION, startPosition || savedPosition);
        }
      },
      history,
      routes
    });
    nuxtApp.vueApp.use(router);
    const previousRoute = shallowRef(router.currentRoute.value);
    router.afterEach((_to, from) => {
      previousRoute.value = from;
    });
    Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", {
      get: () => previousRoute.value
    });
    const initialURL = nuxtApp.ssrContext.url;
    const _route = shallowRef(router.currentRoute.value);
    const syncCurrentRoute = () => {
      _route.value = router.currentRoute.value;
    };
    router.afterEach((to, from) => {
      const lastTo = to.matched.at(-1)?.components?.default;
      const lastFrom = from.matched.at(-1)?.components?.default;
      if (lastTo === lastFrom) {
        const toKey = generateRouteKey$1({ route: to, Component: { type: lastTo } });
        const fromKey = generateRouteKey$1({ route: from, Component: { type: lastFrom } });
        if (toKey === fromKey) {
          syncCurrentRoute();
        }
        return;
      }
      if (to.matched.length < from.matched.length && to.matched.every((m, i) => m.components?.default === from.matched[i]?.components?.default)) {
        syncCurrentRoute();
      }
    });
    const route = { sync: syncCurrentRoute };
    for (const key in _route.value) {
      Object.defineProperty(route, key, {
        get: () => _route.value[key],
        enumerable: true
      });
    }
    nuxtApp._route = shallowReactive(route);
    nuxtApp._middleware ||= {
      global: [],
      named: {}
    };
    const error = /* @__PURE__ */ useError();
    const isServerPage = nuxtApp.ssrContext?.islandContext?.name?.startsWith("page_");
    if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
      router.afterEach(async (to, _from, failure) => {
        delete nuxtApp._processingMiddleware;
        {
          delete nuxtApp._middlewareTo;
        }
        if (failure) {
          await nuxtApp.callHook("page:loading:end");
        }
        if (failure?.type === 4) {
          return;
        }
        if (to.redirectedFrom && to.fullPath !== initialURL) {
          await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
        }
      });
    }
    try {
      if (true) {
        ;
        [__temp, __restore] = executeAsync(() => router.push(initialURL)), await __temp, __restore();
        ;
      }
      ;
      [__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
      ;
    } catch (error2) {
      [__temp, __restore] = executeAsync(() => nuxtApp.runWithContext(() => showError(error2))), await __temp, __restore();
    }
    const resolvedInitialRoute = router.currentRoute.value;
    const hasDeferredRoute = false;
    syncCurrentRoute();
    if (nuxtApp.ssrContext?.islandContext && !isServerPage) {
      return { provide: { router } };
    }
    function pushErroredRoute(to) {
    }
    const initialLayout = nuxtApp.payload.state._layout;
    router.beforeEach(async (to, from) => {
      await nuxtApp.callHook("page:loading:start");
      to.meta = reactive(to.meta);
      if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) {
        to.meta.layout = initialLayout;
      }
      nuxtApp._processingMiddleware = true;
      {
        nuxtApp._middlewareTo = to;
      }
      if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
        const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
        for (const component of to.matched) {
          const componentMiddleware = component.meta.middleware;
          if (!componentMiddleware) {
            continue;
          }
          for (const entry2 of toArray$1(componentMiddleware)) {
            middlewareEntries.add(entry2);
          }
        }
        const routeRules = getRouteRules({ path: to.path });
        if (routeRules.appMiddleware) {
          for (const key in routeRules.appMiddleware) {
            if (routeRules.appMiddleware[key]) {
              middlewareEntries.add(key);
            } else {
              middlewareEntries.delete(key);
            }
          }
        }
        for (const entry2 of middlewareEntries) {
          const middleware = typeof entry2 === "string" ? nuxtApp._middleware.named[entry2] || await namedMiddleware[entry2]?.().then((r) => r.default || r) : entry2;
          if (!middleware) {
            throw new Error(`Unknown route middleware: '${entry2}'.`);
          }
          try {
            if (false) ;
            const result = await nuxtApp.runWithContext(() => middleware(to, from));
            if (true) {
              if (result === false || result instanceof Error) {
                const error2 = result || createError({
                  status: 404,
                  statusText: `Page Not Found: ${initialURL}`
                });
                await nuxtApp.runWithContext(() => showError(error2));
                return false;
              }
            }
            if (result === true) {
              continue;
            }
            if (result === false) {
              return result;
            }
            if (result) {
              if (isNuxtError(result) && result.fatal) {
                await nuxtApp.runWithContext(() => showError(result));
                pushErroredRoute(to);
              }
              return result;
            }
          } catch (err) {
            const error2 = createError(err);
            if (error2.fatal) {
              await nuxtApp.runWithContext(() => showError(error2));
            }
            return error2;
          }
        }
      }
    });
    if (isServerPage) {
      router.beforeResolve((to) => {
        const expected = pageIslandRoutes[nuxtApp.ssrContext.islandContext.name];
        const actual = to.matched.find((m) => m.components?.default?.__nuxt_island)?.components?.default;
        if (!expected || expected !== actual?.__nuxt_island) {
          nuxtApp.ssrContext["~renderResponse"] = {
            statusCode: 400,
            statusMessage: "Invalid island request path"
          };
          return false;
        }
      });
    }
    router.onError(async () => {
      delete nuxtApp._processingMiddleware;
      {
        delete nuxtApp._middlewareTo;
      }
      await nuxtApp.callHook("page:loading:end");
    });
    router.afterEach((to) => {
      if (to.matched.length === 0 && !error.value) {
        return nuxtApp.runWithContext(() => showError(createError({
          status: 404,
          fatal: false,
          statusText: `Page not found: ${to.fullPath}`,
          data: {
            path: to.fullPath
          }
        })));
      }
    });
    nuxtApp.hooks.hookOnce("app:created", async () => {
      try {
        if ("name" in resolvedInitialRoute) {
          resolvedInitialRoute.name = void 0;
        }
        const pluginNavigatedAway = false;
        if (pluginNavigatedAway) ;
        else if (hasDeferredRoute) ;
        else {
          await router.replace({
            ...resolvedInitialRoute,
            force: true
          });
        }
        router.options.scrollBehavior = routerOptions.scrollBehavior;
      } catch (error2) {
        await nuxtApp.runWithContext(() => showError(error2));
      }
    });
    return { provide: { router } };
  }
});
function injectHead(nuxtApp) {
  const nuxt = nuxtApp || tryUseNuxtApp();
  return nuxt?.ssrContext?.head || nuxt?.runWithContext(() => {
    if (hasInjectionContext()) {
      return inject(headSymbol);
    }
  });
}
function useHead(input, options = {}) {
  const head = injectHead(options.nuxt);
  if (head) {
    return useHead$1(input, { head, ...options });
  }
}
function useSeoMeta(input, options = {}) {
  const head = injectHead(options.nuxt);
  if (head) {
    return useSeoMeta$1(input, { head, ...options });
  }
}
function definePayloadReducer(name, reduce) {
  {
    useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
  }
}
const reducers = [
  ["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
  ["EmptyShallowRef", (data) => isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
  ["EmptyRef", (data) => isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
  ["ShallowRef", (data) => isRef(data) && isShallow(data) && data.value],
  ["ShallowReactive", (data) => isReactive(data) && isShallow(data) && toRaw(data)],
  ["Ref", (data) => isRef(data) && data.value],
  ["Reactive", (data) => isReactive(data) && toRaw(data)]
];
const revive_payload_server_MVtmlZaQpj6ApFmshWfUWl5PehCebzaBf2NuRMiIbms = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:revive-payload:server",
  setup() {
    for (const [reducer, fn] of reducers) {
      definePayloadReducer(reducer, fn);
    }
  }
});
const components_plugin_z4hgvsiddfKkfXTP6M8M4zG5Cb7sGnDhcryKVM45Di4 = /* @__PURE__ */ defineNuxtPlugin({
  name: "nuxt:global-components"
});
const reveal_snmQhZfipqSXKAciJSK6gyqNJnfbBUO5IgmKus35Q5c = /* @__PURE__ */ defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive("reveal", {
    mounted(el, binding) {
      if (binding.value) el.style.transitionDelay = `${binding.value}ms`;
      if (!("IntersectionObserver" in void 0)) {
        el.classList.add("is-visible");
        return;
      }
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      }, { threshold: 0.12 });
      io.observe(el);
    },
    getSSRProps() {
      return { "data-reveal": "" };
    }
  });
});
const plugins = [
  unhead_k2P3m_ZDyjlr2mMYnoDPwavjsDN8hBlk9cFai0bbopU,
  plugin,
  revive_payload_server_MVtmlZaQpj6ApFmshWfUWl5PehCebzaBf2NuRMiIbms,
  components_plugin_z4hgvsiddfKkfXTP6M8M4zG5Cb7sGnDhcryKVM45Di4,
  reveal_snmQhZfipqSXKAciJSK6gyqNJnfbBUO5IgmKus35Q5c
];
const layouts = {
  default: defineAsyncComponent(() => import("./_nuxt/default-8KNsra9f.js").then((m) => m.default || m)),
  landing: defineAsyncComponent(() => import("./_nuxt/landing-BvqR4bhM.js").then((m) => m.default || m))
};
const routeRulesMatcher = _routeRulesMatcher;
const LayoutLoader = defineComponent({
  name: "LayoutLoader",
  inheritAttrs: false,
  props: {
    name: String,
    layoutProps: Object
  },
  setup(props, context) {
    return () => h(layouts[props.name], props.layoutProps, context.slots);
  }
});
const nuxtLayoutProps = {
  name: {
    type: [String, Boolean, Object],
    default: null
  },
  fallback: {
    type: [String, Object],
    default: null
  }
};
const __nuxt_component_0$2 = defineComponent({
  name: "NuxtLayout",
  inheritAttrs: false,
  props: nuxtLayoutProps,
  setup(props, context) {
    const nuxtApp = useNuxtApp();
    const injectedRoute = inject(PageRouteSymbol);
    const shouldUseEagerRoute = !injectedRoute || injectedRoute === useRoute();
    const route = shouldUseEagerRoute ? useRoute$1() : injectedRoute;
    const layout = computed(() => {
      let layout2 = unref(props.name) ?? route?.meta.layout ?? routeRulesMatcher(route?.path).appLayout ?? "default";
      if (layout2 && !(layout2 in layouts)) {
        if (props.fallback) {
          layout2 = unref(props.fallback);
        }
      }
      return layout2;
    });
    const layoutRef = shallowRef();
    context.expose({ layoutRef });
    const done = nuxtApp.deferHydration();
    let lastLayout;
    return () => {
      const hasLayout = !!layout.value && layout.value in layouts;
      const hasTransition = hasLayout && !!(route?.meta.layoutTransition ?? appLayoutTransition);
      const transitionProps = hasTransition && _mergeTransitionProps([
        route?.meta.layoutTransition,
        appLayoutTransition,
        {
          onBeforeLeave() {
            nuxtApp["~transitionPromise"] = new Promise((resolve) => {
              nuxtApp["~transitionFinish"] = resolve;
            });
          },
          onAfterLeave() {
            nuxtApp["~transitionFinish"]?.();
            delete nuxtApp["~transitionFinish"];
            delete nuxtApp["~transitionPromise"];
          }
        }
      ]);
      const previouslyRenderedLayout = lastLayout;
      lastLayout = layout.value;
      return _wrapInTransition(transitionProps, {
        default: () => h(
          Suspense,
          {
            suspensible: true,
            onResolve: async () => {
              await nextTick(done);
            }
          },
          {
            default: () => h(
              LayoutProvider,
              {
                layoutProps: mergeProps(context.attrs, route.meta.layoutProps ?? {}, { ref: layoutRef }),
                key: layout.value || void 0,
                name: layout.value,
                shouldProvide: !props.name,
                isRenderingNewLayout: (name) => {
                  return name !== previouslyRenderedLayout && name === layout.value;
                },
                hasTransition
              },
              context.slots
            )
          }
        )
      }).default();
    };
  }
});
const LayoutProvider = defineComponent({
  name: "NuxtLayoutProvider",
  inheritAttrs: false,
  props: {
    name: {
      type: [String, Boolean]
    },
    layoutProps: {
      type: Object
    },
    hasTransition: {
      type: Boolean
    },
    shouldProvide: {
      type: Boolean
    },
    isRenderingNewLayout: {
      type: Function,
      required: true
    }
  },
  setup(props, context) {
    const name = props.name;
    if (props.shouldProvide) {
      provide(LayoutMetaSymbol, {
        // When name=false, always return true so NuxtPage doesn't skip rendering
        isCurrent: (route) => name === false || name === (route.meta.layout ?? routeRulesMatcher(route.path).appLayout ?? "default")
      });
    }
    const injectedRoute = inject(PageRouteSymbol);
    const isNotWithinNuxtPage = injectedRoute && injectedRoute === useRoute();
    const enclosingLayout = inject(LayoutMetaSymbol, null);
    if (isNotWithinNuxtPage) {
      const vueRouterRoute = useRoute$1();
      const reactiveChildRoute = {};
      for (const _key in vueRouterRoute) {
        const key = _key;
        Object.defineProperty(reactiveChildRoute, key, {
          enumerable: true,
          get: () => {
            const useEagerRoute = props.isRenderingNewLayout(props.name) && (!enclosingLayout || enclosingLayout.isCurrent(vueRouterRoute));
            return useEagerRoute ? vueRouterRoute[key] : injectedRoute[key];
          }
        });
      }
      provide(PageRouteSymbol, shallowReactive(reactiveChildRoute));
    }
    return () => {
      if (!name || typeof name === "string" && !(name in layouts)) {
        return context.slots.default?.();
      }
      return h(
        LayoutLoader,
        { key: name, layoutProps: props.layoutProps, name },
        context.slots
      );
    };
  }
});
const defineRouteProvider = (name = "RouteProvider") => defineComponent({
  name,
  props: {
    route: {
      type: Object,
      required: true
    },
    vnode: Object,
    vnodeRef: Object,
    renderKey: String,
    trackRootNodes: Boolean
  },
  setup(props) {
    const previousKey = props.renderKey;
    const previousRoute = props.route;
    const route = {};
    for (const key in props.route) {
      Object.defineProperty(route, key, {
        get: () => previousKey === props.renderKey ? props.route[key] : previousRoute[key],
        enumerable: true
      });
    }
    provide(PageRouteSymbol, shallowReactive(route));
    return () => {
      if (!props.vnode) {
        return props.vnode;
      }
      return h(props.vnode, { ref: props.vnodeRef });
    };
  }
});
const RouteProvider = defineRouteProvider();
const __nuxt_component_1$2 = defineComponent({
  name: "NuxtPage",
  inheritAttrs: false,
  props: {
    name: {
      type: String
    },
    transition: {
      type: [Boolean, Object],
      default: void 0
    },
    keepalive: {
      type: [Boolean, Object],
      default: void 0
    },
    route: {
      type: Object
    },
    pageKey: {
      type: [Function, String],
      default: null
    }
  },
  setup(props, { attrs, slots, expose }) {
    const nuxtApp = useNuxtApp();
    const pageRef = ref();
    inject(PageRouteSymbol, null);
    expose({ pageRef });
    inject(LayoutMetaSymbol, null);
    nuxtApp.deferHydration();
    return () => {
      return h(RouterView, { name: props.name, route: props.route, ...attrs }, {
        default: markStableSlot((routeProps) => {
          return h(Suspense, { suspensible: true }, {
            default() {
              return h(RouteProvider, {
                vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
                route: routeProps.route,
                vnodeRef: pageRef
              });
            }
          });
        })
      });
    };
  }
});
function markStableSlot(fn) {
  const wrapped = ((routeProps) => {
    const result = fn(routeProps);
    if (Array.isArray(result)) {
      return result;
    }
    if (result == null || !isVNode(result)) {
      return [createCommentVNode()];
    }
    return [result];
  });
  wrapped._n = true;
  return wrapped;
}
function normalizeSlot(slot, data) {
  const slotContent = slot(data);
  return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}
defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
const clientOnlySymbol = /* @__PURE__ */ Symbol.for("nuxt:client-only");
const __nuxt_component_0$1 = defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  ...false,
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) {
      vm._nuxtClientOnly = true;
    }
    provide(clientOnlySymbol, true);
    return () => {
      if (mounted.value) {
        const vnodes = slots.default?.();
        if (vnodes && vnodes.length === 1) {
          return [cloneVNode(vnodes[0], attrs)];
        }
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return h(slot);
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});
function trackEvent(name, params = {}) {
  return;
}
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "ChatWidget",
  __ssrInlineRender: true,
  setup(__props) {
    const open = ref(false);
    ref(false);
    ref("");
    ref();
    ref([{ role: "assistant", content: "Hello! I'm the T Triangle assistant. Ask me about our services, specialised OEM solutions, or how to send an enquiry." }]);
    useRoute();
    watch(open, (v) => v && trackEvent());
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0$1;
      _push(ssrRenderComponent(_component_ClientOnly, _attrs, {}, _parent));
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ChatWidget.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "CookieBanner",
  __ssrInlineRender: true,
  setup(__props) {
    const show = ref(false);
    watch(show, (value) => {
    }, { immediate: true });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0$1;
      _push(ssrRenderComponent(_component_ClientOnly, _attrs, {}, _parent));
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CookieBanner.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const siteUrl = "https://ttriangleltd.com";
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "app",
  __ssrInlineRender: true,
  setup(__props) {
    const route = useRoute();
    const canonical = computed(() => `${siteUrl}${route.path === "/" ? "/" : route.path.replace(/\/$/, "")}`);
    const routeDescription = computed(() => {
      const map = {
        "/": "Industrial equipment, valve, process, pipeline and technical engineering support across Nigeria and Africa.",
        "/about": "Learn about T Triangle Limited, our engineering capabilities, offices and 100% Nigerian ownership.",
        "/services": "Explore nine specialist industrial service areas including valves, isolation, torque, testing and equipment rental.",
        "/contact": "Request a quotation or speak with T Triangle Limited about industrial engineering and equipment needs.",
        "/projects": "View T Triangle project work for energy, LNG, offshore and industrial operators across Africa.",
        "/partners": "Explore additional T Triangle OEM and technology partners.",
        "/oem": "Discover specialised OEM valve, isolation and engineered access technologies supported by T Triangle.",
        "/insights": "Read practical engineering insights on shutdowns, valves, isolation and industrial maintenance."
      };
      return map[route.path] || `T Triangle Limited ${route.path.replaceAll("/", " ").replaceAll("-", " ").trim()} information and technical services.`;
    });
    useHead({
      link: [{ rel: "canonical", href: canonical }],
      meta: [
        { name: "robots", content: route.path.startsWith("/lp/") || route.path === "/thank-you" ? "noindex, nofollow" : "index, follow" }
      ],
      script: [{
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "T Triangle Limited",
          url: "https://ttriangleltd.com",
          logo: "https://ttriangleltd.com/favicon.svg",
          email: "info@ttriangleltd.com",
          telephone: "+2349068186433",
          address: {
            "@type": "PostalAddress",
            streetAddress: "32 Modupe Young Street, Thomas, Ajah",
            addressLocality: "Lagos",
            addressCountry: "NG"
          }
        })
      }]
    });
    useSeoMeta({
      description: routeDescription,
      ogType: "website",
      ogSiteName: "T Triangle Limited",
      ogUrl: canonical,
      ogImage: `${siteUrl}/og-default.svg`,
      ogImageWidth: 1200,
      ogImageHeight: 630,
      twitterCard: "summary_large_image"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLayout = __nuxt_component_0$2;
      const _component_NuxtPage = __nuxt_component_1$2;
      const _component_ChatWidget = _sfc_main$6;
      const _component_CookieBanner = _sfc_main$5;
      _push(`<div${ssrRenderAttrs(_attrs)}><a href="#main-content" class="skip-link">Skip to main content</a>`);
      _push(ssrRenderComponent(_component_NuxtLayout, null, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtPage, null, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_NuxtPage)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_ChatWidget, null, null, _parent));
      _push(ssrRenderComponent(_component_CookieBanner, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const firstNonUndefined = (...args) => args.find((arg) => arg !== void 0);
function sanitizeExternalHref(value) {
  let candidate = value.replace(/[\u0000-\u001f\s]+/g, "");
  while (candidate.toLowerCase().startsWith("view-source:")) {
    candidate = candidate.slice("view-source:".length);
  }
  const colon = candidate.indexOf(":");
  if (colon > 0 && isScriptProtocol(candidate.slice(0, colon + 1))) {
    return null;
  }
  return value;
}
// @__NO_SIDE_EFFECTS__
function defineNuxtLink(options) {
  const componentName = options.componentName || "NuxtLink";
  function isHashLinkWithoutHashMode(link) {
    return typeof link === "string" && link.startsWith("#");
  }
  function resolveTrailingSlashBehavior(to, resolve, trailingSlash) {
    const effectiveTrailingSlash = trailingSlash ?? options.trailingSlash;
    if (!to || effectiveTrailingSlash !== "append" && effectiveTrailingSlash !== "remove") {
      return to;
    }
    if (typeof to === "string") {
      return applyTrailingSlashBehavior(to, effectiveTrailingSlash);
    }
    const path = "path" in to && to.path !== void 0 ? to.path : resolve(to).path;
    const resolvedPath = {
      ...to,
      name: void 0,
      // named routes would otherwise always override trailing slash behavior
      path: applyTrailingSlashBehavior(path, effectiveTrailingSlash)
    };
    return resolvedPath;
  }
  function useNuxtLink(props) {
    const router = useRouter();
    const config = /* @__PURE__ */ useRuntimeConfig();
    const hasTarget = computed(() => !!unref(props.target) && unref(props.target) !== "_self");
    const isAbsoluteUrl = computed(() => {
      const path = unref(props.to) || unref(props.href) || "";
      return typeof path === "string" && hasProtocol(path, { acceptRelative: true });
    });
    const builtinRouterLink = resolveComponent("RouterLink");
    const useBuiltinLink = builtinRouterLink && typeof builtinRouterLink !== "string" ? builtinRouterLink.useLink : void 0;
    const isExternal = computed(() => {
      if (unref(props.external)) {
        return true;
      }
      const path = unref(props.to) || unref(props.href) || "";
      if (typeof path === "object") {
        return false;
      }
      return path === "" || isAbsoluteUrl.value;
    });
    const to = computed(() => {
      const path = unref(props.to) || unref(props.href) || "";
      if (isExternal.value) {
        return path;
      }
      return resolveTrailingSlashBehavior(path, router.resolve, unref(props.trailingSlash));
    });
    const link = isExternal.value ? void 0 : useBuiltinLink?.({ ...props, to, viewTransition: unref(props.viewTransition) });
    const href = computed(() => {
      const effectiveTrailingSlash = unref(props.trailingSlash) ?? options.trailingSlash;
      if (!to.value || isAbsoluteUrl.value || isHashLinkWithoutHashMode(to.value)) {
        const raw = to.value;
        return typeof raw === "string" ? sanitizeExternalHref(raw) : raw;
      }
      if (isExternal.value) {
        const path = typeof to.value === "object" && "path" in to.value ? resolveRouteObject(to.value) : to.value;
        const href2 = typeof path === "object" ? router.resolve(path).href : path;
        const safe = typeof href2 === "string" ? sanitizeExternalHref(href2) : href2;
        return safe === null ? null : applyTrailingSlashBehavior(safe, effectiveTrailingSlash);
      }
      if (typeof to.value === "object") {
        return router.resolve(to.value)?.href ?? null;
      }
      return applyTrailingSlashBehavior(joinURL(config.app.baseURL, to.value), effectiveTrailingSlash);
    });
    return {
      to,
      hasTarget,
      isAbsoluteUrl,
      isExternal,
      //
      href,
      isActive: link?.isActive ?? computed(() => to.value === router.currentRoute.value.path),
      isExactActive: link?.isExactActive ?? computed(() => to.value === router.currentRoute.value.path),
      route: link?.route ?? computed(() => router.resolve(to.value)),
      async navigate(_e) {
        if (href.value === null) {
          return;
        }
        await navigateTo(href.value, { replace: unref(props.replace), external: isExternal.value || hasTarget.value });
      }
    };
  }
  return defineComponent({
    name: componentName,
    props: {
      // Routing
      to: {
        type: [String, Object],
        default: void 0,
        required: false
      },
      href: {
        type: [String, Object],
        default: void 0,
        required: false
      },
      // Attributes
      target: {
        type: String,
        default: void 0,
        required: false
      },
      rel: {
        type: String,
        default: void 0,
        required: false
      },
      noRel: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Prefetching
      prefetch: {
        type: Boolean,
        default: void 0,
        required: false
      },
      prefetchOn: {
        type: [String, Object],
        default: void 0,
        required: false
      },
      noPrefetch: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Styling
      activeClass: {
        type: String,
        default: void 0,
        required: false
      },
      exactActiveClass: {
        type: String,
        default: void 0,
        required: false
      },
      prefetchedClass: {
        type: String,
        default: void 0,
        required: false
      },
      // Vue Router's `<RouterLink>` additional props
      replace: {
        type: Boolean,
        default: void 0,
        required: false
      },
      ariaCurrentValue: {
        type: String,
        default: void 0,
        required: false
      },
      // Edge cases handling
      external: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Slot API
      custom: {
        type: Boolean,
        default: void 0,
        required: false
      },
      // Behavior
      trailingSlash: {
        type: String,
        default: void 0,
        required: false
      }
    },
    useLink: useNuxtLink,
    setup(props, { slots }) {
      const router = useRouter();
      const { to, href, navigate, isExternal, hasTarget, isAbsoluteUrl } = useNuxtLink(props);
      shallowRef(false);
      const el = void 0;
      const elRef = void 0;
      async function prefetch(nuxtApp = useNuxtApp()) {
        {
          return;
        }
      }
      return () => {
        if (!isExternal.value && !hasTarget.value && !isHashLinkWithoutHashMode(to.value)) {
          const routerLinkProps = {
            ref: elRef,
            to: to.value,
            activeClass: props.activeClass || options.activeClass,
            exactActiveClass: props.exactActiveClass || options.exactActiveClass,
            replace: props.replace,
            ariaCurrentValue: props.ariaCurrentValue,
            custom: props.custom
          };
          if (!props.custom) {
            routerLinkProps.rel = props.rel || void 0;
          }
          return h(
            resolveComponent("RouterLink"),
            routerLinkProps,
            slots.default
          );
        }
        const target = props.target || null;
        const rel = firstNonUndefined(
          // converts `""` to `null` to prevent the attribute from being added as empty (`rel=""`)
          props.noRel ? "" : props.rel,
          options.externalRelAttribute,
          /*
          * A fallback rel of `noopener noreferrer` is applied for external links or links that open in a new tab.
          * This solves a reverse tabnapping security flaw in browsers pre-2021 as well as improving privacy.
          */
          isAbsoluteUrl.value || hasTarget.value ? "noopener noreferrer" : ""
        ) || null;
        if (props.custom) {
          if (!slots.default) {
            return null;
          }
          return slots.default({
            href: href.value,
            navigate,
            prefetch,
            get route() {
              if (!href.value) {
                return void 0;
              }
              const url = new URL(href.value, "http://localhost");
              return {
                path: url.pathname,
                fullPath: url.pathname,
                get query() {
                  return parseQuery(url.search);
                },
                hash: url.hash,
                params: {},
                name: void 0,
                matched: [],
                redirectedFrom: void 0,
                meta: {},
                href: href.value
              };
            },
            rel,
            target,
            isExternal: isExternal.value || hasTarget.value,
            isActive: false,
            isExactActive: false
          });
        }
        return h("a", {
          ref: el,
          href: href.value || null,
          // converts `""` to `null` to prevent the attribute from being added as empty (`href=""`)
          rel,
          target,
          onClick: async (event) => {
            if (isExternal.value || hasTarget.value) {
              return;
            }
            event.preventDefault();
            try {
              const encodedHref = encodeRoutePath(href.value ?? "");
              return await (props.replace ? router.replace(encodedHref) : router.push(encodedHref));
            } finally {
            }
          }
        }, slots.default?.());
      };
    }
  });
}
const __nuxt_component_1$1 = /* @__PURE__ */ defineNuxtLink(nuxtLinkDefaults);
function applyTrailingSlashBehavior(to, trailingSlash) {
  if (trailingSlash !== "append" && trailingSlash !== "remove") {
    return to;
  }
  const normalizeFn = trailingSlash === "append" ? withTrailingSlash : withoutTrailingSlash;
  const hasProtocolDifferentFromHttp = hasProtocol(to) && !to.startsWith("http");
  if (hasProtocolDifferentFromHttp) {
    return to;
  }
  return normalizeFn(to, true);
}
const _imports_0 = publicAssetsURL("/images/TTlogo.jpeg");
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _sfc_main$3 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
  _push(`<span${ssrRenderAttrs(mergeProps({ class: "inline-flex items-center gap-2.5" }, _attrs))}><img${ssrRenderAttr("src", _imports_0)} alt="T Triangle Limited Logo" class="h-16 w-14 object-contain"><span class="font-display leading-none"><span class="block text-lg font-extrabold tracking-tight"> T TRIANGLE </span><span class="block text-[9px] font-semibold uppercase tracking-[.35em] opacity-70"> Limited </span></span></span>`);
}
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Logo.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const __nuxt_component_0 = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["ssrRender", _sfc_ssrRender$1]]);
const contact = {
  email: "info@ttriangleltd.com",
  ng: { address: "32 Modupe Young Street, Thomas, Ajah, Lekki-Epe Expressway, Lagos, Nigeria", phone: "+234 906 818 6433" },
  na: { address: "147 Sam Nujoma Avenue, Walvis Bay, Namibia", phone: "+264 81 844 1704" }
};
const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Our Services", to: "/services", children: true },
  { label: "Specialised OEM Services", to: "/oem" },
  { label: "Projects", to: "/projects" },
  { label: "Insights", to: "/insights" },
  { label: "Contact Us", to: "/contact" }
];
const services = [
  {
    slug: "valve-optimisation-solutions",
    name: "Valve Optimisation Solutions",
    image: "/images/valve2.webp",
    detailImages: ["/images/service-photos/valve1.webp", "/images/service-photos/valve3.webp"],
    short: "Valve procurement and technical services for industrial operations.",
    headline: "Valve Optimisation Solutions",
    intro: "Valves control flow, isolate process lines and keep plants running safely. When a valve is wrongly specified, poorly maintained or slow to respond, the result is leakage, unplanned downtime and avoidable risk to people and equipment.\n\nT Triangle Limited provides valve procurement and technical services for oil, gas and process facilities in Nigeria. Every scope is matched to the application, the operating conditions and the equipment requirement, and is confirmed with you before work begins.",
    scope: [
      "Valve procurement: Supply of valves against your approved specifications and datasheets.",
      "Inspection and condition assessment: Review of valve condition to support repair, replacement or continued service decisions.",
      "Troubleshooting: Investigation of leakage, sticking, passing and other performance problems.",
      "Maintenance, repair and refurbishment: Work carried out within a confirmed scope agreed with you in advance.",
      "Valve interlocking, sealing and actuation: Support for mechanical valve interlocks, sealing solutions and actuator related requirements.",
      "OEM coordination: Direct liaison with approved original equipment manufacturers for technical support, parts and documentation."
    ],
    howWeWork: "1. You send your enquiry with the valve details listed below.\n\n2. We review the application and operating conditions.\n\n3. We confirm the scope, the technical approach and the commercial offer.\n\n4. We deliver the agreed supply or service, coordinating with the approved OEM where required.",
    enquiry: "Valve type, size, pressure class, medium, material, actuator details, quantity, operating conditions and location.",
    enquiryDetails: [
      "Valve type (for example gate, globe, ball, check, butterfly or control valve)",
      "Size and pressure class",
      "Process medium",
      "Body and trim material",
      "Actuator details, if any",
      "Quantity",
      "Operating conditions (pressure and temperature)",
      "Site location"
    ],
    faqs: [
      {
        question: "Does T Triangle Limited supply valves in Nigeria?",
        answer: "Yes. T Triangle Limited procures valves against client approved specifications for facilities in Nigeria."
      },
      {
        question: "Can T Triangle repair or refurbish existing valves?",
        answer: "Yes, within a scope that is assessed and confirmed with the client before work starts."
      },
      {
        question: "Does T Triangle support valve interlocks and actuators?",
        answer: "Yes. Our support covers valve interlocking, sealing and actuator related requirements, in coordination with approved OEMs."
      },
      {
        question: "What information is needed for a valve quotation?",
        answer: "Valve type, size, pressure class, medium, material, actuator details, quantity, operating conditions and location."
      }
    ]
  },
  {
    slug: "fluid-transfer-solutions",
    name: "Fluid Transfer Solutions",
    image: "/images/fluid2.webp",
    detailImages: ["/images/service-photos/fluid1.webp", "/images/service-photos/fluid3.webp"],
    short: "Centrifugal pumps, fluid transfer equipment and pipeline pigging support.",
    headline: "Centrifugal pumps, fluid transfer equipment and pipeline pigging support for oil and gas and industrial operations in Nigeria.",
    intro: "Reliable fluid transfer starts with equipment matched to the duty. The fluid, the flow rate, the pressure and the conditions on site all determine which pump or transfer package will perform safely and consistently. T Triangle Limited supports defined pump and fluid transfer requirements, together with pipeline pigging, within our confirmed scope of supply.",
    pumpRange: [
      {
        title: "Centrifugal Lifting Pumps",
        text: "For lifting and moving fluid from source to the point of use."
      },
      {
        title: "Centrifugal Flooding Pumps",
        text: "For high volume flooding duties."
      },
      {
        title: "Centrifugal Multistage Pumps",
        text: "For duties that need higher head or pressure, using several impellers in series."
      }
    ],
    scope: [
      "Industrial pump supply and sourcing: Pumps sourced and supplied against your stated duty.",
      "Pump rental and service: Rental units and pump servicing, where available, for temporary or short duration needs.",
      "Fluid transfer equipment: Equipment to move process and utility fluids safely between points on your facility.",
      "Pipeline pigging equipment and services: Pigging equipment and services for pipeline operations.",
      "Pipeline cleaning and maintenance support: Support for keeping pipelines clean and in good operating condition."
    ],
    howWeWork: "Tell us your duty and we will confirm the suitable pump from our range.",
    enquiry: "A complete enquiry lets us respond faster and recommend the right equipment the first time.",
    enquiryDetails: [
      "Fluid type",
      "Flow rate",
      "Required head or pressure",
      "Operating temperature",
      "Solids content",
      "Connection sizes and types",
      "Site conditions",
      "Duration of the requirement",
      "Required start date"
    ],
    faqs: [
      {
        question: "What fluid transfer services does T Triangle Limited provide?",
        answer: "We provide industrial pump supply and sourcing, pump rental and service where available, fluid transfer equipment, pipeline pigging equipment and services, and pipeline cleaning and maintenance support."
      },
      {
        question: "What types of pumps does T Triangle Limited offer?",
        answer: "Our range includes centrifugal lifting pumps, centrifugal flooding pumps and centrifugal multistage pumps. Selection depends on your fluid, flow rate, required head or pressure and site conditions."
      },
      {
        question: "Does T Triangle offer pump rental?",
        answer: "Pump rental and service are offered where available. Send us your duty details and required dates and we will confirm availability."
      },
      {
        question: "What information is needed for a pump or pigging quotation?",
        answer: "We need the fluid, flow rate, required head or pressure, temperature, solids content, connections, site conditions, duration and start date."
      }
    ]
  },
  {
    slug: "compressed-air-solutions",
    name: "Compressed Air Solutions",
    image: "/images/Compresd2.webp",
    detailImages: ["/images/service-photos/compresed1.webp", "/images/Compresd2.webp"],
    short: "Compressor supply, sourcing, rental and maintenance support.",
    headline: "Compressed Air Solutions for Industrial Operations",
    intro: "Compressed air powers the tools, instruments and processes that keep industrial facilities running. When supply is unreliable or wrongly sized, production and safety suffer. T Triangle Limited helps operators and contractors get the right compressed air equipment for a defined requirement, through supply, sourcing, rental and maintenance support.",
    scope: [
      "Air compressor supply and sourcing: We supply or source compressors matched to your specification.",
      "Air compressor rental: Rental units are offered for short or long term needs, subject to availability.",
      "Service and maintenance: We service and maintain compressed air equipment within our confirmed capability.",
      "Equipment selection: We match equipment to your pressure, flow, air quality and duty cycle.",
      "Project coordination: We coordinate delivery and support around your project schedule and site requirements."
    ],
    howWeWork: "Every recommendation starts with your operating data. We review your requirement, confirm what we can supply or support, and respond with a clear offer. Where a request falls outside our confirmed capability or current availability, we tell you up front.",
    enquiry: "Please share the pressure and flow, air quality requirement, duty cycle, power supply, site conditions, purchase/rental/service need, rental duration and target delivery date.",
    enquiryDetails: [
      "Required pressure (bar or psi) and flow (m³/min or CFM)",
      "Air quality requirement, including the ISO 8573-1 class if known",
      "Duty cycle (continuous or intermittent)",
      "Available power supply, or whether a diesel driven unit is needed",
      "Site conditions and location",
      "Whether you need purchase, rental or service",
      "Rental duration, where applicable",
      "Target delivery date"
    ],
    faqs: [
      {
        question: "Does T Triangle Limited rent air compressors?",
        answer: "Yes, where units are available. Tell us your pressure, flow, rental duration and location and we will confirm what we can offer."
      },
      {
        question: "Can you maintain compressors we already own?",
        answer: "We provide service and maintenance within our confirmed capability. Send us the make, model and nature of the work and we will confirm whether we can support it."
      },
      {
        question: "How do I choose the right compressor?",
        answer: "The main factors are pressure, flow, air quality and duty cycle. Share these with your site conditions and we will recommend suitable equipment."
      }
    ]
  },
  {
    slug: "bolting-torquing-solutions",
    name: "Bolting & Torquing Solutions",
    image: "/images/bolt4.webp",
    detailImages: ["/images/service-photos/bolt5.webp", "/images/service-photos/bolt2.webp"],
    short: "Bolting and torquing equipment and technical support.",
    headline: "Bolting and Torquing Solutions",
    intro: "A bolted joint is only as reliable as the tools and method used to tighten it. T Triangle Limited supports bolting and torquing requirements across Nigeria's oil and gas, energy and industrial sectors, matching equipment and technical options to the joint, the site conditions and the project schedule.",
    scope: [
      "Bolting and torquing equipment supply: Sourcing and procurement of tools suited to your joint specification.",
      "Alkitronic solutions: Offered where authorised.",
      "Tool selection support: Guidance on the right tool for the bolt size, required torque and available access.",
      "Service and rental: Available only where confirmed for your requirement.",
      "Technical coordination: Support for flange and bolted joint work, from enquiry through delivery."
    ],
    jointSelection: "Every joint has its own bolt size, grade, target load and access limits. Selecting tools against those details helps you reach the specified torque or tension consistently and reduces the risk of leaks, rework and delay.",
    enquiry: "Please send the bolt size and grade, joint or flange details, target torque or tension, access constraints, site location and required delivery date or deadline.",
    enquiryDetails: [
      "Bolt size and grade",
      "Joint or flange details (type, size, rating)",
      "Target torque or tension",
      "Access constraints around the joint",
      "Site location",
      "Required delivery date or deadline"
    ],
    faqs: [
      {
        question: "Does T Triangle supply bolting and torquing equipment in Nigeria?",
        answer: "Yes. We procure bolting and torquing equipment matched to your joint and project requirements."
      },
      {
        question: "Can I rent torque tools from T Triangle?",
        answer: "Rental and service support are offered only where confirmed. Send us your requirement and we will advise what is available."
      },
      {
        question: "What information do you need to recommend a tool?",
        answer: "Bolt size and grade, flange or joint details, target torque or tension, access constraints, location and deadline."
      }
    ]
  },
  {
    slug: "flange-management-services",
    name: "Flange Management Services",
    image: "/images/flange.webp",
    detailImages: ["/images/service-photos/flange2.webp", "/images/flange.webp"],
    short: "Flange facing and cold cutting machines, tools and technical support.",
    headline: "Flange facing and cold cutting machines, tools and technical support for leak free bolted joints.",
    intro: "A bolted joint is only as reliable as its preparation. Damaged or corroded flange faces, poor pipe end preparation and unsuitable tooling are common causes of leaks, rework and lost time during maintenance and shutdowns. T Triangle Limited supports oil and gas and industrial operators in Nigeria with flange facing and cold cutting machines, tools and technical services, matched to the confirmed scope of each job.",
    scope: [
      "Flange facing machines and tools: Equipment for restoring the sealing face of a flange to the required surface finish.",
      "Cold cutting machines and tools: Equipment for cutting and preparing pipe without heat or flame, suited to areas where hot work is restricted.",
      "Equipment sourcing and application review: We review your flange size, rating, material and access constraints, then identify suitable equipment.",
      "Maintenance, shutdown and project support: Support planned around your work window, whether routine maintenance, a turnaround or a new project.",
      "Coordination with bolting and torquing: Flange preparation aligned with bolting and torquing so the joint is closed correctly the first time."
    ],
    flangeCondition: "The gasket seals against the flange face. Scratches, pitting, corrosion or an incorrect surface finish on that face can prevent a proper seal, even when the bolts are tightened correctly. Addressing face condition before assembly reduces the risk of leaks at start up and avoids repeat work.",
    enquiry: "Please include the flange size and pressure rating, flange material, scope of work, access conditions, required surface finish and tolerance, site location and timeline.",
    enquiryDetails: [
      "Flange size and pressure rating",
      "Flange material",
      "Scope of work",
      "Access conditions at the work location",
      "Required surface finish and tolerance",
      "Site location",
      "Timeline"
    ],
    faqs: [
      {
        question: "What is flange management?",
        answer: "Flange management is the controlled preparation, assembly and tightening of bolted flange joints so that they seal reliably. It covers flange face condition, correct tooling, and bolting and torquing."
      },
      {
        question: "What is flange facing?",
        answer: "Flange facing is the machining of a flange sealing face to remove damage and restore the surface finish the gasket needs to seal."
      },
      {
        question: "What is cold cutting?",
        answer: "Cold cutting is a method of cutting pipe without heat or flame. It is used where hot work is restricted or not permitted."
      },
      {
        question: "What information do you need to quote?",
        answer: "Flange size and rating, material, work scope, access, required finish and tolerance, location and timeline."
      }
    ]
  },
  {
    slug: "pressure-test-solutions",
    name: "Pressure Test Solutions",
    image: "/images/PressureTest.webp",
    detailImages: ["/images/service-photos/pressure2.webp", "/images/service-photos/pressure3.webp"],
    short: "Planned, documented pressure testing support.",
    headline: "Pressure Test Solutions",
    intro: "Pressure testing confirms that equipment, piping or a complete system can safely hold its design pressure without leaking. It is carried out before a system enters service, and again after maintenance, repair or modification.\n\nT Triangle Limited supports operators, EPC contractors and maintenance teams in Nigeria's oil and gas and industrial sectors with planned, properly documented pressure tests. The right method depends on the system design, the test medium, the governing code or procedure, and the conditions on site, so every job starts with a review of your requirements.",
    scope: [
      "Scope and procedure review: We review the requested test scope and procedure before work is planned.",
      "Test equipment: We provide pressure test equipment where available.",
      "Coordination: We coordinate pressure requirements, connections and logistics to site.",
      "Joint planning: We plan the work with your engineering and safety teams.",
      "Documentation: We provide test records and documentation where included in the agreed scope."
    ],
    testRequirements: [
      "Before new equipment or piping is put into service",
      "After maintenance, repair or modification",
      "Where a code, procedure or client specification calls for proof of integrity"
    ],
    enquiry: "Please send the system or equipment details, test pressure and medium, volume, temperature, code or procedure, connections, location and documentation requirements.",
    enquiryDetails: [
      "System or equipment to be tested",
      "Test pressure",
      "Test medium",
      "Volume",
      "Temperature",
      "Applicable code or procedure",
      "Connection type and size",
      "Location",
      "Documentation requirements"
    ]
  },
  {
    slug: "touchpoint-engineering-access-creation",
    name: "Touchpoint Engineering & Access Creation (CUPS Remediation)",
    image: "/images/touch6.webp",
    detailImages: ["/images/service-photos/touch4.webp", "/images/service-photos/touch5.webp"],
    short: "CUPS remediation and touchpoint access creation support with Ovolifts.",
    headline: "Touchpoint Engineering and Access Creation for CUPS Remediation, by Ovolifts",
    intro: "Corrosion under pipe supports (CUPS) is one of the hardest integrity threats to inspect, because the damage sits exactly where the pipe rests on its support. T Triangle Limited works with Ovolifts, to help operators in Nigeria gain safe access to pipe touchpoints so they can be inspected, cleaned, coated and protected.",
    touchpointAccess: "Touchpoint access creation means lifting a pipe clear of its support so the contact area can be inspected and remediated. Ovolifts pipe rack jacks are hydraulic and remotely operated, so personnel stay at a distance from the line during the lift. The jacks are designed to lift from supports of any size or shape, and several lines across several supports can be raised in one coordinated operation.",
    scope: [
      "Initial review of the access or remediation challenge",
      "Site survey and technical requirement review",
      "Lift engineering, planning and scope definition with Ovolifts",
      "Supply or rental of lifting equipment where the approved method applies",
      "Coordination with operations, maintenance, integrity and HSE teams"
    ],
    touchpointBenefits: [
      "Lines can remain in service during the lift, subject to site assessment and operator approval",
      "No cranes are needed, which reduces footprint, cost and lifting hazards",
      "Remote hydraulic operation keeps people away from the line",
      "A static support mode holds the pipe as a temporary support, so work is not done under a suspended load",
      "Touchpoint programmes can move from reactive repair to planned prevention, helping to defer shutdowns and turnarounds"
    ],
    touchpointApplications: "Pipe racks in refineries, gas plants, LNG and petrochemical facilities, tank farms, marine terminals, flare lines and other process piping where touchpoints cannot be reached by conventional means.",
    enquiry: "Asset and line details (size, service, operating pressure and temperature), the access challenge, location, photos or drawings, support type, operating status, known hazards, desired outcome and schedule.",
    enquiryDetails: [
      "Asset and line details",
      "Line size",
      "Service",
      "Operating pressure",
      "Operating temperature",
      "Access challenge",
      "Location",
      "Photos or drawings",
      "Support type",
      "Operating status",
      "Known hazards",
      "Desired outcome",
      "Schedule"
    ],
    faqs: [
      {
        question: "What is CUPS?",
        answer: "CUPS stands for corrosion under pipe supports. Moisture and debris collect where the pipe meets its support, the coating breaks down, and corrosion develops out of sight."
      },
      {
        question: "Can touchpoints be inspected without shutting the line down?",
        answer: "In many cases, yes. Ovolifts equipment is designed to lift live piping from its supports. Each lift is engineered and must be approved by the asset owner before work starts."
      },
      {
        question: "Is a crane required?",
        answer: "No. The jacks work from the pipe support itself."
      },
      {
        question: "What information do you need to assess a job?",
        answer: "Please provide the details in the enquiry checklist below."
      }
    ]
  },
  {
    slug: "safe-isolation-solutions",
    name: "Safe Isolation Solutions",
    image: "/images/safe5.webp",
    detailImages: ["/images/service-photos/safe3.webp", "/images/service-photos/safe4.webp"],
    short: "Specialist isolation technologies for controlled maintenance and operations.",
    headline: "Safe Isolation Solutions in Nigeria",
    intro: "Safe isolation protects people, plant and the environment whenever equipment must be opened for maintenance, inspection, repair or modification. T Triangle Limited helps operators in Nigeria select and deliver the right isolation method for each job, including methods that allow work to proceed while the rest of the system stays in service.\n\nThere is no single answer for every job. The right solution depends on the process fluid, pressure and temperature, the isolation philosophy of the operator, the risk assessment and the approved procedures.",
    isolationCases: [
      "An isolation valve is passing and cannot provide a reliable barrier",
      "There is no valve available at the point where isolation is required",
      "A valve, pipe section or flanged component must be replaced and a shutdown is costly",
      "A tie in or modification is needed on a live system",
      "Draining, venting or flaring the full system would be unsafe, slow or wasteful"
    ],
    isolationTechnologies: [
      {
        title: "Safe Isolation of passing valves",
        text: "The DBB SAVER from our partner Valvetight is designed to stop leakage through a double block and bleed arrangement or a single ball, gate or plug valve, so work can be carried out safely downstream. It is used on gas, liquefied gas and liquid systems, onshore, subsea, and offshore."
      },
      {
        title: "Pipeline isolation, line stopping and hot tapping",
        text: "Where no valve exists, or where only one section of a line needs to be worked on, plugging tools such as the Tecno Plug and BISEP from STATS Group create a leak tight barrier inside the pipe. The isolation is tested before work starts and monitored until the job is complete, while the rest of the line remains pressurised. Typical uses are valve replacement, tie ins, repairs and decommissioning."
      },
      {
        title: "Live isolation at flanged joints",
        text: "The AOGV (Add On Gate Valve) from Izomax is a temporary mechanical tool that inserts a spade into an existing flange connection while the system is live. Once the work is complete the tool is removed and the flange is restored with a new gasket and bolting. It suits valve replacement, tie ins and urgent repairs without hot work or permanent plant modification."
      }
    ],
    howWeWork: "1. Review of the scope, process conditions and your isolation standard\n\n2. Selection of a suitable method with the technology owner\n\n3. Support for the risk assessment, method statement and procedure approval\n\n4. Mobilisation, logistics and on site coordination in Nigeria\n\n5. Close out documentation after the isolation is removed",
    scope: [
      "Scope, process conditions and isolation standard review",
      "Method selection with the technology owner",
      "Risk assessment and procedure support",
      "Mobilisation, logistics and on site coordination",
      "Close out documentation"
    ],
    enquiry: "Please provide the fluid, pressure, temperature, line size, access, isolation challenge and isolation philosophy.",
    faqs: [
      {
        question: "What is safe isolation?",
        answer: "Safe isolation is the proven separation of equipment from sources of pressure, fluid or energy so that it can be opened and worked on without harm to people, plant or the environment."
      },
      {
        question: "Can a passing valve be isolated without a shutdown?",
        answer: "In many cases yes. Purpose built tools can secure a barrier behind a leaking valve, subject to the process conditions, a risk assessment and the approval of the operator."
      },
      {
        question: "How do you isolate a pipeline where there is no valve?",
        answer: "A plugging tool can be placed inside the pipe, either travelling through the line or inserted through a hot tap fitting, to form a temporary tested barrier at the required location."
      },
      {
        question: "Which method is right for my plant?",
        answer: "That depends on the fluid, pressure, temperature, line size, access and your isolation philosophy. Send us the details and we will recommend an option for your review."
      }
    ]
  },
  {
    slug: "equipment-rental",
    name: "Equipment Rental Services",
    image: "/images/service-photos/industrial.webp",
    detailImages: ["/images/service-photos/industrial.webp", "/images/service-photos/fluid1.webp"],
    short: "Temporary equipment rental options coordinated to your application and work schedule.",
    headline: "Equipment rental services in Nigeria: compressors, test units, pumps and tooling, ready for site",
    intro: "T Triangle Limited rents out a maintained fleet of air compressors, hydrostatic test units, pump spreads, torque tools and water jetting units for shutdowns, commissioning campaigns and emergency response. Every unit is delivered from Lagos or Port Harcourt, on its own or with trained operators.",
    rentalProblemRows: [
      ["Equipment is bought for one campaign", "Capital is tied up in a unit that then sits idle and still needs maintenance"],
      ["A hired unit arrives without certification or records", "It is turned back at the gate or fails the site inspection"],
      ["The unit has no lifting frame or weight plate", "Lifting and offshore mobilisation are delayed"],
      ["Equipment arrives without a competent operator", "The crew loses time, or the unit is run outside its limits"],
      ["A breakdown with no backup", "The shutdown or test programme overruns"]
    ],
    rentalBenefitRows: [
      ["T Triangle asset tag on every unit", "Each unit is traceable to its maintenance record"],
      ["Tare and gross weight plate", "Lifting can be planned before the unit arrives"],
      ["Certified lifting frame", "Units are ready for crane handling and for offshore and site mobilisation"],
      ["Maintenance records and certification", "The paperwork travels with the unit"],
      ["Dry hire or with operators", "Use your own crew, or have our trained operators run the unit"],
      ["Daily, weekly or campaign terms", "Pay for the period the job needs"],
      ["Delivery from Lagos or the Port Harcourt yard", "Short mobilisation to sites in the Lagos area and the Niger Delta"]
    ],
    rentalEquipment: [
      ["Air compressors", "Atlas Copco XRYS 577 high pressure diesel compressor", "Instrument and plant air, nitrogen generation support, blasting, pneumatic tooling"],
      ["Air compressors", "Atlas Copco XAHS 186 portable diesel compressor", "Plant and utility air, blasting, pneumatic tools and air driven test pumps"],
      ["Hydrostatic test units", "Hydratron DHDA66 air driven high pressure test unit", "Calibrated pressure testing of pipelines, spools and vessels"],
      ["Hydrostatic test units", "Hydratron DHDA118 air driven high pressure test unit", "Calibrated pressure testing of pipelines, spools and vessels"],
      ["Test recording", "Barton chart recorders", "A recorded pressure chart for each test"],
      ["Pump spreads", "Diesel pump unit TTL FP 001 (tare weight 1,728 kg)", "Dewatering, flooding, flushing, fluid transfer and mud pumping"],
      ["Pump spreads", "Diesel pump unit TTL LP 002 (tare weight 1,360 kg)", "Dewatering, flooding, flushing, fluid transfer and mud pumping"],
      ["Pump spreads", "Peerless and Sykes pump sets", "Pump spreads sized and manifolded to the flow and head of the job"],
      ["Torque and bolting", "alkitronic torque tools and controlled bolting equipment", "Flange management, controlled bolting and joint tightening, with trained technicians"],
      ["Water jetting", "Ultra high pressure water jetting units, up to 3,000 bar", "Surface preparation, heat exchanger and pipe cleaning, tank cleaning and cold cutting, with operators"],
      ["Spill response and safety", "Oil spill response equipment, Tier 1 and Tier 2", "Standby and response cover for marine and site operations"],
      ["Spill response and safety", "Safety equipment and PPE", "Site and shutdown support"]
    ],
    rentalHow: [
      "Share the requirement. Tell us the equipment type, capacity or specification, quantity, start date, duration and site.",
      "We review it. Our team checks the duty, the site conditions and the availability of the unit for your dates.",
      "Options and terms are confirmed. You receive the unit details, the rental period, the rate basis and whether operators are included.",
      "Delivery and handover. The unit is delivered from Lagos or Port Harcourt with its records, and handed over at site.",
      "Support during the rental. Our operators run the unit where you have asked for them, and we stay on call for the rental period.",
      "Collection. At the end of the period the unit is collected and checked back into the fleet."
    ],
    rentalSend: [
      "Equipment type and the duty it must meet, such as pressure, flow, head or torque",
      "Quantity",
      "Start date and rental period",
      "Site location and access, onshore or offshore",
      "Whether you need operators or technicians",
      "Any delivery, lifting or certification requirements of the site"
    ],
    rentalApplications: [
      ["Shutdowns and turnarounds", "Air compressors, torque and bolting tools, water jetting units"],
      ["Pre commissioning and commissioning", "Hydrostatic test units, chart recorders, compressors, pump spreads"],
      ["Pipeline flooding, cleaning and gauging", "Pump spreads, compressors"],
      ["Hydrostatic and leak testing", "Test units, chart recorders, compressors"],
      ["Dewatering, flushing and fluid transfer", "Diesel pump units and pump sets"],
      ["Heat exchanger, pipe and tank cleaning", "Water jetting units"],
      ["Emergency response", "Pump spreads, compressors, oil spill response equipment"]
    ],
    rentalReasons: [
      ["A fleet our own crews depend on", "The same units support T Triangle's process and pipeline services"],
      ["Operators who know the equipment", "Units can be supplied with trained operators and technicians"],
      ["Two delivery points", "Lagos workshop and Port Harcourt yard"],
      ["Certified management systems", "ISO 9001, ISO 14001 and ISO 45001"],
      ["A Nigerian company", "100% Nigerian owned, NCDMB registered, and a registered vendor on NipeX, with Nigeria LNG and with Shell Nigeria"],
      ["One accountable contact", "The requirement, the delivery and the handover are handled by one team"]
    ],
    scope: [],
    howWeWork: "",
    enquiry: "",
    enquiryDetails: [],
    faqs: [
      {
        question: "What equipment is available for rental?",
        answer: "Availability depends on the equipment type, specification, location and rental period. Share your requirement so suitable options can be checked."
      },
      {
        question: "Can I request equipment for a short-term job?",
        answer: "Yes. Include the expected dates and duration so availability and logistics can be confirmed for your requirement."
      },
      {
        question: "What information should I provide?",
        answer: "Provide the equipment duty, specification, quantity, rental dates, location and any delivery or site access requirements."
      }
    ]
  }
];
const featuredProjects = [
  {
    title: "Safe isolation without a shutdown at Nigeria LNG",
    image: "/images/service-photos/safe1.webp",
    imageAlt: "T Triangle technicians setting up DBB Saver safe isolation equipment at Nigeria LNG",
    client: "Nigeria LNG Limited",
    location: "GTS24 slug catcher, Bonny Island",
    period: "2026, ongoing",
    service: "Safe Isolation Solutions",
    serviceSlug: "safe-isolation-solutions",
    need: "A damaged 30 inch flange on the GTS24 slug catcher had to be repaired. Work of this kind normally calls for a shutdown.",
    did: "We isolated the work area with the Valvetight DBB Saver, which proves a positive isolation behind a passing valve, and prepared the DBB Saver hook up schematic for an NLNG pig trap.",
    outcome: "The isolation removed the need for a shutdown, so the repair could go ahead while the plant kept running."
  },
  {
    title: "Valve interlock systems for NLNG Train 7",
    image: "/images/service-photos/Valve-Intrelock.webp",
    imageAlt: "Alcatraz valve interlock fitted to a valve on the NLNG Train 7 Project",
    client: "Saipem Contracting Nigeria and Daewoo",
    location: "NLNG Train 7 Project, Bonny Island",
    period: "2025 to 2026",
    service: "Process Safety and Interlocks",
    serviceSlug: "safe-isolation-solutions",
    need: "A new LNG train needs its critical valves operated in a fixed, safe sequence from the first day of operation.",
    did: "We surveyed 442 valve topworks on site, took precision measurements and valve data, and supplied Alcatraz valve interlock systems and single key locks with full documentation.",
    outcome: "The site survey is complete and the supply of interlocks and single key locks is at an advanced stage."
  },
  {
    title: "Export line touchpoint remediation on the Bonga FPSO",
    image: "/images/service-photos/Bongo.webp",
    imageAlt: "T Triangle crew on the Bonga FPSO deck during the export line touchpoint campaign",
    client: "Shell Nigeria Exploration and Production Company (SNEPCo)",
    location: "Bonga FPSO, offshore Nigeria",
    period: "2025 to 2026, ongoing",
    service: "Asset Integrity and Engineered Access",
    serviceSlug: "touchpoint-engineering-access-creation",
    need: "Corrosion develops where a pipe rests on its support. On a live export line the touchpoint cannot be inspected or repaired until the pipe is lifted clear.",
    did: "We surveyed the touchpoints on the 20 inch and 36 inch export lines, developed the isometrics, and used Ovolifts jacking systems to create engineered access for corrosion remediation.",
    outcome: "Touchpoints on both export lines are being remediated while the lines stay in service."
  },
  {
    title: "Valve and equipment supply to the Bonga FPSO",
    image: "/images/service-photos/Bongofspo.webp",
    imageAlt: "Actuated valves prepared for delivery to the Bonga FPSO",
    client: "Shell Nigeria Exploration and Production Company (SNEPCo)",
    location: "Bonga FPSO, offshore Nigeria",
    period: "2019 to 2026, ongoing",
    service: "Valve Supply and Procurement",
    serviceSlug: "valve-optimisation-solutions",
    need: "An FPSO needs the right valves and spares on board before each maintenance window, built to the original specification.",
    did: "We have supplied valves worth more than USD 3 million, including customised three way ball valves and hydraulically actuated ball valves from Energy Valves for the 2022 turnaround. We also fabricated and supplied three 20 foot reefer containers, and supplied Weatherford pumps and spares.",
    outcome: "A supply relationship that has run since 2019."
  },
  {
    title: "Fabrication and hot dip galvanising for NLNG Train 7",
    image: "/images/service-photos/Gavinising.webp",
    imageAlt: "Fabrication and site installation works for the NLNG Train 7 Project",
    client: "Daewoo",
    location: "NLNG Train 7 Project, Bonny Island",
    period: "2021 to 2025",
    service: "Fabrication and Galvanising",
    serviceSlug: "flange-management-services",
    need: "Civil works on a project of this size depend on a steady flow of fabricated steel and site materials.",
    did: "We fabricated and hot dip galvanised insert plates with anchor hooks for slabs, walls and construction joints, fabricated and installed the project fence, and supplied steel plates, cables, tools and consumables.",
    outcome: "Fabricated steel and materials supplied to the Train 7 construction site from 2021 to 2025."
  },
  {
    title: "Solenoid interlocks for the Port Harcourt Refinery rehabilitation",
    image: "/images/service-photos/valve3.webp",
    imageAlt: "Alcatraz solenoid interlock supplied for the Port Harcourt Refinery rehabilitation",
    client: "Tecnimont Nigeria",
    location: "Port Harcourt Refining Company, Port Harcourt",
    period: "2023",
    service: "Process Safety and Interlocks",
    serviceSlug: "safe-isolation-solutions",
    need: "A refinery being brought back into service needs its valve operations tied to the control system, so that a valve can move only when the process allows it.",
    did: "We supplied 147 Alcatraz solenoid interlocks in two lots, of 107 and 40 units.",
    outcome: "Interlocked valve operation delivered for the rehabilitation project."
  }
];
const projectGroups = [
  {
    title: "Process safety, valves and interlocks",
    projects: [
      ["AKK gas pipeline pig traps", "AKK Project", "2023", "Supplied and installed Alcatraz interlocks with sequence control units on 5 pig trap systems"],
      ["Butterfly valve repair", "Flour Mills of Nigeria", "2026", "Repaired and calibrated 20 butterfly valves"],
      ["Valve supply", "Shell companies in Nigeria", "2023 to 2025", "Supplied ball, check, butterfly and control valves, with valve spares"]
    ]
  },
  {
    title: "Asset integrity, inspection and emissions",
    projects: [
      ["Usan FPSO pipe support campaign", "ExxonMobil", "2025", "Supplied Ovolifts jacks, with training"],
      ["LNG pump column and storage tank inspection", "Nigeria LNG", "2026", "Boroscopic inspection"],
      ["Oben Gas Plant", "Seplat Energy", "2021 to 2023", "Fugitive emission inspection, flare measurement, leak detection and repair"],
      ["Amukpe Gas Plant", "Seplat Energy", "2023", "Leak detection and repair, with calibration and on site training on the PHX42 analyser"],
      ["OML 13 and BFS II projects", "EPC contractors", "2022 to 2023", "Blasting and painting of pipes, separator vessels and structures"]
    ]
  },
  {
    title: "Fabrication, construction and offshore support",
    projects: [
      ["Sapele gas scrubber and heating mechanism", "Inez Global", "2022", "Front end and detailed engineering design, construction, installation and commissioning"],
      ["Agbada closed drain skid", "SPDC, through Hazcon", "2019", "Drawing review, shop and weld map drawings, procurement, MPI testing, blasting and painting, on skid instrumentation, factory acceptance test and load out"],
      ["Ewo field support", "GHL and Marine Platforms", "2022 to 2023", "Procurement, fabrication and installation support on board the Normand Sirius"],
      ["Brawal Onne", "Century Energy and Marine Platforms", "2022", "Fabrication and installation support on board the Boka Pegasus, with ROV and winch mobilisation"],
      ["Bonga engineering support", "SNEPCo, through Marine Platforms", "2019", "Fabricated a riser recovery frame, padeyes, drip trays, diving LARS grillages and a hang off frame"],
      ["Akpo light well intervention", "Total, through Marine Platforms", "2019", "Fabricated moonpool grillages, a coiled tubing deployment frame and an ROV tooling basket refurbishment"],
      ["Helipad", "Elcrest E&P", "2023", "Engineering design and construction"],
      ["Insulated equipment container", "Daystar Power", "2025", "Built a 40 foot insulated container with 60 minute fire rated Rockwool panels and a raised floor"]
    ]
  },
  {
    title: "Power, instrumentation and specialist supply",
    projects: [
      ["Imo River AGG station, OML 11", "NNPC E&P Limited", "2024", "Supplied and installed 250 UPS batteries"],
      ["Oloma flow station, Bonny, OML 11", "NNPC E&P Limited", "2024", "Supplied, installed and modified a UPS system with 50 batteries"],
      ["Pressure reduction and metering station", "Shell Nigeria Gas", "2024 to 2025", "Supplied and hot swap installed 63 UPS batteries"],
      ["250 kWp solar power system", "SPIE", "2023", "Installation and commissioning support"],
      ["50 kVA solar power system", "Accentgate", "2024", "Supply and installation"],
      ["Analyser equipment and spares", "Nigeria LNG", "2022 to 2026", "Supplied Teledyne analysers, detectors and spares"]
    ]
  }
];
featuredProjects.map((project) => ({
  slug: project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  category: project.service,
  title: project.title,
  image: project.image,
  imageAlt: project.imageAlt,
  summary: project.outcome
}));
const partners = [
  {
    name: "OVOLIFTS",
    slug: "ovolifts",
    image: "/images/oems1.webp",
    short: "Lifting solutions for industrial and operational requirements.",
    detail: "For lifting enquiries, the equipment choice depends on the load, lift height, duty cycle, site conditions and applicable safety requirements. T Triangle can help frame these details and coordinate a discussion about relevant OVOLIFTS options."
  },
  {
    name: "Valvetight",
    slug: "valvetight",
    image: "/images/oems3.webp",
    short: "Monitored vacuum isolation for safe work behind passing valves.",
    detail: "Valvetight DBB Saver technology creates, maintains, controls and monitors a vacuum in the bleed volume behind passing valves. T Triangle delivers the isolation review, hook up design, trained crew and completed bolting work in Nigeria."
  },
  {
    name: "Alcatraz Interlocks",
    slug: "alcatraz",
    image: "/images/oems19.webp",
    short: "Mechanical, electro-mechanical and digital valve sequence control.",
    detail: "Alcatraz Interlocks turn safety-critical valve procedures into keyed sequences that cannot be operated out of order. T Triangle supplies, surveys, installs and supports these systems across Nigeria and Namibia."
  },
  {
    name: "Izomax",
    slug: "izomax",
    image: "/images/oem24.webp",
    short: "Positive isolation at a live flange without a shutdown.",
    detail: "T Triangle Limited works with Izomax to deliver AOGV Add On Gate Valve isolations in Nigeria. The technology fits around an existing flange joint and inserts a mechanical spade, creating positive isolation without hot work or a permanent change."
  },
  {
    name: "DKME",
    slug: "dkme",
    image: "/images/oem25.webp",
    short: "Code-certified heat exchangers, pressure vessels and process equipment.",
    detail: "T Triangle Limited works with DKME of Korea to support Nigerian operators with shell and tube heat exchangers, replacement tube bundles, pressure vessels, reactors, columns and boilers."
  },
  {
    name: "Modec",
    slug: "modec",
    image: "/images/oems2.webp",
    short: "Portable valve actuators for safer, faster valve operation.",
    detail: "Modec is a French manufacturer of portable valve actuators and pneumatic motors. T Triangle Limited supplies and supports the range in Nigeria with the correct adaptors, torque settings, demonstrations and field support."
  }
];
const additionalPartnerLogos = Array.from({ length: 19 }, (_, index) => {
  const logoNumber = index + 7;
  const imagePrefix = logoNumber >= 24 ? "oem" : "oems";
  return {
    image: `/images/${imagePrefix}${logoNumber}.webp`,
    alt: `Additional OEM and technology partner logo ${index + 1}`
  };
});
const markets = ["Oil & Gas", "Energy & Power", "Industrial & Manufacturing", "Marine & Offshore", "Construction & Process Industries"];
const why = [
  ["Application-led support", "We understand the requirement, operating conditions and intended outcome first."],
  ["Equipment & technical coordination", "We help identify suitable products, equipment and specialist options."],
  ["Safety-conscious delivery", "We consider work scope, site requirements and technical documentation."],
  ["Relevant technical partnerships", "We work with approved OEMs and technology partners where applicable."],
  ["Clear communication", "Sharing specifications and progressing an enquiry is straightforward."]
];
const insightCategories = [
  "Maintenance & Reliability",
  "Technology Explained",
  "Project Insights",
  "Technical Articles"
];
const insights = [
  {
    slug: "signs-an-industrial-valve-needs-attention",
    title: "Five signs an industrial valve needs attention",
    cat: "Maintenance & Reliability",
    excerpt: "Leakage, changing response and unusual noise can all point to a valve issue. Learn what to observe before planning the next step.",
    readingTime: "5 min read",
    image: "/images/service-photos/valve1.webp",
    imageAlt: "Industrial valve equipment",
    featured: true,
    sections: [
      {
        heading: "Look for changes, not just failures",
        paragraphs: [
          "A valve can show warning signs well before it stops working. External leakage, a change in control response, unusual vibration or noise, corrosion, and a rising actuator effort are all reasons to take a closer look.",
          "A single symptom does not identify the cause. The same change can come from the valve, actuator, instrument signal, process conditions or connected piping."
        ]
      },
      {
        heading: "Put the observation in context",
        paragraphs: [
          "Record when the issue occurs, the valve position, process conditions and any recent maintenance or operating changes. Compare the behaviour with available trends and equipment records.",
          "Do not adjust or inspect equipment in service unless the approved operating procedure allows it. Isolation, access and inspection should follow site safety requirements."
        ]
      },
      {
        heading: "Turn observations into a maintenance plan",
        paragraphs: [
          "Clear observations help maintenance teams decide whether to monitor, inspect, repair or replace a valve. Include the valve tag, service, symptom, frequency and any supporting photographs or instrument data in the work request."
        ]
      }
    ],
    takeaways: [
      "Record symptoms with time and process context.",
      "Check actuator, controls and piping as well as the valve.",
      "Follow approved site procedures before intervention."
    ]
  },
  {
    slug: "preparing-for-a-planned-shutdown",
    title: "Preparing for a planned shutdown",
    cat: "Project Insights",
    excerpt: "A practical shutdown starts with a clear work scope, realistic priorities and early coordination of people, equipment and site requirements.",
    readingTime: "1 min read",
    author: "T Triangle Engineering Team",
    publishedAt: "2026-12-28",
    image: "/images/service-photos/LNG.webp",
    imageAlt: "Industrial LNG facility used for shutdown planning",
    sections: [
      {
        heading: "Define the work before the window",
        paragraphs: [
          "Collect equipment lists, inspection findings, maintenance requests and known defects early. Turn them into work packs that describe the task, required resources, tools, parts, access and acceptance criteria.",
          "Separate critical work from tasks that can safely be deferred. A prioritised scope helps teams protect the shutdown window when conditions change."
        ]
      },
      {
        heading: "Coordinate constraints and dependencies",
        paragraphs: [
          "Review long-lead parts, specialist support, lifting or access needs, permits and isolation requirements. Identify which tasks depend on other work being completed first and share those dependencies with the planning team.",
          "Confirm responsibilities and communication routes across operations, maintenance, contractors and suppliers before work begins."
        ]
      },
      {
        heading: "Plan for a controlled return to service",
        paragraphs: [
          "Include inspection, testing, documentation and handover in the schedule—not only repair activities. The required checks and sign-offs should be agreed with the responsible site team and applicable procedures."
        ]
      }
    ],
    takeaways: [
      "Build work packs around scope, resources and acceptance criteria.",
      "Resolve access, parts and specialist-support needs early.",
      "Schedule testing and handover as part of the shutdown plan."
    ]
  },
  {
    slug: "what-is-pipeline-pigging",
    title: "What is pipeline pigging?",
    cat: "Technology Explained",
    excerpt: "Pipeline pigs can support cleaning, product separation and inspection. The right tool depends on the line, the task and the operating conditions.",
    readingTime: "5 min read",
    image: "/images/service-photos/fluid1.webp",
    imageAlt: "Pipeline and fluid transfer equipment",
    sections: [
      {
        heading: "A tool that travels through the line",
        paragraphs: [
          "A pipeline pig is a device introduced into a pipeline and moved by the flow or another approved method. Depending on its design and the job, it may remove deposits, separate batches, displace product or collect inspection data.",
          "Pigging is not suitable for every line. Internal restrictions, bends, valves, branches, changes in diameter and the condition of the line all affect whether a tool can pass safely."
        ]
      },
      {
        heading: "Match the pig to the purpose",
        paragraphs: [
          "Cleaning, batching and inspection have different requirements. Tool type, materials, sealing elements and instrumentation should be selected for the pipeline geometry, transported product, pressure and temperature limits, and the intended result."
        ]
      },
      {
        heading: "Plan the complete operation",
        paragraphs: [
          "A pigging plan considers launch and receive facilities, line isolation, communication, monitoring, product handling and contingency arrangements. Use the site-approved procedure and specialist assessment for the specific line."
        ]
      }
    ],
    takeaways: [
      "Start with the objective: clean, separate, displace or inspect.",
      "Check line geometry and operating limits before tool selection.",
      "Plan launch, receipt, monitoring and contingencies together."
    ]
  },
  {
    slug: "why-flange-leaks-occur",
    title: "Why flange leaks occur",
    cat: "Technical Articles",
    excerpt: "Flange leakage can involve gasket condition, joint assembly, alignment or operating changes. Treat the cause—not just the visible leak.",
    readingTime: "6 min read",
    image: "/images/service-photos/flange2.webp",
    imageAlt: "Industrial flange and pipework",
    sections: [
      {
        heading: "The joint has to work as a system",
        paragraphs: [
          "A flanged joint depends on compatible components assembled in a controlled way. Gasket selection, flange-face condition, alignment, fastener condition and the applied bolt load all influence sealing performance.",
          "Temperature or pressure changes, vibration, corrosion and pipe movement can also affect a joint during service."
        ]
      },
      {
        heading: "Investigate before re-tightening",
        paragraphs: [
          "A visible leak does not reveal the underlying cause. Re-tightening a pressurised joint without an approved procedure can create additional risk and may damage the joint or expose personnel to the process fluid.",
          "Follow site leak-response and isolation procedures. Record the service, joint details, operating conditions and any recent assembly or maintenance work for a planned assessment."
        ]
      },
      {
        heading: "Improve reliability at reassembly",
        paragraphs: [
          "When the joint is safely available for work, inspect the flange faces and fasteners, confirm component compatibility and use an approved assembly method. Documenting materials, method and inspection results supports future troubleshooting."
        ]
      }
    ],
    takeaways: [
      "Consider gasket, flange faces, alignment and bolting together.",
      "Do not treat re-tightening as a universal leak fix.",
      "Use approved isolation and assembly procedures."
    ]
  },
  {
    slug: "when-controlled-bolting-is-used",
    title: "When is controlled bolting used?",
    cat: "Technology Explained",
    excerpt: "Controlled bolting methods help achieve a specified joint load where accuracy, repeatability or access make conventional tightening unsuitable.",
    readingTime: "5 min read",
    image: "/images/service-photos/bolt1.webp",
    imageAlt: "Industrial bolting and torquing equipment",
    sections: [
      {
        heading: "When repeatability matters",
        paragraphs: [
          "Controlled bolting may be considered for critical joints, large fasteners, limited access or applications where a defined and repeatable assembly method is required.",
          "Torque tools, hydraulic tensioners and other methods each have different operating principles and constraints. The choice should reflect the joint design and approved engineering requirements."
        ]
      },
      {
        heading: "What the selection depends on",
        paragraphs: [
          "Useful information includes fastener size and grade, joint configuration, target load or torque, lubrication, available access, tool clearance and site conditions. The responsible engineer or procedure should define the required values and sequence."
        ]
      },
      {
        heading: "Control the method as well as the tool",
        paragraphs: [
          "Correct tool condition, calibration status, operator competence, tightening sequence and recording are all part of a controlled bolting activity. Follow the project specification and equipment instructions for the application."
        ]
      }
    ],
    takeaways: [
      "Select the method from the joint requirements, not convenience alone.",
      "Use specified loads, sequences and suitable tools.",
      "Record the method and results for traceability."
    ]
  },
  {
    slug: "preventive-versus-reactive-maintenance",
    title: "Preventive vs reactive maintenance",
    cat: "Maintenance & Reliability",
    excerpt: "Compare planned maintenance with responding after a failure, and see how asset criticality and condition can guide a balanced approach.",
    readingTime: "5 min read",
    image: "/images/service-photos/safe2.webp",
    imageAlt: "Industrial equipment prepared for maintenance",
    sections: [
      {
        heading: "Two different responses to equipment risk",
        paragraphs: [
          "Preventive maintenance is planned before a known failure point or at a defined interval. Reactive maintenance is carried out after a fault or failure has occurred.",
          "Neither approach fits every asset. The consequences of failure, available condition information, maintenance access and the cost of intervention all matter."
        ]
      },
      {
        heading: "Use criticality and evidence",
        paragraphs: [
          "For equipment with significant safety, environmental or operational consequences, a planned inspection or maintenance strategy may reduce exposure to unexpected failure. For low-consequence items, a simpler approach may be appropriate.",
          "Condition monitoring, maintenance history and failure data can help refine task intervals and identify when a plan is no longer effective."
        ]
      },
      {
        heading: "Review the strategy over time",
        paragraphs: [
          "Track recurring faults, downtime, parts use and work-order findings. Use these records to adjust the strategy with the responsible engineering and operations teams."
        ]
      }
    ],
    takeaways: [
      "Choose a strategy based on failure consequences and evidence.",
      "Review maintenance intervals when condition or operating duty changes.",
      "Use work history to improve the plan over time."
    ]
  }
];
const _sfc_main$2 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
  const _component_Logo = __nuxt_component_0;
  const _component_NuxtLink = __nuxt_component_1$1;
  _push(`<footer${ssrRenderAttrs(mergeProps({ class: "relative overflow-hidden bg-brand-dark pt-20 text-sm text-white/70" }, _attrs))}><div class="blueprint absolute inset-0 opacity-40"></div><div class="container-x relative grid gap-12 pb-14 md:grid-cols-2 lg:grid-cols-[1.3fr_.8fr_1.1fr_1.3fr]"><div>`);
  _push(ssrRenderComponent(_component_Logo, { class: "text-white" }, null, _parent));
  _push(`<p class="mt-6 max-w-xs leading-relaxed">Engineering and technical solutions for critical industrial operations across Africa.</p>`);
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/contact",
    class: "btn btn-red mt-6"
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
  _push(`</div><div><h2 class="mb-5 font-display text-lg font-bold uppercase tracking-wider !text-white">Company</h2><ul class="space-y-2.5"><!--[-->`);
  ssrRenderList("nav" in _ctx ? _ctx.nav : unref(nav), (n) => {
    _push(`<li>`);
    _push(ssrRenderComponent(_component_NuxtLink, {
      to: n.to,
      class: "transition hover:text-white"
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
    _push(`</li>`);
  });
  _push(`<!--]--></ul></div><div><h2 class="mb-5 font-display text-lg font-bold uppercase tracking-wider !text-white">Services</h2><ul class="space-y-2.5"><!--[-->`);
  ssrRenderList("services" in _ctx ? _ctx.services : unref(services), (s) => {
    _push(`<li>`);
    _push(ssrRenderComponent(_component_NuxtLink, {
      to: `/services/${s.slug}`,
      class: "transition hover:text-white"
    }, {
      default: withCtx((_, _push2, _parent2, _scopeId) => {
        if (_push2) {
          _push2(`${ssrInterpolate(s.name.split(" (")[0])}`);
        } else {
          return [
            createTextVNode(toDisplayString(s.name.split(" (")[0]), 1)
          ];
        }
      }),
      _: 2
    }, _parent));
    _push(`</li>`);
  });
  _push(`<!--]--></ul></div><div><h2 class="mb-5 font-display text-lg font-bold uppercase tracking-wider !text-white">Offices</h2><p><strong class="text-white">Nigeria</strong><br>${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).ng.address)}<br><a${ssrRenderAttr("href", `tel:${("contact" in _ctx ? _ctx.contact : unref(contact)).ng.phone.replace(/\s/g, "")}`)} class="hover:text-white">${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).ng.phone)}</a></p><p class="mt-4"><strong class="text-white">Namibia</strong><br>${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).na.address)}<br><a${ssrRenderAttr("href", `tel:${("contact" in _ctx ? _ctx.contact : unref(contact)).na.phone.replace(/\s/g, "")}`)} class="hover:text-white">${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).na.phone)}</a></p><a${ssrRenderAttr("href", `mailto:${("contact" in _ctx ? _ctx.contact : unref(contact)).email}`)} class="mt-4 inline-block font-semibold text-white">${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).email)}</a></div></div><div class="relative border-t border-white/10 py-5 text-center text-xs">© ${ssrInterpolate((/* @__PURE__ */ new Date()).getFullYear())} T Triangle Limited. All rights reserved. · `);
  _push(ssrRenderComponent(_component_NuxtLink, {
    to: "/privacy",
    class: "underline hover:text-white"
  }, {
    default: withCtx((_, _push2, _parent2, _scopeId) => {
      if (_push2) {
        _push2(`Privacy Policy`);
      } else {
        return [
          createTextVNode("Privacy Policy")
        ];
      }
    }),
    _: 1
  }, _parent));
  _push(`</div></footer>`);
}
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AppFooter.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const __nuxt_component_1 = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["ssrRender", _sfc_ssrRender]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "error",
  __ssrInlineRender: true,
  setup(__props) {
    const error = /* @__PURE__ */ useError();
    const statusCode = computed(() => error.value?.statusCode || 404);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_1$1;
      const _component_Logo = __nuxt_component_0;
      const _component_AppFooter = __nuxt_component_1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "flex min-h-screen flex-col bg-brand-mist text-slate-700" }, _attrs))}><header class="border-b bg-white"><div class="container-x flex h-20 items-center justify-between">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        "aria-label": "T Triangle Limited home"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_Logo, { class: "text-brand-dark" }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_Logo, { class: "text-brand-dark" })
            ];
          }
        }),
        _: 1
      }, _parent));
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
      _push(`</div></header><main class="container-x flex flex-1 items-center py-20"><div class="max-w-2xl"><p class="eyebrow">Error ${ssrInterpolate(unref(statusCode))}</p><h1 class="text-5xl sm:text-7xl">Page not found</h1><p class="mt-6 text-lg">The page you requested does not exist or may have moved. You can return to the homepage or explore our services.</p><div class="mt-8 flex flex-wrap gap-3">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "btn btn-red"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Go to Homepage`);
          } else {
            return [
              createTextVNode("Go to Homepage")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/services",
        class: "btn btn-outline"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Explore Services`);
          } else {
            return [
              createTextVNode("Explore Services")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<a${ssrRenderAttr("href", `tel:${("contact" in _ctx ? _ctx.contact : unref(contact)).ng.phone.replace(/\s/g, "")}`)} class="btn btn-outline">${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).ng.phone)}</a></div></div></main>`);
      _push(ssrRenderComponent(_component_AppFooter, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("error.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = {
  __name: "nuxt-root",
  __ssrInlineRender: true,
  setup(__props) {
    const IslandRenderer = () => null;
    const nuxtApp = useNuxtApp();
    nuxtApp.deferHydration();
    nuxtApp.ssrContext.url;
    const SingleRenderer = false;
    provide(PageRouteSymbol, useRoute());
    nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
    const error = /* @__PURE__ */ useError();
    const abortRender = error.value && !nuxtApp.ssrContext.error;
    function invokeAppErrorHandler(err, target, info) {
      const errorHandler = nuxtApp.vueApp.config.errorHandler;
      if (errorHandler && !errorHandler.__nuxt_default) {
        try {
          errorHandler(err, target, info);
        } catch (handlerError) {
          console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
        }
      }
    }
    onErrorCaptured((err, target, info) => {
      nuxtApp.hooks.callHook("vue:error", err, target, info).catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
      {
        const p = nuxtApp.runWithContext(() => showError(err));
        onServerPrefetch(() => p);
        invokeAppErrorHandler(err, target, info);
        return false;
      }
    });
    const islandContext = nuxtApp.ssrContext.islandContext;
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderSuspense(_push, {
        default: () => {
          if (unref(abortRender)) {
            _push(`<div></div>`);
          } else if (unref(error)) {
            _push(ssrRenderComponent(unref(_sfc_main$1), { error: unref(error) }, null, _parent));
          } else if (unref(islandContext)) {
            _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
          } else if (unref(SingleRenderer)) {
            ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
          } else {
            _push(ssrRenderComponent(unref(_sfc_main$4), null, null, _parent));
          }
        },
        _: 1
      });
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("node_modules/nuxt/dist/app/components/nuxt-root.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
let entry;
{
  entry = async function createNuxtAppServer(ssrContext) {
    const vueApp = createApp(_sfc_main);
    const nuxt = createNuxtApp({ vueApp, ssrContext });
    try {
      await applyPlugins(nuxt, plugins);
      await nuxt.hooks.callHook("app:created", vueApp);
    } catch (error) {
      await nuxt.hooks.callHook("app:error", error);
      nuxt.payload.error ||= createError(error);
    }
    if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) {
      throw new Error("skipping render");
    }
    return vueApp;
  };
}
const entry_default = ((ssrContext) => entry(ssrContext));
export {
  __nuxt_component_1$1 as _,
  _export_sfc as a,
  additionalPartnerLogos as b,
  contact as c,
  useRoute as d,
  entry_default as default,
  createError as e,
  projectGroups as f,
  insightCategories as g,
  featuredProjects as h,
  insights as i,
  __nuxt_component_0 as j,
  nav as k,
  __nuxt_component_1 as l,
  markets as m,
  navigateTo as n,
  partners as p,
  services as s,
  useHead as u,
  why as w
};
//# sourceMappingURL=server.mjs.map
