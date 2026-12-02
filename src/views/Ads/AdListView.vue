<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text-h4 text-medium-emphasis mb-3 mt-3">My ads</h1>

        <v-card class="elevation-10 mb-5">
          <v-row>
            <v-col cols="4">
              <v-img height="175px" cover></v-img>
            </v-col>
            <v-col cols="8">
              <h2 class="text-primary">Здесь будет заголовок</h2>
              <p style="height: 85px; overflow: hidden; text-overflow: ellipsis;">
                Здесь будет описание объявления
              </p>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn color="primary" variant="text">Open</v-btn>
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
    }
  }
}
</script>
