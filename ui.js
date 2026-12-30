(() => {
  const done = () => document.querySelector("#loader")?.classList.add("gone");
  document.addEventListener("garden-ready", done);
  setTimeout(done, 3500);
  const q = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const nav = q("nav"), menu = q("#menu");
  const setMenu = open => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); };
  menu.onclick = () => setMenu(!nav.classList.contains("open"));
  nav.onclick = e => { if (e.target.closest("a")) setMenu(false); };
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  const scroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    q("#progressbar").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    if (!calm && scrollY < innerHeight) q("h1").style.translate = `0 ${scrollY * .12}px`;
  };
  addEventListener("scroll", scroll, {passive:true}); scroll();

  if (!calm && window.IntersectionObserver) {
    const seen = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add("in"); seen.unobserve(x.target); }
    }), {threshold:.15});
    all("h2, section > p, .thing, .card, .list, blockquote, .env-wrap").forEach(el => { el.classList.add("rise"); seen.observe(el); });
  }

  q("#envelope").addEventListener("click", () => {
    if (q("#paper").classList.contains("open"))
      setTimeout(() => q("#paper").scrollIntoView({behavior: calm ? "auto" : "smooth", block:"start"}), 500);
  });

})();

// countdown to 2027, then a day counter (uses the viewer's local time)
(() => {
  const el = document.querySelector("#countdown"), start = new Date(2027, 0, 1);
  const tick = () => {
    const left = start - Date.now();
    if (left <= 0) {
      const day = Math.floor(-left / 864e5) + 1;
      el.innerHTML = day <= 365 ? `<span><b>${day}</b>day of 365 with you</span>` : "<span><b>♡</b>a whole year of us</span>";
      return;
    }
    const s = Math.floor(left / 1000);
    el.innerHTML = [[s / 86400, "days"], [s / 3600 % 24, "hours"], [s / 60 % 60, "mins"], [s % 60, "secs"]]
      .map(([n, l]) => `<span><b>${String(Math.floor(n)).padStart(2, "0")}</b>${l}</span>`).join("");
  };
  tick(); setInterval(tick, 1000);
})();
// a small heart rises where you tap
addEventListener("click", e => {
  if (!e.clientY || matchMedia("(prefers-reduced-motion: reduce)").matches || e.target.closest("a,button,input,label,dialog,[role=button]")) return;
  const h = Object.assign(document.createElement("span"), {className:"heart", textContent:"♡"});
  h.style.cssText = `left:${e.clientX}px;top:${e.clientY}px`;
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 1200);
});
