<script setup>
import { ref } from 'vue'
const isRed = ref(true)
const isBgBlue = ref(true)
const className = ref('red')
function toggleClass() {
  isRed.value = !isRed.value
  isBgBlue.value = !isBgBlue.value
}

const awesome = ref(true)
</script>
<template>
  <h1>・v-bindでclass属性の指定方法</h1>

  <!-- オブジェクトを作り、キーとしてclassの名前を書く、値に true , false を書く。（適用したい：true , 適用しない：false） -->
  <!-- キーにハイフンがある場合はシングルコーテーションで囲う -->
  <div :class="{ red: isRed, 'bg-blue': isBgBlue }">Hello</div>

  <!-- 配列を使ってclassの名前を動的に指定することもできる。オブジェクトも入れることができる -->
  <div :class="[className, { 'bg-blue': isBgBlue }]">Hello</div>

  <!-- 静的なclassも同時に設定することができる -->
  <div class="border" :class="[className, { 'bg-blue': isBgBlue }]">Hello</div>
  <button @click="toggleClass">toggle</button>

  <h1>・v-bindでstyle属性の指定方法</h1>

  <!-- プロパティ名と値で指定する -->
  <div :style="{ color: 'red', 'background-color': 'blue' }">Hello</div>

  <!-- cssのプロパティ名が複数単語になっていて、ハイフンで区切られている場合は以下のような書き方もできる -->
  <div :style="{ color: 'red', backgroundColor: 'blue' }">Hello</div>

  <!-- class同様に静的なstyleも同時に設定できる -->
  <div style="" :style="{ color: 'red', backgroundColor: 'blue' }">Hello</div>

  <button @click="awesome = !awesome">Toggle</button>

  <h1 v-if="awesome">Vue is awesome!</h1>
  <h1 v-else>Oh no 😢</h1>
</template>
<style>
.red {
  color: red;
}
.bg-blue {
  background-color: blue;
}
.border {
  border: 1px solid red;
}
</style>
