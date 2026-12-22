<template>
  <div class="sheet">
    <CustomCursor />
    <header class="sheet-bar meta">
      <span class="bar-title">SOFTWARE ENGINEER / INFRASTRUCTURE</span>
      <button class="theme-toggle" type="button" aria-label="Toggle dark mode" :aria-pressed="String(isDark)"
        @click="toggleTheme">
        <span class="theme-dot" aria-hidden="true"></span>
        <span class="theme-label theme-label--to-dark">DARK</span>
        <span class="theme-label theme-label--to-light">LIGHT</span>
      </button>
    </header>

    <div class="sheet-main">
      <slot />
    </div>

    <footer class="sheet-foot meta">
      <span>&copy; Sharique Zarar Rahman 2026</span>
      <span>Rev {{ version }}</span>
    </footer>
  </div>
</template>

<script>
import CustomCursor from '../components/CustomCursor.vue';

const GA_MEASUREMENT_ID = 'G-P4W5E7FPB0';

const THEME_INIT = "(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t)}catch(e){document.documentElement.setAttribute('data-theme','light')}})()";

export default {
  components: { CustomCursor },
  data() {
    // Injected at build time by the deploy pipeline; "dev" when running locally.
    return { isDark: false, version: process.env.GRIDSOME_APP_VERSION || 'dev' };
  },
  metaInfo: {
    script: [{ vmid: 'theme-init', innerHTML: THEME_INIT, type: 'text/javascript' }],
    __dangerouslyDisableSanitizersByTagID: { 'theme-init': ['innerHTML'] },
    link: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter+Tight:wght@400;500;800&display=swap',
      },
    ],
  },
  methods: {
    toggleTheme(event) {
      const root = document.documentElement;
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      const apply = () => {
        root.setAttribute('data-theme', next);
        this.isDark = next === 'dark';
        try { localStorage.setItem('theme', next); } catch (e) { /* storage unavailable */ }
      };

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduce) {
        apply();
        return;
      }

      // The new theme spreads out from the centre of the toggle, like ink in water.
      const box = event.currentTarget.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

      root.classList.add('theme-wipe');
      const transition = document.startViewTransition(apply);
      transition.finished.finally(() => root.classList.remove('theme-wipe'));
      transition.ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 900, easing: 'cubic-bezier(0.22, 0.61, 0.2, 1)', pseudoElement: '::view-transition-new(root)' }
        );
      }).catch(() => {});
    },
  },
  mounted() {
    this.isDark = document.documentElement.getAttribute('data-theme') === 'dark';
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
