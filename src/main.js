import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import history from "./history.js"
import global from "./global.js"

const app = createApp(App)

// Make global properties available
app.config.globalProperties.$$history = history
app.config.globalProperties.$$global = global

app.use(router)
app.mount('#app')
