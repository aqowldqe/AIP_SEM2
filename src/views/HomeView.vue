<template>
  <div>
    <!-- Гл. 5.2–5.4: карусель (только объявления с promo = true) -->
    <v-container>
      <v-row justify="center">
        <v-col cols="12">
          <v-carousel height="400" show-arrows="hover" cycle>
            <v-carousel-item
              v-for="ad in promoAds"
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

    <!-- Гл. 5.5: grid со всеми объявлениями -->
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
              <!-- Гл. 18.1: глобальный компонент покупки -->
              <buy-ad-modal :ad="ad"></buy-ad-modal>
            </v-card-actions>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  // Гл. 10.4: данные берём из store
  computed: {
    promoAds () {
      return this.$store.getters.promoAds
    },
    ads () {
      return this.$store.getters.ads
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
