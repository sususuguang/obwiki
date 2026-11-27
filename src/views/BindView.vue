<template>
  <!-- <div>
    <h1 v-bind:title="message">{{ content }}</h1>
    <h2 :title="message">{{ content }}</h2>
  </div> -->
  <div>
    <input type="text" v-model="msg">
    <span>{{ msg }}</span>
    <br>
    <input type="button" value="改变data中的值" @click="changeValue">
  </div>
</template>

<script>
export default {
  name: 'BindView',
  data () {
    return {
      content: '我是标题',
      message: '页面加载于 ' + new Date().toLocaleString(),
      msg: ''
    }
  },
  methods: {
    changeValue () {
      this.msg = 'hello Vue.js'
    }
  }
}
</script>
