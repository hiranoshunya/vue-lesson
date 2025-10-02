<script setup>
// リアクティビティの適用方法
// 'vue' から提供される ref をインポート
// リアクティブ方法は ref reactive の２つの方法がある、基本的にはref関数を使うことが推奨
import { ref, reactive } from 'vue'

const title = ref('Vue.js Course')

// ref関数をリアクティビティしたいデータに対して、そのデータを引数に入れて呼び出す
// その返り値を元のデータのように扱う
// ※データをオブジェクトとして管理する(値として管理しない)（refオブジェクト）
// 元のデータ(9.99という値)を取得したい場合 .value をつける（<template></template>ではつけない、内部的に監査してくれてるから）
let price = ref(9.99)
function increment() {
  price.value += 1
  instructor.age += 1
  instructor.bio = 'hi'
  instructor.sns.twitter = 'hello'
  //   もし値がrefオブジェクトの場合、 .value は気にせず普通の値のように扱うことができる（配列の場合は機能しない、refオブジェクトとそうでないものが混ざっていた場合機能しなくなるから）
  instructor.email = ref('info@example.com')
}

// ref関数の中にオブジェクトを入れることも可能
// ref関数でオブジェクトを入れた場合、内部的にreactive関数が使用され、ref関数の引数に指定されたオブジェクトをreactive関数でリアクティブにして value に格納するからアクセスするために .value が必要
const info = ref({
  students: 1000,
  rating: 4,
})

// reactive関数で作られるデータはあたかも元のデータがそのまま使われているかのように扱うことができる（reactiveオブジェクト）
// reactive関数はオブジェクト以外を引数に持ってくるとエラーになる
const instructor = reactive({
  name: 'Hirano',
  age: 25,
  //  reactiveオブジェクトに内包されるオブジェクトも全てreactiveオブジェクトになる
  sns: {
    twitter: '@_hirano_',
    youtube: '@hirano',
  },
  //   reactiveオブジェクトの中でrefオブジェクトを使用した場合 .value はいらない。
  //   reactiveオブジェクトのプロパティにアクセスするとき、refオブジェクトかどうかチェックしていてrefオブジェクトであれば .value を内部的に自動でつけているから
  email: ref('hirano@example.com'),
})
instructor.bio = 'hello'
console.log(instructor.email)

// 普通のオブジェクトの中にrefオブジェクトがある場合、<template></template> では .value が必要
const courseInfo = {
  sections: ref(10),
  language: ref('japanese'),
}
console.log(courseInfo.sections.value)
</script>
<template>
  <!-- javascriptのデータを表示する方法 -->
  <!-- ２重波カッコの中は1つの変数のみでなく、式も書けてその評価結果が表示される -->
  <h1>・リアクティブについて（ref関数、reactive関数）</h1>
  <h1>Title: {{ title }}</h1>
  <h2>Price: ${{ price - 1 }}</h2>

  <!-- クリックイベントの記述 -->
  <button @click="increment">button</button>
  <h2>Students: {{ info.students }}</h2>
  <h2>Instructor age: {{ instructor.age }}</h2>
  <h2>Instructor bio: {{ instructor.bio }}</h2>
  <h2>Instructor sns twitter: {{ instructor.sns.twitter }}</h2>
  <h2>Instructor email: {{ instructor.email }}</h2>

  <!-- 普通のオブジェクトの中にrefオブジェクトがある場合、<template></template> では .value が必要 -->
  <!-- 各データの先頭しか見ていないから（一番左）でそれがrefオブジェクトであればそのすぐ右に .value をつける、それ以降は何も見ない -->
  <!-- つまり、refオブジェクトだから .value を自動でつけようという動きはデータの先頭に対してのみ行われる、ただ、reactiveオブジェクトの中でrefオブジェクトを使用した場合は自動で .value がつく（気にしなくていい） -->
  <h2>Course Info sections: {{ courseInfo.sections.value }}</h2>
</template>
<style></style>
