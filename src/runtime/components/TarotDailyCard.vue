<script setup>
import { computed, ref } from 'vue';
import { drawTarotSpread, getDailyTarotCard } from '../deck.mjs';

const props = defineProps({
  date: { type: String, default: undefined },
  allowReversed: { type: Boolean, default: true },
  allowShuffle: { type: Boolean, default: true },
  theme: { type: String, default: 'midnight' },
});

const draw = ref(getDailyTarotCard(props.date, props.allowReversed));

const isLight = computed(() => props.theme === 'parchment' || props.theme === 'light');

function shuffleCard() {
  draw.value = drawTarotSpread(1, props.allowReversed)[0];
}
</script>

<template>
  <article
    class="tt-nuxt-card"
    :class="{ 'tt-nuxt-card--light': isLight }"
    aria-label="Daily Tarot Card"
  >
    <header class="tt-nuxt-card__head">
      <span class="tt-nuxt-card__eyebrow">{{ draw.position }}</span>
      <span class="tt-nuxt-card__badge">{{ draw.orientation }}</span>
    </header>
    <h3 class="tt-nuxt-card__title">{{ draw.card.name }}</h3>
    <p class="tt-nuxt-card__keywords">{{ draw.keywords.slice(0, 3).join(' · ') }}</p>
    <p class="tt-nuxt-card__meaning">{{ draw.meaning }}</p>
    <footer class="tt-nuxt-card__foot">
      <button v-if="allowShuffle" type="button" class="tt-nuxt-card__btn" @click="shuffleCard">
        Draw Another Card
      </button>
      <a :href="draw.card.guideUrl" target="_blank" rel="noopener noreferrer" class="tt-nuxt-card__link">
        Card Meaning Guide
      </a>
    </footer>
  </article>
</template>

<style scoped>
.tt-nuxt-card {
  background: #161a30;
  color: #f5f2ea;
  border: 1px solid rgba(212, 175, 55, 0.45);
  border-radius: 14px;
  padding: 1.25rem;
  max-width: 24rem;
  font-family: system-ui, -apple-system, sans-serif;
}
.tt-nuxt-card--light {
  background: #fbf7ec;
  color: #1e2235;
  border-color: rgba(140, 107, 16, 0.35);
}
.tt-nuxt-card__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #d4af37;
}
.tt-nuxt-card--light .tt-nuxt-card__head { color: #8c6b10; }
.tt-nuxt-card__title { margin: 0.5rem 0 0.25rem; font-size: 1.25rem; font-family: Georgia, serif; }
.tt-nuxt-card__keywords { margin: 0 0 0.65rem; font-size: 0.82rem; opacity: 0.8; }
.tt-nuxt-card__meaning { margin: 0 0 1rem; font-size: 0.92rem; line-height: 1.5; }
.tt-nuxt-card__foot { display: flex; gap: 0.75rem; align-items: center; flex-wrap: wrap; }
.tt-nuxt-card__btn {
  background: #d4af37;
  color: #14172a;
  border: none;
  border-radius: 8px;
  padding: 0.45rem 0.85rem;
  font-weight: 600;
  cursor: pointer;
}
.tt-nuxt-card__link { color: inherit; font-size: 0.82rem; text-decoration: underline; opacity: 0.85; }
</style>
