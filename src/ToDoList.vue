<script setup>
import { ref, computed, watch, onMounted } from 'vue'

const STORAGE_KEY = 'vue3-todo-list'

// タスク一覧（配列）
// タスクのリスト（配列）を管理するために使う。
const tasks = ref([])

// 新しいタスク入力用
// 入力欄の文字列（新しいタスク名）を保持するリアクティブな変数。
// ユーザーが入力した内容がここにリアルタイムで反映される。
const newTask = ref('')

const newPriority = ref('')

const newDeadline = ref('')

// onMounted() は「ページを開いた時に最初にやりたい処理」を行う
onMounted(() => {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) {
    tasks.value = JSON.parse(saved) //JSON は文字列しか保存できない(JSON.stringifyで保存される)、それをオブジェクトに戻すのが JSON.parse
  }
})

// タスクの変更内容チェック、常に最新の状態で保存される（リアクティブ変数の監視）
watch(
  tasks,
  (newVal) => {
    // newVal は変更後の tasks の値が入る
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal)) // 変更された値をJSONの文字列に変換し保存
  },
  { deep: true }, // ネストされたオブジェクトの変更も検知できるオプション。「配列の中のオブジェクトのプロパティが変化した」場合、通常の watch だと反応しないから。
)

// タスクを追加する関数
// 新しいタスクを tasks に追加する関数。
function addTask() {
  // 空白を除いた文字列を取得。trim() は文字列の先頭と末尾の空白を除去する関数
  const trimmed = newTask.value.trim()
  const priority = newPriority.value
  const deadline = newDeadline.value

  // 空文字は追加しないようにチェック。
  if (trimmed && priority) {
    // 配列にオブジェクト（textとdoneのペア）を追加。
    // push() は配列の末尾に要素を追加する関数
    // text: ユーザーが入力した文字列（ trim() 済み）
    // done: タスクが完了しているかどうか（初期値は false ＝未完了））
    tasks.value.push({
      text: trimmed,
      done: false,
      priority: priority,
      createdAt: new Date(), // 作成日など追加できる
      deadline: deadline || '', // 締切日を追加、または空欄
    })
    // 入力欄をクリア。
    newTask.value = ''
    newPriority.value = ''
    newDeadline.value = ''
  }
}

// フィルター処理
// 現在のフィルター状態を保持（通常は全表示したいから'all'を入れてる）
const filter = ref('all')

// フィルター処理の関数
// computed でif文を保持した状態で変数に格納。これを tasks の代わりにv-forにセットする。if文の中でtasksの値を見てくれてる
const filteredTasks = computed(() => {
  if (filter.value === 'active') {
    return tasks.value.filter((task) => !task.done)
  } else if (filter.value === 'completed') {
    return tasks.value.filter((task) => task.done)
  } else return tasks.value
})

// タスクの完了・未完了を切り替える関数
// index はid番号のような役割。v-for ループで自動的に付けられる「タスクの位置」番号。クリックした特定のタスクだけ操作できる
function toggleTask(index) {
  // done プロパティを反転
  tasks.value[index].done = !tasks.value[index].done
}

// タスクを削除する関数
function removeTask(index) {
  // 指定された index のタスクを tasks 配列から削除。splice() は配列の要素を取り除く。
  tasks.value.splice(index, 1)
}
</script>

