<!--ElementUI Nav bar-->
<template>
  <div class="flex w-full justify-center bg-white">
    <el-menu
      :default-active="activeIndex"
      class="el-menu items-center justify-center"
      mode="horizontal"
      @select="handleSelect"
    >
      <!--Options for menu-->
      <el-menu-item index="1">Overview</el-menu-item>
      <el-menu-item index="2">Transfers</el-menu-item>
      <el-menu-item index="3">Contacts</el-menu-item>
      <el-menu-item index="4">Prices</el-menu-item>
      <el-menu-item index="5">Labels</el-menu-item>
    </el-menu>
  </div>
</template>

<script>
export default {
  props: {
    //Retrieves activeIndex
    activeIndex: {
      type: String,
      default: '1'
    }
  },
  methods: {
    handleSelect(index) {
      //Events an event to update index.vue
      this.$emit('update:activeIndex', index);
    }
  }
};
</script>

<style>
  /* Overrides the default border on Element UI component */
  .el-menu {
    border-bottom: none !important;
  }
</style>
