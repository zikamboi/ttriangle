import { d as useRoute, s as services, p as partners, c as contact } from './server.mjs';
import { defineComponent, reactive, ref, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';

const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "EnquiryForm",
  __ssrInlineRender: true,
  props: {
    preset: {}
  },
  setup(__props) {
    const props = __props;
    const route = useRoute();
    const f = reactive({
      name: "",
      company: "",
      email: "",
      phone: "",
      country: "",
      location: "",
      service: props.preset || route.query.service || "",
      technology: route.query.technology || "",
      type: "",
      details: "",
      date: "",
      consent: false,
      website: ""
    });
    ref(null);
    const fileError = ref("");
    const status = ref("idle");
    const types = ["Quotation", "Technical consultation", "Maintenance / service", "Equipment rental", "Product procurement", "Project support", "Other"];
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<form${ssrRenderAttrs(mergeProps({ class: "grid gap-4 sm:grid-cols-2" }, _attrs))}><input${ssrRenderAttr("value", unref(f).website)} tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" name="website"><div><label for="full-name" class="mb-1 block text-sm font-medium text-slate-800">Full name <span aria-hidden="true">*</span></label><input id="full-name"${ssrRenderAttr("value", unref(f).name)} name="fullName" required autocomplete="name" class="input" placeholder="Your full name"></div><div><label for="company" class="mb-1 block text-sm font-medium text-slate-800">Company / organisation</label><input id="company"${ssrRenderAttr("value", unref(f).company)} name="company" autocomplete="organization" class="input" placeholder="Company name"></div><div><label for="work-email" class="mb-1 block text-sm font-medium text-slate-800">Work email <span aria-hidden="true">*</span></label><input id="work-email"${ssrRenderAttr("value", unref(f).email)} name="email" required type="email" autocomplete="email" class="input" placeholder="name@company.com"></div><div><label for="phone" class="mb-1 block text-sm font-medium text-slate-800">Phone / WhatsApp</label><input id="phone"${ssrRenderAttr("value", unref(f).phone)} name="phone" type="tel" autocomplete="tel" class="input" placeholder="+234..."></div><div><label for="country" class="mb-1 block text-sm font-medium text-slate-800">Country</label><input id="country"${ssrRenderAttr("value", unref(f).country)} name="country" autocomplete="country-name" class="input" placeholder="Country"></div><div><label for="location" class="mb-1 block text-sm font-medium text-slate-800">Project / site location</label><input id="location"${ssrRenderAttr("value", unref(f).location)} name="location" autocomplete="address-level2" class="input" placeholder="City or site"></div><div><label for="service" class="mb-1 block text-sm font-medium text-slate-800">Service required</label><select id="service" name="service" class="input"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(f).service) ? ssrLooseContain(unref(f).service, "") : ssrLooseEqual(unref(f).service, "")) ? " selected" : ""}>Select a service</option><!--[-->`);
      ssrRenderList("services" in _ctx ? _ctx.services : unref(services), (s) => {
        _push(`<option${ssrRenderAttr("value", s.slug)}${ssrIncludeBooleanAttr(Array.isArray(unref(f).service) ? ssrLooseContain(unref(f).service, s.slug) : ssrLooseEqual(unref(f).service, s.slug)) ? " selected" : ""}>${ssrInterpolate(s.name)}</option>`);
      });
      _push(`<!--]--><option value="specialised-oem"${ssrIncludeBooleanAttr(Array.isArray(unref(f).service) ? ssrLooseContain(unref(f).service, "specialised-oem") : ssrLooseEqual(unref(f).service, "specialised-oem")) ? " selected" : ""}>Specialised OEM Solution</option><option value="other"${ssrIncludeBooleanAttr(Array.isArray(unref(f).service) ? ssrLooseContain(unref(f).service, "other") : ssrLooseEqual(unref(f).service, "other")) ? " selected" : ""}>Other / Not sure</option></select></div><div><label for="enquiry-type" class="mb-1 block text-sm font-medium text-slate-800">Enquiry type</label><select id="enquiry-type" name="enquiryType" class="input"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(f).type) ? ssrLooseContain(unref(f).type, "") : ssrLooseEqual(unref(f).type, "")) ? " selected" : ""}>Select enquiry type</option><!--[-->`);
      ssrRenderList(types, (t) => {
        _push(`<option${ssrIncludeBooleanAttr(Array.isArray(unref(f).type) ? ssrLooseContain(unref(f).type, null) : ssrLooseEqual(unref(f).type, null)) ? " selected" : ""}>${ssrInterpolate(t)}</option>`);
      });
      _push(`<!--]--></select></div>`);
      if (unref(f).service === "specialised-oem") {
        _push(`<div><label for="technology" class="mb-1 block text-sm font-medium text-slate-800">Technology of interest</label><select id="technology" name="technology" class="input"><option value=""${ssrIncludeBooleanAttr(Array.isArray(unref(f).technology) ? ssrLooseContain(unref(f).technology, "") : ssrLooseEqual(unref(f).technology, "")) ? " selected" : ""}>Select technology</option><!--[-->`);
        ssrRenderList("partners" in _ctx ? _ctx.partners : unref(partners), (p) => {
          _push(`<option${ssrRenderAttr("value", p.name)}${ssrIncludeBooleanAttr(Array.isArray(unref(f).technology) ? ssrLooseContain(unref(f).technology, p.name) : ssrLooseEqual(unref(f).technology, p.name)) ? " selected" : ""}>${ssrInterpolate(p.name)}</option>`);
        });
        _push(`<!--]--></select></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div><label for="target-date" class="mb-1 block text-sm font-medium text-slate-800">Target start or delivery date (optional)</label><input id="target-date"${ssrRenderAttr("value", unref(f).date)} name="targetDate" type="date" class="input"></div><div class="sm:col-span-2"><label for="details" class="mb-1 block text-sm font-medium text-slate-800">Equipment / application / specification</label><textarea id="details" name="details" rows="5" class="input" placeholder="Describe your requirement">${ssrInterpolate(unref(f).details)}</textarea></div><div class="sm:col-span-2"><input type="file" class="input" accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.png,.jpg,.jpeg,.zip" aria-label="Upload RFQ, datasheet, drawing or photo"><p class="mt-1 text-xs text-slate-500">Optional: RFQ, datasheet, drawing or photo (max 5 MB).</p>`);
      if (unref(fileError)) {
        _push(`<p class="text-xs text-brand-red">${ssrInterpolate(unref(fileError))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><label class="flex items-start gap-3 text-xs text-slate-600 sm:col-span-2"><input${ssrIncludeBooleanAttr(Array.isArray(unref(f).consent) ? ssrLooseContain(unref(f).consent, null) : unref(f).consent) ? " checked" : ""} type="checkbox" required class="mt-0.5"> I agree to T Triangle Limited processing my details to respond to this enquiry. </label><button class="btn btn-red sm:col-span-2"${ssrIncludeBooleanAttr(unref(status) === "sending") ? " disabled" : ""}>${ssrInterpolate(unref(status) === "sending" ? "Sending\u2026" : "Send Enquiry \u2192")}</button>`);
      if (unref(status) === "error") {
        _push(`<p class="text-sm text-brand-red sm:col-span-2">Something went wrong. Please try again or email ${ssrInterpolate(("contact" in _ctx ? _ctx.contact : unref(contact)).email)}.</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</form>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/EnquiryForm.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as _ };
//# sourceMappingURL=EnquiryForm-BMhkh1w0.mjs.map
