<template>
  <div class="follow-up-log-container">
    <div class="header">
      <h2>客户跟进记录</h2>
    </div>
    
    <!-- 搜索和筛选区域 -->
    <div class="search-filter">
      <el-input 
        v-model="searchKeyword" 
        placeholder="搜索记录内容" 
        clearable 
        style="width: 240px; margin-right: 12px;"
      />
      <el-select 
        v-model="followUpType" 
        placeholder="跟进方式" 
        clearable 
        style="width: 160px; margin-right: 12px;"
      >
        <el-option label="电话" value="phone" />
        <el-option label="邮件" value="email" />
        <el-option label="会议" value="meeting" />
        <el-option label="上门拜访" value="visit" />
      </el-select>
      <el-date-picker
        v-model="dateRange"
        type="daterange"
        range-separator="至"
        start-placeholder="开始日期"
        end-placeholder="结束日期"
        style="width: 280px;"
      />
    </div>
    
    <!-- 表格区域 -->
    <el-table 
      v-loading="loading" 
      :data="followUpLogsData" 
      style="width: 100%"
      border
    >
      <el-table-column prop="id" label="ID" width="80" fixed />
      <el-table-column prop="customerName" label="客户名称" width="180" />
      <el-table-column prop="followUpDate" label="跟进日期" width="160" sortable />
      <el-table-column prop="followUpType" label="跟进方式" width="120">
        <template #default="scope">
          <el-tag 
            :type="getTypeTagType(scope.row.followUpType)"
          >
            {{ getTypeLabel(scope.row.followUpType) }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="content" label="跟进内容" min-width="300" />
      <el-table-column prop="nextFollowUpDate" label="下次跟进时间" width="160" />
      <el-table-column prop="creator" label="负责人" width="120" />
      <el-table-column label="操作" width="150" fixed="right">
        <template #default="scope">
          <el-button 
            type="primary" 
            size="small" 
            @click="handleEdit(scope.row)"
            style="margin-right: 8px;"
          >
            编辑
          </el-button>
          <el-button 
            type="danger" 
            size="small" 
            @click="handleDelete(scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    
    <!-- 分页区域 -->
    <div class="pagination">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        :total="total"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ElMessage } from 'element-plus';

// 定义跟进记录的类型
interface FollowUpLog {
  id: number;
  customerName: string;
  followUpDate: string;
  followUpType: 'phone' | 'email' | 'meeting' | 'visit';
  content: string;
  nextFollowUpDate: string;
  creator: string;
}

// 搜索和筛选参数
const searchKeyword = ref('');
const followUpType = ref('');
const dateRange = ref<[string, string] | null>(null);

// 表格加载状态
const loading = ref(false);

// 分页参数
const currentPage = ref(1);
const pageSize = ref(10);
const total = ref(0);

// 模拟跟进记录数据
const followUpLogs = ref<FollowUpLog[]>([]);

// 计算显示的记录数据（带分页）
const followUpLogsData = computed(() => {
  // 这里可以添加实际的筛选逻辑
  let filteredData = [...followUpLogs.value];
  
  // 搜索关键词筛选
  if (searchKeyword.value) {
    filteredData = filteredData.filter(log => 
      log.content.includes(searchKeyword.value) || 
      log.customerName.includes(searchKeyword.value)
    );
  }
  
  // 跟进方式筛选
  if (followUpType.value) {
    filteredData = filteredData.filter(log => log.followUpType === followUpType.value);
  }
  
  // 更新总数
  total.value = filteredData.length;
  
  // 分页处理
  const startIndex = (currentPage.value - 1) * pageSize.value;
  return filteredData.slice(startIndex, startIndex + pageSize.value);
});

// 获取跟进方式对应的标签类型
const getTypeTagType = (type: string) => {
  const typeMap: Record<string, string> = {
    phone: 'primary',
    email: 'success',
    meeting: 'warning',
    visit: 'danger'
  };
  return typeMap[type] || 'default';
};

// 获取跟进方式的中文标签
const getTypeLabel = (type: string) => {
  const labelMap: Record<string, string> = {
    phone: '电话',
    email: '邮件',
    meeting: '会议',
    visit: '上门拜访'
  };
  return labelMap[type] || type;
};

// 编辑记录
const handleEdit = (row: FollowUpLog) => {
  ElMessage.info(`编辑记录 ID: ${row.id}`);
  // 这里可以添加编辑逻辑，比如打开编辑对话框
};

// 删除记录
const handleDelete = (row: FollowUpLog) => {
  // 实际项目中应该使用 confirm 对话框
  const index = followUpLogs.value.findIndex(log => log.id === row.id);
  if (index !== -1) {
    followUpLogs.value.splice(index, 1);
    ElMessage.success('删除成功');
  }
};

// 分页大小变化
const handleSizeChange = (size: number) => {
  pageSize.value = size;
  currentPage.value = 1;
};

// 当前页变化
const handleCurrentChange = (current: number) => {
  currentPage.value = current;
};

// 生成模拟数据
const generateMockData = () => {
  const mockData: FollowUpLog[] = [];
  const customers = ['阿里巴巴', '腾讯科技', '字节跳动', '百度', '京东', '美团', '滴滴出行', '小米科技'];
  const types: ('phone' | 'email' | 'meeting' | 'visit')[] = ['phone', 'email', 'meeting', 'visit'];
  const creators = ['张三', '李四', '王五', '赵六', '钱七'];
  
  for (let i = 1; i <= 50; i++) {
    const followUpDate = new Date();
    followUpDate.setDate(followUpDate.getDate() - Math.floor(Math.random() * 30));
    
    const nextFollowUpDate = new Date(followUpDate);
    nextFollowUpDate.setDate(nextFollowUpDate.getDate() + Math.floor(Math.random() * 14) + 3);
    
    mockData.push({
      id: i,
      customerName: customers[Math.floor(Math.random() * customers.length)],
      followUpDate: followUpDate.toISOString().split('T')[0],
      followUpType: types[Math.floor(Math.random() * types.length)],
      content: `与客户沟通项目进展，讨论了需求细节和时间安排，客户对我们的方案表示认可，需要进一步完善技术细节。`,
      nextFollowUpDate: nextFollowUpDate.toISOString().split('T')[0],
      creator: creators[Math.floor(Math.random() * creators.length)]
    });
  }
  
  return mockData;
};

// 组件挂载时加载数据
onMounted(() => {
  loading.value = true;
  
  // 模拟异步加载数据
  setTimeout(() => {
    followUpLogs.value = generateMockData();
    loading.value = false;
  }, 500);
});
</script>

<style scoped>
.follow-up-log-container {
  padding: 20px;
}

.header {
  margin-bottom: 20px;
}

.search-filter {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
}

.pagination {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}

.el-table {
  font-size: 14px;
}

.el-table .el-table__header th {
  background-color: #fafafa;
  font-weight: 600;
}
</style>
