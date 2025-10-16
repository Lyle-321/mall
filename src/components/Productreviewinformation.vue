<script setup>
defineOptions({
  name:'ProView'
})
</script>
<template>
  <div class="review-container">
    <!-- 评论统计信息 -->
    <div class="review-stats">
      <div class="total-score">
        <span class="score-number">4.2</span>
        <div class="stars">
          <van-icon name="star" size="16" color="#FF9500" />
          <van-icon name="star" size="16" color="#FF9500" />
          <van-icon name="star" size="16" color="#FF9500" />
          <van-icon name="star" size="16" color="#FF9500" />
          <van-icon name="star" size="16" color="#FF9500" />
        </div>
        <span class="total-count">5条评价</span>
      </div>
      <div class="rating-distribution">
        <div class="rating-item">
          <span class="rating-label">好评</span>
          <div class="rating-bar">
            <div class="rating-bar-fill" style="width: 60%"></div>
          </div>
          <span class="rating-percent">60%</span>
        </div>
        <div class="rating-item">
          <span class="rating-label">中评</span>
          <div class="rating-bar">
            <div class="rating-bar-fill" style="width: 30%"></div>
          </div>
          <span class="rating-percent">30%</span>
        </div>
        <div class="rating-item">
          <span class="rating-label">差评</span>
          <div class="rating-bar">
            <div class="rating-bar-fill" style="width: 10%"></div>
          </div>
          <span class="rating-percent">10%</span>
        </div>
      </div>
    </div>

    <!-- 评论列表 -->
    <div class="review-list">
      <!-- 评论项1 -->
      <div class="review-item">
        <div class="review-header">
          <img src="/src/assets/default-avatar.png" alt="张先生" class="user-avatar">
          <div class="user-info">
            <div class="user-name">张先生</div>
            <div class="user-rating">
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
            </div>
          </div>
          <div class="review-date">2024-01-15</div>
        </div>
        <div class="review-content">
          产品质量非常好，与描述一致，物流也很快，非常满意这次购物！
        </div>
        <div class="review-images">
          <img src="/src/assets/product.jpg" alt="评论图片" class="review-image">
          <img src="/src/assets/banner1.jpg" alt="评论图片" class="review-image">
        </div>
        <div class="review-sku">
          <span class="sku-label">购买规格：</span>
          <span class="sku-value">颜色：红色 尺码：L</span>
        </div>
      </div>

      <!-- 评论项2 -->
      <div class="review-item">
        <div class="review-header">
          <img src="/src/assets/default-avatar.png" alt="李女士" class="user-avatar">
          <div class="user-info">
            <div class="user-name">李女士</div>
            <div class="user-rating">
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#E5E5E5" />
            </div>
          </div>
          <div class="review-date">2024-01-14</div>
        </div>
        <div class="review-content">
          商品还不错，就是包装有点简单，总体来说还是满意的。
        </div>
        <div class="review-sku">
          <span class="sku-label">购买规格：</span>
          <span class="sku-value">颜色：蓝色 尺码：M</span>
        </div>
      </div>

      <!-- 评论项3 -->
      <div class="review-item">
        <div class="review-header">
          <img src="/src/assets/default-avatar.png" alt="王先生" class="user-avatar">
          <div class="user-info">
            <div class="user-name">王先生</div>
            <div class="user-rating">
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#FF9500" />
              <van-icon name="star" size="14" color="#E5E5E5" />
              <van-icon name="star" size="14" color="#E5E5E5" />
            </div>
          </div>
          <div class="review-date">2024-01-12</div>
        </div>
        <div class="review-content">
          质量一般般，没有想象中那么好，希望店家能够改进。
        </div>
        <div class="review-images">
          <img src="/src/assets/banner2.jpg" alt="评论图片" class="review-image">
        </div>
        <div class="review-sku">
          <span class="sku-label">购买规格：</span>
          <span class="sku-value">颜色：黑色 尺码：XL</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.review-container {
  background-color: #fff;
  padding-bottom: 20px;
}

/* 评论统计样式 */
.review-stats {
  padding: 15px;
  border-bottom: 10px solid #f5f5f5;
}

.total-score {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.score-number {
  font-size: 28px;
  font-weight: bold;
  color: #ff6700;
  margin-right: 10px;
}

.stars {
  display: flex;
  margin-right: 10px;
}

.total-count {
  font-size: 12px;
  color: #999;
}

.rating-distribution {
  margin-top: 10px;
}

.rating-item {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.rating-label {
  width: 40px;
  font-size: 12px;
  color: #666;
}

.rating-bar {
  flex: 1;
  height: 6px;
  background-color: #f2f2f2;
  border-radius: 3px;
  margin: 0 8px;
  overflow: hidden;
}

.rating-bar-fill {
  height: 100%;
  background-color: #ff6700;
  border-radius: 3px;
}

.rating-percent {
  font-size: 12px;
  color: #999;
}

/* 评论列表样式 */
.review-list {
  padding: 0 15px;
}

.review-item {
  padding: 15px 0;
  border-bottom: 1px solid #f2f2f2;
}

.review-item:last-child {
  border-bottom: none;
}

.review-header {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  margin-right: 10px;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.user-rating {
  display: flex;
}

.review-date {
  font-size: 12px;
  color: #999;
}

.review-content {
  font-size: 14px;
  color: #333;
  line-height: 1.5;
  margin-bottom: 10px;
}

.review-images {
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 10px;
}

.review-image {
  width: 80px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  margin-right: 8px;
  margin-bottom: 8px;
}

.review-sku {
  font-size: 12px;
  color: #999;
}

.sku-label {
  margin-right: 4px;
}
</style>