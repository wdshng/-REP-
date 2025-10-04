<template>
    <div class="logo-container">
            <img class="logo-img" src="../../assets/icon/logo.png">
            <span v-show="!layoutSettingStore.fold" class="logo-title">企业管理系统</span>
    </div>
</template>

<script setup lang="ts">
    import useLayoutSettingStore from '@/store/modules/setting';
    const layoutSettingStore = useLayoutSettingStore()
</script>

<style scoped>
    .logo-container {
        width: 100%;
        justify-content: space-around;
        display: flex;
        align-items: center;
        .logo-img {
            width: 60px;
            height: 60px;
        }
        .logo-title {
            font-size: 20px;
            color: #fff;
            white-space: nowrap;
        }
    }
</style>