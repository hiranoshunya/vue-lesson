<script setup>
import { ref, computed, watchEffect, watch } from 'vue'

const message = ref('<h1>Hello</h1>')

const vueURL = ref('https://vuejs.org')
const vueId = ref('vue-link')

const count = ref(0)
function countUp(event) {
  // event が持っているデータを表示することができる。 clientX はクリックしたマウスのX軸（メソッドハンドラーで記述の場合の書き方）
  count.value = event.clientX

  // scriptでは明示的に .value をつける
  count.value++
}

const eventName = 'keyup'

const userInput = ref('')

const score = ref(0)

// この書き方では式を格納したことにならない
// なぜなら、この式が評価された結果が格納されるから
const evaluation1 = score.value > 3 ? 'Good' : 'Bad'

// computed を使用してリアクティブを保ちながら処理をまとめられる
// まるでrefオブジェクトかのように使うことができる（computed refオブジェクト）
const evaluation2 = computed(() => {
  return score.value > 3 ? 'Good' : 'Bad'
})

const count1 = ref(0)
const count2 = ref(0)
const count3 = ref(0)

// コードを短く書きたい場合 watchEffect を使う
// computed と同じシステムで動く
watchEffect(() => {
  console.log('watchEffect')
  console.log(count1.value, count2.value, count3.value)

  // 非同期の処理を記述することができる（ watch でも使える）
  // setTimeout(() => {
  //   console.log('after 1 second')
  // }, 1000)
  // count.value = 'hello'
})

// 監視対象を明示的にしたり限定したい場合 watch を使う（引数を2つとる）
// 第１引数に監視したいリアクティブなデータを入れる。
// 第２引数に監視しているデータが更新されたときに実行したい処理を関数で入れる。
// 第２引数の関数では引数を2つ取ることができ、第１引数には新しい値、第２引数には古い値が入る
watch(
  count,
  (newValue, oldValue) => {
    console.log('watch')
    console.log('newValue', newValue)
    console.log('oldValue', oldValue)
    console.log(count1.value, count2.value, count3.value)
  },
  {
    // 第２引数は最初は実行されずに監視いているデータが更新されたときに実行される（この設定を変更することもできる。第３引数にオブジェクトを作り immediate: true としてあげるとwatchEffectと同じタイミングで更新できる）
    immediate: true,
  },
)
</script>
<template>
  <div>
    <h1>・ディレクティブについて（v-から始まる特別な属性）</h1>
  </div>

  <!-- テキストではなく、タグとして適用したいときに使う -->
  <h2>v-htmlディレクティブ</h2>
  <div v-html="message"></div>

  <!-- URLの場合、二重波括弧では適用できない。そのため、以下のような記述になる。（ v-bind はどの属性にもつけられる） -->
  <!-- :id , :href （コロンのみ）が省略方法。また、属性と値が同じだった場合、:id="id" だった場合 :id だけにすることもできる -->
  <h2>v-bindディレクティブ</h2>
  <a v-bind:id="vueId" v-bind:href="vueURL">Vue.js</a>

  <!-- まとめて記述することも可能 -->
  <a v-bind="{ id: vueId, href: vueURL }">Vue.js</a>

  <!-- undefined , null を入れた場合、その属性が消える、存在しなくなる -->
  <a :id="undefined" :href="null">Vue.js</a>

  <!-- boolean属性は false でも使えなくなる（その他にも 0 , -0 , 0n , NaN で使えなくなる ） -->
  <button :disabled="false">button</button>

  <h2>v-onディレクティブ</h2>
  <p>{{ count }}</p>
  <!-- 使えるイベントは公式ドキュメントに一覧である -->
  <button v-on:click="count++">button</button>

  <!-- @click が省略方法 （インラインハンドラー） -->
  <button @click="count++">button</button>

  <!-- event が持っているデータを表示することができる。 clientX はクリックしたマウスのX軸（インラインハンドラーで記述の場合の書き方） -->
  <button @click="count = $event.clientX">button</button>

  <!-- 関数でも実行可能 （メソッドハンドラー）-->
  <button @click="countUp">button</button>

  <!-- メソッドハンドラーに引数を渡す方法（関数呼び出し式で指定） -->
  <button @click="countUp($event)">button</button>

  <h2>イベント修飾子について</h2>
  <!-- preventDefault() はデフォルトの挙動を防ぐ機能 -->
  <button @click="$event.preventDefault()">button</button>
  <a href="https://vuejs.org" @click="$event.preventDefault()">Vue.js</a>

  <!-- Vue.jsの場合、 @click.prevent の書き方で preventDefault() が実行される -->
  <a href="https://vuejs.org" @click.prevent="">Vue.js</a>

  <!-- stopPropagation() は親要素に対して子要素のクリックイベントが発生したことを伝播させない（伝えない）機能 -->
  <p>{{ count }}</p>
  <div @click="count++">
    <button @click="$event.stopPropagation()">button</button>

    <!-- Vue.jsの場合、 @click.stop の書き方で stopPropagation() が実行される 追加記述がない場合は ="" は不要 -->
    <button @click.stop>button</button>

    <!-- 繋げて記述することも可能 -->
    <button @click.prevent.stop>button</button>
  </div>

  <h2>キー修飾子について</h2>
  <p>{{ count }}</p>
  <!-- 何かしらのキーが押されたときにハンドラーが実行される -->
  <input type="text" @keyup="count++" />

  <!-- 特定のキーが押された時だけ実行される（繋げて記述可能） -->
  <input type="text" @keyup.space.delete="count++" />

  <!-- 角括弧を使って引数にscriptのデータを指定する方法（省略技法でなくても v-bind とかでも使える） -->
  <input type="text" @[eventName].space.delete="count++" />

  <h2>v-modelディレクティブ</h2>
  <p>{{ userInput }}</p>
  <!-- <input>の値とscriptで指定した userInput の値は常に同じになる（リンクする） -->
  <input v-model="userInput" type="text" />

  <!-- リンクしているから userInput の中身を更新したら入力欄も変わる -->
  <button @click="userInput = 'hi'">button</button>

  <h2>computedについて</h2>
  <p>{{ score > 3 ? 'Good' : 'Bad' }}</p>

  <!-- これは上の式と同じではない -->
  <p>{{ evaluation1 }}</p>

  <!-- これは上の式と同じ -->
  <p>{{ evaluation2 }}</p>
  <p>{{ score }}</p>
  <button @click="score++">+1</button>

  <h2>watchEffectについて</h2>
  <p>{{ count1 }}(count1)</p>
  <p>{{ count2 }}(count2)</p>
  <p>{{ count3 }}(count3)</p>
  <button @click="count1++">count1++</button>
  <button @click="count2++">count2++</button>
  <button @click="count3++">count3++</button>
</template>
