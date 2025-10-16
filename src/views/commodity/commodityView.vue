<script setup>
import View from '@/components/Productreviewinformation.vue';
</script>

<template>
  <div class="product-review-page">
    <!-- 导航栏 -->
    <van-nav-bar title="商品评论" left-arrow @click-left="$router.go(-1)" />
    
    <!-- 评论类型标签页 -->
    <van-tabs>
      <van-tab name="all" title="全部"></van-tab>
      <van-tab name="good" title="好评"></van-tab>
      <van-tab name="medium" title="中评"></van-tab>
      <van-tab name="bad" title="差评"></van-tab>
    </van-tabs>

    <!-- 评论内容区域 -->
    <View />
  </div>
</template>

<style scoped>
.product-review-page {
  min-height: 100vh;
  background-color: #f5f5f5;
}
</style>