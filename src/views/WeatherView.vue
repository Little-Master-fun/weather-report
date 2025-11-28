<template>
  <div class="weather-view">
    <!-- 动态背景光 -->
    <div class="ambient-light" :style="{ background: ambientGradient }"></div>

    <!-- 搜索组件 -->
    <SearchBar @search="fetchWeather" :loading="loading" />

    <!-- 错误提示 -->
    <transition name="fade">
      <div v-if="error" class="error-banner">
        <i class="fas fa-triangle-exclamation"></i> {{ error }}
      </div>
    </transition>

    <div v-if="weatherData" class="dashboard">
      <!-- 今日天气核心组件 -->
      <CurrentWeather
        :data="todayWeather"
        :city="weatherData.city"
        :update-time="weatherData.time"
      />

      <!-- 未来预报列表组件 -->
      <ForecastList :list="forecastList" />
    </div>

    <!-- 空状态 -->
    <div v-else-if="!loading" class="empty-state">
      <i
        class="fas fa-meteor fa-spin"
        style="font-size: 3rem; margin-bottom: 20px; opacity: 0.5"
      ></i>
      <p>探索城市脉搏</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import axios from "axios";
import SearchBar from "@/components/weather/SearchBar.vue";
import CurrentWeather from "@/components/weather/CurrentWeather.vue";
import ForecastList from "@/components/weather/ForecastList.vue";

const loading = ref(false);
const error = ref(null);
const weatherData = ref(null);

const API_URL =
  "http://api.zhyunxi.com/api.php?api=11&key=4e1834bc75611672520daa33dcc46467";

// 计算属性：分离今日数据和未来预报
const todayWeather = computed(() => {
  if (!weatherData.value || !weatherData.value.weather) return null;
  return weatherData.value.weather[0];
});

const forecastList = computed(() => {
  if (!weatherData.value || !weatherData.value.weather) return [];
  return weatherData.value.weather.slice(1);
});

// 背景光颜色逻辑
const ambientGradient = computed(() => {
  if (!todayWeather.value)
    return "radial-gradient(circle, #302b63 0%, transparent 70%)";
  const type = todayWeather.value.type;
  if (type.includes("晴"))
    return "radial-gradient(circle, rgba(247, 186, 43, 0.4) 0%, transparent 70%)";
  if (type.includes("雨"))
    return "radial-gradient(circle, rgba(5, 117, 230, 0.4) 0%, transparent 70%)";
  if (type.includes("阴"))
    return "radial-gradient(circle, rgba(100, 100, 100, 0.4) 0%, transparent 70%)";
  return "radial-gradient(circle, rgba(0, 242, 96, 0.2) 0%, transparent 70%)";
});

const fetchWeather = async (city) => {
  loading.value = true;
  error.value = null;

  try {
    const res = await axios.get(`${API_URL}&city=${city}`);

    if (
      res.data &&
      res.data.code === 0 &&
      res.data.data &&
      res.data.data.length > 0
    ) {
      weatherData.value = res.data.data[0];
    } else {
      throw new Error(res.data.msg || "未找到该城市信息");
    }
  } catch (err) {
    console.error(err);
    error.value =
      "查询失败，请检查网络或城市名称 (注意: 这是一个HTTP接口，在HTTPS网站下可能受限)";
  } finally {
    loading.value = false;
  }
};

// 初始加载
onMounted(() => {
  fetchWeather("柳州");
});
</script>

<style scoped>
.weather-view {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 30px;
  position: relative;
}

.ambient-light {
  position: fixed;
  top: 50%;
  left: 50%;
  width: 100vw;
  height: 100vh;
  transform: translate(-50%, -50%);
  z-index: -1;
  transition: background 1.5s ease;
  filter: blur(80px);
  opacity: 0.4;
  pointer-events: none;
}

.error-banner {
  background: rgba(255, 71, 87, 0.8);
  color: white;
  padding: 15px;
  border-radius: 10px;
  text-align: center;
  backdrop-filter: blur(5px);
}

.empty-state {
  text-align: center;
  color: var(--text-sub);
  margin-top: 100px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
