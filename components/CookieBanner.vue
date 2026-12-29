<script setup lang="ts">
const show = ref(false)
onMounted(() => { show.value = !localStorage.getItem('tt-consent') })
watch(show, value => {
  if (import.meta.client) document.documentElement.classList.toggle('has-cookie-banner', value)
}, { immediate: true })
function choose(v: 'granted' | 'denied') {
  localStorage.setItem('tt-consent', v); show.value = false
  document.documentElement.classList.remove('has-cookie-banner')
  if (v === 'granted') loadTags()
}
</script>
<template>
  <ClientOnly>
    <Teleport to="body">
      <Transition name="page">
        <div v-if="show" class="cookie-banner" role="dialog" aria-label="Cookie consent">
          <p class="max-w-3xl">We use cookies for analytics and advertising. <NuxtLink to="/privacy" class="underline">Privacy Policy</NuxtLink></p>
          <div class="flex shrink-0 gap-2">
            <button class="btn btn-red !px-4 !py-2" @click="choose('granted')">Accept</button>
            <button class="btn btn-ghost !px-4 !py-2" @click="choose('denied')">Decline</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </ClientOnly>
</template>
