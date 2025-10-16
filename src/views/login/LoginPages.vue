<script setup>
import {getCodeService, getSmsCodeService} from '@/api/user.js'
import { ref } from 'vue'
import { showToast } from 'vant';
import { useUserStore } from '@/stores/index.js'
import { useRouter } from 'vue-router'

// import { get } from 'vant/lib/utils'
// 存入图像验证码
const codeimg = ref('')
const getImage = async () => {
  const res = await getCodeService()
  codeimg.value = res.data.data.base64
  // 存入验证码key
  formModel.value.captchaKey = res.data.data.captchaKey
}
getImage()
// 用户点击图片,重新获取验证码
const getCodeagain = () => {
  getImage()
}

const formModel = ref({
  captchaCode: '',
  captchaKey: '',
  mobile: ''
})

// 倒计时
const totalSecond = ref(60)
const second = ref(60)
const timer = ref(null)
// 获取短信验证码
const getmesCode = async () => {
  if(!/^1[3-9]\d{9}$/.test(formModel.value.mobile)) {
    // ElMessage.warning('请输入正确的手机号')
    showToast('请输入正确的手机号');
    return
  }
  if(!/^\w{4}$/.test(formModel.value.captchaCode)) {
    // ElMessage.warning('请输入正确的图形验证码')
    showToast('请输入正确的图形验证码');
    return
  }
  const res = await getSmsCodeService(formModel.value)
  console.log(res)
  if(!timer.value && second.value === totalSecond.value) {
    timer.value = setInterval(() => {
    second.value--
    if(second.value <= 0) {
      second.value = totalSecond.value
      clearInterval(timer.value)
      timer.value = null
      return
    }
  },1000
  )
  }

  // ElMessage.success('短信验证码发送成功,请注意查收')

}
const userStore = useUserStore()
const router = useRouter()
const msg = ref('')
  const logins = async () => {
    try {
      const res = await userStore.getUser(formModel.value.mobile, msg.value)
      if (res.data.status === 200) {
        userStore.setToken(res.data.data.token)
        showToast('登录成功')
        // 登录成功后跳转到首页
        router.push('/home')
      } else {
        showToast('登录失败，请检查手机号和验证码')
      }
    } catch (error) {
      console.error('登录错误:', error)
      showToast('登录失败，请重试')
    }
  }

</script>

<template>
  <div class="login">
    <van-nav-bar title="会员登录" left-arrow @click-left="$router.go(-1)" />
    <div class="container">
      <div class="title">
        <h3>手机号登录</h3>
        <p>未注册的手机号登录后将自动注册</p>
      </div>

      <div class="form">
        <div class="form-item">
          <input class="inp" v-model="formModel.mobile" maxlength="11" placeholder="请输入手机号码" type="text">
        </div>
        <div class="form-item">
          <input class="inp" v-model="formModel.captchaCode" maxlength="5" placeholder="请输入图形验证码" type="text">
          <img @click="getCodeagain" :src="codeimg" alt="">
        </div>
        <div class="form-item">
          <input class="inp" v-model="msg" placeholder="请输入短信验证码" type="text">
          <button @click="getmesCode" :disabled="second < totalSecond">{{ totalSecond === second ? '获取验证码' : second + '后重新发送'  }}</button>
        </div>
      </div>

      <div class="login-btn" @click="logins">登录</div>
    </div>
  </div>
  <van-dialog id="van-dialog" />

</template>

<script>
export default {
  name: 'LoginPage'
}
</script>

<style lang="less" scoped>
.container {
  padding: 49px 29px;

  .title {
    margin-bottom: 20px;
    h3 {
      font-size: 26px;
      font-weight: normal;
    }
    p {
      line-height: 40px;
      font-size: 14px;
      color: #b8b8b8;
    }
  }

  .form-item {
    border-bottom: 1px solid #f3f1f2;
    padding: 8px;
    margin-bottom: 14px;
    display: flex;
    align-items: center;
    .inp {
      display: block;
      border: none;
      outline: none;
      height: 32px;
      font-size: 14px;
      flex: 1;
    }
    img {
      width: 94px;
      height: 31px;
    }
    button {
      height: 31px;
      border: none;
      font-size: 13px;
      color: #cea26a;
      background-color: transparent;
      padding-right: 9px;
      cursor: pointer;
      transition: all 0.3s ease;

      &:disabled {
        color: #ccc;
        cursor: not-allowed;
        opacity: 0.6;
      }
    }
  }

  .login-btn {
    width: 100%;
    height: 42px;
    margin-top: 39px;
    background: linear-gradient(90deg,#ecb53c,#ff9211);
    color: #fff;
    border-radius: 39px;
    box-shadow: 0 10px 20px 0 rgba(0,0,0,.1);
    letter-spacing: 2px;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
