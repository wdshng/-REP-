<template>
    <div class="grid-container" :class="{fold: layoutSettingStore.fold}">
        <div class="left-menu">
            <el-scrollbar>
                <Logo></Logo>
                <el-menu :default-active="route.path" :router="true" :unique-opened="true" :collapse="layoutSettingStore.fold" class="my-menu">
                    <Menu :menuList="routes"></Menu>
                </el-menu>
            </el-scrollbar>
        </div>
        <div class="top-bar">
            <Admin></Admin>
        </div>
        <div class="contant">
            <Content></Content>
        </div>
    </div>
</template>

<script setup lang="ts">
import Admin from '@/layouts/admin/index.vue'
import Content from '@/layouts/content/index.vue'
import Menu from '@/layouts/menu/index.vue'
import Logo from '@/layouts/logo/index.vue'

import useLayoutSettingStore from '@/store/modules/setting'
import { useRoute } from 'vue-router'
const route = useRoute()
const layoutSettingStore = useLayoutSettingStore()


// 导入路由
import { constantRoutes, asyncRoutes } from '@/router/routes';
const routes = [...constantRoutes, ...asyncRoutes]
</script>

<style scoped>
    .grid-container {
        display: grid;
        width: 100vw;
        height: 100vh;
        grid-template-columns: 200px 1fr;
        grid-template-rows: 60px 1fr;
        grid-template-areas: 
        'left-bar top-bar'
        'left-bar contant'
        ;
        transition: all 0.3s;
        /* 防止整体布局溢出视口 */
        overflow: hidden;
        &.fold {
            grid-template-columns: 64px 1fr;
        }
        .left-menu {
            grid-area: left-bar;
            background-color: rgb(64, 66, 74);

            .my-menu {
                border-right: 0;
                --el-menu-bg-color: rgb(64, 66, 74);
                --el-menu-text-color: #fff;
                --el-menu-hover-bg-color: rgb(32, 31, 39);
            }
        }
        .top-bar {
            grid-area: top-bar;
            background-color: rgb(245, 244, 244);
            padding: 5px;
        }
        .contant {
            grid-area: contant;
            background-color: rgb(255, 255, 255);
            padding: 10px;
            /* 防止内容溢出父容器 */
            overflow-x: hidden;
            width: 100%;
        }
    }
</style>