import request from '@/utils/request'

//获取用户地址
export const geuseraddress = () => {
  return request.get('/address/list')
}

//设置默认收获地址
export const setDefaultAddress = (addressId) => {
  return request.post('/address/setDefault', {
    addressId
  })
}

// 添加收货地址
export const addAddress = (data) => {
  return request.post('/address/add', data)
}
