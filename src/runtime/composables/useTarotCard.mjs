import {
  drawTarotSpread,
  fetchLiveDailyTarot,
  fetchLiveTarotCard,
  getDailyTarotCard,
  getTarotDeck,
  lookupTarotCard,
} from '../deck.mjs';

export function useTarotCard(options = {}) {
  const allowReversed = options.allowReversed !== false;
  return {
    getDeck: getTarotDeck,
    lookupCard: lookupTarotCard,
    getDailyCard: (dateStr) => getDailyTarotCard(dateStr, allowReversed),
    drawSpread: (count = 3, seed = null) => drawTarotSpread(count, allowReversed, seed),
    fetchDailyCard: (dateStr) => fetchLiveDailyTarot(dateStr, allowReversed),
    fetchCard: fetchLiveTarotCard,
  };
}
