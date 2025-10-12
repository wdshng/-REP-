<template>
    <div style="height: 100%;">
        <Table :columns="columns" :data="data" @submit="handleSubmit"></Table>
    </div>
</template>

<script setup lang="ts">
    import { onMounted, ref } from 'vue';
    import Table from '@/components/table/table.vue';
    import API from '@/url';
    import request from '@/utils/request';

    const columns = ref([])
    const data = ref([])

    // 定义提交表单方法
    const handleSubmit = (formData) => {
        console.log(formData);
        
        // 将表单数据post到后端
        request({
            url: API.SALESDATA_URL,
            method: 'post',
            data: formData,
        }).then((res) => {
            if (res.status === 200) {
                // 提交成功，刷新数据
                loadSalesData();
            }
        }).catch((err) => {
            console.log(err);
        });
    };

    // 定义加载销售订单数据方法
    async function loadSalesData() {
        const res = await request({
            url: API.SALESDATA_URL,
            method: 'get',
        });
        if (res.status === 200) {
            columns.value = res.data.salesListColumn;
            data.value = res.data.salesListData;
        }
    }

    // 组件挂载时加载数据
    onMounted(() => {
        loadSalesData();
    })
</script>

<style scoped>

</style>
