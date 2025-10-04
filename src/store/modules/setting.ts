import { defineStore } from "pinia";

const useLayoutSettingStore = defineStore('settingStore', {
    state:() => ({
        fold: false
    })
})

export default useLayoutSettingStore