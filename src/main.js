import { createApp } from 'vue';
import '@/assets/styles/_reset.scss';
import '@/assets/styles/_global.scss';
import App from './App.vue';
import router from './router';

createApp(App).use(router).mount('#app');
