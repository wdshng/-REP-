// 用户信息
function createUserList() {
    return [
        {
            userId: 'dakjfdias',
            username: 'wdshng',
            password: '123456',
            token: 'adminsjijjsd'
        },
        {
            userId: 'fbadeadnf',
            username: 'vv',
            password: '421132',
            token: 'jebbbbbdaj'
        }
    ]
}

// 后端接口
export default [
    {
        url: '/api/user/login',
        method: 'post',
        response: ({body}:any) => {
            console.log(body);
            
           const { username, password } = body 
           const checkUser = createUserList().find(item => item.password === password && item.username === username)
           if (!checkUser) {
            return {status: 201, data:{message: '密码不正确'}}
           }
           return {status: 200, data:{token: checkUser.token}}
        }
    }
]