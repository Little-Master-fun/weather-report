<template>
  <div class="forecast-section">
    <h3>未来 14 天预报</h3>
    <div class="forecast-scroller">
      <transition-group name="list" tag="div" class="forecast-track">
        <div
          v-for="(day, index) in list"
          :key="day.ymd"
          class="forecast-card"
          :style="{ '--delay': index * 0.05 + 's' }"
        >
          <div class="f-date">{{ formatDate(day.ymd) }}</div>
          <div class="f-week">{{ day.week }}</div>
          <i :class="['f-icon', 'fas', getWeatherIcon(day.type)]"></i>
          <div class="f-temp">{{ extractNum(day.high) }}°</div>
          <div class="f-low">{{ extractNum(day.low) }}°</div>
          <div class="f-type">{{ day.type }}</div>
        </div>
      </transition-group>
    </div>
  </div>
</template>

<script setup>
import { extractNum, getWeatherIcon } from "@/utils/weatherUtils";

defineProps({
  list: {
    type: Array,
    default: () => [],
  },
});

const formatDate = (ymd) => {
  if (!ymd) return "";
  const parts = ymd.split("-");
  return `${parts[1]}/${parts[2]}`;
};
</script>

<style scoped>
.forecast-section h3 {
  margin-bottom: 20px;
  padding-left: 10px;
  border-left: 4px solid var(--accent-color);
}

.forecast-scroller {
  overflow-x: auto;
  padding-bottom: 20px;
  mask-image: linear-gradient(
    to right,
    transparent,
    black 2%,
    black 98%,
    transparent
  );
}

.forecast-track {
  display: flex;
  gap: 15px;
  padding: 0 10px;
  width: max-content;
}

.forecast-card {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--glass-border);
  border-radius: 16px;
  padding: 20px;
  min-width: 120px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
  animation: slideIn 0.5s ease-out backwards;
  animation-delay: var(--delay);
}

.forecast-card:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-10px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  border-color: var(--accent-color);
}

.f-date {
  font-size: 0.8rem;
  color: var(--text-sub);
}

.f-week {
  font-weight: bold;
}

.f-icon {
  font-size: 2rem;
  margin: 10px 0;
  color: var(--text-main);
}

.f-temp {
  font-size: 1.5rem;
  font-weight: bold;
}

.f-low {
  font-size: 0.9rem;
  color: var(--text-sub);
}

.f-type {
  font-size: 0.8rem;
  background: rgba(255, 255, 255, 0.1);
  padding: 2px 8px;
  border-radius: 10px;
}

.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
