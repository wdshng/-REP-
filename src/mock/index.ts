// 导入vite-plugin-mock中的生产环境mock服务器创建函数
import { createProdMockServer } from 'vite-plugin-mock/es/createProdMockServer';
// 导入所有的mock API配置
import api from './api';

/**
 * 设置生产环境的mock服务器
 * 该函数用于在生产环境中启动mock服务，拦截和响应API请求
 */
export function setupProdMockServer() {
  // 传入所有的API配置，启动mock服务器
  createProdMockServer(api);
}