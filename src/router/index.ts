import { createRouter, createWebHistory } from "vue-router";
import {constantRoutes, asyncRoutes} from "./routes"

const router = createRouter({
    history: createWebHistory(),
    routes: [...constantRoutes, ...asyncRoutes]
})

router.beforeEach((to) => {
    if (!localStorage.getItem('token') && to.name !== 'login') {
        return { name: 'login' }
    }
    
})

export default router