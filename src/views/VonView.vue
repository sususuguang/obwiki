<template>
  <div>
    <h2>鼠标点击次数: {{ count }}</h2>
    <h2>年龄: {{ age }}</h2>
    <input type="button" value="通过v-on事件修改年龄每次+1" v-on:click="changeage">
    <input type="button" value="通过@绑定事件修改年龄每次-1" @click="editage">
    <input type="button" value="统计点击次数" @click="clickcount">
  </div>
</template>

<script>

export default {
  name: 'VonView',
  data () { // 用来给 Vue 定义一些相关数据
    return {
      age: 23,
      count: 0
    }
  },
  methods: {
    changeage: function () {
      this.age++
    },
    editage () {
      this.age--
    },
    clickcount () {
      this.count++
    }
  }
}
</script>
