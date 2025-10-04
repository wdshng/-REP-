import { RouteRecordRaw } from "vue-router";

export const constantRoutes: RouteRecordRaw[] = [ 
  {
    path: "/",
    name: "layout",
    component: () => import("../layouts/index.vue"),
    redirect: "/home",
    meta: {
    },
    children: [
      {
        path: "/home",
        name: "home",
        component: () => import("../views/home/index.vue"),
        meta: {
          title: "主页",
          icon: "HomeFilled",
        },
      }
    ],
  },
  {
    path: "/login",
    name: "login",
    component: () => import("../views/login/index.vue"),
    meta: {
      title: "登陆",
      hidden: true,
    },
  },
  {
    path: "/404",
    name: "404",
    component: () => import("../views/404/index.vue"),
    meta: {
      title: "404",
      hidden: true,
    },
  },
  {
    // 兜底路由
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    redirect: "/404",
    meta: {
      hidden: true,
    },
  },
];

export const asyncRoutes: RouteRecordRaw[] = [
  {
    path: '/sales',
    name: 'sales',
    component: () => import('@/layouts/index.vue'),
    redirect: '/sales/salesOrder',
    meta: {
      icon: 'CircleClose',
      title: '销售管理'
    },
    children: [
      {
        path: '/sales/salesOrder',
        name: 'salesOrder',
        component: () => import('@/views/sales/salesOrder/index.vue'),
        meta: {
          icon: 'CircleClose',
          title: '销售订单'
        }
      },
      {
        path: '/sales/Customer',
        name: 'Customer',
        component: () => import('@/layouts/content/index.vue'),
        redirect: '/sales/Customer/customers',
        meta: {
          icon: 'CircleClose',
          title: '用户管理'
        },
        children: [
          {
            path: '/sales/Customer/customers',
            name: 'customers',
            component: () => import('@/views/sales/Customer/customers/index.vue'),
            meta: {
              title: '用户',
              icon: 'CircleClose'
            }
          },
          {
            path: '/sales/Customer/followUpLog',
            name: 'followUpLog',
            component: () => import('@/views/sales/Customer/followUpLog/index.vue'),
            meta: {
              title: '跟进记录',
              icon: 'CircleClose'
            }
          }
        ]
      }
    ]
  }
];
