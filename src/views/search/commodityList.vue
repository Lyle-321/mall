<script setup>
import GoodsItem from '@/components/GoodsItem.vue'
import {getSearchGoodsService} from '@/api/goods'
import { useRoute } from 'vue-router'
import {ref, computed} from 'vue'
const route = useRoute()

const GoodsLists = ref({})
 const page = ref(1)

  const goodsName =computed({
    get: () => {
      return route.query.goodsName
    }
  } )
const GoodsList = async () => {
  // 获取路由参数，可能是搜索词或分类ID
  // 页面数量
  const res = await getSearchGoodsService({ 
    goodsName : goodsName.value, 
    categoryId : route.query.category_id,
    page : page.value
  })
  // console.log(res)
  GoodsLists.value = res.data
  console.log(GoodsLists.value)
}
GoodsList()
</script>

<template>
  <div class="search">
    <van-nav-bar fixed title="商品列表" left-arrow @click-left="$router.go(-1)" />

    <van-search
      readonly
      shape="round"
      background="#ffffff"
      :modelValue="goodsName"
      show-action
      @click="$router.push('/search')"
    >
      <template #action>
        <van-icon class="tool" name="apps-o" />
      </template>
    </van-search>

    <!-- 排序选项按钮 -->
    <div class="sort-btns">
      <div class="sort-item">综合</div>
      <div class="sort-item">销量</div>
      <div class="sort-item">价格 </div>
    </div>

    <div class="goods-list">
      <GoodsItem v-for="item in GoodsLists.data.list.data" :item="item" :key="item.goods_id"></GoodsItem>
    </div>
  </div>
</template>

<style lang="less" scoped>
.search {
  padding-top: 46px;
  ::v-deep .van-icon-arrow-left {
    color: #333;
  }
  .tool {
    font-size: 24px;
    height: 40px;
    line-height: 40px;
  }

  .sort-btns {
    display: flex;
    height: 36px;
    line-height: 36px;
    .sort-item {
      text-align: center;
      flex: 1;
      font-size: 16px;
    }
  }
}

// 商品样式
.goods-list {
  background-color: #f6f6f6;
}
</style>
