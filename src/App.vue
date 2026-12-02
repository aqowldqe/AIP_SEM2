<template>
  <v-app>
    <!-- Гл. 2.3–2.4: боковое меню (drawer) -->
    <v-navigation-drawer v-model="drawer">
      <v-list-item>
        <v-list-item-title class="text-h6">ВелоРынок</v-list-item-title>
        <v-list-item-subtitle>Учебный проект</v-list-item-subtitle>
      </v-list-item>

      <v-divider></v-divider>

      <v-list density="compact">
        <v-list-item
          v-for="link in links"
          :key="link.title"
          :to="link.url"
        >
          <template v-slot:prepend>
            <v-icon :icon="link.icon"></v-icon>
          </template>
          <v-list-item-title>{{ link.title }}</v-list-item-title>
        </v-list-item>

        <!-- Гл. 15.3: Logout -->
        <v-list-item @click="onLogout" v-if="isUserLoggedIn">
          <template v-slot:prepend>
            <v-icon icon="mdi-exit-to-app"></v-icon>
          </template>
          <v-list-item-title>Logout</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Гл. 2.1–2.5, 5.1: верхняя панель -->
    <v-app-bar color="primary">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title>
        <v-btn to="/" variant="text">Home</v-btn>
      </v-toolbar-title>
      <v-spacer></v-spacer>
      <v-toolbar-items class="hidden-sm-and-down">
        <v-btn
          v-for="link in links"
          :key="link.title"
          :to="link.url"
        >
          <v-icon start :icon="link.icon"></v-icon>
          {{ link.title }}
        </v-btn>
        <v-btn @click="onLogout" v-if="isUserLoggedIn">
          <v-icon start icon="mdi-exit-to-app"></v-icon>
          Logout
        </v-btn>
      </v-toolbar-items>
    </v-app-bar>

    <v-main>
      <router-view></router-view>
    </v-main>

    <!-- Гл. 14.4: снекбар для вывода ошибок -->
    <v-snackbar
      v-model="showError"
      multi-line
      :timeout="2000"
      color="primary"
    >
      {{ error }}
      <template v-slot:actions>
        <v-btn variant="text" @click="closeError">Close</v-btn>
      </template>
    </v-snackbar>
  </v-app>
</template>

<script>
export default {
  data () {
    return {
      drawer: false
    }
  },
  computed: {
    error () {
      return this.$store.getters.error
    },
    // v-snackbar в Vuetify 3 ждёт true/false, а не текст ошибки
    showError: {
      get () {
        return !!this.$store.getters.error
      },
      set (value) {
        if (!value) this.closeError()
      }
    },
    isUserLoggedIn () {
      return this.$store.getters.isUserLoggedIn
    },
    // Гл. 15.2: меню зависит от того, залогинен ли пользователь
    links () {
      if (this.isUserLoggedIn) {
        return [
          { title: 'Orders', icon: 'mdi-bookmark-multiple-outline', url: '/orders' },
          { title: 'New ad', icon: 'mdi-note-plus-outline', url: '/new' },
          { title: 'My ads', icon: 'mdi-view-list-outline', url: '/list' }
        ]
      } else {
        return [
          { title: 'Login', icon: 'mdi-lock', url: '/login' },
          { title: 'Registration', icon: 'mdi-face', url: '/registration' }
        ]
      }
    }
  },
  methods: {
    closeError () {
      this.$store.dispatch('clearError')
    },
    onLogout () {
      this.$store.dispatch('logoutUser')
      this.$router.push('/')
    }
  }
}
</script>
