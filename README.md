# ВелоРынок (velo_ads_2026)

Учебный проект на Vue 3 + Vuetify 3 + Vuex + Vue Router по пособию
«Программирование: учебный проект на Vue3» (главы 1–19).
Тема: доска объявлений о продаже велосипедов. **Базы данных и сервера нет** —
все данные хранятся в Vuex, запросы к серверу имитируются заглушками (`setTimeout`).

## Запуск
```
npm install
npm run serve      # http://localhost:8080
npm run build
```

## Как пользоваться
- Войти можно с любым email и паролем от 6 символов (проверка идёт на заглушке).
- Любой вошедший пользователь получает id = 1 — ему принадлежат первые 3 объявления
  (в «My ads» они видны, кнопка Edit доступна только на них).
- Кнопка Buy создаёт заказ; заказ виден владельцу объявления на странице Orders.
- Данные живут в памяти: после обновления страницы всё возвращается к начальному состоянию.

## Соответствие пособию
| Главы | Что сделано | Файлы |
|---|---|---|
| 1 | Стартовый проект, vuetify + router, чистка | `package.json`, `vue.config.js` |
| 2 | Шаблон, drawer, динамическое меню, все страницы, роутер | `src/App.vue`, `src/router/index.js`, `src/views/**` |
| 3, 4 | Логин и регистрация, валидация, confirm password, ленивая валидация | `views/Auth/*` |
| 5 | Главная: карусель и grid | `views/HomeView.vue` |
| 6 | Страница заказов, checkbox | `views/User/OrdersView.vue` |
| 7 | Создание объявления (форма) | `views/Ads/NewAdView.vue` |
| 8, 9 | Список «My ads», детальный просмотр | `views/Ads/AdListView.vue`, `AdView.vue` |
| 10, 11 | Vuex, модуль `ads`, createAd | `src/store/index.js`, `store/ads.js` |
| 12–14 | Модули `user`, `shared`, register/login, лоудер, снекбар | `store/user.js`, `store/shared.js`, `App.vue` |
| 15 | isUserLoggedIn, меню по статусу, Logout, защита роутера | `App.vue`, `router/auth_guard.js` |
| 16 | userId в объявлении, лоудер, «мои объявления» | `store/ads.js`, `NewAdView.vue` |
| 17 | Редактирование объявления (модальное окно, updateAd, isOwner) | `views/Ads/EditAdModal.vue` |
| 18, 19 | Модальное окно покупки (глобальный компонент), модуль `orders` | `views/Shared/BuyAdModal.vue`, `store/orders.js` |

## Отличия от текста пособия (из-за Vuetify 3.12)
- `lazy-validation` → `validate-on="blur"` (в Vuetify 3 атрибута `lazy-validation` нет).
- `form.validate()` теперь асинхронный → `const { valid } = await this.$refs.form.validate()`.
- `v-layout`/`v-flex`, `v-list-item-content`, `v-list-item-action` (Vuetify 2) заменены на `v-row`/`v-col` и слоты `prepend`/`append`.
- `:input-value` у checkbox → `:model-value`.
- Поле объявления-владельца называется `userId` (в п. 17.6 пособия опечатка `ownerId`).
