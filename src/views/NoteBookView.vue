<template>
  <div>
    <input type="text" v-model="msg" placeholder="请输入内容">
    <input type="button" value="添加到记事本" @click="save"><br><br>
    【记事本内容】:
    <ul>
      <li v-for="(item, index) in lists" :key="index">
        {{ index + 1 }} : {{ item }} <a href="javascript:;" @click="delRow(index)">删除</a>
      </li>
    </ul>
    <br>
    <span>总数量: {{ lists.length }} 条</span>
    <input type="button" v-show="lists.length != 0" value="删除所有" @click="deleteAll">
  </div>
</template>

<script>
const STORAGE_KEY = 'notebook_lists'

export default {
  name: 'NoteBook',
  data () {
    // 从本地存储读取数据，刷新后记录仍然存在
    let saved = []
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
    } catch (e) {
      saved = []
    }
    return {
      lists: saved,
      msg: ''
    }
  },
  methods: {
    // 每次数据变化后写入本地存储
    persist () {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.lists))
    },
    save () {
      // 不允许添加空白内容（空串、纯空格）
      const text = this.msg.trim()
      if (!text) return
      this.lists.push(text)
      this.msg = ''
      this.persist()
    },
    delRow (index) {
      // 删除一条记录：根据下标删除数组中某个元素
      this.lists.splice(index, 1)
      this.persist()
    },
    deleteAll () {
      // 删除所有数据
      this.lists = []
      this.persist()
    }
  }
}
</script>
