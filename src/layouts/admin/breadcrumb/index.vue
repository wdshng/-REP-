<template>
  <div class="admin-left">
    <el-icon style="margin-right: 10px;" :size="28">
      <component :is="layoutSettingStore.fold ? Expand : Fold" @click="isFold"></component>
    </el-icon>
    <el-breadcrumb :separator-icon="ArrowRight">
      <template v-for="item in route.matched">
        <el-breadcrumb-item :to="item.path" v-show="item.meta.title">
          <span>{{ item.meta.title }}</span>
        </el-breadcrumb-item>
      </template>
    </el-breadcrumb>
  </div>
</template>

<script setup lang="ts">
import { ArrowRight, Expand, Fold} from "@element-plus/icons-vue";
import { useRoute } from "vue-router";
import useLayoutSettingStore from '@/store/modules/setting'

const layoutSettingStore = useLayoutSettingStore()
const route = useRoute();

function isFold() {
    layoutSettingStore.fold = !layoutSettingStore.fold
}
</script>

<style scoped>
.admin-left {
  display: flex;
  align-items: center;
}
</style>
