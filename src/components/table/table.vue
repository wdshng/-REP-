<template>
    <!-- 滚动容器 - 当表格宽高超过父元素时自动显示滚动条 -->
    <div class="table-scroll-container" ref="scrollContainer">
        <el-table 
            :data="tableData" 
            style="width: 100%" 
            border 
            stripe
            :max-height="tableMaxHeight"
        >
            <el-table-column v-for="item in tableColumn" :key="item.prop" :prop="item.prop" :label="item.label" />
        </el-table>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'

// 定义表格列配置接口
interface TableColumn {
  prop: string
  label: string
}

// 定义表格数据接口
interface TableRow {
  date: string
  name: string
  address: string
  age: number
  status: boolean
  score: number
  email: string
  phone: string
  department: string
  position: string
  entryDate: string
  salary: number
  tags: string
}

// 表格列配置 - 包含更多类型的列
const tableColumn = ref<TableColumn[]>([
    {
        prop: 'date',
        label: '日期',
    },
    {
        prop: 'name',
        label: '姓名',
    },
    {
        prop: 'age',
        label: '年龄',
    },
    {
        prop: 'status',
        label: '状态',
    },
    {
        prop: 'score',
        label: '分数',
    },
    {
        prop: 'email',
        label: '邮箱',
    },
    {
        prop: 'phone',
        label: '电话',
    },
    {
        prop: 'department',
        label: '部门',
    },
    {
        prop: 'position',
        label: '职位',
    },
    {
        prop: 'entryDate',
        label: '入职日期',
    },
    {
        prop: 'salary',
        label: '薪资',
    },
    {
        prop: 'tags',
        label: '标签',
    },
    {
        prop: 'address',
        label: '地址',
    },
])




// 创建容器的引用
const scrollContainer = ref<HTMLElement | null>(null)

// 表格最大高度的响应式数据
const tableMaxHeight = ref<number>(500);

// 计算表格高度的函数
const calculateTableHeight = () => {
  if (scrollContainer.value) {
    // 获取容器的可用高度
    const containerHeight = scrollContainer.value.clientHeight;
    // 考虑内边距等因素，留20px余量
    const availableHeight = containerHeight - 20;
    // 设置最小高度为300px
    tableMaxHeight.value = Math.max(availableHeight, 300);
  } else {
    // 默认高度
    tableMaxHeight.value = 500;
  }
};

// 在组件挂载后计算表格高度
onMounted(() => {
  // 使用nextTick确保DOM已完全渲染
  nextTick(() => {
    calculateTableHeight();
    
    // 添加窗口大小变化的事件监听
    window.addEventListener('resize', calculateTableHeight);
  });
});

// 在组件卸载时移除事件监听
onUnmounted(() => {
  window.removeEventListener('resize', calculateTableHeight);
});

// 表格数据 - 包含更多样例数据
const tableData = ref<TableRow[]>([
    {
        date: '2016-05-02',
        name: '王小虎',
        age: 28,
        status: true,
        score: 95,
        email: 'wangxiaohu@example.com',
        phone: '13800138001',
        department: '技术部',
        position: '前端开发工程师',
        entryDate: '2020-03-15',
        salary: 15000,
        tags: '优秀员工,技术骨干',
        address: '上海市普陀区金沙江路 1518 弄'
    },
    {
        date: '2016-05-04',
        name: '李晓华',
        age: 32,
        status: true,
        score: 88,
        email: 'lixiaohua@example.com',
        phone: '13800138002',
        department: '产品部',
        position: '产品经理',
        entryDate: '2019-08-20',
        salary: 18000,
        tags: '经验丰富,沟通能力强',
        address: '上海市普陀区金沙江路 1517 弄'
    },
    {
        date: '2016-05-01',
        name: '张小明',
        age: 25,
        status: true,
        score: 92,
        email: 'zhangxiaoming@example.com',
        phone: '13800138003',
        department: '技术部',
        position: '后端开发工程师',
        entryDate: '2021-01-10',
        salary: 16000,
        tags: '学习能力强,团队协作',
        address: '上海市普陀区金沙江路 1519 弄'
    },
    {
        date: '2016-05-03',
        name: '王丽丽',
        age: 29,
        status: false,
        score: 78,
        email: 'wanglili@example.com',
        phone: '13800138004',
        department: '人事部',
        position: '招聘专员',
        entryDate: '2020-06-05',
        salary: 12000,
        tags: '亲和力好,执行力强',
        address: '上海市普陀区金沙江路 1520 弄'
    },
    {
        date: '2016-05-05',
        name: '赵小刚',
        age: 35,
        status: true,
        score: 90,
        email: 'zhaoxiaogang@example.com',
        phone: '13800138005',
        department: '财务部',
        position: '财务经理',
        entryDate: '2018-11-25',
        salary: 20000,
        tags: '细心严谨,专业能力强',
        address: '上海市普陀区金沙江路 1521 弄'
    }
]);




</script>

<style scoped>
/* 表格滚动容器样式 */
.table-scroll-container {
  width: 100%;
  height: 100%;
  min-height: 300px;
  /* 当内容宽度超过容器宽度时，显示水平滚动条 */
  overflow-x: auto;
  overflow-y: hidden; /* 垂直滚动由el-table内部处理 */
  /* 防止表格内部和容器外部同时出现垂直滚动条 */
  position: relative;
  /* 确保容器不会被内容撑开 */
  box-sizing: border-box;
  display: block;
}

/* 确保表格在容器中正常显示 */
:deep(.el-table) {
  width: 100%;
  /* 避免表格内容溢出容器 */
  table-layout: auto;
}

/* 自定义滚动条样式，提升用户体验 */
.table-scroll-container::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.table-scroll-container::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.table-scroll-container::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 4px;
}

.table-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}

/* 响应式设计 - 在不同屏幕尺寸下优化表格显示 */
@media screen and (max-width: 1200px) {
  .table-scroll-container {
    min-height: 350px;
  }
}

@media screen and (max-width: 768px) {
  .table-scroll-container {
    min-height: 300px;
  }
  
  /* 在小屏幕上优化表格样式 */
  :deep(.el-table) {
    font-size: 12px;
  }
  
  :deep(.el-table th),
  :deep(.el-table td) {
    padding: 8px 4px;
  }
}
</style>