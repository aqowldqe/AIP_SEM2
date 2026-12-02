<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <!-- Появляется, если auth_guard перебросил сюда с закрытой страницы -->
        <v-alert
          v-if="$route.query.loginError"
          type="warning"
          variant="tonal"
          class="mb-4"
        >
          Please log in to view this page
        </v-alert>

        <v-card class="elevation-12">
          <v-toolbar color="primary">
            <v-toolbar-title>Login</v-toolbar-title>
          </v-toolbar>
          <v-card-text>
            <!-- Гл. 3.3, 4.3: валидация при смене фокуса (lazy-validation в Vuetify 3 = validate-on="blur") -->
            <v-form v-model="valid" ref="form" validate-on="blur">
              <v-text-field
                prepend-icon="mdi-account"
                name="email"
                label="Email"
                type="email"
                v-model="email"
                :rules="emailRules"
              ></v-text-field>
              <v-text-field
                prepend-icon="mdi-lock"
                name="password"
                label="Password"
                type="password"
                v-model="password"
                :rules="passwordRules"
              ></v-text-field>
            </v-form>
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              color="primary"
              @click="onSubmit"
              :loading="loading"
              :disabled="!valid || loading"
            >
              Login
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data () {
    return {
      email: '',
      password: '',
      valid: false,
      emailRules: [
        v => !!v || 'E-mail is required',
        v => /.+@.+\..+/.test(v) || 'E-mail must be valid'
      ],
      passwordRules: [
        v => !!v || 'Password is required',
        v => (v && v.length >= 6) || 'Password must be more or equal than 6 characters'
      ]
    }
  },
  computed: {
    // Гл. 14.3: лоудер
    loading () {
      return this.$store.getters.loading
    }
  },
  methods: {
    // В Vuetify 3 validate() асинхронный, поэтому async/await
    async onSubmit () {
      const { valid } = await this.$refs.form.validate()
      if (valid) {
        const user = {
          email: this.email,
          password: this.password
        }
        this.$store.dispatch('loginUser', user)
          .then(() => {
            this.$router.push('/')
          })
          .catch((err) => {
            console.log(err.message)
          })
      }
    }
  }
}
</script>
