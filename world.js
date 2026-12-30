// ===== PERSONALIZE =====
const FLOWER_NOTES = ["You are my favorite hello.", "I'd pick you in every garden.", "You make me bloom.", "Still falling for you.", "My heart knows your name.", "You're the calm and the spark."];
const BOTTLES = ["I replay your laugh when I miss you.", "Thank you for staying.", "You never have to be perfect with me.", "Next date: you choose, I'll bring snacks.", "I'm proud of you. Truly."];
const TIMELINE = [["Add the date","The day we met","Where everything began."],["Add the date","Our first date","Nervous, happy, hopeful."],["Add the date","When I knew","It was you."],["2027-01-01","Our new year","The next chapter, together."]];
const WISH_REPLIES = ["The well whispers: I'm already wishing the same thing.", "Wish kept. I'll help make it come true.", "Surprise: this one earns you a date of your choice."];
const LAST_LETTER = "My love,\n\nYou found your way here, one little heart at a time. That is how I found my way to you too.\n\nWhatever 2027 brings, there will always be a place beside me for you.\n\nForever your favorite ♡";
const NEEDED = 7; // hearts that unlock the secret garden

(() => {
  const q = s => document.querySelector(s);
  const store = {get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { toast("This browser couldn't save that."); } }};
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let timer;
  function toast(text) { const t = q("#toast"); t.textContent = text; clearTimeout(timer); timer = setTimeout(() => t.textContent = "", 3000); }
  const note = q("#note");
  const open = text => { note.querySelector("p").textContent = text; note.showModal(); };
  note.querySelector("button").onclick = () => note.close();
  const travel = go => {
    if (calm) return go();
    q("#veil").classList.add("on");
    setTimeout(() => { go(); q("#veil").classList.remove("on"); }, 450);
  };
  const jump = id => travel(() => q(id).scrollIntoView({behavior:"instant"}));
  q("nav").addEventListener("click", e => { const a = e.target.closest("a"); if (a) { e.preventDefault(); jump(a.hash); } });

  // ----- sound: generated in the browser, off until tapped -----
  let audio, playing = false, beat = 0, mode = "day";
  function tone(f, len, vol, type = "sine", delay = 0) {
    const o = audio.createOscillator(), g = audio.createGain(), at = audio.currentTime + delay;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(vol, at + .02); g.gain.exponentialRampToValueAtTime(.0001, at + len);
    o.connect(g).connect(audio.destination); o.start(at); o.stop(at + len);
  }
  const chime = () => { if (playing) [880, 1109, 1319].forEach((f, i) => tone(f, .7, .05, "sine", i * .08)); };
  setInterval(() => {
    if (!playing || document.hidden) return;
    const chord = [[262,330,392,523],[220,262,330,440],[175,220,262,349],[196,247,294,392]][Math.floor(beat / 8) % 4];
    tone(chord[beat % 4], 2.4, .045, "triangle");
    if (beat % 8 === 0) tone(chord[0] / 2, 4.5, .05);
    if (beat % 9 === 4) [0, 1, 2].forEach(i => mode === "night" ? tone(4200, .05, .012, "square", i * .09) : tone(2100 + Math.random() * 900, .12, .018, "sine", i * .14));
    beat++;
  }, 600);

  // ----- hearts, bottles, secret garden -----
  let hearts = store.get("hearts2027", []);
  const places = ["home","letter","memories","timeline","reasons","bucket","promise","well","surprise"];
  const tally = document.createElement("span");
  tally.id = "hearts";
  q("#menu").before(tally);
  function update() {
    tally.textContent = `♥ ${hearts.length}/${places.length}`;
    const ready = hearts.length >= NEEDED, inside = ready && store.get("open2027", false);
    q("#gate").textContent = inside ? "Welcome to the place I saved for you." : ready ? "You found enough hearts. The gate is ready." : `Find ${NEEDED - hearts.length} more hidden hearts to open the gate.`;
    q("#enter").hidden = !ready || inside;
    q("#final").hidden = !inside;
    q("#secret").classList.toggle("unlocked", inside);
  }
  const hidden = (id, cls, label, side, top) => {
    const b = document.createElement("button");
    b.className = cls; b.setAttribute("aria-label", label);
    b.style.cssText = `${side}:${8 + Math.random() * 16}%;top:${top}px`;
    q(`#${id} .meadow`).appendChild(b);
    return b;
  };
  places.forEach((id, i) => {
    if (hearts.includes(id)) return;
    const b = hidden(id, "find", "Collect hidden heart", i % 2 ? "left" : "right", 4 + i % 3 * 18);
    b.textContent = "♥";
    b.onclick = () => { hearts.push(id); store.set("hearts2027", hearts); b.remove(); chime(); toast(`Heart found: ${hearts.length} of ${places.length}`); update(); };
  });
  ["letter","timeline","bucket","well","surprise"].forEach((id, i) => {
    const b = hidden(id, "bottle", "Open the glass bottle", places.indexOf(id) % 2 ? "right" : "left", 24);
    b.onclick = () => { chime(); open(BOTTLES[i]); };
  });
  q("#enter").onclick = () => travel(() => { store.set("open2027", true); update(); chime(); q("#secret").scrollIntoView({behavior:"instant"}); });
  q("#final").onclick = () => { chime(); open(LAST_LETTER); };
  update();

  // ----- timeline -----
  const saved = store.get("timeline2027", {});
  TIMELINE.forEach(([date, title, text], i) => {
    const li = document.createElement("li"), mine = saved[i] || {};
    li.innerHTML = `<input class="when" aria-label="Date"><h3></h3><p></p>`;
    const when = li.querySelector("input");
    when.value = mine.date || date;
    when.onchange = () => { mine.date = when.value; saved[i] = mine; store.set("timeline2027", saved); };
    li.querySelector("h3").textContent = title;
    li.querySelector("p").textContent = text;
    q("#line").appendChild(li);
  });

  // drop any photos saved by the earlier version
  Object.values(saved).forEach(v => delete v.photo);
  if (Object.keys(saved).length) store.set("timeline2027", saved);

  // ----- a thousand little things -----
  const seen = new Set();
  q("#things").addEventListener("click", e => {
    const btn = e.target.closest(".thing");
    if (!btn || note.open) return;
    const [, , title, lines] = THINGS[btn.dataset.i];
    const line = lines[btn.turn = (btn.turn ?? -1) + 1] ?? lines[btn.turn = 0];
    for (let k = 0; k < (calm ? 0 : 12); k++) {
      const spark = document.createElement("i");
      spark.className = "spark";
      spark.style.cssText = `--x:${Math.cos(k * .52) * 70}px;--y:${Math.sin(k * .52) * 70}px`;
      btn.appendChild(spark);
      setTimeout(() => spark.remove(), 900);
    }
    seen.add(btn.dataset.i);
    q("#found").textContent = `${seen.size} of ${THINGS.length} little things discovered`;
    chime();
    setTimeout(() => { if (!note.open) open(`${title}\n\n${line}`); }, calm ? 0 : 650);
  });

  // ----- wishing well -----
  let wishes = store.get("wishes2027", []);
  q("#drop").onclick = () => {
    const w = q("#wish").value.trim();
    if (!w) return toast("Write your wish first.");
    wishes.push(w); store.set("wishes2027", wishes);
    q("#wish").value = "";
    const coin = q(".coin");
    coin.classList.remove("fall"); void coin.offsetWidth; coin.classList.add("fall");
    setTimeout(() => { q("#answer").textContent = WISH_REPLIES[(wishes.length - 1) % WISH_REPLIES.length]; chime(); }, calm ? 0 : 900);
  };

  // ----- time of day and sound buttons -----
  const button = (text, label) => {
    const b = document.createElement("button");
    b.className = "tool"; b.textContent = text; b.setAttribute("aria-label", label);
    q("#menu").before(b);
    return b;
  };
  const time = button("☀", "Change time of day"), sound = button("♪", "Turn music and sounds on");
  sound.onclick = () => {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    playing = !playing; audio.resume();
    sound.classList.toggle("on", playing);
    sound.setAttribute("aria-label", playing ? "Turn sound off" : "Turn music and sounds on");
    toast(playing ? "Garden music on" : "Sound off");
    chime();
  };
  const setMode = m => {
    mode = m;
    document.documentElement.classList.toggle("dusk", m === "dusk");
    document.documentElement.classList.toggle("night", m === "night");
    time.textContent = {day:"☀", dusk:"◒", night:"☾"}[m];
  };
  const hour = new Date().getHours();
  setMode(hour >= 19 || hour < 6 ? "night" : hour >= 17 ? "dusk" : "day");
  time.onclick = () => travel(() => { setMode({day:"dusk", dusk:"night", night:"day"}[mode]); toast(`It's ${mode} in our garden`); });

  // ----- 3D scenery, lighting, fireflies, tappable flowers -----
  const build = () => {
    const {T, scene, camera, beds, hemi, sun, add, mat} = GARDEN;
    const ball = new T.SphereGeometry(1, 14, 10), pole = new T.CylinderGeometry(1, 1, 1, 8);
    const wood = mat(0x8a6644), leaves = mat(0x6f8c52), water = mat(0x8fc3cc, null, .15), white = mat(0xf7f1e3, null, .15), roof = mat(0xc8a96a);
    const put = (g, geo, m, p, s) => add(g, geo, m, ...p).scale.set(...s);
    let gazebo;
    beds.filter(b => b.plants).forEach(b => {
      const el = b.el, id = el.parentNode.id, half = 2 * el.clientWidth / el.clientHeight;
      if (["memories","bucket","promise"].includes(id)) {
        el.dataset.scenery = 1;
        put(b.g, ball, water, [-half * .64, -1.9, .7], [.9, .22, .3]);
        put(b.g, pole, wood, [half * .7, -1.1, -.9], [.13, 2, .13]);
        [[0, .3, .8], [-.55, -.1, .55], [.55, 0, .6]].forEach(([x, y, r]) => put(b.g, ball, leaves, [half * .7 + x, y, -.9], [r, r, r * .7]));
      }
      if (id === "secret") {
        gazebo = new T.Group();
        put(gazebo, pole, white, [0, -1.9, 0], [1.7, .2, .8]);
        [[-1.4, .4], [-.7, -.6], [.7, -.6], [1.4, .4]].forEach(([x, z]) => put(gazebo, pole, white, [x, -.55, z], [.08, 2.5, .08]));
        add(gazebo, new T.ConeGeometry(1.95, 1.1, 8), roof, 0, 1.2, 0);
        put(gazebo, ball, roof, [0, 1.85, 0], [.14, .14, .14]);
        gazebo.position.z = .5;
        b.g.add(gazebo);
      }
    });
    const pts = new Float32Array(120).map((_, i) => (Math.random() - .5) * [9, 8, 2][i % 3]);
    const geo = new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(pts, 3));
    const flies = new T.Points(geo, new T.PointsMaterial({color:0xf6ff8a, size:.09, transparent:true, depthWrite:false, blending:T.AdditiveBlending}));
    scene.add(flies);
    const LOOK = {day:[0xfffaf0, .58, 0xffe8bd, .62], dusk:[0xffd2b0, .52, 0xff9a55, .75], night:[0xd5dcf5, .6, 0xfff0d0, .48]};
    const c = new T.Color();
    (function glow(ms) {
      const [sky, a, ray, b] = LOOK[mode];
      hemi.color.lerp(c.set(sky), .04); sun.color.lerp(c.set(ray), .04);
      hemi.intensity += (a - hemi.intensity) * .04; sun.intensity += (b - sun.intensity) * .04;
      if (gazebo) gazebo.visible = q("#secret").classList.contains("unlocked");
      flies.visible = mode !== "day" && !calm;
      const t = ms / 1000 || 0;
      for (let i = 0; flies.visible && i < 40; i++) {
        pts[i * 3] += Math.sin(t * .7 + i * 9) * .006; pts[i * 3 + 1] += Math.cos(t * .5 + i * 5) * .005;
      }
      geo.attributes.position.needsUpdate = true;
      flies.material.opacity = .65 + Math.sin(t * 3) * .3;
      requestAnimationFrame(glow);
    })();
    const ray = new T.Raycaster(), at = new T.Vector2();
    let n = 0;
    addEventListener("click", e => {
      if (e.target.closest("a,button,input,label,dialog,nav,#bar,figure,#paper")) return;
      at.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / q("#garden").clientHeight) * 2 + 1);
      ray.setFromCamera(at, camera);
      const flowers = beds.filter(b => b.g.visible).flatMap(b => b.flowers);
      if (ray.intersectObjects(flowers, true).length) { toast(FLOWER_NOTES[n++ % FLOWER_NOTES.length]); chime(); }
    });
  };
  // the garden may already be grown by the time this file runs
  if (window.GARDEN) build(); else document.addEventListener("garden-ready", build);
})();
