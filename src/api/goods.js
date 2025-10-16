import request from '@/utils/request.js'

// 获取首页
export const getGoodsListService = () => {
  return request.get('/page/detail')
}

// 获取搜索商品信息
export const getSearchGoodsService = ({ goodsName, categoryId }) => {
  return request.get('/goods/list', {
    params: {
      // sortType: 'all',
      // sortPrice: '0',
      categoryId,
      goodsName,
      // page: '1'
    }
  })
}


// 获取商品详情
export const getGoodsDetailService = (goodsId) => {
  return request.get('/goods/detail', {
    params: {
      goodsId,
    }
  })
}

//获取商品评论
export const getGoodsCommentService = (goodsId, limit) => {
  return request.get('/comment/listRows', {
    params: {
      goodsId,
      limit,
    }
  })
}

// 获取用户购物车信息
export const getCartService = () => {
  return request.get('/cart/list')
}

// 添加商品到购物车
export const AddCartService = (goodsId, goodsNum) => {
  return request.post('/cart/add', {
    goodsId,
    goodsNum,
    goodsSkuId: '0'
  })
}

// 删除购物车商品
export const DelCartService = (cartIds) => {
  return request.post('/cart/clear', {
    cartIds
  })
}


