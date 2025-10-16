<script setup>
defineOptions({
  name: 'PayIndex'
})
import { useRoute, useRouter } from 'vue-router';
import { getPayInfo } from '@/api/pay.js'
import { onMounted, ref } from 'vue';
import {geuseraddress} from '@/api/address'
import { postListServe } from '@/api/pay.js';

const route = useRoute()
const router = useRouter()
const isLoading = ref(true)


// 创建响应式数据来存储支付信息
const payInfo = ref({})
const getPayInfos = async () => {
  try {
   // 确保mode是字符串
   const mode = String(route.query.mode || '')
   // 声明res变量，确保在整个函数作用域内可见
   let res = null
   
   if(mode === 'cart' ){
    // 确保cartIds是字符串格式 - 如果是数组则使用逗号连接
    let cartIds = route.query.cartIds
    if (Array.isArray(cartIds)) {
     cartIds = cartIds.join(',')
    } else if (typeof cartIds !== 'string') {
     cartIds = String(cartIds || '')
    }
    // 正确传递参数：第一个参数是mode字符串，第二个参数是包含cartIds的对象
    res = await getPayInfo(mode, {
     cartIds: cartIds
    })
   } else {
    // 处理直接购买模式的参数
    res = await getPayInfo(mode, {
     goodsId: route.query.goodsId,
     goodsNum: route.query.goodsNum,
     goodsSkuId: route.query.goodsSkuId
    })
   }
   
   // 检查响应结果是否有效
   if (res && res.data && res.data.data) {
    // 将获取到的支付信息保存到响应式数据中
    payInfo.value = res.data.data
    console.log(payInfo.value)
   } else {
    console.warn('获取到的支付信息格式不正确')
    payInfo.value = {}
   }
  } catch (error) {
   console.error('获取支付信息失败:', error)
   payInfo.value = {}
  }
 }

  //获取收获地址
  const Address = ref([])
  const defaultAdress = ref([])
  const getAdress =async () => {
  const res = await geuseraddress()
    Address.value = res.data.data
    console.log(Address.value)
    defaultAdress.value = Address.value.list[0]
    console.log(defaultAdress.value)
  }

onMounted(async () => {
    // 使用Promise.all确保两个异步函数都执行完成
    await Promise.all([getPayInfos(), getAdress()])
    isLoading.value = false
  }
)

// 提交订单
const remark = ref('')
const post = async () => {
  if(route.query.mode === 'buyNow') {
    await postListServe(route.query.mode, remark.value, {goodsId: route.query.goodsId, goodsNum: route.query.goodsNum,goodsSkuId:route.query.goodsSkuId})
    router.push('/myorder')
  }else {
    // 购物车模式下，将cartIds包装在对象中传递
    await postListServe(route.query.mode, remark.value, { cartIds: route.query.cartIds })
    router.push('/myorder')
  }
}
</script>

