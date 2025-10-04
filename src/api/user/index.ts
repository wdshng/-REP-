import request from "../../utils/request";

const API = {
    LOGIN_URL: '/user/login'
}


export const reqLogin = (data:any) => {
    
    return request.post(API.LOGIN_URL, data)
}