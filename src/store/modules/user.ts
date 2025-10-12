import { defineStore } from "pinia";
import { reqLogin } from "../../api/user";
import { setToken, getToken } from "../../utils/token";
import { LoginData } from "./type/data";

const useUserStore = defineStore('userStore', {
    state: ():any => {
        return {
            token: getToken()
        }
    },
    actions: {
        async userLogin(data:LoginData) {
            const result = await reqLogin(data)
            
            if (result.status === 200) {
                this.token = result.data.token
                setToken(result.data.token)
                return 'ok'
            }else {
                return Promise.reject(new Error(result.data))
                
            }
        }
    }

    
})

export default useUserStore