const { defineConfig } = require('@vue/cli-service')

module.exports = defineConfig({
  transpileDependencies: true,
  // п. 2.8 пособия: отключаем eslint при сборке
  lintOnSave: false,
  pluginOptions: {
    vuetify: {}
  }
})
