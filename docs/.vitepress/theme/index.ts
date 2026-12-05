import { h, onMounted } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import '@fontsource-variable/inter/opsz.css'
import '@fontsource-variable/inter/wght-italic.css'
import '@fontsource-variable/jetbrains-mono'
import './custom.css'
import { initCandleCity } from './candle-city'
import { initSpotlight } from './spotlight'

// Same look as degenview.app: see custom.css for the tokens taken from the marketing site.
// The aurora layer and the animated candlestick city behind the page are the marketing site's: candle-city.ts and
// scroll-loop.ts are copied from there; the city reads --up, --down and --city-alpha from :root and follows `.dark`.
export default {
  extends: DefaultTheme,
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'layout-top': () => [
        h('div', { class: 'aurora', 'aria-hidden': 'true' }),
        h('canvas', { class: 'candle-city', 'aria-hidden': 'true', 'data-candle-city': '' }),
      ],
      'nav-bar-content-after': () =>
        h('a', { class: 'dv-heart-button', href: 'https://degenview.app/support/', 'aria-label': 'Support DegenView' }, [
          h('svg', { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': 'true' }, [
            h('path', { d: 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z' }),
          ]),
        ]),
      // The announcement pill above the marketing hero's headline.
      'home-hero-info-before': () =>
        h('p', { class: 'dv-pill-row' }, [
          h('a', { class: 'dv-pill', href: 'https://degenview.app/tradingview-alternative/' }, [
            h('span', { class: 'dv-pill-tag' }, 'Free & open source'),
            'TradingView alternative',
            h('span', { 'aria-hidden': 'true' }, '→'),
          ]),
        ]),
    }),
  setup() {
    onMounted(() => {
      const canvas = document.querySelector<HTMLCanvasElement>('[data-candle-city]')
      if (canvas) initCandleCity(canvas)
      initSpotlight()
    })
  },
} satisfies Theme
