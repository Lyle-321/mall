import { defineStore } from "pinia";
import {ref} from 'vue'

export const useSearchStore = defineStore("search", () => {
  const searchList = ref([])

  const setSearch = (newList) => {
    console.log('setSearch called with:', newList)
    console.log('localStorage before set:', localStorage.getItem('search'))
    searchList.value = newList
    console.log('searchList.value after set:', searchList.value)
    // 延迟检查localStorage以确保持久化完成
    setTimeout(() => {
      console.log('localStorage after set (delayed):', localStorage.getItem('search'))
    }, 100)
  }

  return {
    setSearch,
    searchList
  }
}, {
  persist: true
})
