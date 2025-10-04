<template>
    <div>
        <el-button round @click="outLogin">退出登陆</el-button>
    </div>
</template>

<script setup lang="ts">
    import { useRouter } from 'vue-router';
    const router = useRouter()
    function outLogin() {
        localStorage.removeItem('token')
        router.push({path: '/login'})
    }
</script>

<style scoped>

</style>