<template>
  <div class="pay" v-if="!isLoading">
    <van-nav-bar fixed title="订单结算台" left-arrow @click-left="$router.go(-1)" />

    <!-- 地址相关 -->
    <div class="address">

      <div class="left-icon">
        <van-icon name="logistics" />
      </div>

      <div class="info" v-if="true">
        <div class="info-content">
          <span class="name">{{defaultAdress.name}}</span>
          <span class="mobile">{{defaultAdress.phone}}</span>
        </div>
        <div class="info-address">
          {{defaultAdress.region.province}}{{ defaultAdress.region.city }}{{ defaultAdress.region.region }}
        </div>
      </div>

      <div class="info" v-else>
        请选择配送地址
      </div>

      <div class="right-icon">
        <van-icon name="arrow" />
      </div>
    </div>

    <!-- 订单明细 -->
    <div class="pay-list">
      <div class="list">
        <div class="goods-item" v-for="item in payInfo.order.goodsList" :key="item.goods_id">
            <div class="left">
              <img :src="item.goods_image" alt="" />
            </div>
            <div class="right">
              <p class="tit text-ellipsis-2">
                 {{item.goods_name}}
              </p>
              <p class="info">
                <span class="count">x{{ item.total_num }}</span>
                <span class="price">¥{{item.goods_price_min}}</span>
              </p>
            </div>
        </div>
      </div>

      <div class="flow-num-box">
        <span>共 {{ payInfo.order.orderTotalNum }} 件商品，合计：</span>
        <span class="money">￥{{payInfo.order.orderPrice}}</span>
      </div>

      <div class="pay-detail">
        <div class="pay-cell">
          <span>订单总金额：</span>
          <span class="red">￥{{payInfo.order.orderPrice}}</span>
        </div>

        <div class="pay-cell">
          <span>优惠券：</span>
          <span>无优惠券可用</span>
        </div>

        <div class="pay-cell">
          <span>配送费用：</span>
          <span v-if="false">请先选择配送地址</span>
          <span v-else class="red">+￥0.00</span>
        </div>
      </div>

      <!-- 支付方式 -->
      <div class="pay-way">
        <span class="tit">支付方式</span>
        <div class="pay-cell">
          <span><van-icon name="balance-o" />余额支付（可用 ¥ {{ payInfo.personal.balance }} 元）</span>
          <!-- <span>请先选择配送地址</span> -->
          <span class="red"><van-icon name="passed" /></span>
        </div>
      </div>

      <!-- 买家留言 -->
      <div class="buytips">
        <textarea v-model="remark" placeholder="选填：买家留言（50字内）" name="" id="" cols="30" rows="10"></textarea>
      </div>
    </div>

    <!-- 底部提交 -->
    <div class="footer-fixed">
      <div class="left">实付款：<span>￥{{payInfo.order.orderPayPrice}}</span></div>
      <div class="tipsbtn" @click="post">提交订单</div>
    </div>
  </div>
</template>

<style lang="less" scoped>
.pay {
  padding-top: 46px;
  padding-bottom: 46px;
  ::v-deep {
    .van-nav-bar__arrow {
      color: #333;
    }
  }
}
.address {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 20px;
  font-size: 14px;
  color: #666;
  position: relative;
  background: url(@/assets/border-line.png) bottom repeat-x;
  background-size: 60px auto;
  .left-icon {
    margin-right: 20px;
  }
  .right-icon {
    position: absolute;
    right: 20px;
    top: 50%;
    transform: translateY(-7px);
  }
}
.goods-item {
  height: 100px;
  margin-bottom: 6px;
  padding: 10px;
  background-color: #fff;
  display: flex;
  .left {
    width: 100px;
    img {
      display: block;
      width: 80px;
      margin: 10px auto;
    }
  }
  .right {
    flex: 1;
    font-size: 14px;
    line-height: 1.3;
    padding: 10px;
    padding-right: 0px;
    display: flex;
    flex-direction: column;
    justify-content: space-evenly;
    color: #333;
    .info {
      margin-top: 5px;
      display: flex;
      justify-content: space-between;
      .price {
        color: #fa2209;
      }
    }
  }
}

.flow-num-box {
  display: flex;
  justify-content: flex-end;
  padding: 10px 10px;
  font-size: 14px;
  border-bottom: 1px solid #efefef;
  .money {
    color: #fa2209;
  }
}

.pay-cell {
  font-size: 14px;
  padding: 10px 12px;
  color: #333;
  display: flex;
  justify-content: space-between;
  .red {
    color: #fa2209;
  }
}
.pay-detail {
  border-bottom: 1px solid #efefef;
}

.pay-way {
  font-size: 14px;
  padding: 10px 12px;
  border-bottom: 1px solid #efefef;
  color: #333;
  .tit {
    line-height: 30px;
  }
  .pay-cell {
    padding: 10px 0;
  }
  .van-icon {
    font-size: 20px;
    margin-right: 5px;
  }
}

.buytips {
  display: block;
  textarea {
    display: block;
    width: 100%;
    border: none;
    font-size: 14px;
    padding: 12px;
    height: 100px;
  }
}

.footer-fixed {
  position: fixed;
  background-color: #fff;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 46px;
  line-height: 46px;
  border-top: 1px solid #efefef;
  font-size: 14px;
  display: flex;
  .left {
    flex: 1;
    padding-left: 12px;
    color: #666;
    span {
      color:#fa2209;
    }
  }
  .tipsbtn {
    width: 121px;
    background: linear-gradient(90deg,#f9211c,#ff6335);
    color: #fff;
    text-align: center;
    line-height: 46px;
    display: block;
    font-size: 14px;
  }
}
</style>