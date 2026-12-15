import { createApp } from 'vue'
import Popup from './Popup.vue'

import { connectSettings } from './settings.js'

connectSettings()
createApp(Popup).mount('#app')
