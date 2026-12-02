<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text-h4 text-medium-emphasis mb-3 mt-3">Orders</h1>

        <!-- Гл. 6, 19.2: заказы на объявления текущего пользователя -->
        <v-list lines="two">
          <v-list-item v-for="order in orders" :key="order.id">
            <template v-slot:prepend>
              <v-checkbox
                :model-value="order.done"
                color="primary"
                hide-details
                @update:model-value="markDone(order)"
              ></v-checkbox>
            </template>

            <v-list-item-title>{{ order.name }}</v-list-item-title>
            <v-list-item-subtitle>{{ order.phone }}</v-list-item-subtitle>

            <template v-slot:append>
              <v-btn color="primary" :to="'/ad/' + order.adId">Open</v-btn>
            </template>
          </v-list-item>
        </v-list>

        <p v-if="orders.length === 0" class="text-medium-emphasis">
          No orders yet.
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  computed: {
    orders () {
      return this.$store.getters.orders
    }
  },
  methods: {
    // Гл. 6.3: отметка обработанного заказа
    markDone (order) {
      order.done = !order.done
    }
  }
}
</script>
