import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import TableView from '../views/TableView.vue'
import UserProfile from '../components/UserProfile.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/table' },
  { path: '/dashboard', component: DashboardView, name: 'Dashboard' },
  { path: '/table', component: TableView, name: 'Table' },
  { path: '/user/:id', component: UserProfile, name: 'UserProfile' },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
})
