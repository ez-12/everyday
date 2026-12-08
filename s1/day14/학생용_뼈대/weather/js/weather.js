// 지금 날씨: Open-Meteo 서버에서 날씨 데이터를 받아 화면에 그린다 (완성 코드)

// 도시마다 위도 · 경도
const CITIES = {
  seoul: { name: "서울", lat: 37.5665, lon: 126.978 },
  busan: { name: "부산", lat: 35.1796, lon: 129.0756 },
  jeju: { name: "제주", lat: 33.4996, lon: 126.5312 },
  jinju: { name: "진주", lat: 35.1802, lon: 128.1076 },
};

const cityButtons = document.querySelector("#cities");
const statusText = document.querySelector("#status");
const nowCard = document.querySelector("#now");
const hourList = document.querySelector("#hours");

// 요청 주소: 내 PC가 아니라 다른 회사의 서버
const makeUrl = (city) =>
  "https://api.open-meteo.com/v1/forecast" +
  `?latitude=${city.lat}&longitude=${city.lon}` +
  "&current=temperature_2m,relative_humidity_2m,wind_speed_10m" +
  "&hourly=temperature_2m&forecast_hours=6" +
  "&timezone=Asia%2FSeoul&wind_speed_unit=ms";

// 받은 데이터로 그리기
function render(city, data) {
  const now = data.current;
  const hours = data.hourly;
  nowCard.innerHTML = `
    <h2>${city.name} · ${now.time.slice(11, 16)} 기준</h2>
    <p class="temp">${now.temperature_2m}°C</p>
    <p>습도 ${now.relative_humidity_2m}%</p>
    <p>바람 ${now.wind_speed_10m}m/s</p>`;
  hourList.innerHTML = hours.time
    .map((t, i) => {
      const temp = hours.temperature_2m[i];
      return `<li>${t.slice(11, 16)}<b>${temp}°C</b></li>`;
    })
    .join("");
}

// 날씨 불러오기: 요청 → 응답 확인 → JSON → 그리기
async function loadWeather(key) {
  const city = CITIES[key];
  statusText.textContent = `${city.name} 날씨를 불러오는 중…`;
  statusText.classList.remove("error");
  try {
    const response = await fetch(makeUrl(city));
    if (!response.ok) {
      throw new Error(`상태 코드 ${response.status}`);
    }
    const data = await response.json();
    render(city, data);
    statusText.textContent = "";
  } catch (err) {
    statusText.textContent = `날씨를 불러오지 못했습니다 (${err.message})`;
    statusText.classList.add("error");
  }
}

// 도시 버튼: 부모 하나에 click (9일차)
cityButtons.addEventListener("click", (e) => {
  const key = e.target.dataset.city;
  if (!key) return;
  loadWeather(key);
});

loadWeather("seoul");
