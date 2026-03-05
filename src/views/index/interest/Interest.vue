<script setup>
import { ref } from "vue";
import img5 from "@/assets/image/pic5.png";
import img6 from "@/assets/image/pic6.jpg";
import img7 from "@/assets/image/pic7.jpg";

const topstorylist = ref([
  {
    img: img5,
    name: "喵先生",
    title: "标题一",
    articleitem:
      "1111111111111111111111111111111111111111111111111111111111111111111111111111111111111111我来说说我的什么许多人买房子用商业贷款而不是多人买房子用商业贷款而不是公积什么许多人买房子用商业贷款",
    id: 1,
    favour: 88,
  },
  {
    img: img6,
    name: "名字1",
    title: "标题二",
    articleitem:
      "22222222222222222222222222222222222222222说我的什么许多人买房子用商业贷款而不是多人买房子用商业贷款而不是公积什么许多人买房子用商业贷款而不是公积什么许多人买房买房子用商业贷款而不是公积",
    id: 2,
    favour: 88,
  },
  {
    img: img7,
    name: "名字2",
    title: "标题三",
    articleitem:
      "33333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333333人买房子用商业贷款而不是多人买房子用商业贷款而不是公积什么许多人买房子用商业贷款而不是公积什么许多人买房买房子用商业贷人买房子用商业贷款而不是多人买房子用商业贷款而不是公积什么许多人买房子用商业贷款而不是公积什么许多人买房买房子用商业贷",
    id: 2,
    favour: 88,
  },
]);
const dialogVisible = ref(false);

import { useRouter } from "vue-router";
const router = useRouter();
function goDetails(v) {
  router.push("/details");
}
</script>
<template>
  <div class="Topstory-content">
    <ul>
      <!-- v是对象 -->
      <li v-for="v in topstorylist" :key="v.id">
        <div @click="goDetails(v)">
          <div class="topstory-hd">
            <img :src="v.img" /><span>{{ v.name }}</span>
          </div>
          <h2>{{ v.title }}</h2>

          <div class="topstory-articleitem">
            {{ v.articleitem }}
          </div>
        </div>
        <div class="topstory-actions">
          <ul>
            <li>
              <div><i class="iconfont icon-xiangshang1"></i>赞成</div>
              <div><i class="iconfont icon-xiangxia2"></i>反对</div>
            </li>
            <li>
              <i class="iconfont icon-xiaoxi"></i>
              <span>11条评论</span>
            </li>
            <li>
              <i class="iconfont icon-fenxiang"></i>
              <span>分享</span>
            </li>
            <li plain @click="dialogVisible = true">
              <i class="iconfont icon-shoucang"></i>
              <span>收藏</span>
            </li>

            <!-- <li>
              <i class="iconfont icon-shoucang"></i>
              <span>收藏</span>
            </li> -->
            <!-- 点击，值置为!v.like，:class=v.like,为true时应用approve-like对应的css样式 -->
            <li :class="{ 'approve-like': v.like }" @click="v.like = !v.like">
              <i class="iconfont icon-icon-"></i>
              <!-- 已经置为喜欢（true）就显示取消喜欢 -->
              <span>{{ v.like ? "取消喜欢" : "喜欢" }}</span>
            </li>
          </ul>
        </div>
      </li>
    </ul>
    <el-dialog
      v-model="dialogVisible"
      title="添加收藏"
      width="300"
      destroy-on-close
      append-to-body>
      <!-- :before-close="handleClose"-->
      <span>你可以创建多个收藏夹，将答案分类收藏</span>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取消</el-button>
          <el-button type="primary" @click="dialogVisible = false">
            收藏
          </el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>
<style scoped>
@import "../../../assets/font/iconfont.css";
</style>
