// Модуль пользователя (запрос на сервер имитируется заглушкой)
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
    registerUser ({ commit }, { email, password }) {
      commit('clearError')
      commit('setLoading', true)
      commit('setUser', new User(1, email, password))
      commit('setLoading', false)
    }
  },

  getters: {
    user (state) {
      return state.user
    }
  }
}
