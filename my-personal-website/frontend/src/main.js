import { createApp } from 'vue';
import App from './App.vue';
import router from './router'; // Import the router you just made

const app = createApp(App);
app.use(router); // Use the router
app.mount('#app');