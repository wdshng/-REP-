<template>
  <div>
    <Popup :listItems="columns" @submit="handleSubmit" />
    <el-table :data="data" style="width: 100%" stripe>
      <el-table-column v-for="column in columns" :key="column.prop" :prop="column.prop" :label="column.label" :width="column.width"></el-table-column>
    </el-table>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Popup from '../popup/popup.vue';

// 定义props
const props = defineProps(['columns','data']);

// 定义提交表单方法
const handleSubmit = (formData) => {
  console.log(formData);
  
  emit('submit', formData);
};

// 定义emit事件
const emit = defineEmits(['submit']);

</script>

<style scoped>

</style>