// The newsletter form in Kit (kit.com). Empty = people choose Telegram or Gmail instead of typing their email here.
const KIT = "";
const MAIL = "devilkin.dev@gmail.com", CHANNEL = "https://t.me/devilkin_ai";

const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
const root = document.documentElement, still = matchMedia("(prefers-reduced-motion: reduce)");

/* the switch: the whole site has two sides */
function turn(to, quiet) {
  root.dataset.for = to;
  $$("[data-to]").forEach(b => b.setAttribute("aria-pressed", b.dataset.to === to));
  $("meta[name=theme-color]").content = to === "people" ? "#DF1433" : "#0C0D0F";
  $$(".kit video").forEach(v => to === "people" && !still.matches ? v.play().catch(() => {}) : v.pause());
  if (!quiet) try { history.replaceState(null, "", to === "business" ? "#business" : location.pathname + location.search); } catch {}
}
$$("[data-to]").forEach(b => b.addEventListener("click", () => {
  const inBar = b.closest(".mini"); turn(b.dataset.to);
  if (inBar) $("#projects").scrollIntoView({ behavior: still.matches ? "auto" : "smooth" });
  $(".switch").classList.remove("hint");
}));
turn(root.dataset.for, true);
if (root.dataset.for === "people") setTimeout(() => $(".switch").classList.add("hint"), 1200);
new IntersectionObserver(([e]) => $(".bar").classList.toggle("on", !e.isIntersecting), { rootMargin: "-70px 0px 0px" }).observe($(".switch"));

/* get it first: your choice, email or Telegram */
$$(".get").forEach(box => {
  const what = box.dataset.what, news = what === "News";
  const studio = what === "Booking for studios";
  if (!KIT || studio) {   // a studio owner talks to me, everybody else gets the news
    const mail = `mailto:${MAIL}?subject=${encodeURIComponent(studio ? "I run a studio" : news ? "Tell me about new apps" : what + ": tell me first")}&body=${encodeURIComponent(studio ? "" : "Put me on the list, please.")}`;
    box.innerHTML = `<p class="lead">${studio ? "Run a studio? See it first:" : news ? "Where do you want it?" : "Get it first:"}</p><div class="ways"><a class="way main" href="${studio ? "https://t.me/devilkinai" : CHANNEL}"><span>On Telegram</span></a><a class="way" href="${mail}"><span>By email</span></a></div>`;
    return;
  }
  box.innerHTML = `<form class="mailer" novalidate><input type="email" autocomplete="email" inputmode="email" placeholder="your@gmail.com" aria-label="Your email" required><button>${news ? "Sign up" : "Get it first"}</button></form><p class="or">or <a href="${CHANNEL}">follow on Telegram</a></p><p class="said" role="status"></p>`;
  const form = $("form", box), said = $(".said", box), field = $("input", box);
  form.onsubmit = async e => {
    e.preventDefault(); const mail = field.value.trim();
    if (!/^\S+@\S+\.\S{2,}$/.test(mail)) { said.textContent = "This address looks unfinished."; return field.focus(); }
    try {
      await fetch(`https://app.kit.com/forms/${KIT}/subscriptions`, { method: "POST", mode: "no-cors", body: new URLSearchParams({ email_address: mail, "fields[wants]": what }) });
      form.hidden = true; form.style.display = "none"; said.textContent = "Almost done. Open the email I just sent you and confirm.";
    } catch { said.textContent = "That didn't go through. Press again."; }
  };
});

/* the studio story in four steps, both phones together */
const LAST = 3; let step = -1, auto = 0;
$$("[data-frames]").forEach(p => p.innerHTML = `<span>${[0, 1, 2, 3].map(i => `<img src="img/${p.dataset.frames}${i}.webp" alt="" loading="lazy">`).join("")}</span>`);
function go(to) {
  step = to;
  $$("[data-step]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.step === to));
  $$("[data-frames]").forEach(p => $$("img", p).forEach((im, i) => im.classList.toggle("on", i === to)));
}
const wait = () => { clearInterval(auto); if (!still.matches) auto = setInterval(() => go(step >= LAST ? 0 : step + 1), 2800); };
$$("[data-step]").forEach(b => b.addEventListener("click", () => { clearInterval(auto); go(+b.dataset.step); }));
go(0);
new IntersectionObserver(([e]) => e.isIntersecting ? wait() : clearInterval(auto), { threshold: .3 }).observe($(".pair"));

/* films run only while you see them */
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !still.matches ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .2 });
$$("[data-play]").forEach(v => seen.observe(v));
$(".clip").addEventListener("click", e => { const v = $("video", e.currentTarget), s = $("span", e.currentTarget); v.paused ? (v.play(), s.textContent = "Pause") : (v.pause(), s.textContent = "Play"); });
