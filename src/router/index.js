import { createRouter, createWebHistory } from 'vue-router'
import HomeUi from '../views/HomeUI.vue'
import MenUi from '../views/MenUi.vue'
import WomenUi from '../views/WomenUi.vue'
import BestsellersUi from '../views/BestsellersUi.vue'
import BodySprays from '../views/BodySprays.vue'
import CartUI from '../views/CartUI.vue'
import Userui from '../views/Userui.vue'


const routes = [
  { path: '/', component: HomeUi },
  { path: '/men', component: MenUi },
  { path: '/women', component: WomenUi },
  { path: '/bestsellers', component: BestsellersUi },
  { path: '/bodysprays', component: BodySprays },
  { path: '/User', component: Userui },
  { path: '/Cart', component: CartUI },

]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
