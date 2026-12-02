// Главы 12, 13.3, 13.5, 14, 15.1, 15.3: пользователь
// Запрос на сервер имитируется (заглушка) — базы данных нет.
class User {
  constructor (id, email, password) {
    this.id = id
    this.email = email
    this.password = password
  }
}

export default {
  state: {
    user: null
  },

  mutations: {
    setUser (state, payload) {
      state.user = payload
    }
  },

  actions: {
    async registerUser ({ commit }, { email, password }) {
      commit('clearError')
      commit('setLoading', true)
      // Заглушка запроса на сервер
      const isRequestOk = true
      const promise = new Promise(function (resolve) {
        setTimeout(() => resolve('Done'), 3000)
      })

      if (isRequestOk) {
        await promise.then(() => {
          commit('setUser', new User(1, email, password))
          commit('setLoading', false)
        })
      } else {
        await promise.then(() => {
          commit('setLoading', false)
          commit('setError', 'Ошибка регистрации')
          throw 'Упс... Ошибка регистрации'
        })
      }
    },

    async loginUser ({ commit }, { email, password }) {
      commit('clearError')
      commit('setLoading', true)
      // Заглушка запроса на сервер
      const isRequestOk = true
      const promise = new Promise(function (resolve) {
        setTimeout(() => resolve('Done'), 3000)
      })

      if (isRequestOk) {
        await promise.then(() => {
          commit('setUser', new User(1, email, password))
          commit('setLoading', false)
        })
      } else {
        await promise.then(() => {
          commit('setLoading', false)
          commit('setError', 'Ошибка логина или пароля')
          throw 'Упс... Ошибка логина или пароля'
        })
      }
    },

    logoutUser ({ commit }) {
      commit('setUser', null)
    }
  },

  getters: {
    user (state) {
      return state.user
    },
    isUserLoggedIn (state) {
      return state.user !== null
    }
  }
}
