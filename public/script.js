let clicks = 0;
document.getElementById('btn').addEventListener('click', () => {
  clicks += 1;
  document.getElementById('count').textContent = `你已經點了 ${clicks} 次 🎉`;
});

const timeEl = document.getElementById('time');
const tick = () => { timeEl.textContent = new Date().toLocaleString('zh-TW'); };
tick();
setInterval(tick, 1000);
