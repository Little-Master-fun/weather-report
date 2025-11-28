<template>
  <div class="search-container">
    <div class="input-wrapper">
      <i class="fas fa-search search-icon"></i>
      <input
        type="text"
        v-model="query"
        @keyup.enter="handleSearch"
        placeholder="Search City (e.g. 柳州)"
        :disabled="loading"
      />
      <button @click="handleSearch" :class="{ loading: loading }">
        <span v-if="!loading">GO</span>
        <i v-else class="fas fa-circle-notch fa-spin"></i>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["search"]);

const query = ref("柳州");

const handleSearch = () => {
  if (query.value.trim()) {
    emit("search", query.value);
  }
};
</script>

<style scoped>
.search-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.input-wrapper {
  position: relative;
  width: 100%;
  max-width: 500px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 50px;
  padding: 5px;
  border: 1px solid var(--glass-border);
  display: flex;
  align-items: center;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s;
}

.input-wrapper:focus-within {
  transform: scale(1.02);
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
}

.search-icon {
  margin-left: 20px;
  color: var(--text-sub);
}

.input-wrapper input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 15px;
  color: white;
  font-size: 1.1rem;
  outline: none;
}

.input-wrapper input::placeholder {
  color: var(--text-sub);
}

.input-wrapper button {
  background: linear-gradient(
    135deg,
    var(--secondary-color),
    var(--primary-color)
  );
  border: none;
  color: white;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  cursor: pointer;
  font-weight: bold;
  transition: all 0.3s;
}

.input-wrapper button:hover:not(.loading) {
  transform: rotate(15deg);
  box-shadow: 0 0 15px var(--primary-color);
}

.input-wrapper button:disabled {
  cursor: not-allowed;
  opacity: 0.7;
}
</style>
