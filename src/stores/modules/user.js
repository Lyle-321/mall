import { defineStore } from "pinia";
import { ref } from "vue";
import { smsLoginService } from "@/api/user";

export const useUserStore = defineStore("user", () => {
  const token = ref("");
  // 存储token
  const setToken = (newToken) => {
    token.value = newToken;
  }
  // 移除token
  const removeToken = () => {
    token.value = '';
  }
  // 获取token
  const getToken = () => {
    return token.value;
  }

  const user = ref({});
  // 获取用户信息
  const getUser = async (a, b) => {
    const res = await smsLoginService(a, b);
    user.value = res.data;
    return res
  }
  const Setuser = (obj) => {
    user.value = obj;
  }
  return {
    token,
    setToken,
    removeToken,
    getToken,
    user, 
    getUser,
    Setuser
  }
}, {
  persist: true
})