<template>
  <div class="todo-app">
    <h1>Todoリスト</h1>

    <div class="search">
      <!-- newTask という変数と双方向バインディング。入力した内容が自動で newTask に入る。 -->
      <input v-model="newTask" @keyup.enter="addTask" placeholder="新しいタスクを入力してEnter" />
      <button @click="addTask">追加</button>
    </div>

    <div>
      <p>絞り込み：</p>
      <button @click="filter = 'all'" :class="{ active: filter === 'all' }">すべて</button>
      <button @click="filter = 'active'" :class="{ active: filter === 'active' }">未完了</button>
      <button @click="filter = 'completed'" :class="{ active: filter === 'completed' }">
        完了
      </button>
    </div>

    <div class="priority">
      <!-- v-model がbutton要素にはつけられないからこのような記述にしてる（本来は下記のselectタグのの方がわかりやすいと思う）要素が増える可能性がある場合は v-for で回せるから調べてみて -->
      <!-- @click="newPriority = '高' はクリックされたら’高’が代入される -->
      <!-- :class="{ active: newPriority === '高' } は newPriority が ’高’ ならclassに active がつく -->
      <button
        @click="newPriority = '高'"
        :class="{ activeHigh: newPriority === '高' }"
        class="high"
      >
        高
      </button>
      <button
        @click="newPriority = '中'"
        :class="{ activeMedium: newPriority === '中' }"
        class="medium"
      >
        中
      </button>
      <button @click="newPriority = '低'" :class="{ activeLow: newPriority === '低' }" class="low">
        低
      </button>
    </div>

    <!-- <select v-model="newPriority">
      <option disabled value="">優先度を選択</option>
      <option value="high">高</option>
      <option value="medium">中</option>
      <option value="low">低</option>
    </select> -->

    <input type="date" v-model="newDeadline" />

    <ul>
      <!-- v-for="(task, index) in tasks"：tasks 配列をループし、1つずつ li を作る。 -->
      <!-- :key="index"：Vue の描画効率向上のための識別子。 -->
      <!-- :class="{ done: task.done }"：done が true のとき done クラスを追加（スタイル用）。 -->
      <li v-for="(task, index) in filteredTasks" :key="index" :class="{ done: task.done }">
        <!-- 取得した task.priority の値によってスタイルを変えている -->
        <div
          class="marker"
          :class="{
            'high-color': task.priority === '高',
            'medium-color': task.priority === '中',
            'low-color': task.priority === '低',
          }"
        >
          {{ task.priority }}
        </div>
        <div>
          <!-- タスク名のテキスト。クリックで toggleTask() を呼び、完了/未完了を切り替える。 -->
          <input type="checkbox" @click="toggleTask(index)" class="check" />
          <span @click="toggleTask(index)" class="text">
            {{ task.text }}
          </span>
        </div>

        <div class="row">
          <!-- toLocaleDateString() を使って日付をyyyy/mm/ddの形式にしてる -->
          <div>{{ new Date(task.createdAt).toLocaleDateString('ja-JP') }}</div>
          <strong>{{ task.deadline.replace(/-/g, '/') }}</strong>
        </div>
        <button @click="removeTask(index)" class="delete">削除</button>
      </li>
    </ul>
  </div>
  <!-- <h1 style="text-decoration: line-through">・チェックボックスで完了/未完了を分ける</h1>
  <h1 style="text-decoration: line-through">・優先順位（色で視覚的にわかるように調整）</h1>
  <h1 style="text-decoration: line-through">・記入日、締切日追加</h1>
  <h1 style="text-decoration: line-through">・フィルター</h1>
  <h1 style="text-decoration: line-through">・ローカルストレージ（データ保持）</h1>
  <h1>・カテゴリー分け</h1>
  <h1>・進捗率</h1> -->
</template>

<style scoped>
.todo-app {
  max-width: 500px;
  margin: auto;
  font-family: Arial, sans-serif;
}

.search {
  display: flex;
  justify-content: space-between;
}

.search button {
  width: 100px;
  background-color: orange;
  color: black;
}

input {
  width: 70%;
  padding: 0.5em;
  margin-right: 0.5em;
}

.text {
  margin-left: auto;
}

.row {
  display: flex;
  flex-direction: column;
  font-size: small;
  margin-left: auto;
}

/* ボタンの設定で文字を代入していて文字が表示されるから font-size: 0; で消してる */
.marker {
  font-size: 0;
  width: 8px;
  height: auto;
  background-color: red;
  margin-right: 5px;
}

button {
  padding: 0.5em;
  cursor: pointer;
  border-radius: 5px;
  border: none;
}

.priority {
  display: flex;
  justify-content: space-between;
}

.priority button {
  padding: 8px 75px;
}

/* hover の時のスタイル */
.high:hover {
  background-color: rgb(240, 105, 105);
  color: white;
  transition: 0.3s;
}

.medium:hover {
  background-color: rgb(248, 201, 84);
  color: white;
  transition: 0.3s;
}

.low:hover {
  background-color: rgb(85, 225, 85);
  color: white;
  transition: 0.3s;
}
/* ーーーーーーーーーーーーー */

/* クリック後のスタイル */
.activeHigh {
  background-color: rgb(240, 105, 105);
  color: white;
}

.activeMedium {
  background-color: rgb(248, 201, 84);
  color: white;
}

.activeLow {
  background-color: rgb(85, 225, 85);
  color: white;
}
/* ーーーーーーーーーーーー */

/* リストに表示されるカラーのスタイル */
.high-color {
  background-color: rgb(240, 105, 105);
}
.medium-color {
  background-color: rgb(248, 201, 84);
}
.low-color {
  background-color: rgb(85, 225, 85);
}
/* ーーーーーーーーーーーーーーーーーー */

.delete:hover {
  background-color: red;
  color: aliceblue;
  transition: 0.3s;
}

.delete {
  margin-left: auto;
}

/* 各ブラウザには User Agent Stylesheet（ユーザーエージェントスタイルシート） と呼ばれる、あらかじめ組み込まれたCSSが存在し、独自のスタイルが <ul> に適用されている */
/* から明示的にリセットしてる */
ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

li {
  display: flex;
  justify-content: flex-start;
  margin: 0.5em 0;
  cursor: pointer;
}

li div {
  display: flex;
  align-items: center;
  white-space: nowrap;
}

li.done span {
  text-decoration: line-through;
  color: gray;
}

.preview {
  padding: 16px;
  margin-top: 20px;
  text-align: center;
  border-radius: 4px;
}

.active {
  font-weight: bold;
}
</style>
