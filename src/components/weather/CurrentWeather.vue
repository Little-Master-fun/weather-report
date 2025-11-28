<template>
  <div class="current-card">
    <div class="card-header">
      <div>
        <h1 class="city-name">{{ city }}</h1>
        <p class="update-time">
          <i class="far fa-clock"></i> 更新于 {{ formatTime(updateTime) }}
        </p>
      </div>
      <div class="weather-badge">{{ data.type }}</div>
    </div>

    <div class="main-info">
      <div class="temp-box">
        <span class="temp-num">{{ extractNum(data.high) }}°</span>
        <div class="temp-details">
          <span>{{ data.week }}</span>
          <span
            >{{ extractNum(data.low) }}° / {{ extractNum(data.high) }}°</span
          >
        </div>
      </div>
      <div class="icon-box">
        <i :class="['weather-icon', 'fas', getWeatherIcon(data.type)]"></i>
      </div>
    </div>

    <div class="meta-grid">
      <div class="meta-item">
        <i class="fas fa-wind"></i>
        <div>
          <label>风向</label>
          <span>{{ data.fx }} {{ data.fl }}</span>
        </div>
      </div>
      <div class="meta-item">
        <i class="fas fa-leaf"></i>
        <div>
          <label>空气质量</label>
          <span>{{ data.aqi }} AQI</span>
        </div>
      </div>
      <div class="meta-item">
        <i class="fas fa-sun"></i>
        <div>
          <label>日出/日落</label>
          <span>{{ data.sunrise }} / {{ data.sunset }}</span>
        </div>
      </div>
    </div>

    <div class="notice-text">"{{ data.notice }}"</div>
  </div>
</template>

<script setup>
import { extractNum, getWeatherIcon } from "@/utils/weatherUtils";

defineProps({
  data: {
    type: Object,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  updateTime: {
    type: String,
    default: "",
  },
});

const formatTime = (timeStr) => {
  if (!timeStr) return "";
  return timeStr.split(" ")[1] || timeStr;
};
</script>

<style scoped>
.current-card {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border-radius: var(--card-radius);
  padding: 40px;
  border: 1px solid var(--glass-border);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3);
  margin-bottom: 30px;
  position: relative;
  overflow: hidden;
}

.current-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 5px;
  background: linear-gradient(
    90deg,
    var(--primary-color),
    var(--secondary-color)
  );
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.city-name {
  font-size: 2.5rem;
  letter-spacing: 2px;
}

.update-time {
  font-size: 0.9rem;
  color: var(--text-sub);
  margin-top: 5px;
}

.weather-badge {
  background: rgba(255, 255, 255, 0.1);
  padding: 5px 15px;
  border-radius: 20px;
  font-weight: bold;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.main-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 30px 0;
}

.temp-num {
  font-size: 6rem;
  font-weight: 700;
  line-height: 1;
  background: linear-gradient(to bottom, #fff, rgba(255, 255, 255, 0.5));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.temp-details {
  font-size: 1.2rem;
  color: var(--text-sub);
  margin-top: 10px;
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.weather-icon {
  font-size: 8rem;
  filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.2));
  animation: float 4s ease-in-out infinite;
}

.meta-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  background: rgba(0, 0, 0, 0.2);
  padding: 20px;
  border-radius: 20px;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 15px;
}

.meta-item i {
  font-size: 1.5rem;
  color: var(--accent-color);
}

.meta-item label {
  display: block;
  font-size: 0.8rem;
  color: var(--text-sub);
}

.meta-item span {
  font-weight: 500;
}

.notice-text {
  margin-top: 20px;
  text-align: center;
  font-style: italic;
  color: var(--text-sub);
  font-size: 0.9rem;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

@media (max-width: 768px) {
  .main-info {
    flex-direction: column;
    text-align: center;
    gap: 20px;
  }

  .temp-num {
    font-size: 4.5rem;
  }

  .meta-grid {
    grid-template-columns: 1fr;
  }

  .current-card {
    padding: 20px;
  }
}
</style>
