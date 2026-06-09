// ============================================================
//  Anand Bhawan — procedural 3D dish models (Three.js)
//  Each builder returns a THREE.Group centred near origin,
//  sized to roughly fit a 3-unit sphere.
// ============================================================
import * as THREE from 'three';

const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({
  color, roughness: opts.rough ?? 0.55, metalness: opts.metal ?? 0.05, ...opts
});

// ---- shared props ----
function bananaLeaf(radius = 2.1) {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 0.96, 0.16, 64),
    mat(0x2f7d33, { rough: 0.7 })
  );
  plate.position.y = -0.08;
  plate.receiveShadow = true;
  g.add(plate);
  // subtle rim
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius, 0.05, 12, 64),
    mat(0x1b5e20, { rough: 0.8 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.02;
  g.add(rim);
  return g;
}

function steelPlate(radius = 2.1) {
  const g = new THREE.Group();
  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 0.82, 0.18, 64),
    mat(0xd8dde2, { rough: 0.25, metal: 0.85 })
  );
  plate.position.y = -0.09;
  g.add(plate);
  return g;
}

function chutneyBlob(x, z, color) {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(0.42, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    mat(color, { rough: 0.4 })
  );
  m.scale.set(1, 0.5, 1);
  m.position.set(x, 0.05, z);
  return m;
}

// =========================================================
//  IDLI — soft white steamed cakes on a banana leaf
// =========================================================
function buildIdli() {
  const g = bananaLeaf();
  const white = mat(0xfdfdf8, { rough: 0.85 });
  const positions = [[-0.7, -0.4], [0.7, -0.4], [0, 0.7]];
  positions.forEach(([x, z]) => {
    const idli = new THREE.Mesh(new THREE.SphereGeometry(0.62, 32, 24), white);
    idli.scale.set(1, 0.5, 1);
    idli.position.set(x, 0.22, z);
    idli.castShadow = true;
    g.add(idli);
  });
  g.add(chutneyBlob(1.25, 0.9, 0xf3f0e0));   // coconut chutney
  g.add(chutneyBlob(-1.25, 0.9, 0xb8431f));  // tomato chutney
  return g;
}

// =========================================================
//  VADA — golden lentil donuts (torus)
// =========================================================
function buildVada() {
  const g = bananaLeaf();
  const gold = mat(0xc9791f, { rough: 0.55 });
  [[-0.6, 0], [0.6, 0.1]].forEach(([x, z]) => {
    const vada = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.27, 20, 36), gold);
    vada.rotation.x = Math.PI / 2;
    vada.position.set(x, 0.27, z);
    vada.castShadow = true;
    g.add(vada);
  });
  g.add(chutneyBlob(0, 1.1, 0xf3f0e0));
  return g;
}

// =========================================================
//  DOSA — golden rolled cone on a leaf
// =========================================================
function buildDosa() {
  const g = bananaLeaf(2.3);
  const golden = new THREE.MeshStandardMaterial({ color: 0xd58a2a, roughness: 0.5, metalness: 0.04 });
  // a tapered tube to look like a rolled dosa
  const dosa = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.62, 3.0, 32, 1, false), golden);
  dosa.rotation.z = Math.PI / 2.05;
  dosa.rotation.y = 0.1;
  dosa.position.set(0, 0.45, 0);
  dosa.castShadow = true;
  g.add(dosa);
  // crispy darker end caps
  const capMat = mat(0xb5701c, { rough: 0.6 });
  const cap = new THREE.Mesh(new THREE.CircleGeometry(0.32, 24), capMat);
  cap.position.set(1.45, 0.45, 0);
  cap.rotation.y = Math.PI / 2;
  g.add(cap);
  // sambar + chutney bowls beside
  g.add(chutneyBlob(-1.5, 1.0, 0xf3f0e0));
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.4, 0.4, 24), mat(0xc94f1d, { rough: 0.4 }));
  bowl.position.set(1.5, 0.2, 1.0);
  g.add(bowl);
  return g;
}

// =========================================================
//  UTTAPAM — thick pancake with toppings
// =========================================================
function buildUttapam() {
  const g = bananaLeaf();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.45, 0.45, 48), mat(0xe0a73e, { rough: 0.6 }));
  base.position.y = 0.27;
  base.castShadow = true;
  g.add(base);
  // toppings: onion (white), chilli (green), tomato (red)
  const toppings = [
    [0x4caf50, 0.5, 0.4], [0xe53935, -0.5, 0.3], [0xf5f0e6, 0.1, -0.5],
    [0x4caf50, -0.3, -0.4], [0xe53935, 0.6, -0.3], [0xf5f0e6, -0.6, 0.0]
  ];
  toppings.forEach(([c, x, z]) => {
    const t = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), mat(c, { rough: 0.5 }));
    t.position.set(x, 0.52, z);
    g.add(t);
  });
  return g;
}

