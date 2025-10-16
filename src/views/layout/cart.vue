<script setup>
import {onMounted, ref, computed} from 'vue'
import NumButton from '@/components/NumButton.vue'
import { useCartStore, useUserStore } from '@/stores/index'
import { DelCartService } from '@/api/goods'
import router from '@/router'
defineOptions({
  name: 'CartPage'
})

const cartList = useCartStore()
const user = useUserStore()
onMounted(async () => {
  if (user.token) {
    await cartList.getCart()
  }
})

// 全选逻辑（由复选框的 change 事件传入布尔值）
// const allcheck = ref(true)
// const allCheck = (val) => {
//   allcheck.value = val
//   cartList.CartList.list.forEach(item => {
//     item.check = val
//   })
// }
const allcheck = computed({
  get: () => {
    const list = cartList.CartList.list || []
    return list.every(item => !!item.check)
  } ,

  set: (val) => {
    const list = cartList.CartList.list || []
    list.forEach(item => {
      item.check = val
    });
  }
})

const totalPrice = computed({
  get: () => {
    const list = cartList.CartList.list || []
    return list
    .filter(it => it.check)
    .reduce((sum, item) => {
      return sum + item.goods_num*item.goods.goods_price_min
    },0)
  }
})
const chooseNum = computed({
  get: () => {
    const list = cartList.CartList.list || []
    return list.filter(it => it.check).length
  }
})

// 编辑状态
const edit = ref(false)
const editCart = () => {
  edit.value = !edit.value
  const list = cartList.CartList.list || []
  list.forEach(item => {
    item.check = false
  })
}
const editCarts = () => {
  edit.value = !edit.value
   const list = cartList.CartList.list || []
  list.forEach(item => {
    item.check = true
  })
}

const tits = ref(false) 
// 删除购物车商品
const DelCart =  () => {
  tits.value = true
}

const confirmDel = async () => {
  const list = cartList.CartList.list || []
  // 筛选出被选中的商品，并提取它们的cart_id
  const cartIds = list.filter(item => item.check).map(item => item.id)
  if (cartIds.length === 0) {
    // 如果没有选中任何商品，提示用户
    return
  }
  // 调用删除API
  console.log(cartIds)
  await DelCartService(cartIds) 
  tits.value = false
  await cartList.getCart()
  
}

// 跳转支付页面
const goPay = () => {
  router.push({
    path:'/pay',
    query: {
      mode: 'cart',
      cartIds:cartList.CartList.list.filter(item => item.check).map(item => item.id).join(',')
    }
  }
  )
}

</script>
<template>
  <div class="cart" v-if="user.token && cartList.CartList && cartList.CartList.list && cartList.CartList.list.length > 0">
    <van-nav-bar title="购物车" fixed />
    <!-- 购物车开头 -->
    <div class="cart-title">
      <span class="all">共<i>{{ cartList.CartList.cartTotal}}</i>件商品</span>
      <span class="edit" v-if="!edit" @click="editCart">
        <van-icon name="edit" />
        编辑
      </span>
      <span class="edit" v-else @click="editCarts">
        <van-icon name="close" />
        完成
      </span>
    </div>

    <!-- 购物车列表 -->
    <div class="cart-list">
      <div class="cart-item" v-for="item in cartList.CartList.list" :key="item.goods_id">
        <van-checkbox v-model="item.check" checked-color="#fa2209"></van-checkbox>
        <div class="show">
          <img :src="item.goods.goods_image" alt="">
        </div>
        <div class="info">
          <span class="tit text-ellipsis-2">{{ item.goods.goods_name }}</span>
          <span class="bottom">
            <div class="price">¥ <span>{{item.goods.goods_price_min}}</span></div>
            <NumButton v-model="item.goods_num"></NumButton>
          </span>
        </div>
      </div>
    </div>

    <div class="footer-fixed">
      <div  class="all-check">
        <van-checkbox v-model="allcheck" icon-size="18"></van-checkbox>
        全选
      </div>

      <div class="all-total">
        <div class="price" v-if="!edit">
          <span>合计：</span>
          <span>¥ <i class="totalPrice">{{totalPrice}}</i></span>
        </div>
        <div v-if="!edit" class="goPay" @click="goPay">结算({{chooseNum}})</div>
        <div v-else class="delete" @click="DelCart">删除</div>
      </div>
    </div>
  </div>

  <div class="empty-cart" v-else>
  <img src="@/assets/empty.png" alt="">
  <div class="tips">
    您的购物车是空的, 快去逛逛吧
  </div>
  <div class="btn" @click="$router.push('/')">去逛逛</div>
