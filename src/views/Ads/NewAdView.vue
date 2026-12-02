<template>
  <v-container>
    <v-row>
      <v-col cols="12" sm="10" md="8" class="mx-auto">
        <h1 class="text-h4 text-medium-emphasis mb-3 mt-3">Create Ad</h1>

        <v-form v-model="valid" ref="form" validate-on="blur">
          <v-text-field
            name="title"
            label="Ad Title"
            type="text"
            v-model="title"
            :rules="[v => !!v || 'Title is required']"
          ></v-text-field>
          <v-textarea
            name="description"
            label="Ad Description"
            v-model="description"
            :rules="[v => !!v || 'Description is required']"
            class="mb-3"
          ></v-textarea>
        </v-form>

        <!-- Гл. 7.1: кнопка загрузки (заглушка), превью и переключатель promo -->
        <v-row>
          <v-col cols="12">
            <v-btn class="mt-3" color="warning">
              Upload
              <v-icon end icon="mdi-cloud-upload"></v-icon>
            </v-btn>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <img src="/img/bike-new.svg" height="150" class="mt-3" alt="preview" />
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12">
            <v-switch
              v-model="promo"
              label="Ad to Promo?"
              color="primary"
            ></v-switch>
          </v-col>
        </v-row>
        <v-row>
          <v-col cols="12" class="d-flex">
            <v-spacer></v-spacer>
            <v-btn
              color="success"
              @click="createAd"
              :loading="loading"
              :disabled="!valid || loading"
            >Create Ad</v-btn>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data () {
    return {
      valid: false,
      title: '',
      description: '',
      promo: false
    }
  },
  computed: {
    // Гл. 16.3: лоудер
    loading () {
      return this.$store.getters.loading
    }
  },
  methods: {
    async createAd () {
      const { valid } = await this.$refs.form.validate()
      if (valid) {
        const ad = {
          title: this.title,
          desc: this.description,
          promo: this.promo,
          // Гл. 11.1: загрузка файла ещё не реализована — статичная картинка
          src: '/img/bike-new.svg'
        }
        this.$store.dispatch('createAd', ad)
          .then(() => {
            // Гл. 16.5: редирект после успешного создания
            this.$router.push('/list')
          })
          .catch((err) => {
            console.log(err)
          })
      }
    }
  }
}
</script>
