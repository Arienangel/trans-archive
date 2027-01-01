import DefaultTheme from 'vitepress/theme'

import BrandIcon from './components/brand-icon.vue'

import { library } from '@fortawesome/fontawesome-svg-core'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faD, faP, faArrowUpRightFromSquare, faBook, faEnvelope, faExclamation, faFile, faFilePen, faFilm, faGlobe, faLink, faMagnifyingGlass, faQuestion, faScaleBalanced, faUsers } from '@fortawesome/free-solid-svg-icons'
import './custom.css'

library.add(faD, faP, faArrowUpRightFromSquare, faBook, faEnvelope, faExclamation, faFile, faFilePen, faFilm, faGlobe, faLink, faMagnifyingGlass, faQuestion, faScaleBalanced, faUsers)

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('FontAwesomeIcon', FontAwesomeIcon)
    app.component('BrandIcon', BrandIcon)
  }
}
