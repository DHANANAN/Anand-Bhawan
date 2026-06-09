// ============================================================
//  Anand Bhawan — main app
// ============================================================
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { MENU, CATEGORIES } from './menuData.js';
import { buildDishModel } from './dishModels.js';

/* ---------------------------------------------------------
   0. Loader
--------------------------------------------------------- */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 900);
});

/* ---------------------------------------------------------
   1. Custom cursor
--------------------------------------------------------- */
(() => {
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot) return;
  let rx = 0, ry = 0, dx = 0, dy = 0;
  window.addEventListener('mousemove', e => {
    dx = e.clientX; dy = e.clientY;
    dot.style.transform = `translate(${dx}px,${dy}px) translate(-50%,-50%)`;
  });
  const follow = () => {
    rx += (dx - rx) * 0.18; ry += (dy - ry) * 0.18;
    ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
    requestAnimationFrame(follow);
  };
  follow();
  const hoverables = 'a,button,.menu-item,.cat-btn,#dishCanvas,input,select,textarea';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverables)) ring.classList.add('hover');
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverables)) ring.classList.remove('hover');
  });
})();

/* ---------------------------------------------------------
   2. Navbar scroll + mobile toggle
--------------------------------------------------------- */
(() => {
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');
  toggle?.addEventListener('click', () => links.classList.toggle('open'));
  links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));
})();

/* ---------------------------------------------------------
   3. Reveal on scroll + stat counters
--------------------------------------------------------- */
(() => {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        if (en.target.classList.contains('stats')) animateStats(en.target);
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.18 });
  document.querySelectorAll('.reveal').forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 80}ms`;
    io.observe(el);
  });

  function animateStats(scope) {
    scope.querySelectorAll('.stat-num').forEach((el) => {
      const target = +el.dataset.count, dur = 1400, t0 = performance.now();
      const tick = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }
})();

/* ---------------------------------------------------------
   4. Footer year + Ahmedabad countdown (~6 months out)
--------------------------------------------------------- */
(() => {
  const now = new Date();
  document.getElementById('year').textContent = now.getFullYear();
  const target = new Date(now.getTime());
  target.setMonth(target.getMonth() + 6);
  const box = document.getElementById('countdown');
  const render = () => {
    const diff = Math.max(0, target - new Date());
    const d = Math.floor(diff / 864e5);
    const h = Math.floor((diff % 864e5) / 36e5);
    const m = Math.floor((diff % 36e5) / 6e4);
    box.innerHTML = [[d, 'Days'], [h, 'Hours'], [m, 'Mins']]
      .map(([v, l]) => `<div class="cd-box"><div class="cd-num">${v}</div><div class="cd-label">${l}</div></div>`)
      .join('');
  };
  render();
  setInterval(render, 30000);
})();

/* ---------------------------------------------------------
   5. Order form (front-end only)
--------------------------------------------------------- */
(() => {
  const form = document.getElementById('orderForm');
  const note = document.getElementById('formNote');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim() || 'there';
    note.textContent = `Thanks, ${name}! 🌿 We've noted your request and will call you shortly.`;
    form.reset();
  });
})();

/* ---------------------------------------------------------
   6. HERO 3D scene — floating food + particles
--------------------------------------------------------- */
(() => {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  scene.add(new THREE.AmbientLight(0xfff0d8, 0.9));
  const key = new THREE.DirectionalLight(0xffe6b0, 1.5);
  key.position.set(5, 8, 6); scene.add(key);
  const rim = new THREE.DirectionalLight(0xff8a3c, 0.8);
  rim.position.set(-6, -2, 4); scene.add(rim);

  // floating dishes
  const dishKeys = ['idli', 'dosa', 'vada', 'shake_mango', 'coffee', 'sambar', 'shake_choco', 'uttapam'];
  const floaters = [];
  dishKeys.forEach((k, i) => {
    const m = buildDishModel(k);
    const s = 0.55 + Math.random() * 0.25;
    m.scale.setScalar(s);
    const angle = (i / dishKeys.length) * Math.PI * 2;
    m.position.set(Math.cos(angle) * 5.2, (Math.random() - 0.5) * 4.5, Math.sin(angle) * 2.5 - 1);
    m.userData = { spin: (Math.random() - 0.5) * 0.01 + 0.004, floatPhase: Math.random() * Math.PI * 2, baseY: m.position.y };
    scene.add(m); floaters.push(m);
  });

  // particle "spice dust"
  const pCount = 220;
  const pGeo = new THREE.BufferGeometry();
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i * 3] = (Math.random() - 0.5) * 22;
    pPos[i * 3 + 1] = (Math.random() - 0.5) * 14;
    pPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
  }
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({ color: 0xffcf7a, size: 0.07, transparent: true, opacity: 0.7 }));
  scene.add(particles);

  // pointer parallax
  let px = 0, py = 0, tx = 0, ty = 0;
  window.addEventListener('mousemove', (e) => {
    tx = (e.clientX / window.innerWidth - 0.5);
    ty = (e.clientY / window.innerHeight - 0.5);
  });

  const clock = new THREE.Clock();
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
  }
  function animate() {
    resize();
    const t = clock.getElapsedTime();
    px += (tx - px) * 0.05; py += (ty - py) * 0.05;
    floaters.forEach((m) => {
      m.rotation.y += m.userData.spin;
      m.rotation.x = Math.sin(t * 0.5 + m.userData.floatPhase) * 0.15;
      m.position.y = m.userData.baseY + Math.sin(t * 0.8 + m.userData.floatPhase) * 0.35;
    });
    particles.rotation.y = t * 0.02;
    camera.position.x = px * 2.2;
    camera.position.y = -py * 1.6;
    camera.lookAt(0, 0, -1);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
  window.addEventListener('resize', resize);
})();

