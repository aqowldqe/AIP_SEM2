<template>
  <div>
    <v-container>
      <v-row justify="center">
        <v-col cols="12">
          <v-carousel height="400" show-arrows="hover" cycle>
            <v-carousel-item
              v-for="ad in ads"
              :key="ad.id"
              :src="ad.src"
              cover
            >
              <div class="ad-link">
                <v-btn color="error" :to="'/ad/' + ad.id">
                  {{ ad.title }}
                </v-btn>
              </div>
            </v-carousel-item>
          </v-carousel>
        </v-col>
      </v-row>
    </v-container>

    <v-container>
      <v-row>
        <v-col
          cols="12"
          sm="6"
          md="4"
          v-for="ad in ads"
          :key="ad.id"
        >
          <v-card>
            <v-img :src="ad.src" height="200px" cover></v-img>
            <v-card-title>{{ ad.title }}</v-card-title>
            <v-card-text>{{ ad.desc }}</v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn variant="text" :to="'/ad/' + ad.id">Open</v-btn>
              <v-btn color="warning">Buy</v-btn>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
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

<style scoped>
.ad-link {
  position: absolute;
  bottom: 50px;
  left: 50%;
  background: rgba(0, 0, 0, 0.5);
  transform: translate(-50%, 0);
  padding: 5px 15px;
  border-top-right-radius: 5px;
  border-top-left-radius: 5px;
}
</style>
