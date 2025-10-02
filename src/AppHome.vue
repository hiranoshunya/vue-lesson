<script setup>
// ルーティング router.push() の書き方
import { useRouter } from 'vue-router'

const router = useRouter()
function goToAppMy2() {
  router.push('/AppMy2')
}
function goToAppMy3() {
  router.push('/AppMy3')
}
</script>
<template>
  <div>
    <nav>
      <!-- ナビゲーションメニューや見た目がリンクがいい時 router-link to="" -->
      <router-link to="/">App</router-link> | <router-link to="/AppMy2">AppMy2</router-link> |
      <router-link to="/AppMy3">AppMy3</router-link> |
      <router-link to="/ToDoList" class="todo">Todoリスト</router-link>
      <button @click="goToAppMy3">AppMy3</button>
    </nav>

    <!-- ボタンクリックや条件分岐での遷移はこっち router.push() -->
    <button @click="goToAppMy2">AppMy2</button>
    <button @click="goToAppMy3">AppMy3</button>

    <router-view />
  </div>
</template>

<style scoped>
.todo {
  text-decoration-line: none;
  font-weight: bold;
  background-color: orange;
  padding: 7px;
  border-radius: 5px;
}
</style>