/* ---------------------------------------------------------
   7. MENU — render list + interactive 3D dish viewer
--------------------------------------------------------- */
(() => {
  const canvas = document.getElementById('dishCanvas');
  if (!canvas) return;

  // ---- viewer scene ----
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 2.4, 7);

  scene.add(new THREE.AmbientLight(0xfff2e0, 1.0));
  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(4, 7, 5); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); scene.add(key);
  const fill = new THREE.DirectionalLight(0xffd9a0, 0.7);
  fill.position.set(-5, 2, 3); scene.add(fill);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 4.5;
  controls.maxDistance = 11;
  controls.maxPolarAngle = Math.PI * 0.52;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 1.6;
  controls.target.set(0, 0.4, 0);

  let current = null;       // current model group
  let incoming = null;      // model being animated in
  let swapT = 1;            // 0..1 transition progress

  function setModel(key) {
    const next = buildDishModel(key);
    next.scale.setScalar(0.001);
    scene.add(next);
    if (current) { incoming = next; swapT = 0; }
    else { current = next; current.scale.setScalar(1); }
  }

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    }
  }
  function animate() {
    resize();
    controls.update();
    // swap transition: old shrinks out, new grows in
    if (incoming) {
      swapT = Math.min(swapT + 0.06, 1);
      const e = 1 - Math.pow(1 - swapT, 3);
      if (current) current.scale.setScalar(1 - e);
      incoming.scale.setScalar(0.001 + e);
      incoming.rotation.y = (1 - e) * Math.PI;
      if (swapT >= 1) {
        if (current) scene.remove(current);
        current = incoming; incoming = null;
      }
    }
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
  window.addEventListener('resize', resize);

  // ---- info panel ----
  const elName = document.getElementById('dishName');
  const elDesc = document.getElementById('dishDesc');
  const elPrice = document.getElementById('dishPrice');
  const elTag = document.getElementById('dishTag');

  function selectDish(item, node) {
    setModel(item.model);
    elName.textContent = item.name;
    elDesc.textContent = item.desc;
    elPrice.textContent = `₹${item.price}`;
    elTag.textContent = item.tag;
    document.querySelectorAll('.menu-item').forEach(n => n.classList.remove('active'));
    node?.classList.add('active');
    // little pop on the name
    elName.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 350, easing: 'ease' });
  }

  // ---- render categories + items ----
  const catWrap = document.getElementById('menuCats');
  const itemWrap = document.getElementById('menuItems');
  let activeCat = 'All';

  function renderItems() {
    itemWrap.innerHTML = '';
    const list = activeCat === 'All' ? MENU : MENU.filter(m => m.cat === activeCat);
    list.forEach((item, i) => {
      const node = document.createElement('div');
      node.className = 'menu-item';
      node.innerHTML = `
        <div class="mi-emoji">${item.emoji}</div>
        <div class="mi-body">
          <div class="mi-name">${item.name}</div>
          <div class="mi-desc">${item.desc}</div>
        </div>
        <div class="mi-price">₹${item.price}</div>`;
      node.addEventListener('click', () => selectDish(item, node));
      itemWrap.appendChild(node);
      if (i === 0) requestAnimationFrame(() => selectDish(item, node));
    });
  }

  CATEGORIES.forEach((cat) => {
    const b = document.createElement('button');
    b.className = 'cat-btn' + (cat === activeCat ? ' active' : '');
    b.textContent = cat;
    b.addEventListener('click', () => {
      activeCat = cat;
      catWrap.querySelectorAll('.cat-btn').forEach(x => x.classList.remove('active'));
      b.classList.add('active');
      renderItems();
    });
    catWrap.appendChild(b);
  });

  renderItems();

  // pause auto-rotate while the user drags
  controls.addEventListener('start', () => controls.autoRotate = false);
  controls.addEventListener('end', () => controls.autoRotate = true);
})();
