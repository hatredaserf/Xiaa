// ===== PERSONALIZE HERE =====
const LETTER = `My love,

Thank you for being in my life, and for the quiet, steady way you make it better just by being here. It’s easy to love someone in the big moments, the celebrations, and the milestones—but what means the most to me is everything in between. I notice the little things: the way you check in on me when you know I’ve had a long day, how you actually remember the small details and passing thoughts I mention, and how even the most ordinary, unremarkable day feels lighter and warmer simply because you’re a part of it.

As we look ahead to another year together, I find myself feeling more grateful than ever. Watching you chase your goals inspires me, and I want you to know how deeply I believe in you. I want to cheer for your dreams just as loudly as you believe in mine—to celebrate every win, no matter how small, and to stand right beside you through all the late nights, hard work, and quiet persistence it takes to bring them to life.

I know that not every day ahead will be easy. Life has its heavy seasons, and there will be moments that test our patience and our strength. Still, through it all—on the bright, effortless days and on the difficult, messy ones alike—I choose you. I choose to listen, to learn, to be patient with you, and to keep growing alongside you, year after year.

Thank you for being my safe place, my favorite part of the day, and the person I want to share it all with.

Yours, always Z`;
// "A Thousand Little Things": each object cycles through its own messages
const THINGS = [
  ["s","A sunflower","Something I admire about you",["The way you keep turning toward hope.","How hard you work for what you care about."]],
  ["p","A penguin","A reminder that you're special",["Of everyone in the world, you're my pebble-worthy one.","There is only one you, and I noticed."]],
  ["r","A white rose","Something I appreciate about you",["Your honesty, even when it's hard.","The gentle way you care for people."]],
  ["c","A capybara","Take it slow with me",["No rush. Let's enjoy this ordinary, lovely day.","Rest is allowed. I'll rest beside you."]],
  ["b","A glowing butterfly","A wish for our future",["May we keep finding new places to laugh.","May we grow, and keep choosing each other."]],
  ["d","A puppy","How happy you make me",["If I had a tail, you'd know the moment you walked in.","You're still the best part of my day."]],
  ["l","A white lily","A quiet promise",["I'll be gentle with your heart.","When you need calm, I'll be there."]]
];
// Add as many as you like, up to all 365
const REASONS = ["Your smile changes my whole day.","You listen with your heart.","You make ordinary moments special.","You believe in me.","Your laugh is my favorite sound.","You're kind even when no one sees.","You feel like home.","You work hard for your dreams.","You remember the little things.","You're patient with me.","I can be myself with you.","You make me want to be better.","Your hugs quiet my worries.","You're honest with me.","You share your food (sometimes).","You stay through hard days.","The way your eyes light up.","You care so deeply.","We can enjoy silence together.","You're my best friend.","You make the future exciting.","You forgive and try again.","You're beautifully yourself.","You chose me too."];
const BUCKET = ["More dates together","Movie nights","Try new food","Explore new places","Travel somewhere together","Take more pictures","Make unforgettable memories","Support each other's goals"];

// The three friends who travel through your story. Rename them if you like.
const FRIENDS = {p:"Pip", c:"Mochi", d:"Biscuit"};
// section id: [chapter title, narration, keepsake she collects there]
const STORY = {
  home:["Prologue · Three little friends","Pip, Mochi and Biscuit are here to walk our story with you. Tap one in each chapter to collect a keepsake.","A first hello"],
  letter:["Chapter one · The delivery","Pip waddled a very long way to bring you this letter.","The wax seal"],
  memories:["Chapter two · Little things","Biscuit sniffed out all the little things that remind me of you.","A little thing"],
  reasons:["Chapter three · The reasons","Mochi has been holding on to my heart for you.","A piece of my heart"],
  bucket:["Chapter four · The adventure","Bags packed. All three are coming wherever we go.","A ticket for two"],
  promise:["Chapter five · The promise","Everyone leaned in close to hear this one.","A promise kept"],
  surprise:["Finale · Together","They walked all this way to celebrate with you.","A new year"]
};
const SECRET = "You found every keepsake. The last one is me: yours, all year long.";

