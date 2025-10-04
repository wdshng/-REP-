<template>
    <div class="login-container">
        <el-form ref="formRef" :model="formList" class="login-form" :rules='rules'>
            <Logo style="margin-bottom: 20px;"/>
            <el-form-item label="用户名：" prop="username">
                <el-input v-model='formList.username'/>
            </el-form-item>
            <el-form-item label="密码：" prop="password">
                <el-input v-model='formList.password' type="password" :show-password="true"/>
            </el-form-item>
            <el-form-item>
                <el-button @click="login" class="login-bt" :loading="loading">登陆</el-button>
            </el-form-item>
        </el-form>
    </div>
</template>

<script setup lang="ts">
    import useUserStore from '@/store/modules/user'
    import Logo from '@/layouts/logo/index.vue'
    import { reactive, ref } from 'vue';
    import { ElNotification } from 'element-plus'
    import { useRouter, useRoute } from 'vue-router';

    const router = useRouter()
    const route = useRoute()
    const userStore = useUserStore()

    const formList = reactive({
        username:'',
        password: ''
    })

    const rules = reactive({
        username: [
            { required: true, message: '用户名不能为空', trigger: 'blur' },
            { max: 20, message: '用户名长度不得大于20位', trigger: 'blur'}
        ],
        password: [
            { required: true, message: '密码不能为空', trigger: 'blur' },
            { min: 6, message: '密码长度不得小于6位', trigger: 'blur'},
            { max: 20, message: '密码长度不得大于20位', trigger: 'blur' }
        ]
    })
    
    const formRef = ref()
    
    const loading = ref(false)

    async function login() {
        await formRef.value.validate()
        loading.value = true
        try {
            await userStore.userLogin(formList)
            ElNotification({
                title: '企业管理系统',
                message: '登陆成功'
            })
            router.push('/')
            loading.value = false
        }catch {
            ElNotification({
                title: '企业管理系统',
                message: '登陆失败'
            })
            loading.value = false
        }
    }
</script>

<style scoped lang="scss">
    .login-container {
        width: 100%;
        height: 100vh;
        background-image: url('../../assets/image/pexels-lastly-772803.jpg');
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;

        .login-form {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 300px;
            background-color: #53636983;
            border-radius: 10px;
            padding: 20px;

            .login-bt {
                width: 100%;
            }
        }
    }
</style>