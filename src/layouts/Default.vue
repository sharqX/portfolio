<template>
  <div class="sheet">
    <header class="sheet-bar meta">
      <g-link to="/">S&mdash;001</g-link>
      <span>SOFTWARE ENGINEER / INFRASTRUCTURE</span>
    </header>

    <div class="sheet-main">
      <slot />
    </div>

    <footer class="sheet-foot meta">
      <span>&copy; Sharique Zarar Rahman 2026</span>
      <span>Rev 2026.12 &middot; Gridsome &middot; Docker &middot; AWS EC2</span>
    </footer>
  </div>
</template>

<script>
const GA_MEASUREMENT_ID = 'G-P4W5E7FPB0';

export default {
  metaInfo: {
    link: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@400;500;800&display=swap',
      },
    ],
  },
  mounted() {
    if (typeof window === 'undefined' || window.__gaLoaded) return;
    window.__gaLoaded = true;

    const analyticsScript = document.createElement('script');
    analyticsScript.async = true;
    analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
    document.body.appendChild(analyticsScript);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID);
  },
};
</script>
