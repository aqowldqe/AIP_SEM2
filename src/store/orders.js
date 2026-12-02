export default {
  state: {
    orders: []
  },

  mutations: {},

  actions: {
    async createOrder ({ commit }, { name, phone, adId, userId }) {
      commit('clearError')

      // Заглушка запроса
      const isRequestOk = true
      const promise = new Promise(function (resolve) {
        setTimeout(() => resolve('Done'), 3000)
      })

      if (isRequestOk) {
        await promise.then(() => {
          console.log(name, phone, adId, userId)
        })
      } else {
        await promise.then(() => {
          commit('setError', 'Ошибка создания заказа')
          throw 'Упс... Ошибка создания заказа'
        })
      }
    }
  },

  getters: {}
}
