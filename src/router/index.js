import { createRouter, createWebHashHistory } from "vue-router";
import Index from "../views/index/Index.vue";
import component from "element-plus/es/components/tree-select/src/tree-select-option.mjs";

const routes = [
  {
    path: "/", //默认页
    // name: "home",
    redirect: "/login", // 重定向到登录页

    // component: Index,
  },

  {
    path: "/login",
    name: "login", //登录
    component: () => import("../views/login/Login.vue"),
  },
  {
    path: "/home",
    name: "home",
    component: () => import("../components/layout/index.vue"),
    children: [
      {
        path: "/index",
        name: "index", //首页
        redirect: "/interest",
        component: () => import("../views/index/Index.vue"),
        children: [
          {
            path: "/interest", //关注
            name: "interest",
            component: () => import("../views/index/interest/Interest.vue"),
          },
          {
            path: "/recommend", //推荐
            name: "recommend",
            component: () => import("../views/index/recommend/Recommend.vue"),
          },
          {
            path: "/hotlist", //热榜
            name: "hotlist",
            component: () => import("../views/index/hotlist/Hotlist.vue"),
          },
          {
            path: "/video", //视频
            name: "video",
            component: () => import("../views/index/video/Video.vue"),
          },
        ],
      },
      {
        path: "/education",
        name: "education", //学堂
        component: () => import("../views/education/Education.vue"),
      },
      {
        path: "/explore",
        name: "explore", //探索
        component: () => import("../views/explore/Explore.vue"),
      },
      {
        path: "/waiting",
        name: "waiting", //等你
        component: () => import("../views/waiting/Waiting.vue"),
      },
      {
        path: "/details",
        name: "details", //详情
        component: () => import("../views/details/index.vue"),
      },
    ],
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
