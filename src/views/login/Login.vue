<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
// do not use same name with ref
const form = reactive({
  name: "",
  region: "",
  date1: "",
  date2: "",
  delivery: false,
  type: [],
  resource: "",
  desc: "",
});
const activeName = ref("first");
const router = useRouter();
function onSubmit() {
  router.push("/index");
}
</script>
<template>
  <div class="login">
    <!-- 登录页 -->
    <div class="login-img"><img src="@/assets/image/v2.png" /></div>
    <div class="login-item">
      <div class="login-left">
        <p class="=login-left-title">打开知乎APP</p>
        <div class="login-left-erm">
          <img src="@/assets/image/ITM920.jpg" />
        </div>
        <p class="=login-left-title">其他扫码方式</p>
        <ul>
          <li><el-button round>下载知乎APP</el-button></li>
          <li><el-button round>开通机构号</el-button></li>
          <li><el-button round>无障碍模式</el-button></li>
        </ul>
      </div>

      <div class="login-right">
        <el-form :model="form" label-width="auto" style="max-width: 100%">
          <el-tabs
            v-model="activeName"
            class="demo-tabs"
            @tab-click="handleClick"
          >
            <el-tab-pane label="账号登录" name="first">
              <el-input placeholder="请输入手机/用户名" />
              <el-input placeholder="请输入密码" />
              <el-button type="primary" @click="onSubmit">登录</el-button>
              <div class="otherwise">
                <div class="otherwise-title">其他方式登录</div>
                <ul>
                  <li>
                    <svg class="icon-font">
                      <use href="#icon-weixin"></use>
                    </svg>
                  </li>
                  <li>
                    <svg class="icon-font">
                      <use href="#icon-QQ"></use>
                    </svg>
                  </li>
                  <li>
                    <svg class="icon-font">
                      <use href="#icon-shejiaotubiao-06"></use>
                    </svg>
                  </li>
                </ul>
              </div>
            </el-tab-pane>
            <el-tab-pane label="注册" name="second">
              <el-input placeholder="请输入手机/用户名" />
              <div class="code-btn">
                <el-input placeholder="请输入验证码" />
                <el-link type="primary">获取验证码</el-link>
              </div>
              <el-input placeholder="请输入密码" />
              <el-button type="primary" @click="onSubmit">注册</el-button>
              <div class="agreement" href="#">注册即代表同意用户协议</div>
            </el-tab-pane>
          </el-tabs>
        </el-form>
      </div>
    </div>
  </div>
</template>
<style>
@import "../../assets/css/index2.css";
</style>
