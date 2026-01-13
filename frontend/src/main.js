import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import router from './router';
import store from './store';
import axios from 'axios';

const savedUser = JSON.parse(localStorage.getItem('user'));
if (savedUser) {
	axios.defaults.headers.common['token'] = savedUser.username;
}

const app = createApp(App);

app.use(router);
app.use(store);
app.mount('#app');
