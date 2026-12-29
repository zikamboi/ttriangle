<script setup lang="ts">
const route = useRoute()
const siteUrl = 'https://ttriangleltd.com'
const canonical = computed(() => `${siteUrl}${route.path === '/' ? '/' : route.path.replace(/\/$/, '')}`)
const routeDescription = computed(() => {
  const map: Record<string, string> = {
    '/': 'Industrial equipment, valve, process, pipeline and technical engineering support across Nigeria and Africa.',
    '/about': 'Learn about T Triangle Limited, our engineering capabilities, offices and 100% Nigerian ownership.',
    '/services': 'Explore nine specialist industrial service areas including valves, isolation, torque, testing and equipment rental.',
    '/contact': 'Request a quotation or speak with T Triangle Limited about industrial engineering and equipment needs.',
    '/projects': 'View T Triangle project work for energy, LNG, offshore and industrial operators across Africa.',
    '/partners': 'Explore additional T Triangle OEM and technology partners.',
    '/oem': 'Discover specialised OEM valve, isolation and engineered access technologies supported by T Triangle.',
    '/insights': 'Read practical engineering insights on shutdowns, valves, isolation and industrial maintenance.'
  }
  return map[route.path] || `T Triangle Limited ${route.path.replaceAll('/', ' ').replaceAll('-', ' ').trim()} information and technical services.`
})

useHead({
  link: [{ rel: 'canonical', href: canonical }],
  meta: [
    { name: 'robots', content: route.path.startsWith('/lp/') || route.path === '/thank-you' ? 'noindex, nofollow' : 'index, follow' }
  ],
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'T Triangle Limited',
      url: 'https://ttriangleltd.com',
      logo: 'https://ttriangleltd.com/favicon.svg',
      email: 'info@ttriangleltd.com',
      telephone: '+2349068186433',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '32 Modupe Young Street, Thomas, Ajah',
        addressLocality: 'Lagos',
        addressCountry: 'NG'
      }
    })
  }]
})
useSeoMeta({
  description: routeDescription,
  ogType: 'website',
  ogSiteName: 'T Triangle Limited',
  ogUrl: canonical,
  ogImage: `${siteUrl}/og-default.svg`,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  twitterCard: 'summary_large_image'
})
</script>
<template>
  <div>
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <NuxtLayout><NuxtPage /></NuxtLayout>
    <ChatWidget />
    <CookieBanner />
  </div>
</template>
