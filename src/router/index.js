import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:'/login', component: () => import('@/views/login/LoginPages.vue')},
    {path:'/', component: () => import('@/views/layout/layout.vue'),
      redirect:'/home',
      children:[
        {path:'/home', component: () => import('@/views/layout/home.vue')},
        {path:'/category', component: () => import('@/views/layout/category.vue')},
        {path:'/cart', component: () => import('@/views/layout/cart.vue')},
        {path:'/user', component: () => import('@/views/layout/user.vue')}
      ]
    },
    {path:'/search' , component: () => import('@/views/search/index.vue')},
    {path:'/Searchindex', component: () => import('@/views/search/commodityList.vue')},
    {path:'/commodityDetail/:id', component: () => import('@/views/commodity/commodityDetail.vue')},
    {path:'/pay', component: () => import('@/views/pay/pay.vue')},
    {path:'/myorder', component: () => import('@/views/myoder/myorder.vue')},
    {path:'/view', component: () => import('@/views/commodity/commodityView.vue')}
  ],
})

export default router
