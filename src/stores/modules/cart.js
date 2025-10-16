import { defineStore } from "pinia";
import { ref } from 'vue'
import { getCartService } from "@/api/goods";

export const useCartStore = defineStore("Cart", () => {
  //得到的数据
  const CartList = ref({})

  const getCart = async () => {
    const res = await getCartService()
    CartList.value = res?.data?.data || {}
    CartList.value.list.forEach(item => {
      item.check = true
    });
  }
  
  return{
    CartList,
    getCart
  }
}, {
    persist: true
  })