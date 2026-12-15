// Данные нового объявления. Название уникально при каждом вызове,
// поэтому свою карточку можно однозначно найти в каталоге и в избранном.
export function createAdData() {
  const suffix = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    title: `Велосипед ${suffix}`,
    description: `Горный велосипед в хорошем состоянии ${suffix}`,
    // Цена меньше 1000, поэтому на сайте она показана без разделителя разрядов.
    price: 750,
    quantity: 3,
    photo: 'assets/test-photo.png',
  };
}
