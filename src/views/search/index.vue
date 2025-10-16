<script setup>
import { ref } from 'vue'
import { useSearchStore } from '@/stores/index'
import router from '@/router'
defineOptions({
  name:'searchIndex'
})

const search = ref([])
const searchStore = useSearchStore()
// 导入本地数据的搜索记录
search.value = searchStore.searchList


const nowSearch = ref()
// 判断是否输入过了
const goSearch = () => {
  // 安全检查：确保 search.value 是数组且 nowSearch.value 有值
  if (!Array.isArray(search.value)) {
    search.value = []
  }
  if (!nowSearch.value) {
    return
  }

  const num = search.value.indexOf(nowSearch.value)
  if(num <= -1) {
    search.value.unshift(nowSearch.value)
  }else {
    search.value.splice(num, 1)
    search.value.unshift(nowSearch.value)
  }
  searchStore.setSearch(search.value)
  router.push(`/Searchindex/?goodsName=${nowSearch.value}`)
}

const historySearch = (item) => {
  nowSearch.value = item
  goSearch()

}
</script>

<template>
  <div class="search">
    <van-nav-bar title="商品搜索" left-arrow @click-left="$router.go(-1)" />

    <van-search v-model="nowSearch" show-action placeholder="请输入搜索关键词" clearable>
      <template #action>
        <div @click="goSearch">搜索</div>
      </template>
    </van-search>

    <!-- 搜索历史 -->
    <div class="search-history">
      <div class="title">
        <span>最近搜索</span>
        <van-icon name="delete-o" size="16" />
      </div>
      <div class="list">
        <div class="list-item" v-for="item in search" :key="item.index" @click="historySearch(item)">{{item}}</div>
      </div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.search {
  .searchBtn {
    background-color: #fa2209;
    color: #fff;
  }
  ::v-deep .van-search__action {
    background-color: #c21401;
    color: #fff;
    padding: 0 20px;
    border-radius: 0 5px 5px 0;
    margin-right: 10px;
  }
  ::v-deep .van-icon-arrow-left {
    color: #333;
  }
  .title {
    height: 40px;
    line-height: 40px;
    font-size: 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;
  }
  .list {
    display: flex;
    justify-content: flex-start;
    flex-wrap: wrap;
    padding: 0 10px;
    gap: 5%;
  }
  .list-item {
    width: 30%;
    text-align: center;
    padding: 7px;
    line-height: 15px;
    border-radius: 50px;
    background: #fff;
    font-size: 13px;
    border: 1px solid #efefef;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    margin-bottom: 10px;
  }
}
</style>
