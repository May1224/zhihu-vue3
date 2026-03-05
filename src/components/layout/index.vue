<script setup>
import Header from "./header.vue";
</script>
<template>
  <div class="">
    <el-container>
      <el-header><Header /></el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </div>
</template>
<style>
@import "../../assets/css/index2.css";
</style>
