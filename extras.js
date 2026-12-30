// ===== your photos and notes: edit these =====
// put photos/1.jpg, photos/2.jpg ... in the photos folder; missing ones stay hidden
const PHOTOS = ["The day I knew.", "My favorite smile.", "Us, being silly.", "More of this, please."];
const OPEN_WHEN = [
  ["you miss me", "I'm probably missing you too. Message me, even if it's just one heart."],
  ["you had a bad day", "You don't have to be okay right away. Tell me about it, or just rest. I'm on your side."],
  ["you can't sleep", "Close your eyes and think of our next date. You can plan the food."]
];
(() => {
  const q = s => document.querySelector(s);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const make = (tag, cls, text) => Object.assign(document.createElement(tag), {className: cls || "", textContent: text || ""});

  const album = make("div", "album");
  PHOTOS.forEach((text, i) => {
    const fig = make("figure", "shot"), img = new Image();
    fig.hidden = true;
    img.onload = () => fig.hidden = false;
    img.alt = text; img.src = `photos/${i + 1}.jpg`;
    fig.append(img, make("figcaption", "", text));
    album.append(fig);
  });
  q("#line").after(album);

  const sec = make("section"); sec.id = "openwhen";
  const note = make("p", "owNote"); note.setAttribute("aria-live", "polite");
  sec.append(make("h2", "", "Open when…"), make("p", "", "Come back to these any time."));
  OPEN_WHEN.forEach(([when, text]) => {
    const b = make("button", "btn", "…" + when);
    b.onclick = () => { note.textContent = text; note.classList.remove("show"); void note.offsetWidth; note.classList.add("show"); };
    sec.append(b);
  });
  sec.append(note);
  q("#well").before(sec);
  const link = make("a", "", "Open when"); link.href = "#openwhen";
  q('nav a[href="#well"]').before(link);

  // envelope: flap, then letter, then left flowers, then right
  q("#envelope").addEventListener("click", () => {
    if (!window.GARDEN || !q("#envelope").classList.contains("open")) return;
    GARDEN.beds.forEach(b => { if (b.el.classList?.contains("side")) b.age = b.el.classList.contains("left") ? -1 : -1.7; });
  });

  // hearts burst from buttons
  addEventListener("click", e => {
    const t = e.target.closest("button, .btn");
    if (!t || calm) return;
    const r = t.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
      const h = make("span", "heart", "♡");
      h.style.cssText = `left:${r.left + r.width * (i + .5) / 5}px;top:${r.top + (i % 2) * 10}px;animation-delay:${i * .05}s`;
      document.body.append(h);
      setTimeout(() => h.remove(), 1500);
    }
  });

  q("#home .btn").after(make("small", "hintline", "Psst: tap the animals to collect keepsakes ♡"));
  document.addEventListener("garden-ready", () => setTimeout(() => {
    const tally = q("#tally");
    if (!tally) return;
    let last = tally.textContent;
    new MutationObserver(() => {
      if (tally.textContent === last) return;
      last = tally.textContent;
      tally.classList.remove("pulse"); void tally.offsetWidth; tally.classList.add("pulse");
    }).observe(tally, {childList: true});
  }));

  // midnight moment (add ?midnight to the address to preview it)
  const start = new Date(2027, 0, 1), end = new Date(2027, 0, 2);
  const preview = location.search.includes("midnight");
  let shown = false;
  const check = () => {
    const now = new Date();
    if (shown || !(preview || (now >= start && now < end))) return;
    shown = true;
    window.GARDEN?.beds.forEach(b => b.age = 0);
    const box = make("div", "midnight"); box.setAttribute("role", "status");
    const close = make("button", "btn", "Keep it close");
    close.onclick = () => box.remove();
    box.append(make("h2", "", "Happy New Year, my love"), make("p", "", "It's 2027, and the first thing I want to choose this year is you."), close);
    document.body.append(box);
  };
  setTimeout(check, 4000);
  setInterval(check, 1000);
})();

// ===== animated well: ripples, sparkles and a splash =====
(() => {
  const well = document.querySelector(".well");
  const bit = (cls, css) => {
    const s = document.createElement("span");
    s.className = cls; s.style.cssText = css || ""; s.setAttribute("aria-hidden", "true");
    well.append(s);
    return s;
  };
  bit("water");
  for (let i = 0; i < 5; i++) bit("spark", `left:${18 + i * 28}px;animation-delay:${i * .7}s`);
  // capture phase: read the wish before the other handler clears the box
  document.querySelector("#drop").addEventListener("click", () => {
    if (!document.querySelector("#wish").value.trim()) return;
    const extra = [0, 1, 2].map(i => bit("ripple", `animation-delay:${.6 + i * .25}s`));
    for (let i = -3; i <= 3; i++) extra.push(bit("splash", `--x:${i * 16}px;animation-delay:.6s`));
    setTimeout(() => { extra.forEach(e => e.remove()); document.querySelector(".coin").classList.remove("fall"); }, 2200);
  }, true);
})();
