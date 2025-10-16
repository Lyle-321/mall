import request from '@/utils/request.js'

// 获取验证码
export const getCodeService = () => {
  return request.get('/captcha/image')
}

// 获取短信验证码
export const getSmsCodeService = (captchaCode, captchaKey, mobile) => {
  return request.post('/captcha/sendSmsCaptcha', { form: {
    captchaCode,
    captchaKey,
    mobile
   } })
}

// 短信验证码登录
export const smsLoginService = ( mobile,smsCode) => {
  return request.post('/passport/login', { form:{
    isParty:false,
    mobile,
    partyData:{},
    smsCode
  } })
}

export const getUserInfoDetails = () => {
  return request.get('/user/info')
}