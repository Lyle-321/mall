import request from '@/utils/request.js'

//获取支付信息
export const getPayInfo = (mode,obj) => {
    return request.get('/checkout/order',{
        params:{
            mode,
            delivery: '10',
            shopId: '0',
            couponId: '0',
            ...obj
        }
    })}

// 提交订单
export const postListServe = (mode, remark, obj) => {
    return request.post('/checkout/submit', {
        delivery: '10',
        couponId: 0,
        isUsePoints: 0, 
        mode,
        payType: 10,
        remark,
        ...obj
    })
}