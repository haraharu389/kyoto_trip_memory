// JavaScript
console.log('Hello world!');

const modal = document.getElementById('modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.querySelector('.close');
const photos = document.querySelectorAll('.photo');

photos.forEach(photo => {
  photo.addEventListener('click', function() {
    modal.style.display = 'block';
    modalImg.src = this.src;
  });
});

closeBtn.addEventListener('click', function() {
  modal.style.display = 'none';
});

modal.addEventListener('click', function(e) {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// ハンバーガーメニューの制御（再構築）
const hamburger = document.querySelector('.hamburger');
const mainNav = document.getElementById('main-nav');
const navCloseBtn = document.querySelector('.nav-close');
const overlay = document.getElementById('nav-overlay');
if (hamburger && mainNav) {
  const openMenu = () => {
    mainNav.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mainNav.setAttribute('aria-hidden', 'false');
    if (overlay) { overlay.classList.add('open'); overlay.setAttribute('aria-hidden', 'false'); }
    document.body.classList.add('menu-open');
    const first = mainNav.querySelector('a');
    if (first) first.focus();
  };
  const closeMenu = () => {
    mainNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mainNav.setAttribute('aria-hidden', 'true');
    if (overlay) { overlay.classList.remove('open'); overlay.setAttribute('aria-hidden', 'true'); }
    document.body.classList.remove('menu-open');
    hamburger.focus();
  };

  hamburger.addEventListener('click', () => {
    if (mainNav.classList.contains('open')) closeMenu(); else openMenu();
  });

  // リンク・閉じるボタンで閉じる
  mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  if (navCloseBtn) navCloseBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);

}

// Open-Meteo APIで天気情報取得
async function getWeather() {
  const lat = 35.0094; // 嵐山の緯度
  const lon = 135.6786; // 嵐山の経度
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=Asia%2FTokyo`;

  console.log('Fetching weather from:', url);

  try {
    const response = await fetch(url);
    console.log('Response status:', response.status);
    
    const data = await response.json();
    console.log('Weather data:', data);
    
    const weather = data.current_weather;
    const weatherCode = weather.weathercode;
    const temperature = weather.temperature;
    const windspeed = weather.windspeed;
    
    console.log('Weather code:', weatherCode);
    console.log('Temperature:', temperature);
    console.log('Windspeed:', windspeed);
    
    // 天気コードを日本語とアイコンに変換
    const weatherData = {
      0: { description: '晴れ', icon: '☀️' },
      1: { description: 'ほぼ晴れ', icon: '🌤️' },
      2: { description: '一部曇り', icon: '⛅' },
      3: { description: '曇り', icon: '☁️' },
      45: { description: '霧', icon: '🌫️' },
      48: { description: '霧氷', icon: '🌫️' },
      51: { description: '小雨', icon: '🌦️' },
      53: { description: '中雨', icon: '🌦️' },
      55: { description: '大雨', icon: '🌧️' },
      56: { description: '小雪', icon: '🌨️' },
      57: { description: '中雪', icon: '🌨️' },
      61: { description: '小雨', icon: '🌦️' },
      63: { description: '中雨', icon: '🌧️' },
      65: { description: '大雨', icon: '🌧️' },
      66: { description: '小雪', icon: '🌨️' },
      67: { description: '中雪', icon: '🌨️' },
      71: { description: '小雪', icon: '🌨️' },
      73: { description: '中雪', icon: '❄️' },
      75: { description: '大雪', icon: '❄️' },
      77: { description: '雪', icon: '❄️' },
      80: { description: 'にわか雨', icon: '🌦️' },
      81: { description: 'にわか雨', icon: '🌧️' },
      82: { description: '激しいにわか雨', icon: '🌧️' },
      85: { description: '小雪', icon: '🌨️' },
      86: { description: '大雪', icon: '❄️' },
      95: { description: '雷雨', icon: '⛈️' },
      96: { description: '雹を伴う雷雨', icon: '⛈️' },
      99: { description: '激しい雹を伴う雷雨', icon: '⛈️' }
    };
    
    const weatherInfo = weatherData[weatherCode] || { description: '不明', icon: '❓' };
    
    const weatherHTML = `
      <p style="font-size: 48px; text-align: center;">${weatherInfo.icon}</p>
      <p><strong>天気:</strong> ${weatherInfo.description}</p>
      <p><strong>気温:</strong> ${temperature}°C</p>
      <p><strong>風速:</strong> ${windspeed} km/h</p>
    `;
    
    document.getElementById('weather-info').innerHTML = weatherHTML;
  } catch (error) {
    console.error('Error fetching weather data:', error);
    document.getElementById('weather-info').innerHTML = '<p>天気情報の取得に失敗しました。</p>';
  }
}

// ページ読み込み時に天気情報を取得
window.addEventListener('load', function() {
  getWeather();
  // リロード時に確実にトップにスクロール
  setTimeout(() => {
    window.scrollTo(0, 0);
  }, 10);
});