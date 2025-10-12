<template>
    <el-button @click="popupShow = true">
        添加客户
    </el-button>
    <el-dialog v-model="popupShow" title="添加客户">
        <el-form :model="formData">
          <el-form-item v-for="item in props.listItems" :key="item.prop" :label="item.label" :prop="item.prop">
            <el-input v-model="formData[item.prop]" placeholder="请输入" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm">提交</el-button>
          </el-form-item>
        </el-form>
    </el-dialog>
</template>

<script setup lang="ts">
import { ref} from 'vue';
const popupShow = ref(false);

    // 定义props
    const props = defineProps(['listItems']);
   // 根据父组件传过来的listItems定义表单数据
   const formData = ref({});
   // 初始化表单数据
    function initFormData() {
        props.listItems.forEach(item => {
            formData.value[item.prop] = null;
        });
    }
    initFormData();
   

   // 将表单传到父组件
   const submitForm = () => {
    emit('submit', formData.value);
    // 提交成功后，清除数据
    initFormData();
    // 提交成功后，关闭弹窗
    popupShow.value = false;
   };
   // 定义emit事件
   const emit = defineEmits(['submit']);
</script>

<style scoped>

</style>