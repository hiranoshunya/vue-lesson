// ルーティングの設定
// router.push() , router-link to="" どっちの指定の仕方でもこの設定は必要
// createRouter：ルーターインスタンス（ルーター管理システム）を作る関数
// createWebHistory：URLを/#なしで扱う履歴モード を使うための関数（HTML5の History API）
import { createRouter, createWebHistory } from 'vue-router'

// @ は src の意味。viteでそう設定されている
import App from '@/App.vue'
import AppMy2 from '@/AppMy2.vue'
import AppMy3 from '@/AppMy3.vue'
import ToDo from '@/ToDoList.vue'

const routes = [
  { path: '/', component: App },
  { path: '/AppMy2', component: AppMy2 },
  { path: '/AppMy3', component: AppMy3 },
  { path: '/ToDoList', component: ToDo },
]

const router = createRouter({
  // HTML5の履歴API を使った「きれいなURL」を有効にする設定。
  history: createWebHistory(),

  // ルート情報を渡してる
  routes,
})

// 作成したルーターインスタンスをエクスポートしてる。main.js などでvueアプリに組み込むため。
export default router
