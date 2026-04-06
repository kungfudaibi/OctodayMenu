// This file initializes the application and sets up any necessary configurations or global settings.

import { createApp } from 'vue';
import App from '../App.vue';
import { createPinia } from 'pinia';
import router from '../router'; // Assuming you have a router setup

const app = createApp(App);
const pinia = createPinia();

app.use(pinia);
app.use(router);

app.mount('#app');