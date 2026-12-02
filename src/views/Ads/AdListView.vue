<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text-h4 text-medium-emphasis mb-3 mt-3">My ads</h1>

        <v-card
          class="elevation-10 mb-5"
          v-for="ad in ads"
          :key="ad.id"
        >
          <v-row>
            <v-col cols="4">
              <v-img :src="ad.src" height="175px" cover></v-img>
            </v-col>
            <v-col cols="8">
              <h2 class="text-primary">{{ ad.title }}</h2>
              <p style="height: 85px; overflow: hidden; text-overflow: ellipsis;">
                {{ ad.desc }}
              </p>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="primary" variant="text" :to="'/ad/' + ad.id">
                  Open
                </v-btn>
              </v-card-actions>
            </v-col>
          </v-row>
        </v-card>

      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data () {
    return {
      ads: [
        {
          title: 'Горный велосипед Stels Navigator 29"',
          desc: 'Алюминиевая рама 19", 21 скорость, дисковые тормоза. Пробег около 800 км, состояние отличное. Цена 24 500 ₽.',
          promo: true,
          src: '/img/bike-1.svg',
          id: '1'
        },
        {
          title: 'Шоссейный велосипед Merida Scultura',
          desc: 'Карбоновая рама, группа Shimano 105, лёгкие колёса. Для тренировок и гонок. Цена 89 000 ₽.',
          promo: true,
          src: '/img/bike-2.svg',
          id: '2'
        },
        {
          title: 'Городской велосипед Aist Cruiser',
          desc: 'Удобная посадка, багажник, крылья и фонарь в комплекте. Идеален для поездок по городу. Цена 12 900 ₽.',
          promo: true,
          src: '/img/bike-3.svg',
          id: '3'
        },
        {
          title: 'Детский велосипед Novatrack 16"',
          desc: 'Для детей 4–6 лет, съёмные боковые колёса, защита цепи. Почти новый. Цена 5 200 ₽.',
          promo: true,
          src: '/img/bike-4.svg',
          id: '4'
        }
      ]
    }
  }
}
</script>
