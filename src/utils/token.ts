export const setToken = (token:any) => {
    return localStorage.setItem('token', token)
}

export const getToken = () => {
    return localStorage.getItem('token')
}

export const removeToken = () => {
    return localStorage.removeItem('token')
}