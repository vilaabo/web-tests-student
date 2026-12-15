# UI тесты Testboard

Учебный проект школы QA Авито на **JavaScript и Playwright Test** для сайта [Testboard](https://testboard.avito.com/). Это форк заготовки [qa-course-avito/web-tests-student](https://github.com/qa-course-avito/web-tests-student), в котором выполнены три задания курса.

## Задания

| Задание | Что сделано | Где тесты |
| --- | --- | --- |
| [Практика по автоматизации UI](docs/01-first-test.md) | Проверка ошибок пустой формы входа | тест «Пустая форма» в `tests/practice/login.spec.js` |
| [Практика по архитектуре](docs/02-architecture.md) | Page Object, вход через API с фикстурой и регистрация | `tests/practice/login.spec.js` |
| [Лабораторная работа](docs/03-laboratory.md) | Публикация объявления и избранное, подготовка и очистка данных | `tests/create` и `tests/favorites` |

## Подготовка

1. Установите [Node.js](https://nodejs.org/en/download) версии 22.15 или новее и [Git](https://git-scm.com/downloads).
2. Клонируйте репозиторий, установите зависимости и Chromium:

```bash
git clone https://github.com/vilaabo/web-tests-student.git
cd web-tests-student
npm ci
npx playwright install chromium
```

3. Для тестов с входом нужен учебный аккаунт Testboard. Скопируйте `.env.example` в `.env` и укажите в нём `E2E_USER_EMAIL` и `E2E_USER_PASSWORD`. Гостевые тесты работают и без `.env`.

## Запуск и отладка

```bash
# Все тесты проекта
npm test

# Запуск с видимым браузером
npm test -- --headed

# Пошаговая отладка в Playwright Inspector
npm test -- --debug

# Интерактивный режим Playwright
npm test -- --ui

# Открыть HTML-отчёт после запуска
npm run report
```

При падении Playwright сохраняет screenshot и trace в test-results. В HTML-отчёте можно открыть trace; локально его также можно посмотреть командой `npx playwright show-trace`, указав путь к trace.zip. Файл `.env`, результаты запусков и данные сессии исключены из Git.

## Практика по архитектуре

### Модули

| Модуль | Назначение |
| --- | --- |
| `pages/basePage.js` | `BasePage` хранит `page` текущего теста, `open(path)` открывает путь относительно `baseURL`, `reload()` обновляет страницу |
| `pages/mainPage.js` | `MainPage`: `openLogin()` открывает форму входа, `openProfile()` открывает профиль через меню пользователя |
| `pages/loginPopupPage.js` | `LoginPopupPage`: локаторы попапа входа и ошибок, `submit()` и `openRegistration()` |
| `pages/profilePage.js` | `ProfilePage`: локатор email в профиле |
| `pages/registrationPage.js` | `RegistrationPage`: локаторы формы регистрации, `fill(user)` и `submit()` |
| `helpers/auth.js` | `login()` входит через `POST /api/v1/auth/login`, `applyAuthToLocalStorage()` записывает сессию в localStorage |
| `helpers/userData.js` | `createUserData()` возвращает данные нового пользователя с уникальным email |
| `fixtures/auth.fixture.js` | расширенный `test` с фикстурой `authedPage`: страница уже авторизованного пользователя |
| `configs/environment.js` | читает `.env`, если он есть; экспортирует `baseURL` и `loadCredentials()` |
| `tests/practice/login.spec.js` | тесты «Пустая форма», «Вход через API» и «Регистрация» |

### Команды

```bash
cp .env.example .env
npm test -- tests/practice
npm test -- tests/practice -g 'Пустая форма'
npm test -- tests/practice -g 'Вход через API'
npm test -- tests/practice -g 'Регистрация'
npm test -- tests/practice --repeat-each=3
npm run report
```

В `.env` укажите `E2E_USER_EMAIL` и `E2E_USER_PASSWORD` учебного аккаунта Testboard.

## Лабораторная работа

Десять UI-тестов: пять на публикацию объявления в `tests/create/create.spec.js` и пять на избранное в `tests/favorites/favorites.spec.js`. Каждый тест начинает работу в новом контексте браузера и сам готовит свои данные.

### Сценарии

| Тест | Сценарий | Что проверяет |
| --- | --- | --- |
| Публикация объявления | позитивный | Объявление опубликовано через форму. Оно есть в «Моих объявлениях» и находится в каталоге по полному названию. На его странице совпадают название, описание, цена и количество, фотография видна и загружена |
| Объявление без обязательных полей | негативный | Пустая форма остаётся открытой, видны три сообщения об ошибках |
| Цена выше максимальной | негативный | При цене 1 000 001 ₽ видно сообщение об ошибке, значения остались в форме, запрос на создание не отправлен |
| Количество выше максимального | негативный | При количестве 101 видно сообщение об ошибке, значения остались в форме, запрос на создание не отправлен |
| Форма объявления недоступна гостю | негативный | Гость попадает на `/auth/login` с заголовком «Вход в аккаунт» |
| Пустое избранное | позитивный | Виден заголовок «Избранное» и сообщение «В избранном пока пусто», карточек нет |
| Добавление в избранное из каталога | позитивный | Сердечко в каталоге стало выбранным, в избранном появилась карточка с теми же названием и ID |
| Избранное сохраняется после обновления страницы | позитивный | После обновления страницы карточка осталась в списке, сердечко выбрано |
| Удаление из избранного | позитивный | Карточка исчезла, список пуст, в каталоге сердечко не выбрано |
| Поиск в избранном без совпадений | негативный | По слову, которого нет в названиях, карточек нет. После очистки поиска обе карточки на месте, сердечки выбраны |

### Модули

| Модуль | Назначение |
| --- | --- |
| `pages/createAdPage.js` | `CreateAdPage`: локаторы формы объявления, `fill(ad)` и `submit()`; `publish()` отправляет форму и возвращает объявление из ответа сервера, `trackCreateRequests()` собирает запросы на создание |
| `pages/myAdsPage.js` | `MyAdsPage`: карточки страницы «Мои объявления», `cardTitle(id)` |
| `pages/catalogPage.js` | `CatalogPage`: поиск и карточки каталога, `search(text)`, `card(id)` и `addToFavorites(ad)` |
| `pages/adPage.js` | `AdPage`: название, описание, цена, количество и фотография на странице объявления |
| `pages/favoritesPage.js` | `FavoritesPage`: заголовок, сообщение о пустом списке, поиск и карточки избранного, `removeFromFavorites(ad)` убирает объявление кликом по сердечку |
| `pages/loginPage.js` | `LoginPage`: заголовок страницы входа |
| `pages/mainPage.js` | добавлен `openMyAds()`: открывает «Мои объявления» через меню пользователя |
| `components/adCard.js` | `AdCard`: название, ссылка и сердечко карточки объявления, `open()` открывает объявление |
| `helpers/ads.js` | запросы к API объявлений: `createAd()`, `getAd()` и `deleteAd()` |
| `helpers/adData.js` | `createAdData()` возвращает данные объявления с уникальным названием |
| `fixtures/auth.fixture.js` | добавлена фикстура `auth`: сессия учебного пользователя после входа через API |
| `fixtures/ads.fixture.js` | `createAd` создаёт объявление через API, `createdAdIds` удаляет объявления теста после его завершения |

### Настройка

```bash
npm ci
npx playwright install chromium
cp .env.example .env
```

В `.env` укажите `E2E_USER_EMAIL` и `E2E_USER_PASSWORD` учебного аккаунта Testboard. От его имени тесты публикуют объявление через форму и создают объявления через API для избранного. В тестах избранного браузер остаётся гостем.

### Запуск и отчёт

```bash
# Один тест
npx playwright test tests/create -g "Публикация объявления"
npx playwright test tests/favorites -g "Удаление из избранного"

# Все 10 тестов лабораторной три раза подряд
npx playwright test tests/create tests/favorites --repeat-each=3

# Весь проект вместе с тестами практики
npx playwright test

# HTML-отчёт
npx playwright show-report
```

Если тест упал, откройте его в отчёте: там есть сообщение проверки, скриншот и trace с шагами теста.

### Данные и очистка

Название объявления уникально в каждом запуске, поэтому тест находит только свою карточку. ID объявления сохраняется сразу после создания: из ответа сервера на отправку формы или на запрос к API. После теста, в том числе упавшего, фикстура `createdAdIds` запрашивает каждое сохранённое объявление, проверяет, что его владелец — учебный пользователь, и удаляет его. Если с одним объявлением возникла ошибка, фикстура всё равно обрабатывает остальные и в конце сообщает, какие удалить не удалось. Остальные объявления аккаунта тесты не трогают.

## Полезные ссылки

- [Playwright на JavaScript](https://playwright.dev/docs/intro)
- [Локаторы](https://playwright.dev/docs/locators)
- [Проверки expect](https://playwright.dev/docs/test-assertions)
- [Page Object](https://playwright.dev/docs/pom)
- [Спецификация API Testboard](https://testboard.avito.com/docs/swagger.json)
