<template>
  <v-app>
    <v-navigation-drawer v-model="drawer">
      <v-list-item>
        <v-list-item-title class="text-h6">ВелоРынок</v-list-item-title>
        <v-list-item-subtitle>Учебный проект</v-list-item-subtitle>
      </v-list-item>

      <v-divider></v-divider>

      <v-list density="compact">
        <v-list-item>
          <template v-slot:prepend>
            <v-icon icon="mdi-cake-variant"></v-icon>
          </template>
          <v-list-item-title>Link One</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-app-bar color="primary">
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-spacer></v-spacer>
      <v-toolbar-items class="hidden-sm-and-down">
        <v-btn>
          <v-icon start icon="mdi-cake-variant"></v-icon>
          Link One
        </v-btn>
        <v-btn>Link Two</v-btn>
        <v-btn>Link Three</v-btn>
      </v-toolbar-items>
    </v-app-bar>

    <v-main>
    </v-main>
  </v-app>
</template>

<script>
export default {
  data () {
    return {
      drawer: false
    }
  }
}
</script>
