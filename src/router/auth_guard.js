// Глава 15.4: защита роутера
import store from '../store'

export default function (to, from, next) {
  if (store.getters.user) {
    next()
  } else {
    next('/login?loginError=true')
  }
}
