<script setup>
import OrderListItem from '@/components/OrderListItem.vue'
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import {getMyOrderList } from '@/api/order'

const route = useRoute()
defineOptions({
    name: 'OrderPage',
})

const activeName = ref(route.query.dataType || 'all')  
const page = ref('1')
const list = ref([])

// 获取订单信息
const getList = async() => {
  const res = await getMyOrderList(activeName.value, page.value)
  list.value = res.data.data.list.data
  list.value.forEach((item) => {
      item.total_num = 0
      item.goods.forEach(goods => {
        item.total_num += goods.total_num
      })
    })

  console.log(list.value)
}
getList()


//监听active
watch(activeName, (newActive) => {
  route.query.dataType = newActive
  getList()
})
</script>

<template>
  <div class="order">
    <van-nav-bar title="我的订单" left-arrow @click-left="$router.go(-1)" />
    <van-tabs v-model:active="activeName">
      <van-tab name="all" title="全部"></van-tab>
      <van-tab name="payment" title="待支付"></van-tab>
      <van-tab name="delivery" title="待发货"></van-tab>
      <van-tab name="received" title="待收货"></van-tab>
      <van-tab name="comment" title="待评价"></van-tab>
    </van-tabs>

    <OrderListItem v-for="item in list"  :item="item" :key="item.order_id"></OrderListItem>
  </div>
</template>



<style lang="less" scoped>
.order {
  background-color: #fafafa;
}
.van-tabs {
  position: sticky;
  top: 0;
}
</style>