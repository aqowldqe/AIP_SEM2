<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text-h4 text-medium-emphasis mb-3 mt-3">Orders</h1>

        <v-list lines="two">
          <v-list-item>
            <template v-slot:prepend>
              <v-checkbox color="primary" hide-details></v-checkbox>
            </template>

            <v-list-item-title>Имя покупателя</v-list-item-title>
            <v-list-item-subtitle>Телефон</v-list-item-subtitle>

            <template v-slot:append>
              <v-btn color="primary">Open</v-btn>
            </template>
          </v-list-item>
        </v-list>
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
