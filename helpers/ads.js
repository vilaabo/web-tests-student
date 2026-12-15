import { createReadStream } from 'node:fs';

export async function createAd(request, token, ad) {
  const res = await request.post('/api/v1/advertisement', {
    headers: { Authorization: `Bearer ${token}` },
    multipart: {
      title: ad.title,
      description: ad.description,
      price: ad.price,
      quantity: ad.quantity,
      photos: createReadStream(ad.photo),
    },
  });
  if (!res.ok()) throw new Error('Ошибка создания объявления: ' + res.status());
  return res.json();
}

export async function getAd(request, id) {
  const res = await request.get('/api/v1/advertisement', { params: { id } });
  if (!res.ok()) throw new Error('Ошибка получения объявления: ' + res.status());
  return res.json();
}

export async function deleteAd(request, token, id) {
  const res = await request.delete('/api/v1/advertisement', {
    headers: { Authorization: `Bearer ${token}` },
    params: { id },
  });
  if (!res.ok()) throw new Error('Ошибка удаления объявления: ' + res.status());
}
