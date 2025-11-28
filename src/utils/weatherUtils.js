/**
 * 从温度字符串提取数字
 * @param {string} str - 例如 "高温 24℃" 或 "低温 10℃"
 * @returns {string} - 提取的数字，例如 "24"
 */
export const extractNum = (str) => {
  if (!str) return "--";
  const match = str.match(/-?\d+/);
  return match ? match[0] : "--";
};

/**
 * 根据天气类型返回对应的 Font Awesome 图标类名
 * @param {string} type - 天气类型，例如 "晴"、"多云"、"雨"
 * @returns {string} - Font Awesome 图标类名
 */
export const getWeatherIcon = (type) => {
  if (!type) return "fa-question";
  if (type.includes("晴")) return "fa-sun";
  if (type.includes("阴")) return "fa-cloud";
  if (type.includes("云")) return "fa-cloud-sun";
  if (type.includes("雨")) return "fa-cloud-rain";
  if (type.includes("雪")) return "fa-snowflake";
  if (type.includes("雷")) return "fa-bolt";
  if (type.includes("雾") || type.includes("霾")) return "fa-smog";
  return "fa-cloud";
};
