<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" sm="8" lg="6">
        <h1 class="text-h4 text-medium-emphasis mb-3 mt-3">Orders</h1>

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

      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  data () {
    return {
      orders: [
        { id: '123', name: 'Костя', phone: '+7 (978) 000-00-05', adId: '1', done: true },
        { id: '124', name: 'Ольга', phone: '+7 (978) 111-22-33', adId: '2', done: false }
      ]
    }
  },
  methods: {
    markDone (order) {
      order.done = !order.done
    }
  }
}
</script>
