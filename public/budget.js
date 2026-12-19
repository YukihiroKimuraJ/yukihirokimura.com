// Error budget figure: 30 days × 24 hours, with the allowed downtime filled in.
// Without JavaScript the page shows the 99.9% case.
const form = document.querySelector(".slo");
const rects = document.querySelectorAll(".burn rect");
const ja = document.documentElement.lang === "ja";
const CELL = 8;

function duration(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  const units = ja ? ["時間", "分", "秒"] : ["h", "m", "s"];
  return [h, m, s].map((n, i) => (n ? n + units[i] : "")).filter(Boolean).join(ja ? "" : " ");
}

function show(slo) {
  const seconds = Math.round((30 * 86400 * (100 - slo)) / 100);
  rects.forEach((rect, i) => {
    const filled = Math.min(1, Math.max(0, seconds / 3600 - i));
    rect.style.height = `${filled * CELL}px`;
  });
  document.querySelector("#slo").textContent = `${slo}%`;
  document.querySelector("#downtime").textContent = duration(seconds);
}

form.addEventListener("change", (event) => show(Number(event.target.value)));
show(Number(form.querySelector(":checked").value)); // browsers restore the choice on reload

const clock = document.querySelector("time");
const tokyo = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tokyo", hour: "2-digit", minute: "2-digit", second: "2-digit"
});
function tick() {
  clock.textContent = tokyo.format(new Date());
}
tick();
setInterval(tick, 1000);
form.classList.add("ready");
