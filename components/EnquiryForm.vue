<script setup lang="ts">
const props = defineProps<{ preset?: string }>()
const route = useRoute()
const f = reactive({
  name: '', company: '', email: '', phone: '', country: '', location: '',
  service: props.preset || (route.query.service as string) || '', technology: (route.query.technology as string) || '', type: '', details: '', date: '', consent: false, website: ''
})
const file = ref<File | null>(null)
const fileError = ref('')
const status = ref<'idle' | 'sending' | 'error'>('idle')
const types = ['Quotation', 'Technical consultation', 'Maintenance / service', 'Equipment rental', 'Product procurement', 'Project support', 'Other']

function onFile(e: Event) {
  const x = (e.target as HTMLInputElement).files?.[0] || null
  fileError.value = x && x.size > 5 * 1024 * 1024 ? 'File is larger than 5 MB.' : ''
  file.value = fileError.value ? null : x
}
async function submit() {
  status.value = 'sending'
  try {
    const fd = new FormData()
    Object.entries(f).forEach(([k, v]) => fd.append(k, String(v)))
    fd.append('attribution', JSON.stringify(getAttribution()))
    if (file.value) fd.append('file', file.value)
    await $fetch('/api/enquiry', { method: 'POST', body: fd })
    await navigateTo('/thank-you') // conversion is tracked on that page
  } catch { status.value = 'error' }
}
</script>
<template>
  <form @submit.prevent="submit" class="grid gap-4 sm:grid-cols-2">
    <input v-model="f.website" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" name="website" />
    <div>
      <label for="full-name" class="mb-1 block text-sm font-medium text-slate-800">Full name <span aria-hidden="true">*</span></label>
      <input id="full-name" v-model="f.name" name="fullName" required autocomplete="name" class="input" placeholder="Your full name" />
    </div>
    <div>
      <label for="company" class="mb-1 block text-sm font-medium text-slate-800">Company / organisation</label>
      <input id="company" v-model="f.company" name="company" autocomplete="organization" class="input" placeholder="Company name" />
    </div>
    <div>
      <label for="work-email" class="mb-1 block text-sm font-medium text-slate-800">Work email <span aria-hidden="true">*</span></label>
      <input id="work-email" v-model="f.email" name="email" required type="email" autocomplete="email" class="input" placeholder="name@company.com" />
    </div>
    <div>
      <label for="phone" class="mb-1 block text-sm font-medium text-slate-800">Phone / WhatsApp</label>
      <input id="phone" v-model="f.phone" name="phone" type="tel" autocomplete="tel" class="input" placeholder="+234..." />
    </div>
    <div>
      <label for="country" class="mb-1 block text-sm font-medium text-slate-800">Country</label>
      <input id="country" v-model="f.country" name="country" autocomplete="country-name" class="input" placeholder="Country" />
    </div>
    <div>
      <label for="location" class="mb-1 block text-sm font-medium text-slate-800">Project / site location</label>
      <input id="location" v-model="f.location" name="location" autocomplete="address-level2" class="input" placeholder="City or site" />
    </div>
    <div>
      <label for="service" class="mb-1 block text-sm font-medium text-slate-800">Service required</label>
      <select id="service" v-model="f.service" name="service" class="input">
        <option value="">Select a service</option>
        <option v-for="s in services" :key="s.slug" :value="s.slug">{{ s.name }}</option>
        <option value="specialised-oem">Specialised OEM Solution</option>
        <option value="other">Other / Not sure</option>
      </select>
    </div>
    <div>
      <label for="enquiry-type" class="mb-1 block text-sm font-medium text-slate-800">Enquiry type</label>
      <select id="enquiry-type" v-model="f.type" name="enquiryType" class="input"><option value="">Select enquiry type</option><option v-for="t in types" :key="t">{{ t }}</option></select>
    </div>
    <div v-if="f.service === 'specialised-oem'">
      <label for="technology" class="mb-1 block text-sm font-medium text-slate-800">Technology of interest</label>
      <select id="technology" v-model="f.technology" name="technology" class="input"><option value="">Select technology</option><option v-for="p in partners" :key="p.name" :value="p.name">{{ p.name }}</option></select>
    </div>
    <div>
      <label for="target-date" class="mb-1 block text-sm font-medium text-slate-800">Target start or delivery date (optional)</label>
      <input id="target-date" v-model="f.date" name="targetDate" type="date" class="input" />
    </div>
    <div class="sm:col-span-2">
      <label for="details" class="mb-1 block text-sm font-medium text-slate-800">Equipment / application / specification</label>
      <textarea id="details" v-model="f.details" name="details" rows="5" class="input" placeholder="Describe your requirement"></textarea>
    </div>
    <div class="sm:col-span-2">
      <input type="file" class="input" accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.png,.jpg,.jpeg,.zip" @change="onFile" aria-label="Upload RFQ, datasheet, drawing or photo" />
      <p class="mt-1 text-xs text-slate-500">Optional: RFQ, datasheet, drawing or photo (max 5 MB).</p>
      <p v-if="fileError" class="text-xs text-brand-red">{{ fileError }}</p>
    </div>
    <label class="flex items-start gap-3 text-xs text-slate-600 sm:col-span-2">
      <input v-model="f.consent" type="checkbox" required class="mt-0.5" /> I agree to T Triangle Limited processing my details to respond to this enquiry.
    </label>
    <button class="btn btn-red sm:col-span-2" :disabled="status === 'sending'">{{ status === 'sending' ? 'Sending…' : 'Send Enquiry →' }}</button>
    <p v-if="status === 'error'" class="text-sm text-brand-red sm:col-span-2">Something went wrong. Please try again or email {{ contact.email }}.</p>
  </form>
</template>
