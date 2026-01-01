let is24Hour = false;
let isDark = true;

const zones = {
  kh: 'Asia/Phnom_Penh',
  jp: 'Asia/Tokyo',
  uk: 'Europe/London',
  us: 'America/New_York'
};

function formatTime(zone) {
  return new Intl.DateTimeFormat('en-US', {
    timeZone: zone,
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    hour12: !is24Hour
  }).format(new Date());
}

function updateTimes() {
  document.getElementById('kh').textContent = formatTime(zones.kh);
  document.getElementById('jp').textContent = formatTime(zones.jp);
  document.getElementById('uk').textContent = formatTime(zones.uk);
  document.getElementById('us').textContent = formatTime(zones.us);
}

// 12h / 24h toggle
document.getElementById('formatBtn').onclick = () => {
  is24Hour = !is24Hour;
  document.getElementById('formatBtn').textContent =
    is24Hour ? 'Switch to 12H' : 'Switch to 24H';
  updateTimes();
};

// Dark / Light toggle
document.getElementById('themeBtn').onclick = () => {
  isDark = !isDark;
  document.body.className = isDark ? 'dark' : 'light';
  document.getElementById('themeBtn').textContent =
    isDark ? '🌙 Dark Mode' : '☀️ Light Mode';
};

// Init
updateTimes();
setInterval(updateTimes, 1000);
