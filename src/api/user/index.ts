import request from "../../utils/request";

const API = {
    LOGIN_URL: '/user/login'
}

import { LoginData } from "@/store/modules/type/data";

export const reqLogin = (data:LoginData) => {
    
    return request.post(API.LOGIN_URL, data)
}