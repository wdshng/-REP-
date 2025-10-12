// 跟进记录列表数据

const frListData = [
    {
        id: 'FR001',
        followUpContent: '与客户讨论了新产品方案，客户表示有兴趣进一步合作',
        customer: 'CUST001',
        custCode: 'CUST001',
        custName: '北京科技有限公司',
        followUpMethod: '电话',
        fieldCheckIn: '否',
        followUpTime: '2023-07-15 14:30:00',
        salesPerson: '张三',
        salesDepartment: '销售一部',
        submitter: '张三',
        submitTime: '2023-07-15 14:45:00',
        updateTime: '2023-07-15 14:45:00'
    },
    {
        id: 'FR002',
        followUpContent: '拜访客户，了解到客户对我们的服务非常满意，计划扩大采购量',
        customer: 'CUST002',
        custCode: 'CUST002',
        custName: '上海贸易有限公司',
        followUpMethod: '拜访',
        fieldCheckIn: '是',
        followUpTime: '2023-07-14 10:15:00',
        salesPerson: '赵六',
        salesDepartment: '销售二部',
        submitter: '赵六',
        submitTime: '2023-07-14 11:30:00',
        updateTime: '2023-07-14 11:30:00'
    },
    {
        id: 'FR003',
        followUpContent: '发送了最新产品报价单，等待客户确认',
        customer: 'CUST003',
        custCode: 'CUST003',
        custName: '广州创新科技工作室',
        followUpMethod: '邮件',
        fieldCheckIn: '否',
        followUpTime: '2023-07-13 16:20:00',
        salesPerson: '吴九',
        salesDepartment: '销售三部',
        submitter: '吴九',
        submitTime: '2023-07-13 16:25:00',
        updateTime: '2023-07-13 16:25:00'
    },
    {
        id: 'FR004',
        followUpContent: '参加行业展会，与多位潜在客户建立了联系',
        customer: 'CUST004',
        custCode: 'CUST004',
        custName: '深圳电子有限公司',
        followUpMethod: '展会',
        fieldCheckIn: '是',
        followUpTime: '2023-07-12 09:00:00',
        salesPerson: '刘一',
        salesDepartment: '销售一部',
        submitter: '刘一',
        submitTime: '2023-07-12 17:30:00',
        updateTime: '2023-07-12 17:30:00'
    },
    {
        id: 'FR005',
        followUpContent: '客户对我们的产品有一些技术问题，已安排技术支持团队跟进',
        customer: 'CUST005',
        custCode: 'CUST005',
        custName: '杭州互联网科技有限公司',
        followUpMethod: '在线',
        fieldCheckIn: '否',
        followUpTime: '2023-07-11 15:40:00',
        salesPerson: '王五',
        salesDepartment: '销售二部',
        submitter: '王五',
        submitTime: '2023-07-11 15:50:00',
        updateTime: '2023-07-11 15:50:00'
    }
]

// 跟进记录列表列配置
const frListColumn = [
    {
        label: '跟进内容',
        prop: 'followUpContent',
        width: '200px',
    },
    {
        label: '客户',
        prop: 'customer',
        width: '100px',
    },
    {
        label: '客户编码',
        prop: 'custCode',
        width: '120px',
    },
    {
        label: '客户名称',
        prop: 'custName',
        width: '150px',
    },
    {
        label: '跟进方式',
        prop: 'followUpMethod',
        width: '100px',
    },
    {
        label: '外勤打卡',
        prop: 'fieldCheckIn',
        width: '80px',
    },
    {
        label: '跟进时间',
        prop: 'followUpTime',
        width: '150px',
    },
    {
        label: '销售侧跟进人',
        prop: 'salesPerson',
        width: '120px',
    },
    {
        label: '销售归属部门',
        prop: 'salesDepartment',
        width: '120px',
    },
    {
        label: '提交人',
        prop: 'submitter',
        width: '100px',
    },
    {
        label: '提交时间',
        prop: 'submitTime',
        width: '150px',
    },
    {
        label: '更新时间',
        prop: 'updateTime',
        width: '150px',
    }
]


// 后端接口
export default [
    {
        url: '/api/frlog',
        method: 'get',
        response: () => {
            return {status: 200, data: {frListData, frListColumn}}
        }
    },
    {
        url: '/api/frlog',
        method: 'post',
        response: ({body}:any) => {
            // 模拟添加跟进记录数据
            frListData.push(body)
            return {status: 200, data: {message: '添加成功'}}
        }
    }
]