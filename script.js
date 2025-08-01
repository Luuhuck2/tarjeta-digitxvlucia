const countdown = document.getElementById("countdown");
const target = new Date("2025-12-25T20:00:00").getTime();

function update() {
  const now = Date.now();
  const dist = target - now;
  if (dist < 0) {
    countdown.innerHTML = "¡Llegó el gran día!";
    return;
  }
  const d = Math.floor(dist / (1000*60*60*24));
  const h = Math.floor((dist %(1000*60*60*24)) / (1000*60*60));
  const m = Math.floor((dist %(1000*60*60)) / (1000*60));
  const s = Math.floor((dist % (1000*60)) / 1000);
  countdown.innerHTML = `${d}d ${h}h ${m}m ${s}s`;
}
setInterval(update, 1000);
update();