</div>
<van-popup v-model:show="tits"  class="confirm-popup">
  <div class="confirm-box">
    <div class="title">删除确认</div>
    <div class="message">你确定要删除 {{ chooseNum }} 件商品吗？</div>
    <div class="actions">
      <button class="btn btn-cancel" @click="tits = false">我再想想</button>
      <button class="btn btn-danger" @click="confirmDel">删除</button>
    </div>
  </div>
</van-popup>


</template>

<style lang="less" scoped>
// 主题 padding
.cart {
  padding-top: 46px;
  padding-bottom: 100px;
  background-color: #f5f5f5;
  min-height: 100vh;
  .cart-title {
    height: 40px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 10px;
    font-size: 14px;
    .all {
      i {
        font-style: normal;
        margin: 0 2px;
        color: #fa2209;
        font-size: 16px;
      }
    }
    .edit {
      .van-icon {
        font-size: 18px;
      }
    }
  }

  .cart-item {
    margin: 0 10px 10px 10px;
    padding: 10px;
    display: flex;
    justify-content: space-between;
    background-color: #ffffff;
    border-radius: 5px;

    .show img {
      width: 100px;
      height: 100px;
    }
    .info {
      width: 210px;
      padding: 10px 5px;
      font-size: 14px;
      display: flex;
      flex-direction: column;
      justify-content: space-between;

      .bottom {
        display: flex;
        justify-content: space-between;
        .price {
          display: flex;
          align-items: flex-end;
          color: #fa2209;
          font-size: 12px;
          span {
            font-size: 16px;
          }
        }
        .count-box {
          display: flex;
          width: 110px;
          .add,
          .minus {
            width: 30px;
            height: 30px;
            outline: none;
            border: none;
          }
          .inp {
            width: 40px;
            height: 30px;
            outline: none;
            border: none;
            background-color: #efefef;
            text-align: center;
            margin: 0 5px;
          }
        }
      }
    }
  }
}

.footer-fixed {
  position: fixed;
  left: 0;
  bottom: 50px;
  height: 50px;
  width: 100%;
  border-bottom: 1px solid #ccc;
  background-color: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 10px;

  .all-check {
    display: flex;
    align-items: center;
    .van-checkbox {
      margin-right: 5px;
    }
  }

  .all-total {
    display: flex;
    line-height: 36px;
    .price {
      font-size: 14px;
      margin-right: 10px;
      .totalPrice {
        color: #fa2209;
        font-size: 18px;
        font-style: normal;
      }
    }

    .goPay, .delete {
      min-width: 100px;
      height: 36px;
      line-height: 36px;
      text-align: center;
      background-color: #fa2f21;
      color: #fff;
      border-radius: 18px;
      &.disabled {
        background-color: #ff9779;
      }
    }
  }

}

/* 删除确认弹窗样式 */
.confirm-popup {
  padding: 0 0 12px 0;
  width: 92%;
  max-width: 480px;
  border-radius: 12px; // 四个角圆角
  overflow: hidden;    // 保证圆角裁切子元素
}
.confirm-box {
  padding: 16px 16px 12px 16px;
  background: #fff;
  border-radius: 12px; // 内部容器同样圆角
}
.confirm-box .title {
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  margin-bottom: 8px;
}
.confirm-box .message {
  text-align: center;
  color: #666;
  font-size: 14px;
  margin-bottom: 16px;
}
.confirm-box .actions {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.confirm-box .btn {
  flex: 1;
  height: 40px;
  line-height: 40px;
  border-radius: 20px;
  border: none;
  font-size: 14px;
}
.confirm-box .btn-cancel {
  background: #f2f3f5;
  color: #666;
}
.confirm-box .btn-danger {
  background: #fa2f21;
  color: #fff;
}
.empty-cart {
  padding: 80px 30px;
  img {
    width: 140px;
    height: 92px;
    display: block;
    margin: 0 auto;
  }
  .tips {
    text-align: center;
    color: #666;
    margin: 30px;
  }
  .btn {
    width: 110px;
    height: 32px;
    line-height: 32px;
    text-align: center;
    background-color: #fa2c20;
    border-radius: 16px;
    color: #fff;
    display: block;
    margin: 0 auto;
  }
}
</style>
