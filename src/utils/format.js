// src/utils/format.js

// Kthen URL-n e ikonës së OpenWeather
export const iconUrl = (icon) =>
  `https://openweathermap.org/img/wn/${icon}@2x.png`;

// Merr listën e /forecast (që është çdo 3 orë) dhe e shndërron në 5 ditë
export function toDaily(list) {
  const by = {};
  list.forEach((e) => {
    const d = new Date(e.dt * 1000);
    const key = d.toISOString().slice(0, 10); // p.sh. "2025-08-19"
    (by[key] ||= []).push(e);
  });

  // Kthe vetem 5 ditët e para
  return Object.entries(by).slice(0, 5).map(([date, arr]) => {
    const temps = arr.map((x) => x.main.temp);
    const mid = arr[Math.floor(arr.length / 2)]; // marrim një entry për ikonë/desc
    return {
      date,
      min: Math.round(Math.min(...temps)),
      max: Math.round(Math.max(...temps)),
      icon: mid.weather[0].icon,
      desc: mid.weather[0].description,
    };
  });
}