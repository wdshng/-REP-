<template>
    <div class="admin-container">
        <Breadcrumb></Breadcrumb>
        <Setting></Setting>
    </div>
</template>

<script setup lang="ts">
    import Breadcrumb from './breadcrumb/index.vue'
    import Setting from './setting/index.vue'
</script>

<style scoped>
    .admin-container {
        display: flex;
        height: 100%;
        align-items: center;
        justify-content: space-between;
    }
</style>
