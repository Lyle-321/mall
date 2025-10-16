<script setup>
import {ref} from 'vue'
import {useRoute, useRouter} from 'vue-router'
import {getGoodsDetailService, getGoodsCommentService, AddCartService} from '@/api/goods'
import {onMounted, onUnmounted} from 'vue'
import { showToast } from 'vant'
import { useUserStore } from '@/stores/index'
// import { Popup } from 'vant';
import NumButton from '@/components/NumButton.vue'


const user = useUserStore()
const route = useRoute()
const router = useRouter()
const images = ref([]) //商品图片
const current = ref('0')
const onChange = (index) => {
      current.value = index
}
// 商品详情
const goodsDetail = ref({})
const getGoodsDetail = async () => {
  const res = await getGoodsDetailService(route.params.id)
  goodsDetail.value = res.data.data.detail
  console.log('商品详情',goodsDetail.value)
  if (goodsDetail.value.goods_image) {
    images.value = goodsDetail.value.goods_images
    console.log(images.value)
  }
}

// 获取商品评论
const comments = ref({ list: [] })
const getCommiton =async () => {
  const res =await getGoodsCommentService(route.params.id, 5)
  comments.value = res.data.data
  console.log(comments.value)
}

// 等数据拿到再渲染
const loading = ref(true)
onMounted(async () => {
  await Promise.all([getGoodsDetail(), getCommiton()])
  loading.value = false
})

// 组件卸载时清除计时器
onUnmounted(() => {
  if (loginTimer) {
    clearTimeout(loginTimer);
    loginTimer = null;
  }
})

// 底部弹窗
const showPopup = ref(false)
const title = ref('now')
const buynow = () => {
   if (user.token) {
  title.value = 'now'
  showPopup.value = true
   } else {
    showToast('请先登录')
    // 清除之前的计时器（如果存在）
    if (loginTimer) {
      clearTimeout(loginTimer);
    }
    // 设置新的计时器并保存引用
    loginTimer = setTimeout(() => {
       router.push('/login')
    }, 1000);
  }
}

// 存储计时器引用
let loginTimer = null;

const buycart = () => {
  if (user.token) {
    title.value = 'cart'
    showPopup.value = true
  }
  else {
    showToast('请先登录')
    // 清除之前的计时器（如果存在）
    if (loginTimer) {
      clearTimeout(loginTimer);
    }
    // 设置新的计时器并保存引用
    loginTimer = setTimeout(() => {
       router.push('/login')
    }, 1000);
  }
}

const del = () => {
  showPopup.value = false
}

// 商品数量控制
const num = ref(1)

const addCart = async () => {
  showPopup.value = false
  try {
    const res = await AddCartService(route.params.id, num.value)
    const status = res?.data?.status
    const message = res?.data?.message
    if (status === 200) {
      showToast({ message: '加入购物车成功', type: 'success', position: 'top', duration: 1500 })
    } else {
      showToast({ message: message || '加入购物车失败', type: 'fail', position: 'top', duration: 1800 })
    }
    console.log(res)
  } catch (error) {
    showToast({ message:error.message? error.message : '加入购物车失败', type: 'fail', position: 'top', duration: 1800 })
  }
}

// 立刻购买
const goPay = () => {
  router.push({
    path:'/pay',
    query: {
      mode: 'buyNow',
      goodsId:goodsDetail.value.goods_id,
      goodsNum:num.value,
      goodsSkuId:goodsDetail.value.skuList[0].goods_sku_id
    }
  })
} 
</script>

<template>
  <div class="prodetail" v-if="!loading">
    <van-nav-bar fixed title="商品详情页" left-arrow @click-left="$router.go(-1)" />
    <van-swipe :autoplay="3000" @change="onChange">
      <van-swipe-item v-for="(image, index) in images" :key="index">
        <img :src="image.external_url" />
      </van-swipe-item>

      <template #indicator>
        <div class="custom-indicator">{{ current + 1 }} / {{ images.length }}</div>
      </template>
    </van-swipe>

    <!-- 商品说明 -->
    <div class="info">
      <div class="title">
        <div class="price">
          <span class="now">￥{{goodsDetail.goods_price_min}}</span>
          <span class="oldprice">￥{{goodsDetail.goods_price_max}}</span>
        </div>
        <div class="sellcount">已售{{goodsDetail.goods_sales}}件</div>
      </div>
      <div class="msg text-ellipsis-2">
        {{goodsDetail.goods_name}}
      </div>

      <div class="service">
        <div class="left-words">
          <span><van-icon name="passed" />七天无理由退货</span>
          <span><van-icon name="passed" />48小时发货</span>
        </div>
        <div class="right-icon">
          <van-icon name="arrow" />
        </div>
      </div>
    </div>

    <!-- 商品评价 -->
    <div class="comment">
      <div class="comment-title">
        <div class="left">商品评价 ({{comments.total}}条)</div>
        <div class="right" @click="router.push('/view')">查看更多 <van-icon name="arrow" /> </div>
      </div>
      <div class="comment-list">
        <div class="comment-item" v-for="item in comments.list" :key="item.comment_id">
          <div class="top">
            <img :src="item.user.avatar_url" alt="用户头像" />
            <div class="name">{{item.user.nick_name}}</div>
            <van-rate :size="16" :value="item.score / 2" color="#ffd21e" void-icon="star" void-color="#eee"/>
          </div>
          <div class="content">
            {{item.content}}
          </div>
          <div class="time">
            {{item.create_time}}
          </div>
        </div>
      </div>
    </div>

    <!-- 商品描述 -->
    <div class="desc">
      <img src="https://uimgproxy.suning.cn/uimg1/sop/commodity/kHgx21fZMWwqirkMhawkAw.jpg" alt="">
      <img src="https://uimgproxy.suning.cn/uimg1/sop/commodity/0rRMmncfF0kGjuK5cvLolg.jpg" alt="">
      <img src="https://uimgproxy.suning.cn/uimg1/sop/commodity/2P04A4Jn0HKxbKYSHc17kw.jpg" alt="">
      <img src="https://uimgproxy.suning.cn/uimg1/sop/commodity/MT4k-mPd0veQXWPPO5yTIw.jpg" alt="">
    </div>

    <!-- 底部 -->
    <div class="footer">
      <div class="icon-home">
        <van-icon name="wap-home-o" />
        <span @click="router.push('/')">首页</span>
      </div>
      <div class="icon-cart" @click="router.push('/cart')">
        <van-icon name="shopping-cart-o" />
        <span>购物车</span>
      </div>
      <div class="btn-add" @click="buycart">加入购物车</div>
      <div class="btn-buy" @click="buynow">立刻购买</div>
    </div>

    <!-- 加入购物车和立即购买的弹窗盒子 -->
  <van-popup  class="tanbox" position="bottom" v-model:show="showPopup">
    <div class="allAdd">
      <div class="del" @click="del">
        <img src="../../assets/delete.png" alt="">
      </div>
      <img :src="images[1].external_url" alt="" style="width: 134px; height: 134px;">
      <div class="left" style="margin-left: 15px;">
        <h2 style="color:rgb(254, 86, 10);">￥{{goodsDetail.goods_price_min}}</h2>
        <span>库存：{{goodsDetail.skuList[0].stock_num}}</span>
      </div>
    </div>
    <div class="tanc">
      <span>数量</span><NumButton :modelValue="num" @update:modelValue="num = $event"></NumButton>
    </div>
    <div v-if="title === 'now'"  class="btn-buy" @click="goPay">立刻购买</div>
    <div v-else  class="btn-cart" @click="addCart">加入购物车</div>
  </van-popup>
  </div>
