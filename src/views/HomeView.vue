<template>
  <!-- <div>
    <span>I am {{ name }}</span>
      <br>
      <span>
         {{ msg }}
      </span>
  </div> -->
  <h3 v-text="msg"></h3>
  <h3>姓名：<span v-text="user.name"></span></h3>
  <h3>年龄：<span v-text="user.age"></span></h3>
  <h3>{{ list[4] }}</h3>
  <!-- <h3>{{ list[0] }}---{{ list[1] }}---{{ list[2] }}</h3> -->
  <!-- <h3 v-text="users[0].name"></h3> -->
   <div>
      <span>{{ message }}</span>
      <br>
      <span v-text="message"></span>
      <span v-html="message"></span>
   </div>
</template>

<script>

export default {
  name: 'HomeView',
  data () {
    return {
      name: '谢橦旭',
      msg: 'hello vue3!',
      user: { name: '谢橦旭', age: 20 },
      // users: [{ name: '张三', age: 20 }, { name: '李四', age: 19 }],
      list: ['广州', '深圳', '北京', '上海', '汕头'],
      message: "<a href=''>hello Vue3.js</a>"
    }
  }
}
</script>
