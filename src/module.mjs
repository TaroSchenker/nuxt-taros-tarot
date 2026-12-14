import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const runtimeDir = resolve(dirname(fileURLToPath(import.meta.url)), 'runtime');

/**
 * Nuxt 3/4 module entry registering <TarotDailyCard /> and useTarotCard().
 */
export default function nuxtTarosTarotModule(inlineOptions = {}, nuxt) {
  if (!nuxt || !nuxt.hooks) return;

  nuxt.options.runtimeConfig = nuxt.options.runtimeConfig || {};
  nuxt.options.runtimeConfig.public = nuxt.options.runtimeConfig.public || {};
  nuxt.options.runtimeConfig.public.tarosTarot = {
    allowReversed: inlineOptions.allowReversed !== false,
    theme: inlineOptions.theme || 'midnight',
  };

  nuxt.hook('imports:dirs', (dirs) => {
    dirs.push(resolve(runtimeDir, 'composables'));
  });

  nuxt.hook('components:dirs', (dirs) => {
    dirs.push({
      path: resolve(runtimeDir, 'components'),
      pathPrefix: false,
    });
  });
}

nuxtTarosTarotModule.meta = {
  name: 'nuxt-taros-tarot',
  configKey: 'tarosTarot',
  compatibility: {
    nuxt: '^3.0.0 || ^4.0.0',
  },
};