</template>


<style lang="less" scoped>
.prodetail {
  padding-top: 46px;
  ::v-deep .van-icon-arrow-left {
    color: #333;
  }
  img {
    display: block;
    width: 100%;
  }
  .custom-indicator {
    position: absolute;
    right: 10px;
    bottom: 10px;
    padding: 5px 10px;
    font-size: 12px;
    background: rgba(0, 0, 0, 0.1);
    border-radius: 15px;
  }
  .desc {
    width: 100%;
    overflow: scroll;
    ::v-deep img {
      display: block;
      width: 100%!important;
    }
  }
  .info {
    padding: 10px;
  }
  .title {
    display: flex;
    justify-content: space-between;
    .now {
      color: #fa2209;
      font-size: 20px;
    }
    .oldprice {
      color: #959595;
      font-size: 16px;
      text-decoration: line-through;
      margin-left: 5px;
    }
    .sellcount {
      color: #959595;
      font-size: 16px;
      position: relative;
      top: 4px;
    }
  }
  .msg {
    font-size: 16px;
    line-height: 24px;
    margin-top: 5px;
  }
  .service {
    display: flex;
    justify-content: space-between;
    line-height: 40px;
    margin-top: 10px;
    font-size: 16px;
    background-color: #fafafa;
    .left-words {
      span {
        margin-right: 10px;
      }
      .van-icon {
        margin-right: 4px;
        color: #fa2209;
      }
    }
  }

  .comment {
    padding: 10px;
  }
  .comment-title {
    display: flex;
    justify-content: space-between;
    .right {
      color: #959595;
    }
  }

  .comment-item {
    font-size: 16px;
    line-height: 30px;
    .top {
      height: 30px;
      display: flex;
      align-items: center;
      margin-top: 20px;
      img {
        width: 20px;
        height: 20px;
      }
      .name {
        margin: 0 10px;
      }
    }
    .time {
      color: #999;
    }
  }

  .footer {
    position: fixed;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 55px;
    background-color: #fff;
    border-top: 1px solid #ccc;
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    .icon-home, .icon-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      .van-icon {
        font-size: 24px;
      }
    }
    .btn-add,
    .btn-buy {
      height: 36px;
      line-height: 36px;
      width: 120px;
      border-radius: 18px;
      background-color: #ffa900;
      text-align: center;
      color: #fff;
      font-size: 14px;
    }
    .btn-buy {
      background-color: #fe5630;
    }
  }
}

.tips {
  padding: 10px;
}
 .btn-buy {
      height: 36px;
      line-height: 36px;
      width: 100%;
      border-radius: 18px;
      background-color: #ffa900;
      text-align: center;
      color: #fff;
      font-size: 14px;
      background-color: #fe5630;
    }
     .btn-cart {
      height: 36px;
      line-height: 36px;
      width: 100%;
      border-radius: 18px;
      background-color: #ffa900;
      text-align: center;
      color: #fff;
      font-size: 14px;
      background-color: #ffa900;
     }
.tanc {
  display: flex;
  justify-content: space-between;
  margin: 15px 0;
  align-items: center;
}
.tanbox {
  padding: 20px;
  border-radius: 10px 10px 0 0;
}
.allAdd {
  position: relative;
  display: flex;
  align-items: flex-end;
  gap: 12px;
}
.allAdd h2 {
  display: block;
  width: 132px;
  height: 47px;
  // font-size: 47px;
  line-height: 47px;
}
.del {
  position: absolute;
  top: -5px;
  right: -5px;
  width: 25px;
  height: 25px;
}
</style>
