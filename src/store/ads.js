// Объявления: тема проекта — продажа велосипедов
export default {
  state: {
    ads: [
      {
        title: 'Горный велосипед Stels Navigator 29"',
        desc: 'Алюминиевая рама 19", 21 скорость, дисковые тормоза. Пробег около 800 км, состояние отличное. Цена 24 500 ₽.',
        promo: true,
        src: '/img/bike-1.svg',
        id: '1',
        userId: '1'
      },
      {
        title: 'Шоссейный велосипед Merida Scultura',
        desc: 'Карбоновая рама, группа Shimano 105, лёгкие колёса. Для тренировок и гонок. Цена 89 000 ₽.',
        promo: true,
        src: '/img/bike-2.svg',
        id: '2',
        userId: '1'
      },
      {
        title: 'Городской велосипед Aist Cruiser',
        desc: 'Удобная посадка, багажник, крылья и фонарь в комплекте. Идеален для поездок по городу. Цена 12 900 ₽.',
        promo: true,
        src: '/img/bike-3.svg',
        id: '3',
        userId: '1'
      },
      {
        title: 'Детский велосипед Novatrack 16"',
        desc: 'Для детей 4–6 лет, съёмные боковые колёса, защита цепи. Почти новый. Цена 5 200 ₽.',
        promo: true,
        src: '/img/bike-4.svg',
        id: '4',
        userId: '2'
      },
      {
        title: 'Электровелосипед Eltreco Ultra',
        desc: 'Мотор-колесо 350 Вт, запас хода до 40 км, съёмный аккумулятор. Цена 58 000 ₽.',
        promo: false,
        src: '/img/bike-5.svg',
        id: '5',
        userId: '2'
      },
      {
        title: 'Складной велосипед Dahon 20"',
        desc: 'Складывается за 15 секунд, помещается в багажник. Лёгкая алюминиевая рама. Цена 18 700 ₽.',
        promo: false,
        src: '/img/bike-6.svg',
        id: '6',
        userId: '2'
      }
    ]
  },

  mutations: {
    createAd (state, payload) {
      state.ads.push(payload)
    }
  },

  actions: {
    async createAd ({ commit, getters }, payload) {
      // В дальнейшем уникальный идентификатор будет выдавать база данных
      payload.id = Math.random().toString()
      payload.userId = getters.user != null ? getters.user.id : '1'

      commit('clearError')
      commit('setLoading', true)

      // Заглушка запроса
      const isRequestOk = true
      const promise = new Promise(function (resolve) {
        setTimeout(() => resolve('Done'), 3000)
      })

      if (isRequestOk) {
        await promise.then(() => {
          commit('createAd', payload)
          commit('setLoading', false)
        })
      } else {
        await promise.then(() => {
          commit('setLoading', false)
          commit('setError', 'Ошибка создания объявления')
          throw 'Упс... Ошибка создания объявления'
        })
      }
    }
  },

  getters: {
    ads (state) {
      return state.ads
    },
    promoAds (state) {
      return state.ads.filter(ad => {
        return ad.promo
      })
    },
    myAds (state, getters) {
      if (getters.user == null) return []
      return state.ads.filter(ad => {
        return ad.userId == getters.user.id
      })
    },
    adById (state) {
      return id => {
        return state.ads.find(ad => ad.id == id)
      }
    }
  }
}
