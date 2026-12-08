import { h, onMounted, nextTick, watch } from 'vue'
import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import PageNotFound from "./components/PageNotFound.vue"
import Authors from './components/Authors.vue'
import CustomSidebarItem from './components/CustomSidebarItem.vue'
import './custom.css'
import mediumZoom from 'medium-zoom'
import { useMediaQuery } from '@vueuse/core'
import { useRoute } from 'vitepress'
import { enhanceAppWithTabs } from 'vitepress-plugin-tabs/client'
import Write from './components/Write.vue'
import FooterLinks from './components/FooterLinks.vue';
import thrHistory from '../plugins/thrHistory.ts'
const isMobileorTablet = useMediaQuery('(max-width: 1279px)')

export default {
  extends: DefaultTheme,

  Layout() {
    return h(DefaultTheme.Layout, null, {
      'aside-ads-before': () => h(Write),
      'aside-ads-after': () => h(Authors),
      'doc-bottom': () => h(FooterLinks),
      'doc-footer-before': () =>isMobileorTablet.value? h('div', {}, [h(Write), h(Authors)]): null,
      'not-found': () => h(PageNotFound),
    })
  },

  enhanceApp({ app }) {
    app.component('VPSidebarItem', CustomSidebarItem);
    enhanceAppWithTabs(app);
  },

  // IMG ZOOM SETUP
  setup() {
    const route = useRoute()

    const initZoom = () => {
      const margin = isMobileorTablet.value ? 0 : 150
      mediumZoom('.main img', { background: 'var(--vp-c-bg)', margin })
    }

    onMounted(() => {
      initZoom()
      // Initialize thrHistory plugin after the app is mounted
      thrHistory(route)
    })

    watch(
      () => route.path,
      () => nextTick(() => initZoom())
    )
  },
} satisfies Theme
