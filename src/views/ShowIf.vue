<template>
  <div>
    <h2 v-show="false">hello Vue.js</h2>
    <!--直接书写boolean隐藏标签-->
    显示效果如下:
    <h2> 年龄: {{ age }} </h2>
    <h2 v-show="show">恭喜你发现了隐藏内容！</h2>
    <!--利用变量show控制是否显示, 只有show为true才会显示-->
    <input type="button" value="展示隐藏标签" @click="showmsg">

    <!--利用表达式控制隐藏与显示, age>=30才会显示-->
    <h2 v-show="age >= 30">年龄达到了30，显示该内容！</h2>
    <input type="button" @click="changeAge" value="age>=30显示标签">
  </div>
</template>

<script>
export default {
  name: 'ShowIf',
  data () {
    return {
      show: false,
      age: 23
    }
  },
  methods: {
    showmsg () {
      this.show = !this.show
    },
    changeAge () {
      this.age++
      console.log(this.age)
    }
  }
}
</script>
