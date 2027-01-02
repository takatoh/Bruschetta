import { defineBoot } from '#q-app'

// "async" is optional;
// more info on params: https://v2.quasar.dev/quasar-cli-vite/boot-files
export default defineBoot(async ({ app }) => {
  console.log('ALL ENV VARS:', import.meta.env.QCLI_APP_NAME)
  // something to do
  app.config.globalProperties.$APP_NAME = import.meta.env.QCLI_APP_NAME
  app.config.globalProperties.$PROJECT_NAME = 'Bruschetta'
  app.config.globalProperties.$PROJECT_VERSION = 'v1.0.3'
})

const apiRoot = import.meta.env.QCLI_APP_API_ROOT

export { apiRoot }
