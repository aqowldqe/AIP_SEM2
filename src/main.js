import { createApp } from 'vue'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import { loadFonts } from './plugins/webfontloader'
import router from './router'
import store from './store'
// п. 18.1: модальное окно покупки подключается глобально
import BuyAdModal from './views/Shared/BuyAdModal.vue'

loadFonts()

createApp(App)
  .use(router)
  .use(store)
  .use(vuetify)
  .component('buy-ad-modal', BuyAdModal)
  .mount('#app')
