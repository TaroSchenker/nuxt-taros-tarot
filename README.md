# nuxt-taros-tarot

A zero-dependency Nuxt 3/4 module bundling the complete 78-card Rider-Waite-Smith tarot deck with an SSR-safe `<TarotDailyCard />` component, `useTarotCard()` composable, deterministic daily draws, seeded spreads, and optional keyless live API helpers from [Taro's Tarot](https://tarostarot.com/).

## Installation

```bash
npm install nuxt-taros-tarot
```

Add `nuxt-taros-tarot` to `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
  modules: ['nuxt-taros-tarot'],
  tarosTarot: {
    allowReversed: true,
    theme: 'midnight', // 'midnight' | 'parchment'
  },
});
```

## Usage

### Component

```vue
<template>
  <TarotDailyCard theme="midnight" :allow-shuffle="true" />
</template>
```

### Composable

```vue
<script setup>
const { getDailyCard, drawSpread, lookupCard } = useTarotCard();
const today = getDailyCard();
const spread = drawSpread(3);
const star = lookupCard('The Star');
</script>
```

## Links & License

- Website: https://tarostarot.com/
- Public REST API & MCP Documentation: https://tarostarot.com/developers
- 78-Card Meanings Library: https://tarostarot.com/tarot-card-meanings
- License: MIT