// ===== PAGE =====
const $ = s => document.querySelector(s);
$("#letterText").textContent = LETTER;
$("#envelope").onclick = e => {
  const open = e.currentTarget.classList.toggle("open");
  $("#paper").classList.toggle("open", open);
  e.currentTarget.setAttribute("aria-expanded", open);
  e.currentTarget.querySelector(".hint").textContent = open ? "Tap to close" : "Tap to open";
};
THINGS.forEach(([kind, name], i) => {
  const b = document.createElement("button");
  b.className = "thing"; b.dataset.kind = kind; b.dataset.i = i;
  b.innerHTML = "<span class='stage'></span><span></span>";
  b.lastChild.textContent = name;
  $("#things").appendChild(b);
});
let next = 0;
for (let i = 0; i < 12; i++) {
  const d = document.createElement("div");
  d.className = "card";
  d.innerHTML = `<button>Open me ♡</button><i class="fl" data-f="${"rls"[i % 3]}"></i>`;
  const b = d.firstChild;
  b.onclick = () => {
    b.classList.add("flip");
    setTimeout(() => {
      b.textContent = REASONS[next++ % REASONS.length];
      $("#opened").textContent = `${Math.min(next, REASONS.length)} of ${REASONS.length} reasons discovered`;
      b.classList.add("on");
      b.classList.remove("flip");
    }, 350);
  };
  $("#cards").appendChild(d);
}
let done = [];
try { done = JSON.parse(localStorage.getItem("bucket2027")) || []; } catch {}
const count = () => {
  $("#progress").textContent = `${done.length} of ${BUCKET.length} memories made`;
  $(".meter i").style.width = `${100 * done.length / BUCKET.length}%`;
};
const addItem = t => {
  const li = document.createElement("li");
  li.innerHTML = `<label><input type="checkbox"><span></span></label>`;
  li.querySelector("span").textContent = t;
  const box = li.querySelector("input");
  box.checked = done.includes(t);
  box.onchange = () => {
    done = box.checked ? [...done, t] : done.filter(x => x !== t);
    try { localStorage.setItem("bucket2027", JSON.stringify(done)); } catch {}
    count();
  };
  $("#todo").appendChild(li);
};
let mine = [];
try { mine = JSON.parse(localStorage.getItem("mine2027")) || []; } catch {}
BUCKET.push(...mine);
BUCKET.forEach(addItem);
count();
const submit = () => {
  const t = $("#newitem").value.trim();
  if (!t || BUCKET.includes(t)) return;
  BUCKET.push(t); mine.push(t); addItem(t); count();
  try { localStorage.setItem("mine2027", JSON.stringify(mine)); } catch {}
  $("#newitem").value = "";
};
$("#additem").onclick = submit;
$("#newitem").onkeydown = e => { if (e.key === "Enter") submit(); };

