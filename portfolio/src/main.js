import { createApp } from 'vue';
import App from './App.vue';

// Import FontAwesome core
import { library } from '@fortawesome/fontawesome-svg-core';

// Import FontAwesome icon component
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome';

// Import specific icons you want to use
import { faEnvelope, faUser, faPhone, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faGithub, faFigma } from '@fortawesome/free-brands-svg-icons';

// Add icons to the library
library.add(faEnvelope, faUser, faPhone, faMapMarkerAlt, faLinkedin, faGithub, faFigma);

const app = createApp(App);

// Register the FontAwesomeIcon component globally
app.component('font-awesome-icon', FontAwesomeIcon);

app.mount('#app');
