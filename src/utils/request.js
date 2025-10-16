import axios from 'axios';
import { useUserStore } from '@/stores/modules/user'
// 创建实例时配置默认值
const instance = axios.create({
  baseURL: 'http://smart-shop.itheima.net/index.php?s=/api',
  // 自定义字段写错不会生效，这里无需在实例上配置
  timeout: 5000
});

// 请求拦截：每次请求前动态注入 Access-Token 与 platform
instance.interceptors.request.use((config) => {
  const store = useUserStore();
  const token = store?.getToken?.();

  config.headers = config.headers || {};
  // 按后端要求的头字段名发送
  if (token) {
    config.headers['Access-Token'] = token;
  }
  config.headers['platform'] = 'H5';

  return config;
});

export default instance;