// ===== 3D GARDEN =====
(async function () {
  if (!window.THREE || !THREE.GLTFLoader || !window.FLOWERS) throw 0;
  const low = (navigator.deviceMemory || 8) <= 4 || (navigator.hardwareConcurrency || 8) <= 4;
  const T = THREE, mobile = innerWidth < 700, canvas = $("#garden");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let renderer;
  try { renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:!low}); } catch (e) { throw e; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, low ? 1 : mobile ? 1.5 : 2));
  renderer.shadowMap.enabled = !mobile && !low;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(40, 1, .1, 100);
  const hemi = new T.HemisphereLight(0xfffaf0, 0xb7ab8c, .58);
  scene.add(hemi);
  const sun = new T.DirectionalLight(0xffe8bd, .62);
  sun.position.set(-4, 6, 8);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, {left:-9, right:9, top:7, bottom:-7});
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -.002;
  scene.add(sun);

  // vein texture painted on a canvas
  function veins(line) {
    const c = document.createElement("canvas"); c.width = c.height = 256;
    const g = c.getContext("2d");
    const shade = g.createLinearGradient(0, 256, 0, 0);
    shade.addColorStop(0, "#d9ddb8"); shade.addColorStop(.55, "#fbf8ee"); shade.addColorStop(1, "#fff");
    g.fillStyle = shade; g.fillRect(0, 0, 256, 256);
    g.strokeStyle = line;
    for (let i = -7; i <= 7; i++) {
      g.beginPath(); g.moveTo(128, 256);
      g.quadraticCurveTo(128 + i * 24, 140, 128 + i * 8, 0); g.stroke();
    }
    return new T.CanvasTexture(c);
  }
  const soft = veins("rgba(150,140,100,.16)"), bold = veins("rgba(130,80,0,.3)");
  const mat = (color, map, glow = 0) => new T.MeshStandardMaterial({color, ...(map && {map}), roughness:.7, side:T.DoubleSide, emissive:color, emissiveIntensity:glow});
  // rose petals: shaded at the base with a bright rim, so each layer reads
  const rc = document.createElement("canvas"); rc.width = rc.height = 256;
  const rg = rc.getContext("2d"), fade = rg.createLinearGradient(0, 256, 0, 0);
  [[0, "#c3c2a2"], [.5, "#e6e2cf"], [.85, "#f4f0e4"], [.93, "#ffffff"], [1, "#c9c2ac"]].forEach(c => fade.addColorStop(...c));
  rg.fillStyle = fade; rg.fillRect(0, 0, 256, 256);
  rg.strokeStyle = "rgba(120,110,80,.55)"; rg.lineWidth = 7; rg.strokeRect(0, -8, 256, 280);
  const M = {
    rose: mat(0xfbf7ee, new T.CanvasTexture(rc), .02), lily: mat(0xfaf8f0, soft, .06),
    gold: mat(0xffc31f, bold, .12), gold2: mat(0xf5a70c, bold, .08),
    leaf: mat(0x66804a, bold), stem: mat(0x667a45), brown: mat(0x4a2a12),
    seed: mat(0x7a4a1c), anther: mat(0xd9821e)
  };

  // a petal grows along +y; cup lifts the edges, curl bends the tip
  function petal(len, wid, cup, curl, pointed) {
    const g = new T.PlaneGeometry(1, 1, 8, 10), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i), v = p.getY(i) + .5;
      const w = pointed ? Math.pow(Math.sin(Math.PI * (v * .96 + .02)), .85) : Math.sqrt(Math.sin(Math.PI * (v * .84 + .03)));
      p.setXYZ(i, u * w * wid, v * len, cup * wid * 4 * u * u * w + curl * len * v * v * v + Math.sin(u * 14) * .012 * v);
    }
    g.computeVertexNormals();
    return g;
  }
  function add(parent, geo, material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geo, material);
    m.position.set(x, y, z);
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  function ring(parent, geo, material, angle, tilt, radius = 0, z = 0) {
    const pivot = new T.Group();
    pivot.rotation.z = angle;
    add(pivot, geo, material, 0, radius, z).rotation.x = tilt;
    parent.add(pivot);
  }
  const ball = new T.SphereGeometry(1, 10, 8);
  const tube = (points, r) => new T.TubeGeometry(new T.CatmullRomCurve3(points.map(a => new T.Vector3(...a))), 16, r, 6);

  // load the GLB models and give each a closed-bud shape to bloom from
  const BUD = {};
  const budMat = (n, key) => {
    if (n === "white") n = key === "r" ? "rose" : "lily";
    return BUD[n] || (BUD[n] = Object.assign(M[n].clone(), {morphTargets:true}));
  };
  const load = key => new Promise((ok, fail) => {
    const bytes = Uint8Array.from(atob(FLOWERS[key]), c => c.charCodeAt(0));
    new T.GLTFLoader().parse(bytes.buffer, "", gltf => {
      const head = new T.Group(), meshes = [];
      gltf.scene.traverse(o => { if (o.isMesh && !/stalk|foliage/.test(o.material.name)) meshes.push(o); });
      meshes.forEach(o => {
        const p = o.geometry.attributes.position, bud = p.clone();
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i), y = p.getY(i);
          bud.setXYZ(i, x * .3, y * .3, p.getZ(i) * .7 + Math.hypot(x, y) * .8);
        }
        o.geometry.morphAttributes.position = [bud];
        const mesh = new T.Mesh(o.geometry, budMat(o.material.name, key));
        mesh.castShadow = true;
        head.add(mesh);
      });
      ok(head);
    }, fail);
  });
  const [r, l, s] = await Promise.all(["r", "l", "s"].map(load));
  const MAKE = {r, l, s};
  const leafGeo = petal(1.3, .6, .25, .2, true);
  const SPOTS = [[0,.35,.5],[-1.3,-.1,0],[1.3,0,0],[-.7,1.3,-.5],[.8,1.3,-.4],[-.6,-.95,.2],[.7,-.95,.1]];

  // ===== garden beds =====
  document.querySelectorAll("header, section").forEach(el => el.appendChild(document.createElement("div")).className = "meadow");
  const blade = petal(1, .09, .5, .3, true), bit = new T.SphereGeometry(1, 6, 4);
  const stalk = new T.CylinderGeometry(.025, .04, 1, 5).translate(0, .5, 0);
  const grassMat = mat(0x72894f), breath = mat(0xfffdf6, null, .25), blush = mat(0xe7b7ae, null, .12), lav = mat(0xa89ac0, null, .1);
  const rand = (a, b) => a + Math.random() * (b - a);
  function scatter(parent, geo, material, n, place) {
    const mesh = new T.InstancedMesh(geo, material, n), o = new T.Object3D();
    for (let i = 0; i < n; i++) { o.rotation.set(0, 0, 0); place(o, i); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); }
    mesh.frustumCulled = false;
    parent.add(mesh);
  }
  function meadow(el) {
    const g = new T.Group(), flowers = [], plants = [];
    const wide = Math.min(30, 4 * el.clientWidth / el.clientHeight + 2);
    scatter(g, blade, grassMat, Math.round(wide * (low ? 14 : 28)), o => {
      o.position.set(rand(-wide / 2, wide / 2), -2.1, rand(-1, .5));
      o.rotation.z = rand(-.5, .5); o.scale.set(1, rand(.4, 1.4), 1);
    });
    // small accent blooms stay behind and below the three main flowers
    [breath, blush, lav].forEach(m => scatter(g, bit, m, Math.round(wide * (low ? 5 : 11)), o => {
      o.position.set(rand(-wide / 2, wide / 2), rand(-1.9, -.4), rand(-1.2, -.3));
      o.scale.setScalar(rand(.025, .065));
    }));
    const count = Math.ceil(wide / (low ? 1.3 : .95));
    for (let i = 0; i < count; i++) {
      const k = "slr"[i % 3], front = i % 2, plant = new T.Group(), f = MAKE[k].clone();
      const x = (i - (count - 1) / 2) * (wide / count) + rand(-.2, .2);
      const h = k === "s" ? rand(2.3, 2.9) : front ? rand(1.2, 1.8) : rand(1.9, 2.5);
      plant.position.set(x, -2.1, front ? .3 : -.6);
      const stem = new T.Mesh(stalk, M.stem); stem.scale.y = h; plant.add(stem);
      [-1, 1].forEach(side => ring(plant, leafGeo, M.leaf, -side * rand(.8, 1.2), -.1, h * rand(.15, .35), -.1));
      plant.children.slice(1).forEach(c => c.scale.setScalar(.55));
      f.position.y = h;
      f.userData = {base: (front ? .68 : .56) * (k === "r" ? 1.05 : 1), delay: Math.abs(x) * .12, phase: rand(0, 6)};
      plant.add(f); g.add(plant); flowers.push(f); plants.push(plant);
    }
    scene.add(g);
    return {el, g, flowers, plants, age: 0};
  }

  const beds = [...document.querySelectorAll(".fl")].map((el, n) => {
    const g = new T.Group(), kinds = el.dataset.f, single = kinds.length === 1, flowers = [];
    [...kinds].forEach((k, i) => {
      const [x, y, z] = single ? [0, 0, 0] : SPOTS[i];
      const f = MAKE[k].clone();
      f.position.set(x, y, z);
      f.userData = {rx: -y * .15 - .15, ry: x * .22, phase: n + i * 1.7};
      f.scale.setScalar(k === "r" ? 1 : .92);
      g.add(f); flowers.push(f);
      if (!single) add(g, tube([[x, y, z - .15], [x * .45, y * .4 - 1, z - .7], [x * -.1, -2.3, -.8]], .05), M.stem);
    });
    const leaves = single ? 3 : 10;
    for (let i = 0; i < leaves; i++) {
      const a = i / leaves * Math.PI * 2 + .5;
      ring(g, leafGeo, M.leaf, a, -.1, single ? .35 : .8, single ? -.4 : -1);
    }
    scene.add(g);
    return {el, g, flowers, age: 0, span: single ? 2.1 : 4.6};
  });

  // golden pollen
  const dot = document.createElement("canvas"); dot.width = dot.height = 32;
  const d = dot.getContext("2d"), grad = d.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, "#fff7c8"); grad.addColorStop(.4, "rgba(232,180,70,.8)"); grad.addColorStop(1, "rgba(232,180,70,0)");
  d.fillStyle = grad; d.fillRect(0, 0, 32, 32);
  const pos = new Float32Array((mobile ? 24 : 80) * 3).map((_, i) => (Math.random() - .5) * [15, 9, 3][i % 3]);
  const pg = new T.BufferGeometry().setAttribute("position", new T.BufferAttribute(pos, 3));
  const pollen = new T.Points(pg, new T.PointsMaterial({map:new T.CanvasTexture(dot), size:.12, transparent:true, depthWrite:false}));
  scene.add(pollen);

  document.querySelectorAll(".meadow").forEach(el => beds.push(meadow(el)));

  // butterflies
  const wing = petal(.34, .3, .1, 0);
  const flyers = Array.from({length: low ? 2 : 4}, (_, i) => {
    const b = new T.Group(), color = i % 2 ? M.gold : blush;
    const wings = [-1, 1].map(side => {
      const hinge = new T.Group();
      add(hinge, wing, color).rotation.z = -side * 1.1;
      add(hinge, wing, color).rotation.z = -side * 2.2;
      hinge.children[1].scale.setScalar(.7);
      b.add(hinge);
      return hinge;
    });
    b.scale.setScalar(.6);
    scene.add(b);
    return {b, wings, i};
  });

  // ===== animal friends =====
  const orb = new T.SphereGeometry(1, low ? 14 : 22, low ? 10 : 16);
  const fc = document.createElement("canvas"); fc.width = fc.height = 256;
  const fg = fc.getContext("2d"); fg.fillStyle = "#fff"; fg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3000; i++) {
    const x = Math.random() * 256, y = Math.random() * 256;
    fg.strokeStyle = i % 3 ? "rgba(60,40,20,.14)" : "rgba(255,255,255,.7)";
    fg.beginPath(); fg.moveTo(x, y); fg.lineTo(x + Math.random() * 3 - 1.5, y + 7); fg.stroke();
  }
  const fur = new T.CanvasTexture(fc), cache = {};
  const coat = c => cache[c] || (cache[c] = mat(c, fur));
  const part = (g, c, p, s, rz = 0) => { const m = add(g, orb, coat(c), ...p); m.scale.set(...s); m.rotation.z = rz; return m; };
  const eyes = (g, x, y, z, r) => [-x, x].forEach(px => {
    part(g, 0x15100d, [px, y, z], [r, r * 1.15, r * .6]);
    add(g, orb, breath, px + r * .3, y + r * .4, z + r * .65).scale.setScalar(r * .28);
  });
  const limb = (g, x, y, z) => { const p = new T.Group(); p.position.set(x, y, z); g.add(p); return p; };
  // jointed rigs: every leg, wing, head and tail turns on its own pivot
  const leg = (g, x, z, c, paw, wide) => {
    const p = limb(g, x, -.55, z);
    part(p, c, [0, -.2, 0], [wide, .32, wide]);
    part(p, paw, [0, -.45, .07], [wide * 1.15, .1, wide * 1.45]);
    return p;
  };
  const PETS = {
    p() {
      const g = new T.Group(), k = 0x28303a, w = 0xfbf8f0, o = 0xf0982c, body = limb(g, 0, 0, 0);
      part(body, k, [0, -.2, 0], [.62, .8, .54]); part(body, w, [0, -.28, .24], [.48, .66, .36]);
      const head = limb(body, 0, .66, 0);
      part(head, k, [0, 0, 0], [.46, .43, .43]);
      [-.16, .16].forEach(x => part(head, w, [x, 0, .29], [.21, .23, .17]));
      eyes(head, .16, .06, .46, .06);
      part(head, o, [0, -.1, .48], [.12, .07, .17]);
      [-.27, .27].forEach(x => part(head, 0xeca69a, [x, -.09, .4], [.07, .04, .03]));
      const arms = [-1, 1].map(n => { const a = limb(body, n * .55, .16, 0); part(a, k, [n * .08, -.33, 0], [.12, .45, .21], n * .2); return a; });
      const legs = [-.27, .27].map(x => { const p = limb(g, x, -.85, .05); part(p, o, [0, -.15, .2], [.22, .08, .32]); return p; });
      return {g, body, head, arms, legs};
    },
    c() {
      const g = new T.Group(), b = 0xa8744a, d = 0x7d5434, body = limb(g, 0, 0, 0);
      part(body, b, [0, -.38, -.12], [.6, .55, .86]);
      const head = limb(body, 0, .02, .66);
      part(head, b, [0, 0, 0], [.47, .45, .45]); part(head, 0xb98659, [0, -.12, .33], [.36, .29, .32]);
      [-.15, .15].forEach(x => part(head, 0x3b261a, [x, -.03, .63], [.045, .03, .025]));
      [-.31, .31].forEach(x => part(head, d, [x, .4, -.08], [.12, .15, .09], -x));
      [-.27, .27].forEach(x => part(head, 0x20140d, [x, .12, .4], [.075, .025, .03]));
      const f = MAKE.r.clone(); f.scale.setScalar(.22); f.position.set(-.18, .46, 0); f.rotation.x = -1; head.add(f);
      const legs = [[-.34, .42], [.34, .42], [-.36, -.62], [.36, -.62]].map(([x, z]) => leg(g, x, z, d, d, .17));
      return {g, body, head, legs, arms: []};
    },
    d() {
      const g = new T.Group(), b = 0xd89a50, c = 0xf6e3c0, d = 0xa66a30, body = limb(g, 0, 0, 0);
      part(body, b, [0, -.36, -.1], [.45, .45, .7]); part(body, c, [0, -.4, .3], [.32, .36, .32]);
      const head = limb(body, 0, .26, .55);
      part(head, b, [0, 0, 0], [.5, .47, .44]); part(head, c, [0, -.16, .37], [.28, .22, .25]);
      part(head, 0x1d1410, [0, -.07, .62], [.11, .08, .07]); part(head, 0xe77f86, [0, -.32, .5], [.09, .11, .05]);
      eyes(head, .19, .08, .42, .07);
      const ears = [-1, 1].map(n => { const e = limb(head, n * .45, .22, 0); part(e, d, [n * .08, -.24, 0], [.16, .36, .12], n * .3); return e; });
      const tail = limb(body, 0, -.12, -.76); part(tail, b, [0, .22, -.12], [.11, .34, .11]);
      const legs = [[-.27, .38], [.27, .38], [-.28, -.55], [.28, -.55]].map(([x, z]) => leg(g, x, z, b, c, .13));
      return {g, body, head, legs, arms: [], ears, tail};
    }
  };

  // ===== roaming brain =====
  const BAND = 44; // depth of the walking lane, in pixels
  const PACE = {p: .42, c: .34, d: .75};
  function choose(a, herd) {
    const room = a.el.parentNode.clientWidth, half = a.el.offsetWidth / 2, roll = Math.random();
    const pal = herd[Math.floor(Math.random() * herd.length)];
    a.run = false;
    a.tx = rand(half, room - half); a.ty = rand(0, BAND);
    a.then = a.kind === "p" ? "look" : roll < .5 ? "sit" : "look";
    if (a.leader) { a.tx = a.leader.x - half * 1.5; a.ty = a.leader.y; a.then = "look"; }
    else if (roll < .22) { a.ty = BAND; a.then = "sniff"; }
    else if (roll < .38 && pal !== a) { a.tx = pal.x + (a.x < pal.x ? -1 : 1) * half * 1.8; a.ty = pal.y; a.then = "greet"; a.pal = pal; }
    else if (a.kind === "d" && roll > .82) a.run = true;
    const spot = a.el.parentNode.dataset.scenery && !a.leader && Math.random();
    if (spot && spot < .2) { a.tx = room * .18; a.ty = BAND; a.then = "sniff"; } // drink at the pond
    else if (spot && spot < .34) { a.tx = room * .82; a.ty = BAND; a.then = "sit"; } // rest under the tree
    a.tx = Math.min(room - half, Math.max(half, a.tx));
    a.state = "walk"; a.time = 9;
  }
  function think(a, herd, dt, resting) {
    const room = a.el.parentNode.clientWidth, size = a.el.offsetWidth;
    let speed = 0, face = a.look;
    a.time -= dt;
    if (resting) face = 0;
    else if (a.state === "walk") {
      const dx = a.tx - a.x, dy = a.ty - a.y, far = Math.hypot(dx, dy);
      face = Math.atan2(dx, -dy * 2);
      const turn = Math.abs(Math.atan2(Math.sin(face - a.head), Math.cos(face - a.head)));
      speed = size * PACE[a.kind] * (a.run ? 2 : 1) * (turn > 1 ? .25 : 1);
      if (far < 5 || a.time < 0) {
        a.state = a.then; a.time = rand(2, a.then === "sit" ? 7 : 4); speed = 0;
        a.look = a.then === "sniff" ? Math.PI : a.then === "greet" ? Math.atan2(a.pal.x - a.x, .4 * size) : rand(-.6, .6);
      } else {
        const step = Math.min(far, speed * dt);
        a.x += dx / far * step; a.y += dy / far * step;
      }
    } else if (a.time < 0) choose(a, herd);
    // personal space: nudge apart so friends never share a spot
    herd.forEach(o => {
      if (o === a) return;
      const dx = a.x - o.x, gap = Math.hypot(dx, (a.y - o.y) * 1.5), min = size * .9;
      if (gap < min && a.x > 0 && o.x > 0) a.x += (dx < 0 ? -1 : 1) * (min - gap) * dt * 5;
    });
    if (a.x > size / 2) a.inside = true;
    if (a.inside) a.x = Math.min(room - size / 2, Math.max(size / 2, a.x));
    a.head += Math.atan2(Math.sin(face - a.head), Math.cos(face - a.head)) * Math.min(1, dt * 4);
    a.gait += dt * (speed / size) * (a.kind === "p" ? 17 : 14);
    a.move += ((speed > 0 ? 1 : 0) - a.move) * Math.min(1, dt * 7);
    a.sit += ((a.state === "sit" && !resting ? 1 : 0) - a.sit) * Math.min(1, dt * 4);
    a.el.style.left = a.x + "px";
    a.el.style.bottom = a.y + "px";
    a.el.style.setProperty("--u", Math.min(1, Math.max(0, a.x / room)));
  }
  function pose(a, t, joy) {
    const {body, head, legs, arms, ears, tail} = a.rig, m = a.move, w = Math.sin(a.gait), sit = a.sit, k = a.kind;
    const sniff = a.state === "sniff" ? 1 : 0, idle = a.state === "look" ? 1 : 0;
    body.position.y = Math.abs(Math.cos(a.gait)) * .07 * m + Math.sin(t * 2 + a.seed) * .012 - sit * .14;
    body.rotation.z = k === "p" ? w * .16 * m : w * .03 * m;
    body.rotation.x = k === "p" ? 0 : -.3 * sit;
    head.rotation.set(sniff * (.55 + Math.sin(t * 9) * .08) + sit * .25, idle * Math.sin(t * .9 + a.seed) * .6, idle * Math.sin(t * .6) * .1 + joy * Math.sin(t * 9) * .2);
    if (k === "p") {
      legs.forEach((l, i) => { const s = i ? -w : w; l.position.y = -.85 + Math.max(0, s) * .16 * m; l.rotation.x = -s * .4 * m; });
      arms.forEach((arm, i) => {
        const side = i ? 1 : -1, wave = i && (joy || a.state === "greet") ? 1.7 + Math.sin(t * 14) * .5 : 0;
        arm.rotation.z = side * (.1 + Math.abs(w) * .35 * m + wave);
      });
      return;
    }
    // diagonal pairs step together, hind legs fold when sitting
    legs.forEach((l, i) => {
      l.rotation.x = (i === 0 || i === 3 ? w : -w) * (a.run ? .85 : .55) * m - (i > 1 ? 1.35 * sit : 0);
      l.position.y = -.55 - (i > 1 ? .22 * sit : -.02 * sit);
    });
    if (tail) tail.rotation.set(-.5, 0, Math.sin(t * (joy || a.state === "greet" ? 19 : 5)) * (joy ? .8 : .4));
    if (ears) ears.forEach((e, i) => e.rotation.z = (i ? 1 : -1) * (Math.abs(w) * .3 * m + joy * .3));
  }

  const SAY = {
    p: ["Penguins pick one favorite. I picked you.", "A happy waddle just for you!", "You make my heart do flips."],
    c: ["Rest here a while. You're safe with me.", "You're my calm on busy days.", "Snuggle break?"],
    d: ["Woof! That means I love you.", "I'd wait by the door for you.", "My tail can't stop when you're here."]
  };
  // props the friends carry in each chapter
  const heart = new T.Shape();
  heart.moveTo(0, -.3);
  heart.bezierCurveTo(-.55, .05, -.3, .48, 0, .2);
  heart.bezierCurveTo(.3, .48, .55, .05, 0, -.3);
  const heartGeo = new T.ExtrudeGeometry(heart, {depth:.1, bevelSize:.04, bevelThickness:.04});
  const box = new T.BoxGeometry(1, 1, 1), cone = new T.ConeGeometry(.2, .44, 20);
  const red = mat(0xcf6f74), paper = mat(0xfff6dd, null, .15), dark = mat(0x2b2b30), gold = mat(0xd9ae52);
  const prop = (g, geo, m, p, sc) => { const x = add(g, geo, m, ...p); x.scale.set(...sc); return x; };
  const PROPS = {
    letter: {p: g => { prop(g, box, paper, [0, -.22, .66], [.62, .4, .07]); prop(g, heartGeo, red, [0, -.2, .71], [.32, .32, .3]); }},
    memories: {d: g => prop(g, heartGeo, red, [0, -.34, .8], [.42, .42, .5])},
    reasons: {c: g => prop(g, heartGeo, red, [0, .95, -.1], [.6, .6, .6])},
    bucket: {p: g => prop(g, box, red, [0, -.15, -.58], [.6, .66, .34]), c: g => prop(g, box, gold, [0, .22, -.3], [.66, .34, .5]), d: g => prop(g, box, red, [0, .16, -.28], [.52, .3, .4])},
    promise: {c: g => prop(g, heartGeo, red, [0, 1.05, .2], [.55, .55, .55])},
    surprise: {p: (g, h) => prop(h, cone, gold, [0, .6, 0], [1, 1, 1]), c: (g, h) => prop(h, cone, red, [.1, .62, -.05], [1, 1, 1]), d: (g, h) => prop(h, cone, gold, [0, .64, 0], [1, 1, 1])}
  };

  const chapters = Object.keys(STORY);
  let found = [], said = 0;
  try { found = JSON.parse(localStorage.getItem("keepsakes2027")) || []; } catch {}
  const tally = document.createElement("span"), secret = document.createElement("p");
  tally.id = "tally"; secret.className = "wish secret"; secret.textContent = SECRET;
  $("#bar").insertBefore(tally, $("#menu"));
  $("#surprise .meadow").before(secret);
  const count = () => {
    tally.textContent = `♡ ${found.length}/${chapters.length}`;
    tally.title = "Keepsakes collected";
    secret.hidden = found.length < chapters.length;
  };
  count();

  chapters.forEach((id, n) => {
    const [title, line, keepsake] = STORY[id], meadowEl = $(`#${id} .meadow`);
    const story = document.createElement("div");
    story.className = "story";
    story.innerHTML = "<b></b><span></span>";
    story.firstChild.textContent = title;
    story.lastChild.textContent = line;
    meadowEl.before(story);
    // lighter devices get two friends in most chapters
    let cast = [..."cpd"];
    if (low && !["home", "bucket", "surprise"].includes(id)) cast = id === "memories" ? ["d", "p"] : id === "letter" ? ["p", "d"] : ["c", "p"];
    else if (id === "home" || id === "surprise") cast.push("p"); // a little penguin who follows Pip
    const herd = [];
    cast.forEach((a, i) => {
      const chick = i === 3, el = document.createElement("button");
      el.className = chick ? "pet chick" : "pet";
      el.setAttribute("aria-label", "Say hi to " + (chick ? "little " : "") + FRIENDS[a]);
      el.innerHTML = "<span role='status'></span>";
      meadowEl.appendChild(el);
      const rig = PETS[a](), g = rig.g;
      if (!chick) PROPS[id]?.[a]?.(g, rig.head);
      scene.add(g);
      const room = meadowEl.clientWidth || innerWidth, size = el.offsetWidth || 80;
      const bed = {el, g, rig, kind:a, pet:true, poke:-9, flowers:[], seed:n + i * 2, herd,
        x: calm ? room * (i + .7) / (cast.length + .4) : -size * (1 + i), y: rand(0, BAND), tx: room * (i + .5) / cast.length, ty: rand(0, BAND),
        state:"walk", then:"look", time:12, look:0, head: calm ? 0 : 1.5, gait:0, move:0, sit:0, inside:calm};
      if (chick) bed.leader = herd.find(o => o.kind === "p");
      if (calm) bed.state = "look";
      herd.push(bed);
      el.style.left = bed.x + "px"; el.style.bottom = bed.y + "px";
      let timer;
      el.onclick = () => {
        bed.poke = performance.now() / 1000;
        const fresh = !found.includes(id);
        if (fresh) {
          found.push(id); count();
          try { localStorage.setItem("keepsakes2027", JSON.stringify(found)); } catch {}
        }
        const bubble = el.firstChild;
        bubble.textContent = fresh ? `Keepsake found: ${keepsake}` : `${FRIENDS[a]}: ${SAY[a][said++ % 3]}`;
        clearTimeout(timer); timer = setTimeout(() => bubble.textContent = "", 3200);
      };
      beds.push(bed);
    });
  });

  // a few petals drifting slowly upward, only in the opening and the finale
  const loose = petal(.2, .15, .5, .3);
  const drift = Array.from({length: low ? 6 : 12}, (_, i) => add(scene, loose, [M.rose, M.lily, M.gold][i % 3], 0, 0, .5));

  // ===== little things: tappable 3D keepsakes =====
  document.querySelectorAll(".thing").forEach((btn, i) => {
    const kind = btn.dataset.kind, el = btn.firstChild;
    let g, rig, wings;
    if (PETS[kind]) { rig = PETS[kind](); g = rig.g; }
    else {
      g = new T.Group();
      if (kind === "b") wings = [-1, 1].map(side => {
        const hinge = limb(g, 0, 0, 0);
        [[1.15, 3.2], [2.25, 2.2]].forEach(([angle, size]) => { const w = add(hinge, wing, size > 3 ? M.gold : blush); w.rotation.z = -side * angle; w.scale.setScalar(size); });
        return hinge;
      });
      else {
        g.add(MAKE[kind].clone());
        for (let n = 0; n < 3; n++) ring(g, leafGeo, M.leaf, n * 2.1 + .5, -.1, .35, -.45);
      }
    }
    scene.add(g);
    const bed = {el, g, rig, wings, kind, thing:true, poke:-9, flowers:[], seed:i * 1.7, gait:0, move:0, sit:0, state:"look"};
    btn.addEventListener("click", () => bed.poke = performance.now() / 1000);
    beds.push(bed);
  });

  let slow = 0, prev = 0, W, H, mx = 0, my = 0, last = 0;
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    renderer.setSize(W, H, false);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();
  addEventListener("pointermove", e => { mx = e.clientX / W - .5; my = e.clientY / H - .5; });

  // opening the letter makes its flowers bloom again
  $("#envelope").addEventListener("click", () => {
    beds.forEach(b => { if (b.el.classList.contains("side")) b.age = 0; });
  });

  window.GARDEN = {T, scene, camera, beds, hemi, sun, add, mat};
  document.dispatchEvent(new Event("garden-ready"));
  renderer.setAnimationLoop(ms => {
    if (document.querySelector("dialog[open], nav.open")) return;
    slow = ms - prev > 40 ? slow + 1 : 0; prev = ms;
    if (slow > 30 && renderer.getPixelRatio() > 1) { renderer.setPixelRatio(1); resize(); }
    const t = calm ? 0 : ms / 1000, dt = Math.min(t - last, .05); last = t;
    const unit = 2 * 10 * Math.tan(Math.PI / 9) / H;
    const intro = calm ? 0 : Math.pow(Math.max(0, 1 - ms / 3500), 3);
    camera.position.x += (mx * .3 - camera.position.x) * .04;
    camera.position.y += (-my * .2 - camera.position.y) * .04;
    camera.position.z = 10 + intro * 4;
    beds.forEach(bed => {
      const {el, g, flowers, plants, span} = bed;
      const r = el.getBoundingClientRect();
      g.visible = r.bottom > -100 && r.top < H + 100 && r.width > 0;
      if (!g.visible) { bed.age = 0; return; }
      bed.age += dt; // bloom clock: runs while the bed is on screen
      if (bed.thing) {
        const since = performance.now() / 1000 - bed.poke, joy = since < 1.2 ? 1 - since / 1.2 : 0;
        g.position.set((r.left + r.width / 2 - W / 2) * unit, (H / 2 - r.top - r.height / 2) * unit + Math.sin(t * 1.3 + bed.seed) * .05, 0);
        g.scale.setScalar(r.width * unit / 2.5 * (1 + joy * .18));
        g.rotation.set(0, Math.sin(t * .7 + bed.seed) * .35 + (bed.rig ? 0 : joy * .5), bed.wings ? 0 : Math.sin(t * .9 + bed.seed) * .08);
        if (bed.rig) pose(bed, t, joy);
        if (bed.wings) bed.wings.forEach((w, n) => w.rotation.y = (n ? 1 : -1) * (.15 + Math.abs(Math.sin(t * (joy ? 12 : 3))) * .9));
        return;
      }
      if (bed.pet) {
        const now = performance.now() / 1000, since = now - bed.poke, joy = since < 1.8 ? 1 - since / 1.8 : 0;
        if (!calm) think(bed, bed.herd, dt, joy > 0);
        const depth = bed.y / BAND, z = 1.7 - depth * .7, near = (10 - z) / 10;
        const b = el.getBoundingClientRect(), size = b.width * unit / 2.5 * near * (1 - depth * .1);
        const hop = bed.kind === "c" ? 0 : Math.abs(Math.sin(since * 7)) * joy * size * .45;
        g.position.set((b.left + b.width / 2 - W / 2) * unit * near, (H / 2 - b.top - b.height / 2) * unit * near + hop, z);
        g.scale.setScalar(size);
        g.rotation.y = bed.head;
        pose(bed, t, joy);
        return;
      }
      if (plants) {
        const size = r.height * unit / 4;
        g.position.set(0, (H / 2 - r.top - r.height / 2) * unit, 0);
        g.scale.setScalar(size);
        flowers.forEach((f, i) => {
          const u = f.userData, x = plants[i].position.x;
          const k = calm ? 1 : Math.min(1, Math.max(0, (bed.age - u.delay) / 2));
          const open = k * k * (3 - 2 * k);
          const gust = calm ? 0 : Math.sin(t * 1.4 - x * .55) * .07 + Math.sin(t * .5 - x * .2) * .05;
          plants[i].rotation.z = gust;
          plants[i].scale.y = .4 + .6 * open;
          f.scale.setScalar(u.base * (.3 + .7 * open));
          f.rotation.set(-.2 + Math.sin(t + u.phase) * .08, Math.sin(t * .6 + u.phase) * .25, u.phase - gust);
          f.children.forEach(m => m.morphTargetInfluences[0] = 1 - open);
        });
        return;
      }
      g.position.set((r.left + r.width / 2 - W / 2) * unit, (H / 2 - r.top - r.height / 2) * unit, 0);
      g.scale.setScalar(r.width * unit / span);
      g.rotation.y = calm ? 0 : (r.top + r.height / 2 - H / 2) / H * .35;
      g.rotation.z = Math.sin(t * .6 + span) * .025;
      flowers.forEach((f, i) => {
        const u = f.userData;
        const k = calm ? 1 : Math.min(1, Math.max(0, (bed.age - i * .18) / 2.2));
        const open = k * k * (3 - 2 * k);
        f.children.forEach(m => m.morphTargetInfluences[0] = 1 - open);
        const base = el.dataset.f[i] === "r" ? 1 : .92;
        f.scale.setScalar(base * (.55 + .45 * open) * (1 + Math.sin(t * 1.3 + u.phase) * .015));
        f.rotation.set(u.rx + Math.sin(t * .9 + u.phase) * .06, u.ry + Math.cos(t * .7 + u.phase) * .08, u.phase - (1 - open) * 1.2);
      });
    });
    const stage = ["#home", "#surprise"].some(id => { const r = $(id).getBoundingClientRect(); return r.top < H * .6 && r.bottom > H * .4; });
    drift.forEach((m, i) => {
      m.visible = stage && !calm;
      const rise = (t * (.018 + i % 4 * .004) + i * .137) % 1;
      m.position.set((((i * .618) % 1) - .5) * W * unit + Math.sin(t * .6 + i) * .4, (rise - .5) * 9, .5);
      m.rotation.set(t * .5 + i, t * .3, i + t * .2);
    });
    flyers.forEach(({b, wings, i}) => {
      b.visible = !calm;
      const halfW = W * unit / 2, a = t * (.18 + i * .025) + i * 2.1;
      b.position.set(Math.sin(a) * halfW * .9, Math.sin(a * 2.3 + i) * 2.2 - .6, 1);
      b.rotation.z = -Math.cos(a) * .5;
      wings.forEach((w, n) => w.rotation.y = (n ? 1 : -1) * (.2 + Math.abs(Math.sin(t * 9 + i)) * 1.1));
    });
    pollen.position.y = Math.sin(t * .3) * .25;
    pollen.material.opacity = .65 + Math.sin(t * 1.5) * .25;
    renderer.render(scene, camera);
  });
})().catch(() => document.documentElement.classList.add("no3d"));
