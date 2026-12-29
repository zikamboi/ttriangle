export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  runtimeConfig: {
    anthropicApiKey: '',            // NUXT_ANTHROPIC_API_KEY (server only, never sent to browser)
    anthropicModel: 'claude-sonnet-5-5',
    smtpHost: '',      // NUXT_SMTP_HOST
    smtpPort: 465,     // NUXT_SMTP_PORT
    smtpUser: '',      // NUXT_SMTP_USER
    smtpPass: '',      // NUXT_SMTP_PASS
    mailTo: '',        // NUXT_MAIL_TO   (inbox that receives enquiries)
    mailFrom: '',      // NUXT_MAIL_FROM (defaults to SMTP user)
    public: {
      siteUrl: 'https://ttriangleltd.com',
      gaId: '',                     // NUXT_PUBLIC_GA_ID            e.g. G-XXXXXXXXXX
      gadsId: '',                   // NUXT_PUBLIC_GADS_ID          e.g. AW-123456789
      gadsLeadLabel: '',            // NUXT_PUBLIC_GADS_LEAD_LABEL  conversion label from Google Ads
      metaPixelId: '',              // NUXT_PUBLIC_META_PIXEL_ID
      linkedinPartnerId: '',        // NUXT_PUBLIC_LINKEDIN_PARTNER_ID
      linkedinLeadConversionId: ''  // NUXT_PUBLIC_LINKEDIN_LEAD_CONVERSION_ID
    }
  },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/main.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'T Triangle Limited | Engineering & Technical Solutions',
      meta: [
        { name: 'theme-color', content: '#00251e' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700;800&family=Inter:wght@400;500;600&display=swap' }
      ]
    }
  }
})