// =========================================================
//  SAMBAR / curry bowl — steel bowl with liquid
// =========================================================
function buildSambar() {
  const g = new THREE.Group();
  const bowl = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.1, 1.1, 48, 1, true), mat(0xcfd6da, { rough: 0.3, metal: 0.8, side: THREE.DoubleSide }));
  bowl.position.y = 0.0;
  g.add(bowl);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 0.9, 0.12, 48), mat(0xcfd6da, { rough: 0.3, metal: 0.8 }));
  base.position.y = -0.55;
  g.add(base);
  // liquid
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.42, 0.1, 48), mat(0xd86a1e, { rough: 0.25 }));
  liquid.position.y = 0.42;
  g.add(liquid);
  // floating veg bits
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const bit = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat(i % 2 ? 0xf4d35e : 0x9c3b16, { rough: 0.5 }));
    bit.position.set(Math.cos(a) * (0.5 + (i % 3) * 0.2), 0.48, Math.sin(a) * (0.5 + (i % 3) * 0.2));
    g.add(bit);
  }
  g.position.y = 0.2;
  return g;
}

// =========================================================
//  MILKSHAKE — tall glass + coloured shake + cream + straw
// =========================================================
function buildShake(shakeColor, creamColor = 0xfff6e9) {
  const g = new THREE.Group();
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff, transmission: 0.9, transparent: true, opacity: 0.35,
    roughness: 0.05, metalness: 0, thickness: 0.5, ior: 1.4
  });
  // glass
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.62, 2.6, 40, 1, true), glassMat);
  glass.position.y = 0.4;
  g.add(glass);
  // shake liquid
  const shake = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.58, 2.2, 40), mat(shakeColor, { rough: 0.3 }));
  shake.position.y = 0.3;
  g.add(shake);
  // base
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.7, 0.15, 40), glassMat);
  base.position.y = -1.0;
  g.add(base);
  // cream swirl on top
  const cream = new THREE.Mesh(new THREE.SphereGeometry(0.78, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), mat(creamColor, { rough: 0.7 }));
  cream.position.y = 1.55;
  cream.scale.set(1, 1.1, 1);
  g.add(cream);
  const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), mat(0xc62828, { rough: 0.3 }));
  cherry.position.set(0.2, 2.2, 0);
  g.add(cherry);
  // straw
  const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 12), mat(0xe0457a, { rough: 0.4 }));
  straw.position.set(-0.35, 1.7, 0.1);
  straw.rotation.z = 0.28;
  g.add(straw);
  g.position.y = 0.1;
  return g;
}

// =========================================================
//  FILTER COFFEE — steel tumbler + dabara
// =========================================================
function buildCoffee() {
  const g = new THREE.Group();
  const steel = mat(0xd2d8dd, { rough: 0.2, metal: 0.9 });
  // dabara (wide base cup)
  const dabara = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.85, 0.7, 40), steel);
  dabara.position.y = -0.5;
  g.add(dabara);
  // tumbler
  const tumbler = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.5, 1.6, 40, 1, true), steel);
  tumbler.position.y = 0.55;
  g.add(tumbler);
  // coffee
  const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.48, 1.3, 40), mat(0x5a3217, { rough: 0.4 }));
  coffee.position.y = 0.5;
  g.add(coffee);
  // froth
  const froth = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.58, 0.18, 40), mat(0xe8d4b0, { rough: 0.8 }));
  froth.position.y = 1.2;
  g.add(froth);
  g.scale.setScalar(1.05);
  return g;
}

// ---- registry ----
export const MODEL_BUILDERS = {
  idli: buildIdli,
  vada: buildVada,
  dosa: buildDosa,
  uttapam: buildUttapam,
  sambar: buildSambar,
  shake_mango: () => buildShake(0xf6a821, 0xfff2d6),
  shake_choco: () => buildShake(0x5b3320, 0xe9d6b8),
  shake_straw: () => buildShake(0xf06292, 0xfff0f4),
  shake_rose: () => buildShake(0xec7faa, 0xfff0f5),
  coffee: buildCoffee,
};

export function buildDishModel(key) {
  const fn = MODEL_BUILDERS[key] || buildIdli;
  return fn();
}
