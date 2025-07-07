import { createApp } from "vue"
import "./style.css"
import App from "./App.vue"
import router from "./router"
import store from "./store"
import axios from "axios"

import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

axios.defaults.baseURL = "http://localhost:3000"

const app = createApp(App)

app.use(router)
app.use(store)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
    }
})
app.mount("#app")
