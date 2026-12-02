<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text-h4 text-medium-emphasis mb-3 mt-3">My ads</h1>

        <!-- Гл. 8, 16.4: объявления только залогиненного пользователя -->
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

        <p v-if="ads.length === 0" class="text-medium-emphasis">
          You have no ads yet. Create the first one in "New ad".
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  computed: {
    ads () {
      return this.$store.getters.myAds
    }
  }
}
</script>
