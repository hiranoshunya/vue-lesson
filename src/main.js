// vue.js を始めるにあたって、'vue'から提供される createApp をインポートする必要がある。（名前付きインポート文を使用）
// （こうすることでviteが node_modules > vue に定義されている createApp を使えるようにしてくれる）
// createApp は関数になっている。
import { createApp } from 'vue'

// createApp関数に引数としてコンポーネントを1つを渡す必要がある。（.vueファイルを作成する必要がある）
// 引数に入れる方法（デフォルトインポート文を使用）
import App from './AppHome.vue'
import router from './router'
// import AppMy2 from './AppMy2.vue'
// import AppMy3 from './AppMy3.vue'

// createApp関数は引数に指定されたコンポーネントをもとにUIの作成をしてる（なくてはならい！！）
// ただ、作成しているだけだから表示する処理はしていない。
const app = createApp(App)
// const appmy2 = createApp(AppMy2)
// const appmy3 = createApp(AppMy3)

// mount() で表示できる。引数にhtmlのid名を入れる（cssの記述みたいに）ことで場所を指定している。
// <div></div>内にコンテンツがあった場合、Vue.jsで上書きされる。
app.use(router).mount('#app')
// appmy2.mount('#app2')
// appmy3.mount('#app3')
