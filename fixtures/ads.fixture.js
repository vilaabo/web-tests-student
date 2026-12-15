import { test as base, expect } from './auth.fixture.js';
import * as adsApi from '../helpers/ads.js';
import { createAdData } from '../helpers/adData.js';

export const test = base.extend({
  // ID объявлений, созданных в тесте. После теста, в том числе упавшего,
  // фикстура удаляет их через API, если владелец — учебный пользователь.
  createdAdIds: async ({ request, auth }, use) => {
    const ids = [];

    await use(ids);

    // Ошибка на одном объявлении не должна мешать удалить остальные.
    const errors = [];
    for (const id of ids) {
      try {
        const ad = await adsApi.getAd(request, id);
        if (ad.user_id === auth.user.id) {
          await adsApi.deleteAd(request, auth.token, id);
        }
      } catch (error) {
        errors.push(`${id}: ${error.message}`);
      }
    }
    if (errors.length > 0) {
      throw new Error('Не удалось удалить объявления теста. ' + errors.join('; '));
    }
  },

  // Создаёт объявление через API от имени учебного пользователя и запоминает его ID для удаления.
  createAd: async ({ request, auth, createdAdIds }, use) => {
    await use(async () => {
      const ad = await adsApi.createAd(request, auth.token, createAdData());
      createdAdIds.push(ad.id);
      return ad;
    });
  },
});

export { expect };
