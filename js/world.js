import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export const PLAZA_SPAWN = { x: 0, z: 20, rotY: 0 };
export const PALACE_CENTER = { x: 0, z: -4 };
export const PALACE_FLOORS = [3.45, 22.25, 44.25, 52.25];
export const MOSQUE_CENTER = { x: 148, z: -106, baseY: 5.8, radius: 46 };
export const SHRINE_CENTER = MOSQUE_CENTER; // Backwards-compatible export alias
export const FUNLAND_CENTER = { x: 96, z: 72 };
export const PENTHOUSE_ORIGIN = { x: 0, y: 38.0, z: -158 };

// 24 Walkable Residential Villas (#1..#24) + 3 Sky Towers housing #25..#120 (Total: 120 residences!)
const VILLA_SPECS = [
  // West Street Inner (facing +X)
  { id: 0, x: -54, z: -26, rotY: Math.PI / 2, roofColor: 0xd96b43 },
  { id: 1, x: -54, z: -4, rotY: Math.PI / 2, roofColor: 0x3d8fc4 },
  { id: 2, x: -54, z: 18, rotY: Math.PI / 2, roofColor: 0x4ea876 },
  // West Street Mid (facing +X)
  { id: 3, x: -76, z: -26, rotY: Math.PI / 2, roofColor: 0xc9883a },
  { id: 4, x: -76, z: -4, rotY: Math.PI / 2, roofColor: 0x7a6bb8 },
  { id: 5, x: -76, z: 18, rotY: Math.PI / 2, roofColor: 0xd65d6d },
  // West Avenue Outer (facing +X)
  { id: 6, x: -98, z: -26, rotY: Math.PI / 2, roofColor: 0x3da89c },
  { id: 7, x: -98, z: -4, rotY: Math.PI / 2, roofColor: 0xd96b43 },
  { id: 8, x: -98, z: 18, rotY: Math.PI / 2, roofColor: 0x3d8fc4 },
  // South Crescent (facing -Z)
  { id: 9, x: -42, z: 48, rotY: Math.PI, roofColor: 0x5ba85a },
  { id: 10, x: -18, z: 52, rotY: Math.PI, roofColor: 0xc9883a },
  { id: 11, x: 18, z: 52, rotY: Math.PI, roofColor: 0x7a6bb8 },
  { id: 12, x: 42, z: 48, rotY: Math.PI, roofColor: 0xd65d6d },
  // South Boulevard Outer (facing -Z)
  { id: 13, x: -42, z: 74, rotY: Math.PI, roofColor: 0x3da89c },
  { id: 14, x: -20, z: 78, rotY: Math.PI, roofColor: 0xd96b43 },
  { id: 15, x: 22, z: 78, rotY: Math.PI, roofColor: 0x3d8fc4 },
  { id: 16, x: 44, z: 72, rotY: Math.PI, roofColor: 0x5ba85a },
  // North-West Terrace (facing +Z)
  { id: 17, x: -56, z: -54, rotY: 0, roofColor: 0xc9883a },
  { id: 18, x: -78, z: -54, rotY: 0, roofColor: 0x7a6bb8 },
  { id: 19, x: -98, z: -48, rotY: 0, roofColor: 0xd65d6d },
  // East Residential Lane (facing -X)
  { id: 20, x: 56, z: 24, rotY: -Math.PI / 2, roofColor: 0x3da89c },
  { id: 21, x: 56, z: 2, rotY: -Math.PI / 2, roofColor: 0xd96b43 },
  { id: 22, x: 78, z: 24, rotY: -Math.PI / 2, roofColor: 0x3d8fc4 },
  { id: 23, x: 78, z: 2, rotY: -Math.PI / 2, roofColor: 0x5ba85a },
];

export const SKY_TOWERS = [
  { id: 0, code: 'A', nameAr: 'برج الصفا السماوي', nameEn: 'Al-Safa Sky Tower', x: -72, z: 46, rotY: Math.PI * 0.75, startPlot: 24, count: 32, color: 0x3d8fc4 },
  { id: 1, code: 'B', nameAr: 'برج المروة السماوي', nameEn: 'Al-Marwa Sky Tower', x: 0, z: 92, rotY: Math.PI, startPlot: 56, count: 32, color: 0x5f7fc9 },
  { id: 2, code: 'C', nameAr: 'برج الفجر السماوي', nameEn: 'Al-Fajr Sky Tower', x: 74, z: -22, rotY: -Math.PI * 0.6, startPlot: 88, count: 32, color: 0x3ca38f },
];

export const TOTAL_RESIDENCES = 120;

export const COMMERCIAL_SPECS = [
  { id: 'restaurant', x: -24, z: -15, rotY: Math.PI / 2, w: 9.2, d: 7.4, awning: 0xd96b43 },
  { id: 'cafe', x: 24, z: -15, rotY: -Math.PI / 2, w: 8.6, d: 7.0, awning: 0x3ca38f },
  { id: 'shop', x: -24, z: 15, rotY: Math.PI / 2, w: 9.0, d: 7.2, awning: 0x5f7fc9 },
  { id: 'postOffice', x: 24, z: 15, rotY: -Math.PI / 2, w: 8.4, d: 6.8, awning: 0xd49635 },
];

export const MARKET_BOOTH_SPECS = [
  { id: 0, x: 35, z: -6, rotY: -Math.PI / 2, accent: '#e76f51' },
  { id: 1, x: 35, z: 6, rotY: -Math.PI / 2, accent: '#2ec4b6' },
  { id: 2, x: 46, z: -14, rotY: -Math.PI / 2, accent: '#f4a261' },
  { id: 3, x: 46, z: 14, rotY: -Math.PI / 2, accent: '#9b72ff' },
  { id: 4, x: -12, z: 33, rotY: Math.PI, accent: '#3d96e3' },
  { id: 5, x: 12, z: 33, rotY: Math.PI, accent: '#4cd480' },
];

const CRYSTAL_SPAWN_COORDS = [
  { x: -16, z: -56 },
  { x: -34, z: -68 },
  { x: -2, z: -74 },
  { x: 20, z: -70 },
  { x: -10, z: -92 },
  { x: -30, z: -46 },
  { x: 50, z: -64 },
  { x: -48, z: -84 },
  { x: 18, z: -96 },
  { x: 38, z: -82 },
];

const POND_CENTER = { x: 36, z: -46, radius: 13.5 };
const BRIDGE_START = { x: 88, z: -62, y: 3.35 };
const BRIDGE_END = { x: 114, z: -81, y: 5.82 };

export function mainIslandRadiusAt(angle) {
  const funlandLobe = Math.exp(-Math.pow(angle - 0.64, 2) / 0.18) * 18;
  return (
    134 +
    funlandLobe +
    Math.sin(angle * 3 + 0.4) * 5.2 +
    Math.cos(angle * 2 - 0.7) * 4.1 +
    Math.sin(angle * 5) * 2.2
  );
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function terrainHeightAt(x, z) {
  const dist = Math.hypot(x, z);
  const base = 3.2;

  let hill =
    Math.sin(x * 0.045) * Math.cos(z * 0.042) * 2.1 +
    Math.sin((x - z) * 0.065) * 0.8;

  if (z < -42 && x < 10) {
    hill += smoothstep(-42, -96, z) * smoothstep(10, -45, x) * 2.4;
  }

  const angle = Math.atan2(z, x);
  const rim = mainIslandRadiusAt(angle);
  const rimTaper = 1 - smoothstep(rim - 14, rim, dist);

  let flatWeight = 0;
  if (dist < 42) {
    flatWeight = Math.max(flatWeight, 1 - smoothstep(32, 42, dist));
  }
  for (let i = 0; i < VILLA_SPECS.length; i++) {
    const h = VILLA_SPECS[i];
    const hd = Math.hypot(x - h.x, z - h.z);
    if (hd < 12) flatWeight = Math.max(flatWeight, 1 - smoothstep(7, 12, hd));
  }
  for (let i = 0; i < SKY_TOWERS.length; i++) {
    const tw = SKY_TOWERS[i];
    const td = Math.hypot(x - tw.x, z - tw.z);
    if (td < 15) flatWeight = Math.max(flatWeight, 1 - smoothstep(9, 15, td));
  }
  for (let i = 0; i < COMMERCIAL_SPECS.length; i++) {
    const c = COMMERCIAL_SPECS[i];
    const cd = Math.hypot(x - c.x, z - c.z);
    if (cd < 12) flatWeight = Math.max(flatWeight, 1 - smoothstep(7, 12, cd));
  }
  // Market Booths flat zone
  const mktDist = Math.hypot(x - 40, z);
  if (mktDist < 22) flatWeight = Math.max(flatWeight, 1 - smoothstep(14, 22, mktDist));
  // Amusement Park SE Peninsula flat zone
  const funDist = Math.hypot(x - FUNLAND_CENTER.x, z - FUNLAND_CENTER.z);
  if (funDist < 34) flatWeight = Math.max(flatWeight, 1 - smoothstep(26, 34, funDist));
  // Refinery pad flat
  const refDist = Math.hypot(x - 10, z + 50);
  if (refDist < 11) flatWeight = Math.max(flatWeight, 1 - smoothstep(6, 11, refDist));
  // Skybridge start flat
  const brDist = Math.hypot(x - BRIDGE_START.x, z - BRIDGE_START.z);
  if (brDist < 11) flatWeight = Math.max(flatWeight, 1 - smoothstep(6, 11, brDist));

  let y = base + hill * (1 - flatWeight) * rimTaper;

  // Pond basin depression
  const pondDist = Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z);
  if (pondDist < POND_CENTER.radius + 3) {
    const dip = 1 - smoothstep(POND_CENTER.radius - 5, POND_CENTER.radius + 3, pondDist);
    y -= dip * 1.65;
  }

  // Waterfall stream channel
  if (x > 40 && x < 84 && z < -46 && z > -78) {
    const streamLineZ = -48 - (x - 40) * 0.62;
    const sd = Math.abs(z - streamLineZ);
    if (sd < 6) {
      y -= (1 - smoothstep(2.2, 6, sd)) * 1.1;
    }
  }

  return y;
}

// Exact flat top surface at MOSQUE_CENTER.baseY so avatar feet align cleanly
function mosqueHeightAt() {
  return MOSQUE_CENTER.baseY;
}

// Exact inverse rotation matching rotateLocalToWorld(cx, cz, rotY, lx, lz)
function pointInRotatedBox(px, pz, cx, cz, rotY, halfW, halfD) {
  const dx = px - cx;
  const dz = pz - cz;
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  const lx = dx * c - dz * s;
  const lz = dx * s + dz * c;
  return {
    inside: Math.abs(lx) <= halfW && Math.abs(lz) <= halfD,
    lx,
    lz,
  };
}

function rotateLocalToWorld(cx, cz, rotY, lx, lz) {
  const cos = Math.cos(rotY);
  const sin = Math.sin(rotY);
  return {
    x: cx + lx * cos + lz * sin,
    z: cz - lx * sin + lz * cos,
  };
}

function makeWorldAABBFromLocal(cx, cz, rotY, minLx, maxLx, minLz, maxLz) {
  const p1 = rotateLocalToWorld(cx, cz, rotY, minLx, minLz);
  const p2 = rotateLocalToWorld(cx, cz, rotY, maxLx, maxLz);
  const p3 = rotateLocalToWorld(cx, cz, rotY, minLx, maxLz);
  const p4 = rotateLocalToWorld(cx, cz, rotY, maxLx, minLz);
  return {
    minX: Math.min(p1.x, p2.x, p3.x, p4.x),
    maxX: Math.max(p1.x, p2.x, p3.x, p4.x),
    minZ: Math.min(p1.z, p2.z, p3.z, p4.z),
    maxZ: Math.max(p1.z, p2.z, p3.z, p4.z),
  };
}

export function getDistrictIdAt(x, z) {
  if (Math.hypot(x - MOSQUE_CENTER.x, z - MOSQUE_CENTER.z) < 52) {
    return 'shrine';
  }
  if (Math.hypot(x - FUNLAND_CENTER.x, z - FUNLAND_CENTER.z) < 38) {
    return 'funland';
  }
  if (Math.hypot(x, z) < 38 && z < 36 && z > -36) {
    return 'plaza';
  }
  if (z < -34) {
    return 'nature';
  }
  return 'residential';
}

export function detectSoftwareWebGL(renderer) {
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      const str = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '');
      if (/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(str)) {
        return true;
      }
    }
  } catch {
    // ignore
  }
  return false;
}

function makeSignTexture(plotNumber, ownerName, mode, lang = 'ar', prefixLabel = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#243447';
  ctx.beginPath();
  ctx.roundRect(6, 6, 372, 116, 18);
  ctx.fill();

  ctx.strokeStyle = ownerName ? '#f3b749' : '#6c849d';
  ctx.lineWidth = 4;
  ctx.stroke();

  const statusColor =
    mode === 'locked' ? '#e76f51' : mode === 'whitelist' ? '#f4a261' : '#57cc99';
  ctx.fillStyle = statusColor;
  ctx.beginPath();
  ctx.arc(40, 64, 13, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#f8f9fa';
  ctx.font = 'bold 26px "IBM Plex Sans Arabic", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const title = ownerName
    ? `#${plotNumber} · ${ownerName}`
    : prefixLabel || (lang === 'en' ? `Home #${plotNumber} (Vacant)` : `مسكن #${plotNumber} (متاح)`);
  ctx.fillText(title.slice(0, 24), 205, 48);

  ctx.fillStyle = '#cbd8e6';
  ctx.font = '600 20px "IBM Plex Sans Arabic", sans-serif';
  const sub =
    mode === 'locked'
      ? lang === 'en'
        ? 'Locked'
        : 'مغلق'
      : mode === 'whitelist'
        ? lang === 'en'
          ? 'Invite Only'
          : 'أشخاص محددون'
        : lang === 'en'
          ? 'Open'
          : 'مفتوح للزيارة';
  ctx.fillText(sub, 205, 88);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeShopSignTexture(title, accent, subtitle = '') {
  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 104;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#1b2836';
  ctx.beginPath();
  ctx.roundRect(4, 4, 412, 96, 16);
  ctx.fill();
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = '#fff9ee';
  ctx.font = subtitle ? 'bold 26px "IBM Plex Sans Arabic", sans-serif' : 'bold 30px "IBM Plex Sans Arabic", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(title).slice(0, 28), 210, subtitle ? 36 : 52);
  if (subtitle) {
    ctx.fillStyle = '#cbe0f5';
    ctx.font = '600 18px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(String(subtitle).slice(0, 32), 210, 74);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWorld(renderer, settings) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x88cbff);
  scene.fog = new THREE.FogExp2(0x9fd8ff, 0.0024);

  const disposables = [];
  const track = (item) => {
    disposables.push(item);
    return item;
  };

  const pmrem = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmrem.fromScene(roomEnv, 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.45;
  roomEnv.dispose();
  pmrem.dispose();
  disposables.push(envTarget);

  // Sky Dome
  const skyGeo = track(new THREE.SphereGeometry(520, 32, 20));
  const skyMat = track(
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        topColor: { value: new THREE.Color(0x2c78cc) },
        midColor: { value: new THREE.Color(0x7ac3f7) },
        bottomColor: { value: new THREE.Color(0xdcf1ff) },
      },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 midColor;
        uniform vec3 bottomColor;
        varying vec3 vWorldPos;
        void main() {
          float h = normalize(vWorldPos).y;
          vec3 col = mix(bottomColor, midColor, smoothstep(-0.15, 0.25, h));
          col = mix(col, topColor, smoothstep(0.25, 0.85, h));
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    })
  );
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  const sunDisc = new THREE.Mesh(
    track(new THREE.CircleGeometry(20, 24)),
    track(new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false }))
  );
  sunDisc.position.set(190, 165, -160);
  sunDisc.lookAt(0, 0, 0);
  scene.add(sunDisc);

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xcbe8ff, 0x5c7c48, 1.05);
  scene.add(hemiLight);

  const sunLight = new THREE.DirectionalLight(0xfff1d6, 2.05);
  sunLight.position.set(110, 130, 80);
  sunLight.castShadow = !!settings.shadows;
  sunLight.shadow.mapSize.set(2048, 2048);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 380;
  const sd = 155;
  sunLight.shadow.camera.left = -sd;
  sunLight.shadow.camera.right = sd;
  sunLight.shadow.camera.top = sd;
  sunLight.shadow.camera.bottom = -sd;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);

  const fillLight = new THREE.DirectionalLight(0x9bd2ff, 0.45);
  fillLight.position.set(-90, 50, -90);
  scene.add(fillLight);

  // Main Island Terrain Mesh (Expanded ~300m City)
  const buildIslandMesh = () => {
    const radialSegs = 96;
    const rings = 38;
    const positions = [];
    const colors = [];
    const indices = [];

    const cPlazaStone = new THREE.Color(0xdccfb8);
    const cRoadStone = new THREE.Color(0xc8baa2);
    const cFunlandTile = new THREE.Color(0xe6c99c);
    const cGrass = new THREE.Color(0x5bb85d);
    const cLush = new THREE.Color(0x499d56);
    const cSand = new THREE.Color(0xd9c58e);
    const cCliff = new THREE.Color(0x6e7b8b);

    const centerH = terrainHeightAt(0, 0);
    positions.push(0, centerH, 0);
    colors.push(cPlazaStone.r, cPlazaStone.g, cPlazaStone.b);

    for (let r = 1; r <= rings; r++) {
      const t = r / rings;
      for (let a = 0; a < radialSegs; a++) {
        const ang = (a / radialSegs) * Math.PI * 2;
        const rim = mainIslandRadiusAt(ang);
        const rad = t * rim;
        const x = Math.cos(ang) * rad;
        const z = Math.sin(ang) * rad;
        const y = terrainHeightAt(x, z);
        positions.push(x, y, z);

        let col = cGrass;
        const distCenter = Math.hypot(x, z);
        const pondDist = Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z);
        const funDist = Math.hypot(x - FUNLAND_CENTER.x, z - FUNLAND_CENTER.z);

        if (distCenter < 19) {
          col = cPlazaStone;
        } else if (funDist < 30) {
          col = cFunlandTile;
        } else if (
          (Math.abs(x) < 4.0 && Math.abs(z) < 88) ||
          (Math.abs(z) < 4.0 && x > -104 && x < 84) ||
          (z > 40 && z < 47 && Math.abs(x) < 48) ||
          (Math.abs(x - 40) < 12 && Math.abs(z) < 20)
        ) {
          col = cRoadStone;
        } else if (pondDist < POND_CENTER.radius + 2.2) {
          col = cSand;
        } else if (z < -34) {
          col = cLush;
        } else if (t > 0.94) {
          col = cCliff;
        }
        colors.push(col.r, col.g, col.b);
      }
    }

    for (let a = 0; a < radialSegs; a++) {
      const next = (a + 1) % radialSegs;
      indices.push(0, 1 + next, 1 + a);
    }
    for (let r = 1; r < rings; r++) {
      const rowA = 1 + (r - 1) * radialSegs;
      const rowB = 1 + r * radialSegs;
      for (let a = 0; a < radialSegs; a++) {
        const next = (a + 1) % radialSegs;
        indices.push(rowA + a, rowA + next, rowB + a);
        indices.push(rowA + next, rowB + next, rowB + a);
      }
    }

    const underStart = positions.length / 3;
    const outerRowStart = 1 + (rings - 1) * radialSegs;
    const underRings = [
      { scale: 0.96, depth: -8 },
      { scale: 0.68, depth: -25 },
      { scale: 0.34, depth: -44 },
    ];
    for (let ur = 0; ur < underRings.length; ur++) {
      const spec = underRings[ur];
      for (let a = 0; a < radialSegs; a++) {
        const ang = (a / radialSegs) * Math.PI * 2;
        const rim = mainIslandRadiusAt(ang) * spec.scale;
        const jag = Math.sin(ang * 9 + ur) * 3.5;
        const x = Math.cos(ang) * rim;
        const z = Math.sin(ang) * rim;
        const y = spec.depth + jag;
        positions.push(x, y, z);
        colors.push(
          cCliff.r * (0.9 - ur * 0.12),
          cCliff.g * (0.9 - ur * 0.12),
          cCliff.b * (0.92 - ur * 0.1)
        );
      }
    }
    const tipIndex = positions.length / 3;
    positions.push(0, -56, 0);
    colors.push(0.28, 0.33, 0.4);

    for (let a = 0; a < radialSegs; a++) {
      const next = (a + 1) % radialSegs;
      indices.push(outerRowStart + a, outerRowStart + next, underStart + a);
      indices.push(outerRowStart + next, underStart + next, underStart + a);
    }
    for (let ur = 0; ur < underRings.length - 1; ur++) {
      const rA = underStart + ur * radialSegs;
      const rB = underStart + (ur + 1) * radialSegs;
      for (let a = 0; a < radialSegs; a++) {
        const next = (a + 1) % radialSegs;
        indices.push(rA + a, rA + next, rB + a);
        indices.push(rA + next, rB + next, rB + a);
      }
    }
    const lastUnder = underStart + (underRings.length - 1) * radialSegs;
    for (let a = 0; a < radialSegs; a++) {
      const next = (a + 1) % radialSegs;
      indices.push(lastUnder + a, lastUnder + next, tipIndex);
    }

    const geo = track(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const mat = track(
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.88,
        metalness: 0.04,
        flatShading: true,
      })
    );
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = true;
    mesh.userData.isGround = true;
    scene.add(mesh);
    return mesh;
  };

  const mainGroundMesh = buildIslandMesh();

  // Al-Noor Grand Sky Mosque Floating Islet (92m diameter flat marble top flush with MOSQUE_CENTER.baseY)
  const buildMosqueIslet = () => {
    const group = new THREE.Group();
    const topGeo = track(new THREE.CylinderGeometry(MOSQUE_CENTER.radius, MOSQUE_CENTER.radius * 0.92, 3.6, 40));
    const topMat = track(
      new THREE.MeshStandardMaterial({ color: 0xeee6d5, roughness: 0.68, flatShading: true })
    );
    const topMesh = new THREE.Mesh(topGeo, topMat);
    // Top face sits at baseY - 1.8 + 1.8 = MOSQUE_CENTER.baseY
    topMesh.position.set(MOSQUE_CENTER.x, MOSQUE_CENTER.baseY - 1.8, MOSQUE_CENTER.z);
    topMesh.receiveShadow = true;
    topMesh.castShadow = true;
    topMesh.userData.isGround = true;
    group.add(topMesh);

    const rimGrass = new THREE.Mesh(
      track(new THREE.TorusGeometry(MOSQUE_CENTER.radius - 0.7, 0.95, 8, 40)),
      track(new THREE.MeshStandardMaterial({ color: 0x4aa660, roughness: 0.84, flatShading: true }))
    );
    rimGrass.rotation.x = Math.PI / 2;
    rimGrass.position.set(MOSQUE_CENTER.x, MOSQUE_CENTER.baseY - 0.15, MOSQUE_CENTER.z);
    group.add(rimGrass);

    const rockGeo = track(new THREE.ConeGeometry(MOSQUE_CENTER.radius * 0.9, 34, 20));
    const rockMat = track(
      new THREE.MeshStandardMaterial({ color: 0x677586, roughness: 0.92, flatShading: true })
    );
    const rock = new THREE.Mesh(rockGeo, rockMat);
    rock.rotation.x = Math.PI;
    rock.position.set(MOSQUE_CENTER.x, MOSQUE_CENTER.baseY - 20.6, MOSQUE_CENTER.z);
    group.add(rock);

    const floatOffsets = [
      [-158, -32, -8, 6.5],
      [158, 26, -12, 7.2],
      [-45, 148, -14, 5.8],
      [35, -148, -10, 6.0],
    ];
    for (const [fx, fz, fy, fr] of floatOffsets) {
      const fg = track(new THREE.DodecahedronGeometry(fr, 0));
      const fm = new THREE.Mesh(fg, rockMat);
      fm.position.set(fx, fy, fz);
      fm.scale.set(1.2, 0.8, 1.1);
      group.add(fm);
    }

    scene.add(group);
    return topMesh;
  };
  const shrineGroundMesh = buildMosqueIslet();

  // Pond Water & Twin Waterfalls
  const waterMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x2ec4b6,
      roughness: 0.16,
      metalness: 0.18,
      transparent: true,
      opacity: 0.86,
    })
  );
  const pondWater = new THREE.Mesh(
    track(new THREE.CircleGeometry(POND_CENTER.radius + 0.5, 28)),
    waterMat
  );
  pondWater.rotation.x = -Math.PI / 2;
  pondWater.position.set(POND_CENTER.x, 2.55, POND_CENTER.z);
  scene.add(pondWater);

  // Wooden Bridge over Pond + safety rails
  const pondBridgeY = 3.35;
  const woodMat = track(new THREE.MeshStandardMaterial({ color: 0x9b643b, roughness: 0.85 }));
  const darkWoodMat = track(new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.88 }));
  const stoneMat = track(new THREE.MeshStandardMaterial({ color: 0xd6cbb8, roughness: 0.78 }));

  const pondBridge = new THREE.Mesh(track(new THREE.BoxGeometry(10, 0.35, 3.2)), woodMat);
  pondBridge.position.set(POND_CENTER.x, pondBridgeY - 0.17, POND_CENTER.z);
  pondBridge.castShadow = true;
  pondBridge.receiveShadow = true;
  pondBridge.userData.isGround = true;
  scene.add(pondBridge);
  for (const rZ of [-1.45, 1.45]) {
    const pRail = new THREE.Mesh(track(new THREE.BoxGeometry(10, 0.14, 0.14)), darkWoodMat);
    pRail.position.set(POND_CENTER.x, pondBridgeY + 0.82, POND_CENTER.z + rZ);
    scene.add(pRail);
  }

  // Twin Waterfalls pouring off NE cliff
  const waterfallMeshes = [];
  const wfMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x5be3d8,
      emissive: 0x16697a,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.78,
      roughness: 0.2,
    })
  );
  const wfCoords = [
    { x: 79, z: -69, rotY: -0.65 },
    { x: 67, z: -79, rotY: -0.45 },
  ];
  for (const wf of wfCoords) {
    const col = new THREE.Mesh(track(new THREE.BoxGeometry(3.8, 28, 0.9)), wfMat);
    col.position.set(wf.x, -11, wf.z);
    col.rotation.y = wf.rotY;
    scene.add(col);
    waterfallMeshes.push(col);
  }

  // Suspended Skybridge to Al-Noor Mosque Islet
  const bridgeVec = new THREE.Vector3(
    BRIDGE_END.x - BRIDGE_START.x,
    BRIDGE_END.y - BRIDGE_START.y,
    BRIDGE_END.z - BRIDGE_START.z
  );
  const bridgeLen = bridgeVec.length();
  const bridgeMid = new THREE.Vector3(
    (BRIDGE_START.x + BRIDGE_END.x) * 0.5,
    (BRIDGE_START.y + BRIDGE_END.y) * 0.5,
    (BRIDGE_START.z + BRIDGE_END.z) * 0.5
  );
  const bridgeYaw = Math.atan2(bridgeVec.x, bridgeVec.z);
  const bridgePitch = -Math.asin(bridgeVec.y / bridgeLen);

  const skybridgeGroup = new THREE.Group();
  skybridgeGroup.position.copy(bridgeMid);
  skybridgeGroup.rotation.order = 'YXZ';
  skybridgeGroup.rotation.y = bridgeYaw;
  skybridgeGroup.rotation.x = bridgePitch;

  const plankMesh = new THREE.Mesh(track(new THREE.BoxGeometry(5.4, 0.36, bridgeLen + 2.4)), woodMat);
  plankMesh.position.y = -0.18;
  plankMesh.receiveShadow = true;
  plankMesh.castShadow = true;
  plankMesh.userData.isGround = true;
  skybridgeGroup.add(plankMesh);

  const bLanternMat = track(
    new THREE.MeshStandardMaterial({ color: 0xffe49c, emissive: 0xf4b942, emissiveIntensity: 0.95 })
  );
  for (const side of [-2.55, 2.55]) {
    const rail = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 0.18, bridgeLen + 2.4)), darkWoodMat);
    rail.position.set(side, 0.95, 0);
    skybridgeGroup.add(rail);
    for (let s = -bridgeLen * 0.45; s <= bridgeLen * 0.45; s += 5.5) {
      const post = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 1.1, 0.24)), darkWoodMat);
      post.position.set(side, 0.5, s);
      const cap = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.18, 0)), bLanternMat);
      cap.position.set(side, 1.18, s);
      skybridgeGroup.add(post, cap);
    }
  }
  scene.add(skybridgeGroup);

  // World registries
  const colliders = [];
  const boxColliders = [];
  const interactables = [];
  const beacons = [];
  const crystalNodes = [];
  const housePlots = []; // 0..119 (0..23 Physical Villas, 24..119 Sky Apartments)
  const walkableFloors = []; // { minX, maxX, minZ, maxZ, y, houseId? }
  const trampolines = []; // { x, z, radius, y }
  const marketBooths = [];
  const fruitTrees = [];

  // Central Sky Fountain (Interactive Wishing Fountain — shifted to Plaza South-Center (0, 12) in front of Royal Palace)
  const plazaY = terrainHeightAt(0, 12);
  const fountainGroup = new THREE.Group();
  fountainGroup.position.set(0, plazaY, 12);
  const fBase = new THREE.Mesh(track(new THREE.CylinderGeometry(3.8, 4.2, 0.85, 16)), stoneMat);
  fBase.position.y = 0.42;
  fBase.castShadow = true;
  fBase.receiveShadow = true;
  fountainGroup.add(fBase);
  const fWater = new THREE.Mesh(track(new THREE.CylinderGeometry(3.25, 3.25, 0.55, 16)), waterMat);
  fWater.position.y = 0.65;
  fountainGroup.add(fWater);
  const fPillar = new THREE.Mesh(track(new THREE.CylinderGeometry(0.65, 0.92, 2.7, 12)), stoneMat);
  fPillar.position.y = 1.55;
  fPillar.castShadow = true;
  fountainGroup.add(fPillar);
  const fTopBowl = new THREE.Mesh(track(new THREE.CylinderGeometry(1.55, 0.55, 0.6, 12)), stoneMat);
  fTopBowl.position.y = 2.8;
  fountainGroup.add(fTopBowl);
  scene.add(fountainGroup);
  colliders.push({ x: 0, z: 12, radius: 4.1 });
  interactables.push({
    id: 'plaza-fountain',
    type: 'fountainWish',
    x: 0,
    y: plazaY + 1.4,
    z: 12,
    radius: 5.6,
    promptKey: 'fountainWishPrompt',
  });

  // Helper to spawn sittable wooden benches
  const benchGeo = track(new THREE.BoxGeometry(2.6, 0.45, 0.9));
  const benchBackGeo = track(new THREE.BoxGeometry(2.6, 0.55, 0.14));
  const addBench = (id, bx, bz, brot) => {
    const by = terrainHeightAt(bx, bz);
    const bg = new THREE.Group();
    bg.position.set(bx, by, bz);
    bg.rotation.y = brot;
    const seat = new THREE.Mesh(benchGeo, woodMat);
    seat.position.y = 0.38;
    seat.castShadow = true;
    const back = new THREE.Mesh(benchBackGeo, darkWoodMat);
    back.position.set(0, 0.78, -0.36);
    bg.add(seat, back);
    scene.add(bg);
    colliders.push({ x: bx, z: bz, radius: 0.95 });
    interactables.push({
      id: `bench-${id}`,
      type: 'sitBench',
      x: bx,
      y: by + 0.6,
      z: bz,
      seatX: bx,
      seatY: by + 0.52,
      seatZ: bz,
      seatYaw: brot,
      radius: 2.5,
      promptKey: 'sitBenchPrompt',
    });
  };

  [
    [12.5, 11, -Math.PI * 0.75],
    [-12.5, 11, Math.PI * 0.75],
    [12.5, -11, -Math.PI * 0.25],
    [-12.5, -11, Math.PI * 0.25],
    [82, 54, Math.PI * 0.25],
    [106, 60, -Math.PI * 0.25],
    [22, -46, Math.PI * 0.5],
    [-10, -40, 0],
  ].forEach(([bx, bz, brot], idx) => addBench(idx, bx, bz, brot));

  // Street Snack Carts (Plaza & Funland)
  const buildSnackCart = (id, x, z, rotY) => {
    const y = terrainHeightAt(x, z);
    const cg = new THREE.Group();
    cg.position.set(x, y, z);
    cg.rotation.y = rotY;
    const body = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.4, 1.3, 1.3)),
      track(new THREE.MeshStandardMaterial({ color: 0xf4a261, roughness: 0.7 }))
    );
    body.position.y = 0.75;
    body.castShadow = true;
    const canopy = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.7, 0.22, 1.6)),
      track(new THREE.MeshStandardMaterial({ color: 0xe76f51, roughness: 0.65 }))
    );
    canopy.position.y = 2.35;
    const signTex = track(makeShopSignTexture('وجبات سريعة · Snacks', '#ffd166'));
    const sign = new THREE.Mesh(track(new THREE.PlaneGeometry(2.1, 0.55)), track(new THREE.MeshBasicMaterial({ map: signTex })));
    sign.position.set(0, 1.95, 0.72);
    cg.add(body, canopy, sign);
    scene.add(cg);
    colliders.push({ x, z, radius: 1.3 });
    interactables.push({
      id: `snack-cart-${id}`,
      type: 'snackCart',
      x,
      y: y + 1.2,
      z,
      radius: 3.1,
      promptKey: 'snackCartPrompt',
    });
  };
  buildSnackCart('plaza', -11, 22, 0.4);
  buildSnackCart('funland', 96, 68, 0);

  // Sky Bank & Friend Money Transfer Kiosk (0, -24)
  const bankY = terrainHeightAt(0, -24);
  const bankGroup = new THREE.Group();
  bankGroup.position.set(0, bankY, -24);
  const bankBase = new THREE.Mesh(
    track(new THREE.BoxGeometry(4.2, 3.0, 2.2)),
    track(new THREE.MeshStandardMaterial({ color: 0x203a54, roughness: 0.55, metalness: 0.25 }))
  );
  bankBase.position.y = 1.5;
  bankBase.castShadow = true;
  const bankTrim = new THREE.Mesh(
    track(new THREE.BoxGeometry(4.5, 0.45, 2.5)),
    track(new THREE.MeshStandardMaterial({ color: 0xf2b44b, roughness: 0.4, metalness: 0.5 }))
  );
  bankTrim.position.y = 3.1;
  const bankScreen = new THREE.Mesh(
    track(new THREE.PlaneGeometry(3.2, 0.85)),
    track(new THREE.MeshBasicMaterial({ map: track(makeShopSignTexture('بنك السماء · Sky Bank', '#f2b44b')) }))
  );
  bankScreen.position.set(0, 2.2, 1.14);
  bankGroup.add(bankBase, bankTrim, bankScreen);
  scene.add(bankGroup);
  boxColliders.push({
    ...makeWorldAABBFromLocal(0, -24, 0, -2.1, 2.1, -1.1, 1.1),
    yTop: bankY + 3.4,
    active: true,
  });
  interactables.push({
    id: 'sky-bank',
    type: 'bank',
    x: 0,
    y: bankY + 1.4,
    z: -21.8,
    radius: 3.4,
    promptKey: 'openBankPrompt',
  });

  // 6 Live Market Project Booths
  MARKET_BOOTH_SPECS.forEach((sp) => {
    const by = terrainHeightAt(sp.x, sp.z);
    const bg = new THREE.Group();
    bg.position.set(sp.x, by, sp.z);
    bg.rotation.y = sp.rotY;

    const counter = new THREE.Mesh(track(new THREE.BoxGeometry(4.2, 1.1, 2.2)), woodMat);
    counter.position.y = 0.55;
    counter.castShadow = true;
    bg.add(counter);

    const roof = new THREE.Mesh(
      track(new THREE.BoxGeometry(4.6, 0.35, 2.8)),
      track(new THREE.MeshStandardMaterial({ color: sp.accent, roughness: 0.72 }))
    );
    roof.position.y = 3.1;
    roof.castShadow = true;
    bg.add(roof);

    for (const px of [-1.9, 1.9]) {
      for (const pz of [-0.9, 0.9]) {
        const p = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 2.2, 0.18)), darkWoodMat);
        p.position.set(px, 2.0, pz);
        bg.add(p);
      }
    }

    const signTex = track(makeShopSignTexture(`كشك #${sp.id + 1} (متاح)`, sp.accent));
    const signMat = track(new THREE.MeshBasicMaterial({ map: signTex }));
    const sign = new THREE.Mesh(track(new THREE.PlaneGeometry(3.8, 0.92)), signMat);
    sign.position.set(0, 2.5, 1.38);
    bg.add(sign);

    scene.add(bg);
    boxColliders.push({
      ...makeWorldAABBFromLocal(sp.x, sp.z, sp.rotY, -2.1, 2.1, -1.1, 1.1),
      yTop: by + 3.4,
      active: true,
    });
    const front = rotateLocalToWorld(sp.x, sp.z, sp.rotY, 0, 2.1);
    const boothRecord = {
      id: sp.id,
      x: sp.x,
      z: sp.z,
      frontX: front.x,
      frontZ: front.z,
      accent: sp.accent,
      signMat,
      signTex,
      roofMat: roof.material,
      ownerName: '',
      bizTitle: '',
    };
    marketBooths.push(boothRecord);

    interactables.push({
      id: `market-booth-${sp.id}`,
      type: 'marketBooth',
      boothId: sp.id,
      x: front.x,
      y: by + 1.2,
      z: front.z,
      radius: 3.1,
      promptKey: 'boothEmptyPrompt',
    });
  });

  // Campfire at South-East Plaza Edge (12, 24)
  const campY = terrainHeightAt(12, 24);
  const campGroup = new THREE.Group();
  campGroup.position.set(12, campY, 24);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const st = new THREE.Mesh(
      track(new THREE.DodecahedronGeometry(0.45, 0)),
      track(new THREE.MeshStandardMaterial({ color: 0x6f7b8a, roughness: 0.9 }))
    );
    st.position.set(Math.cos(ang) * 1.4, 0.25, Math.sin(ang) * 1.4);
    campGroup.add(st);
  }
  const emberMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xff7b29,
      emissive: 0xff5400,
      emissiveIntensity: 1.6,
      roughness: 0.4,
    })
  );
  const flameMesh = new THREE.Mesh(track(new THREE.ConeGeometry(0.65, 1.5, 6)), emberMat);
  flameMesh.position.y = 0.85;
  campGroup.add(flameMesh);
  const campLight = new THREE.PointLight(0xff8c3a, 2.2, 16);
  campLight.position.y = 1.6;
  campGroup.add(campLight);
  scene.add(campGroup);
  colliders.push({ x: 12, z: 24, radius: 1.65 });
  interactables.push({
    id: 'plaza-campfire',
    type: 'campfire',
    x: 12,
    y: campY + 1,
    z: 24,
    radius: 3.4,
    promptKey: 'stokeCampfire',
  });

  // Crystal Refinery Station (10, -50)
  const refY = terrainHeightAt(10, -50);
  const refGroup = new THREE.Group();
  refGroup.position.set(10, refY, -50);
  const refPad = new THREE.Mesh(
    track(new THREE.CylinderGeometry(3.4, 3.8, 0.45, 12)),
    track(new THREE.MeshStandardMaterial({ color: 0x2f4858, roughness: 0.65 }))
  );
  refPad.position.y = 0.22;
  refPad.receiveShadow = true;
  refGroup.add(refPad);
  const refOrb = new THREE.Mesh(
    track(new THREE.OctahedronGeometry(1.1, 0)),
    track(
      new THREE.MeshStandardMaterial({
        color: 0x4deeea,
        emissive: 0x00b4d8,
        emissiveIntensity: 1.1,
        roughness: 0.2,
      })
    )
  );
  refOrb.position.y = 2.6;
  refGroup.add(refOrb);
  scene.add(refGroup);
  colliders.push({ x: 10, z: -50, radius: 1.6 });
  interactables.push({
    id: 'crystal-refinery',
    type: 'refinery',
    x: 10,
    y: refY + 2,
    z: -50,
    radius: 4.5,
    promptKey: 'openCrystalRefinery',
  });

  // 10 Renewable Energy Crystals
  const crystalGeo = track(new THREE.OctahedronGeometry(0.75, 0));
  const crystalMat = track(
    new THREE.MeshStandardMaterial({
      color: 0x6fffe9,
      emissive: 0x00c2d1,
      emissiveIntensity: 0.95,
      roughness: 0.15,
      metalness: 0.2,
    })
  );
  CRYSTAL_SPAWN_COORDS.forEach((coord, idx) => {
    const cy = terrainHeightAt(coord.x, coord.z);
    const mesh = new THREE.Mesh(crystalGeo, crystalMat);
    mesh.position.set(coord.x, cy + 1.15, coord.z);
    mesh.scale.set(0.85, 1.5, 0.85);
    mesh.castShadow = true;
    scene.add(mesh);
    const node = {
      id: `crystal-${idx}`,
      x: coord.x,
      baseY: cy + 1.15,
      z: coord.z,
      mesh,
      available: true,
      respawnAt: 0,
    };
    crystalNodes.push(node);
    interactables.push({
      id: node.id,
      type: 'crystal',
      crystalIndex: idx,
      x: coord.x,
      y: cy + 1.2,
      z: coord.z,
      radius: 3.0,
      promptKey: 'collectCrystal',
    });
  });

  // ==========================================================
  // AL-NOOR GRAND SKY MOSQUE & DHIKR PAVILION (92m NE Island)
  // ==========================================================
  const mBaseY = MOSQUE_CENTER.baseY;
  const mosqueGroup = new THREE.Group();
  mosqueGroup.position.set(MOSQUE_CENTER.x, mBaseY, MOSQUE_CENTER.z);

  const mMarbleMat = track(new THREE.MeshStandardMaterial({ color: 0xf8f3e8, roughness: 0.52 }));
  const mCreamTrimMat = track(new THREE.MeshStandardMaterial({ color: 0xded2bc, roughness: 0.65 }));
  const mEmeraldMat = track(new THREE.MeshStandardMaterial({ color: 0x15734e, roughness: 0.42, metalness: 0.16 }));
  const mGoldMat = track(new THREE.MeshStandardMaterial({ color: 0xf5c44c, emissive: 0x996b14, emissiveIntensity: 0.38, metalness: 0.72, roughness: 0.26 }));
  const mCarpetMat = track(new THREE.MeshStandardMaterial({ color: 0x196348, roughness: 0.92 }));
  const mCarpetBorderMat = track(new THREE.MeshStandardMaterial({ color: 0xc99636, roughness: 0.78 }));
  const mLanternGlowMat = track(new THREE.MeshStandardMaterial({ color: 0xffe48f, emissive: 0xf4a836, emissiveIntensity: 1.05 }));

  // Monumental Prayer Hall Sanctuary (28m x 24m x 8.4m high, centered locally at (5, 0, -10))
  const hallW = 28;
  const hallD = 24;
  const wallH = 8.4;
  const hallCenterX = MOSQUE_CENTER.x + 5;
  const hallCenterZ = MOSQUE_CENTER.z - 10;

  const hallGroup = new THREE.Group();
  hallGroup.position.set(5, 0, -10);

  // Stepped marble platform & rich emerald prayer carpet
  const carpetTrim = new THREE.Mesh(track(new THREE.BoxGeometry(hallW - 0.6, 0.07, hallD - 0.6)), mCarpetBorderMat);
  carpetTrim.position.y = 0.035;
  carpetTrim.receiveShadow = true;
  const carpet = new THREE.Mesh(track(new THREE.BoxGeometry(hallW - 1.6, 0.09, hallD - 1.6)), mCarpetMat);
  carpet.position.y = 0.05;
  carpet.receiveShadow = true;
  hallGroup.add(carpetTrim, carpet);

  // Back Qibla Wall with Grand Golden Mihrab + Stepped Wooden Minbar
  const mBackWall = new THREE.Mesh(track(new THREE.BoxGeometry(hallW, wallH, 0.55)), mMarbleMat);
  mBackWall.position.set(0, wallH * 0.5, -hallD * 0.5 + 0.28);
  mBackWall.castShadow = true;
  hallGroup.add(mBackWall);

  const mihrabArch = new THREE.Mesh(track(new THREE.CylinderGeometry(2.1, 2.1, 6.0, 18, 1, false, 0, Math.PI)), mGoldMat);
  mihrabArch.position.set(0, 3.1, -hallD * 0.5 + 0.65);
  const mihrabDome = new THREE.Mesh(track(new THREE.SphereGeometry(2.1, 16, 10, 0, Math.PI, 0, Math.PI * 0.5)), mEmeraldMat);
  mihrabDome.position.set(0, 6.1, -hallD * 0.5 + 0.65);
  hallGroup.add(mihrabArch, mihrabDome);

  // Raised Minbar beside Mihrab
  for (let s = 0; s < 4; s++) {
    const step = new THREE.Mesh(track(new THREE.BoxGeometry(1.5, 0.45 * (s + 1), 0.7)), darkWoodMat);
    step.position.set(4.0, 0.225 * (s + 1), -hallD * 0.5 + 3.2 - s * 0.68);
    hallGroup.add(step);
  }
  const minbarCanopy = new THREE.Mesh(track(new THREE.ConeGeometry(1.05, 1.8, 6)), mGoldMat);
  minbarCanopy.position.set(4.0, 4.4, -hallD * 0.5 + 1.15);
  hallGroup.add(minbarCanopy);

  // Left & Right colonnade walls with recessed arched accents
  for (const sx of [-hallW * 0.5 + 0.28, hallW * 0.5 - 0.28]) {
    const sw = new THREE.Mesh(track(new THREE.BoxGeometry(0.55, wallH, hallD)), mMarbleMat);
    sw.position.set(sx, wallH * 0.5, 0);
    sw.castShadow = true;
    hallGroup.add(sw);
    for (let pz = -7.5; pz <= 7.5; pz += 5.0) {
      const pilaster = new THREE.Mesh(track(new THREE.BoxGeometry(0.8, wallH + 0.3, 0.9)), mCreamTrimMat);
      pilaster.position.set(sx, wallH * 0.5, pz);
      hallGroup.add(pilaster);
    }
  }

  // Front facade framing wide 6.4m arched main portal
  for (const px of [-hallW * 0.5 + 5.4, hallW * 0.5 - 5.4]) {
    const fp = new THREE.Mesh(track(new THREE.BoxGeometry(10.8, wallH, 0.55)), mMarbleMat);
    fp.position.set(px, wallH * 0.5, hallD * 0.5 - 0.28);
    fp.castShadow = true;
    hallGroup.add(fp);
  }
  const fLint = new THREE.Mesh(track(new THREE.BoxGeometry(6.6, 2.3, 0.65)), mMarbleMat);
  fLint.position.set(0, wallH - 1.15, hallD * 0.5 - 0.28);
  const portalTrim = new THREE.Mesh(track(new THREE.TorusGeometry(3.2, 0.26, 8, 20, Math.PI)), mGoldMat);
  portalTrim.position.set(0, 5.1, hallD * 0.5 + 0.05);
  hallGroup.add(fLint, portalTrim);

  // Interior Marble Columns (6 symmetrical pillars)
  for (const cx of [-7.2, 7.2]) {
    for (const cz of [-5.0, 1.5, 7.5]) {
      const col = new THREE.Mesh(track(new THREE.CylinderGeometry(0.46, 0.56, wallH, 12)), mCreamTrimMat);
      col.position.set(cx, wallH * 0.5, cz);
      col.castShadow = true;
      const cap = new THREE.Mesh(track(new THREE.CylinderGeometry(0.75, 0.48, 0.55, 12)), mGoldMat);
      cap.position.set(cx, wallH - 0.3, cz);
      hallGroup.add(col, cap);
      colliders.push({ x: hallCenterX + cx, z: hallCenterZ + cz, radius: 0.6 });
    }
  }

  // Grand Mosque Signboard above Main Portal
  const mosqueSignTex = track(makeShopSignTexture('مسجد النور الكبير · Al-Noor Grand Mosque', '#f5c44c', 'قرآن كريم · ٨ قراء · مجالس ذكر'));
  const mosqueSign = new THREE.Mesh(
    track(new THREE.PlaneGeometry(7.6, 1.65)),
    track(new THREE.MeshBasicMaterial({ map: mosqueSignTex }))
  );
  mosqueSign.position.set(0, wallH + 1.0, hallD * 0.5 + 0.14);
  hallGroup.add(mosqueSign);

  // Roof + Giant Central Emerald Dome + 2 Flanking Wing Domes + Golden Crescents
  const mosqueRoofGroup = new THREE.Group();
  const roofSlab = new THREE.Mesh(track(new THREE.BoxGeometry(hallW + 1.2, 0.55, hallD + 1.2)), mMarbleMat);
  roofSlab.position.y = wallH + 0.28;
  roofSlab.castShadow = true;
  mosqueRoofGroup.add(roofSlab);

  // Central Drum & Giant Dome
  const domeDrum = new THREE.Mesh(track(new THREE.CylinderGeometry(7.3, 7.6, 2.0, 28)), mMarbleMat);
  domeDrum.position.set(0, wallH + 1.3, -1.0);
  const dome = new THREE.Mesh(
    track(new THREE.SphereGeometry(7.2, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56)),
    mEmeraldMat
  );
  dome.position.set(0, wallH + 2.2, -1.0);
  dome.castShadow = true;
  const spire = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.2, 2.6, 10)), mGoldMat);
  spire.position.set(0, wallH + 10.2, -1.0);
  const crescent = new THREE.Mesh(track(new THREE.TorusGeometry(0.85, 0.15, 10, 22, Math.PI * 1.45)), mGoldMat);
  crescent.position.set(0, wallH + 12.0, -1.0);
  crescent.rotation.z = 0.6;
  mosqueRoofGroup.add(domeDrum, dome, spire, crescent);

  // Twin Wing Domes
  for (const wx of [-10.0, 10.0]) {
    const wDrum = new THREE.Mesh(track(new THREE.CylinderGeometry(3.5, 3.7, 1.2, 20)), mMarbleMat);
    wDrum.position.set(wx, wallH + 0.9, 0);
    const wDome = new THREE.Mesh(
      track(new THREE.SphereGeometry(3.45, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.55)),
      mEmeraldMat
    );
    wDome.position.set(wx, wallH + 1.5, 0);
    wDome.castShadow = true;
    const wSpire = new THREE.Mesh(track(new THREE.CylinderGeometry(0.08, 0.12, 1.5, 8)), mGoldMat);
    wSpire.position.set(wx, wallH + 5.3, 0);
    mosqueRoofGroup.add(wDrum, wDome, wSpire);
  }
  hallGroup.add(mosqueRoofGroup);

  // Grand Quran Lectern inside Prayer Hall
  const lectern = new THREE.Mesh(track(new THREE.BoxGeometry(1.15, 1.15, 0.85)), mGoldMat);
  lectern.position.set(0, 0.58, -5.5);
  const quranBook = new THREE.Mesh(
    track(new THREE.BoxGeometry(0.85, 0.16, 0.62)),
    track(new THREE.MeshStandardMaterial({ color: 0x0f5132, roughness: 0.55 }))
  );
  quranBook.position.set(0, 1.22, -5.5);
  quranBook.rotation.x = 0.25;
  hallGroup.add(lectern, quranBook);

  // Inner Prayer Row Cushions (4 peaceful sittable cushions inside)
  const innerCushGeo = track(new THREE.CylinderGeometry(0.55, 0.6, 0.2, 12));
  const innerCushMat = track(new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.8 }));
  for (const cx of [-3.4, -1.4, 1.4, 3.4]) {
    const ic = new THREE.Mesh(innerCushGeo, innerCushMat);
    ic.position.set(cx, 0.14, 1.2);
    hallGroup.add(ic);
    const wx = hallCenterX + cx;
    const wz = hallCenterZ + 1.2;
    interactables.push({
      id: `mosque-prayer-seat-${cx}`,
      type: 'dhikrSeat',
      x: wx,
      y: mBaseY + 0.5,
      z: wz,
      seatX: wx,
      seatY: mBaseY + 0.28,
      seatZ: wz,
      seatYaw: Math.PI,
      radius: 1.85,
      promptKey: 'dhikrSeatPrompt',
    });
  }

  // 4 Towering Twin-Balcony Minarets at All 4 Corners of the Mosque
  const minaretOffsets = [
    [-hallW * 0.5 - 2.2, -hallD * 0.5 - 1.2],
    [hallW * 0.5 + 2.2, -hallD * 0.5 - 1.2],
    [-hallW * 0.5 - 2.2, hallD * 0.5 + 1.2],
    [hallW * 0.5 + 2.2, hallD * 0.5 + 1.2],
  ];
  for (const [mx, mz] of minaretOffsets) {
    const minaret = new THREE.Group();
    minaret.position.set(mx, 0, mz);
    const mBase = new THREE.Mesh(track(new THREE.BoxGeometry(3.2, 4.0, 3.2)), mCreamTrimMat);
    mBase.position.y = 2.0;
    const mShaft = new THREE.Mesh(track(new THREE.CylinderGeometry(1.25, 1.6, 17.5, 14)), mMarbleMat);
    mShaft.position.y = 12.2;
    mShaft.castShadow = true;
    const mBalcony1 = new THREE.Mesh(track(new THREE.CylinderGeometry(2.15, 1.8, 0.7, 14)), mGoldMat);
    mBalcony1.position.y = 13.5;
    const mBalcony2 = new THREE.Mesh(track(new THREE.CylinderGeometry(1.9, 1.6, 0.65, 14)), mGoldMat);
    mBalcony2.position.y = 19.2;
    const mCap = new THREE.Mesh(track(new THREE.ConeGeometry(1.42, 3.6, 14)), mEmeraldMat);
    mCap.position.y = 22.8;
    const mFinial = new THREE.Mesh(track(new THREE.TorusGeometry(0.62, 0.11, 8, 18, Math.PI * 1.4)), mGoldMat);
    mFinial.position.y = 25.4;
    mFinial.rotation.z = 0.5;
    minaret.add(mBase, mShaft, mBalcony1, mBalcony2, mCap, mFinial);
    hallGroup.add(minaret);
    colliders.push({ x: hallCenterX + mx, z: hallCenterZ + mz, radius: 2.0 });
  }

  mosqueGroup.add(hallGroup);

  // Wall Colliders for Grand Mosque Hall (leaving front 6.4m portal open)
  boxColliders.push(
    { ...makeWorldAABBFromLocal(hallCenterX, hallCenterZ, 0, -14.2, 14.2, -12.2, -11.6), yTop: mBaseY + wallH, active: true },
    { ...makeWorldAABBFromLocal(hallCenterX, hallCenterZ, 0, -14.2, -13.6, -12.2, 12.2), yTop: mBaseY + wallH, active: true },
    { ...makeWorldAABBFromLocal(hallCenterX, hallCenterZ, 0, 13.6, 14.2, -12.2, 12.2), yTop: mBaseY + wallH, active: true },
    { ...makeWorldAABBFromLocal(hallCenterX, hallCenterZ, 0, -14.2, -3.2, 11.6, 12.2), yTop: mBaseY + wallH, active: true },
    { ...makeWorldAABBFromLocal(hallCenterX, hallCenterZ, 0, 3.2, 14.2, 11.6, 12.2), yTop: mBaseY + wallH, active: true }
  );
  colliders.push({ x: hallCenterX, z: hallCenterZ - 5.5, radius: 0.85 });

  interactables.push({
    id: 'mosque-quran-lectern',
    type: 'mosqueQuran',
    x: hallCenterX,
    y: mBaseY + 1.3,
    z: hallCenterZ - 5.5,
    radius: 4.0,
    promptKey: 'mosqueQuranPrompt',
  });

  // Grand Multi-Tier Courtyard Ablution Fountain (Wudu / Refresh)
  const wuduX = MOSQUE_CENTER.x - 4;
  const wuduZ = MOSQUE_CENTER.z + 15;
  const wuduGroup = new THREE.Group();
  wuduGroup.position.set(-4, 0, 15);
  const wuduBasin = new THREE.Mesh(track(new THREE.CylinderGeometry(3.8, 4.2, 0.85, 16)), mMarbleMat);
  wuduBasin.position.y = 0.42;
  const wuduWater = new THREE.Mesh(track(new THREE.CylinderGeometry(3.35, 3.35, 0.55, 16)), waterMat);
  wuduWater.position.y = 0.65;
  const wuduTier = new THREE.Mesh(track(new THREE.CylinderGeometry(1.4, 1.7, 1.25, 12)), mMarbleMat);
  wuduTier.position.y = 1.2;
  const wuduSpire = new THREE.Mesh(track(new THREE.ConeGeometry(0.45, 1.1, 10)), mGoldMat);
  wuduSpire.position.y = 2.35;
  wuduGroup.add(wuduBasin, wuduWater, wuduTier, wuduSpire);
  mosqueGroup.add(wuduGroup);
  colliders.push({ x: wuduX, z: wuduZ, radius: 4.0 });
  interactables.push({
    id: 'mosque-wudu',
    type: 'wuduFountain',
    x: wuduX,
    y: mBaseY + 1.2,
    z: wuduZ,
    radius: 5.4,
    promptKey: 'wuduFountainPrompt',
  });

  // Grand Dhikr & Knowledge Pavilion (مجلس الذكر الكبير) with 10 Sittable Cushions
  const dhikrCenterX = MOSQUE_CENTER.x - 20.5;
  const dhikrCenterZ = MOSQUE_CENTER.z + 10.5;
  const dhikrGroup = new THREE.Group();
  dhikrGroup.position.set(-20.5, 0, 10.5);
  const dhikrRing = new THREE.Mesh(track(new THREE.CylinderGeometry(7.8, 7.9, 0.08, 32)), mCarpetBorderMat);
  dhikrRing.position.y = 0.04;
  const dhikrMat = new THREE.Mesh(track(new THREE.CylinderGeometry(7.2, 7.3, 0.1, 32)), mCarpetMat);
  dhikrMat.position.y = 0.06;
  dhikrMat.receiveShadow = true;
  dhikrGroup.add(dhikrRing, dhikrMat);

  const dhikrLantern = new THREE.Mesh(
    track(new THREE.OctahedronGeometry(0.58, 0)),
    mLanternGlowMat
  );
  dhikrLantern.position.y = 1.45;
  const lanternStand = new THREE.Mesh(track(new THREE.CylinderGeometry(0.18, 0.34, 1.05, 10)), mGoldMat);
  lanternStand.position.y = 0.52;
  dhikrGroup.add(lanternStand, dhikrLantern);
  colliders.push({ x: dhikrCenterX, z: dhikrCenterZ, radius: 0.65 });

  const cushionGeo = track(new THREE.CylinderGeometry(0.62, 0.68, 0.24, 14));
  const cushionMat = track(new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.78 }));
  for (let i = 0; i < 10; i++) {
    const ang = (i / 10) * Math.PI * 2;
    const lx = Math.cos(ang) * 5.2;
    const lz = Math.sin(ang) * 5.2;
    const cush = new THREE.Mesh(cushionGeo, cushionMat);
    cush.position.set(lx, 0.16, lz);
    dhikrGroup.add(cush);

    const wx = dhikrCenterX + lx;
    const wz = dhikrCenterZ + lz;
    const faceYaw = Math.atan2(dhikrCenterX - wx, dhikrCenterZ - wz);
    interactables.push({
      id: `dhikr-seat-${i}`,
      type: 'dhikrSeat',
      x: wx,
      y: mBaseY + 0.5,
      z: wz,
      seatX: wx,
      seatY: mBaseY + 0.28,
      seatZ: wz,
      seatYaw: faceYaw,
      radius: 1.9,
      promptKey: 'dhikrSeatPrompt',
    });
  }
  mosqueGroup.add(dhikrGroup);

  // Courtyard Cypress Trees & Golden Garden Lanterns
  const mCypressTrunkMat = track(new THREE.MeshStandardMaterial({ color: 0x6f4a2e, roughness: 0.9 }));
  const mCypressLeafMat = track(new THREE.MeshStandardMaterial({ color: 0x267346, roughness: 0.85, flatShading: true }));
  const courtyardTrees = [
    [-32, -16], [-32, 26], [30, -28], [32, 16], [16, 30], [-14, 34],
  ];
  for (const [tx, tz] of courtyardTrees) {
    const cTrunk = new THREE.Mesh(track(new THREE.CylinderGeometry(0.28, 0.38, 2.2, 7)), mCypressTrunkMat);
    cTrunk.position.set(tx, 1.1, tz);
    const cLeaf = new THREE.Mesh(track(new THREE.ConeGeometry(1.5, 5.4, 8)), mCypressLeafMat);
    cLeaf.position.set(tx, 4.4, tz);
    cLeaf.castShadow = true;
    mosqueGroup.add(cTrunk, cLeaf);
    colliders.push({ x: MOSQUE_CENTER.x + tx, z: MOSQUE_CENTER.z + tz, radius: 0.65 });
  }

  const lanternPosts = [
    [-12, 24], [8, 24], [18, 12], [-30, 6], [28, -4], [-22, -26],
  ];
  for (const [lx, lz] of lanternPosts) {
    const lPole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.14, 0.2, 3.2, 8)), mGoldMat);
    lPole.position.set(lx, 1.6, lz);
    const lBulb = new THREE.Mesh(track(new THREE.OctahedronGeometry(0.32, 0)), mLanternGlowMat);
    lBulb.position.set(lx, 3.45, lz);
    mosqueGroup.add(lPole, lBulb);
    colliders.push({ x: MOSQUE_CENTER.x + lx, z: MOSQUE_CENTER.z + lz, radius: 0.4 });
  }

  // Courtyard Quran / Dhikr Plaza Lectern outside near Dhikr Pavilion
  interactables.push({
    id: 'mosque-dhikr-modal',
    type: 'mosqueQuran',
    x: dhikrCenterX,
    y: mBaseY + 1.0,
    z: dhikrCenterZ,
    radius: 3.0,
    promptKey: 'mosqueQuranPrompt',
  });

  scene.add(mosqueGroup);
  beacons.push({ mesh: dhikrLantern, ring: crescent, pulseUntil: 0 });

  // ==========================================================
  // AMUSEMENT PARK & GAMES STATION (Sky Funland — SE Peninsula)
  // ==========================================================
  const funY = terrainHeightAt(FUNLAND_CENTER.x, FUNLAND_CENTER.z);

  // 1. Giant Animated Ferris Wheel (centered at 108, 78)
  const ferrisCenter = { x: 108, y: funY, z: 78 };
  const ferrisGroup = new THREE.Group();
  ferrisGroup.position.set(ferrisCenter.x, ferrisCenter.y, ferrisCenter.z);

  const ferrisHubY = 12.2;
  const ferrisRadius = 9.2;
  const supportMat = track(new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.6 }));
  for (const sz of [-1.8, 1.8]) {
    for (const ang of [-0.36, 0.36]) {
      const leg = new THREE.Mesh(track(new THREE.BoxGeometry(0.55, 13.5, 0.55)), supportMat);
      leg.position.set(Math.sin(ang) * 4.2, 6.2, sz);
      leg.rotation.z = ang;
      leg.castShadow = true;
      ferrisGroup.add(leg);
    }
  }
  const ferrisWheelSpin = new THREE.Group();
  ferrisWheelSpin.position.set(0, ferrisHubY, 0);
  const rimMat = track(new THREE.MeshStandardMaterial({ color: 0xffd166, metalness: 0.3, roughness: 0.4 }));
  for (const rz of [-1.1, 1.1]) {
    const rim = new THREE.Mesh(track(new THREE.TorusGeometry(ferrisRadius, 0.24, 8, 28)), rimMat);
    rim.position.z = rz;
    ferrisWheelSpin.add(rim);
  }
  const spokeMat = track(new THREE.MeshStandardMaterial({ color: 0xf8f9fa, roughness: 0.5 }));
  const ferrisCabins = [];
  const cabPalette = [0xff6b8b, 0x4cc9f0, 0xffd166, 0x4cd480, 0x9b72ff, 0xf4a261, 0x43aa8b, 0xf77f00];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const spoke = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, ferrisRadius * 2, 0.18)), spokeMat);
    spoke.rotation.z = a;
    ferrisWheelSpin.add(spoke);

    const cabHolder = new THREE.Group();
    cabHolder.position.set(Math.cos(a) * ferrisRadius, Math.sin(a) * ferrisRadius, 0);
    const cabBody = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.8, 1.4, 1.9)),
      track(new THREE.MeshStandardMaterial({ color: cabPalette[i % cabPalette.length], roughness: 0.65 }))
    );
    cabBody.position.y = -0.8;
    cabBody.castShadow = true;
    cabHolder.add(cabBody);
    ferrisWheelSpin.add(cabHolder);
    ferrisCabins.push(cabHolder);
  }
  ferrisGroup.add(ferrisWheelSpin);
  scene.add(ferrisGroup);
  colliders.push({ x: ferrisCenter.x, z: ferrisCenter.z, radius: 3.4 });

  const getFerrisSeatTransform = (cabinIdx, outPos) => {
    const cab = ferrisCabins[cabinIdx % ferrisCabins.length];
    cab.getWorldPosition(outPos);
    outPos.y -= 1.05;
    return 0;
  };
  interactables.push({
    id: 'funland-ferris',
    type: 'ferris',
    x: ferrisCenter.x - 4.5,
    y: funY + 1.4,
    z: ferrisCenter.z + 3.5,
    radius: 4.5,
    promptKey: 'ferrisPrompt',
  });

  // 2. Animated Spinning Carousel (centered at 80, 68)
  const carouselCenter = { x: 80, y: funY, z: 68 };
  const carouselGroup = new THREE.Group();
  carouselGroup.position.set(carouselCenter.x, carouselCenter.y, carouselCenter.z);

  const carDeck = new THREE.Mesh(
    track(new THREE.CylinderGeometry(5.6, 5.9, 0.55, 20)),
    track(new THREE.MeshStandardMaterial({ color: 0xf4e3b2, roughness: 0.7 }))
  );
  carDeck.position.y = 0.28;
  carDeck.receiveShadow = true;
  carouselGroup.add(carDeck);

  const carSpin = new THREE.Group();
  const carPole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.55, 0.75, 5.2, 12)), mGoldMat);
  carPole.position.y = 2.6;
  carSpin.add(carPole);

  const carTop = new THREE.Mesh(
    track(new THREE.ConeGeometry(6.2, 2.4, 16)),
    track(new THREE.MeshStandardMaterial({ color: 0xe76f51, roughness: 0.65, flatShading: true }))
  );
  carTop.position.y = 5.4;
  carTop.castShadow = true;
  carSpin.add(carTop);

  const carouselSeats = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const sx = Math.cos(a) * 3.8;
    const sz = Math.sin(a) * 3.8;
    const rod = new THREE.Mesh(track(new THREE.CylinderGeometry(0.08, 0.08, 4.4, 6)), mGoldMat);
    rod.position.set(sx, 2.6, sz);
    const mount = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.95, 0.7, 1.5)),
      track(new THREE.MeshStandardMaterial({ color: cabPalette[i % cabPalette.length], roughness: 0.6 }))
    );
    mount.position.set(sx, 1.35, sz);
    mount.rotation.y = -a;
    carSpin.add(rod, mount);
    carouselSeats.push({ mount, angle: a });
  }
  carouselGroup.add(carSpin);
  scene.add(carouselGroup);
  colliders.push({ x: carouselCenter.x, z: carouselCenter.z, radius: 1.5 });

  const getCarouselSeatTransform = (idx, outPos) => {
    const seat = carouselSeats[idx % carouselSeats.length];
    seat.mount.getWorldPosition(outPos);
    outPos.y += 0.35;
    return -carSpin.rotation.y - seat.angle;
  };
  interactables.push({
    id: 'funland-carousel',
    type: 'carousel',
    x: carouselCenter.x,
    y: funY + 1.2,
    z: carouselCenter.z + 6.2,
    radius: 4.5,
    promptKey: 'carouselPrompt',
  });

  // 3. Two Sky Bounce Trampolines
  const buildTrampoline = (tx, tz) => {
    const ty = terrainHeightAt(tx, tz);
    const tg = new THREE.Group();
    tg.position.set(tx, ty, tz);
    const frame = new THREE.Mesh(
      track(new THREE.TorusGeometry(2.3, 0.25, 8, 20)),
      track(new THREE.MeshStandardMaterial({ color: 0x3d96e3, roughness: 0.5 }))
    );
    frame.rotation.x = Math.PI / 2;
    frame.position.y = 0.55;
    const pad = new THREE.Mesh(
      track(new THREE.CylinderGeometry(2.1, 2.1, 0.14, 18)),
      track(new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 }))
    );
    pad.position.y = 0.55;
    tg.add(frame, pad);
    scene.add(tg);
    trampolines.push({ x: tx, z: tz, y: ty + 0.65, radius: 2.35 });
  };
  buildTrampoline(86, 86);
  buildTrampoline(110, 56);

  // 4. Arcade Pavilion (88, 52)
  const arcY = terrainHeightAt(88, 52);
  const arcGroup = new THREE.Group();
  arcGroup.position.set(88, arcY, 52);
  const arcBody = new THREE.Mesh(
    track(new THREE.BoxGeometry(7.2, 4.0, 5.8)),
    track(new THREE.MeshStandardMaterial({ color: 0x262d47, roughness: 0.6 }))
  );
  arcBody.position.y = 2.0;
  arcBody.castShadow = true;
  const arcRoof = new THREE.Mesh(
    track(new THREE.BoxGeometry(8.0, 0.55, 6.6)),
    track(new THREE.MeshStandardMaterial({ color: 0xff6b8b, emissive: 0xb5179e, emissiveIntensity: 0.35 }))
  );
  arcRoof.position.y = 4.25;
  const arcSign = new THREE.Mesh(
    track(new THREE.PlaneGeometry(5.0, 1.15)),
    track(new THREE.MeshBasicMaterial({ map: track(makeShopSignTexture('صالة الألعاب · Arcade', '#ff6b8b', '4 ألعاب وجوائز')) }))
  );
  arcSign.position.set(0, 3.2, 3.0);
  arcGroup.add(arcBody, arcRoof, arcSign);
  scene.add(arcGroup);
  boxColliders.push({
    ...makeWorldAABBFromLocal(88, 52, 0, -3.6, 3.6, -2.9, 2.9),
    yTop: arcY + 4.6,
    active: true,
  });
  interactables.push({
    id: 'funland-arcade',
    type: 'arcade',
    x: 88,
    y: arcY + 1.4,
    z: 56.2,
    radius: 3.8,
    promptKey: 'arcadePrompt',
  });

  // ==========================================================
  // COMMERCIAL BUILDINGS
  // ==========================================================
  const wallCreamMat = track(new THREE.MeshStandardMaterial({ color: 0xf4ecd8, roughness: 0.85 }));
  const commercialLabels = {
    restaurant: { label: 'مطعم نسمة السماء', accent: '#e76f51', promptKey: 'enterRestaurant' },
    cafe: { label: 'مقهى الغيم', accent: '#3ca38f', promptKey: 'enterCafe' },
    shop: { label: 'متجر الأثاث', accent: '#5f7fc9', promptKey: 'enterFurnitureShop' },
    postOffice: { label: 'مكتب التوصيل', accent: '#d49635', promptKey: 'openPostOffice' },
  };

  COMMERCIAL_SPECS.forEach((spec) => {
    const by = terrainHeightAt(spec.x, spec.z);
    const meta = commercialLabels[spec.id];
    const g = new THREE.Group();
    g.position.set(spec.x, by, spec.z);
    g.rotation.y = spec.rotY;

    const body = new THREE.Mesh(track(new THREE.BoxGeometry(spec.w, 4.4, spec.d)), wallCreamMat);
    body.position.y = 2.2;
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const roof = new THREE.Mesh(
      track(new THREE.ConeGeometry(Math.max(spec.w, spec.d) * 0.74, 2.4, 4)),
      track(new THREE.MeshStandardMaterial({ color: spec.awning, roughness: 0.75, flatShading: true }))
    );
    roof.rotation.y = Math.PI / 4;
    roof.position.y = 5.5;
    roof.castShadow = true;
    g.add(roof);

    const awning = new THREE.Mesh(
      track(new THREE.BoxGeometry(spec.w * 0.78, 0.25, 2.1)),
      track(new THREE.MeshStandardMaterial({ color: spec.awning, roughness: 0.7 }))
    );
    awning.position.set(0, 3.0, spec.d * 0.5 + 0.9);
    awning.rotation.x = 0.22;
    g.add(awning);

    const door = new THREE.Mesh(track(new THREE.BoxGeometry(2.0, 2.7, 0.2)), darkWoodMat);
    door.position.set(0, 1.35, spec.d * 0.5 + 0.06);
    g.add(door);

    const signTex = track(makeShopSignTexture(meta.label, meta.accent));
    const sign = new THREE.Mesh(
      track(new THREE.PlaneGeometry(4.4, 1.1)),
      track(new THREE.MeshBasicMaterial({ map: signTex }))
    );
    sign.position.set(0, 3.85, spec.d * 0.5 + 0.12);
    g.add(sign);

    if (spec.id === 'restaurant' || spec.id === 'cafe') {
      const pTable = new THREE.Mesh(track(new THREE.CylinderGeometry(0.9, 0.9, 0.85, 10)), woodMat);
      pTable.position.set(2.4, 0.42, spec.d * 0.5 + 2.0);
      g.add(pTable);
    }

    scene.add(g);

    const box = makeWorldAABBFromLocal(
      spec.x,
      spec.z,
      spec.rotY,
      -spec.w * 0.5,
      spec.w * 0.5,
      -spec.d * 0.5,
      spec.d * 0.5
    );
    boxColliders.push({ ...box, yTop: by + 4.8, active: true });

    const front = rotateLocalToWorld(spec.x, spec.z, spec.rotY, 0, spec.d * 0.5 + 2.2);
    interactables.push({
      id: `shop-${spec.id}`,
      type: spec.id,
      x: front.x,
      y: by + 1.4,
      z: front.z,
      radius: 3.6,
      promptKey: meta.promptKey,
    });
  });

  // ==========================================================
  // SHARED HELPER: BUILD WALKABLE HOME INTERIOR
  // ==========================================================
  const houseFloorMat = track(new THREE.MeshStandardMaterial({ color: 0xc89f74, roughness: 0.82 }));
  const houseWallMat = track(new THREE.MeshStandardMaterial({ color: 0xf7efe0, roughness: 0.86 }));
  const houseTrimMat = track(new THREE.MeshStandardMaterial({ color: 0x734a2e, roughness: 0.85 }));
  const bedFrameMat = track(new THREE.MeshStandardMaterial({ color: 0x7d4e2d, roughness: 0.8 }));
  const bedBlanketMat = track(new THREE.MeshStandardMaterial({ color: 0x4ea8de, roughness: 0.75 }));
  const pillowMat = track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }));

  const buildInteriorSet = ({ cx, cz, baseH, floorY, rotY, W, D, H, wallT, houseId, isPenthouse }) => {
    const group = new THREE.Group();
    group.position.set(cx, baseH, cz);
    group.rotation.y = rotY;

    const floor = new THREE.Mesh(track(new THREE.BoxGeometry(W + 0.4, 0.24, D + 0.4)), houseFloorMat);
    floor.position.y = 0.12;
    floor.receiveShadow = true;
    floor.userData.isGround = true;
    group.add(floor);

    const bedGroup = new THREE.Group();
    bedGroup.position.set(-2.3, 0.22, -1.9);
    const bedFrame = new THREE.Mesh(track(new THREE.BoxGeometry(1.7, 0.36, 2.3)), bedFrameMat);
    bedFrame.position.y = 0.18;
    const mattress = new THREE.Mesh(track(new THREE.BoxGeometry(1.55, 0.28, 2.15)), bedBlanketMat);
    mattress.position.y = 0.45;
    const pillow = new THREE.Mesh(track(new THREE.BoxGeometry(1.1, 0.16, 0.48)), pillowMat);
    pillow.position.set(0, 0.64, -0.75);
    bedGroup.add(bedFrame, mattress, pillow);
    group.add(bedGroup);

    const wardrobe = new THREE.Mesh(track(new THREE.BoxGeometry(1.5, 2.2, 0.85)), houseTrimMat);
    wardrobe.position.set(2.5, 1.32, -2.3);
    group.add(wardrobe);

    const desk = new THREE.Mesh(track(new THREE.BoxGeometry(1.3, 0.85, 0.75)), woodMat);
    desk.position.set(2.4, 0.64, 1.2);
    group.add(desk);

    // Interior Furniture Colliders (fix clipping!)
    boxColliders.push(
      { ...makeWorldAABBFromLocal(cx, cz, rotY, -3.15, -1.45, -3.05, -0.75), yTop: floorY + 1.2, active: true },
      { ...makeWorldAABBFromLocal(cx, cz, rotY, 1.75, 3.25, -2.75, -1.85), yTop: floorY + 2.4, active: true },
      { ...makeWorldAABBFromLocal(cx, cz, rotY, 1.75, 3.05, 0.82, 1.58), yTop: floorY + 1.2, active: true }
    );

    const furnitureMeshes = {};
    // 1. Sofa
    const sofaGroup = new THREE.Group();
    sofaGroup.position.set(0.2, 0.22, -2.1);
    const sofaMat = track(new THREE.MeshStandardMaterial({ color: 0xe07a5f, roughness: 0.78 }));
    const sofaSeat = new THREE.Mesh(track(new THREE.BoxGeometry(2.1, 0.45, 0.95)), sofaMat);
    sofaSeat.position.y = 0.24;
    const sofaBack = new THREE.Mesh(track(new THREE.BoxGeometry(2.1, 0.7, 0.24)), sofaMat);
    sofaBack.position.set(0, 0.56, -0.35);
    sofaGroup.add(sofaSeat, sofaBack);
    sofaGroup.visible = false;
    group.add(sofaGroup);
    furnitureMeshes.sofa = sofaGroup;

    // 2. Floor Lamp (with toggleable glow!)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-2.9, 0.22, 1.8);
    const lampPole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.06, 0.12, 1.9, 8)), houseTrimMat);
    lampPole.position.y = 0.95;
    const lampShadeMat = track(new THREE.MeshStandardMaterial({ color: 0xffe8a3, emissive: 0xffb703, emissiveIntensity: 0.9 }));
    const lampShade = new THREE.Mesh(track(new THREE.CylinderGeometry(0.26, 0.42, 0.45, 10)), lampShadeMat);
    lampShade.position.y = 1.95;
    lampGroup.add(lampPole, lampShade);
    lampGroup.visible = false;
    group.add(lampGroup);
    furnitureMeshes.lamp = lampGroup;

    // 3. Potted Plant
    const plantGroup = new THREE.Group();
    plantGroup.position.set(2.9, 0.22, -0.2);
    const pot = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.32, 0.22, 0.48, 8)),
      track(new THREE.MeshStandardMaterial({ color: 0xc96f4a, roughness: 0.8 }))
    );
    pot.position.y = 0.24;
    const foliage = new THREE.Mesh(
      track(new THREE.DodecahedronGeometry(0.45, 0)),
      track(new THREE.MeshStandardMaterial({ color: 0x57a75b, roughness: 0.8, flatShading: true }))
    );
    foliage.position.y = 0.85;
    plantGroup.add(pot, foliage);
    plantGroup.visible = false;
    group.add(plantGroup);
    furnitureMeshes.plant = plantGroup;

    // 4. Woven Rug
    const rug = new THREE.Mesh(
      track(new THREE.BoxGeometry(2.6, 0.04, 1.9)),
      track(new THREE.MeshStandardMaterial({ color: 0xd4a373, roughness: 0.92 }))
    );
    rug.position.set(0.1, 0.25, 0.1);
    rug.visible = false;
    group.add(rug);
    furnitureMeshes.rug = rug;

    // 5. Tea Table
    const teaTable = new THREE.Mesh(track(new THREE.BoxGeometry(1.2, 0.48, 0.8)), woodMat);
    teaTable.position.set(0.1, 0.48, -0.5);
    teaTable.visible = false;
    group.add(teaTable);
    furnitureMeshes.table = teaTable;

    // 6. Wall Painting
    const painting = new THREE.Mesh(
      track(new THREE.BoxGeometry(1.5, 1.0, 0.08)),
      track(new THREE.MeshStandardMaterial({ color: 0x3d96e3, emissive: 0x1b4965, emissiveIntensity: 0.2 }))
    );
    painting.position.set(0.2, 2.2, -D * 0.5 + wallT + 0.06);
    painting.visible = false;
    group.add(painting);
    furnitureMeshes.painting = painting;

    const sofaWorld = rotateLocalToWorld(cx, cz, rotY, 0.2, -1.9);
    const lampWorld = rotateLocalToWorld(cx, cz, rotY, -2.9, 1.8);
    const bedWorld = rotateLocalToWorld(cx, cz, rotY, -2.3, -1.7);
    const wardrobeWorld = rotateLocalToWorld(cx, cz, rotY, 2.5, -2.0);
    const deskWorld = rotateLocalToWorld(cx, cz, rotY, 2.2, 1.2);

    interactables.push(
      {
        id: `house-bed-${houseId}`,
        type: 'bed',
        houseId,
        x: bedWorld.x,
        y: floorY + 0.9,
        z: bedWorld.z,
        radius: 2.3,
        promptKey: 'sleepInBed',
      },
      {
        id: `house-wardrobe-${houseId}`,
        type: 'wardrobe',
        houseId,
        x: wardrobeWorld.x,
        y: floorY + 1.4,
        z: wardrobeWorld.z,
        radius: 2.3,
        promptKey: 'openWardrobe',
      },
      {
        id: `house-desk-${houseId}`,
        type: 'houseDesk',
        houseId,
        x: deskWorld.x,
        y: floorY + 1.1,
        z: deskWorld.z,
        radius: 2.3,
        promptKey: 'manageHousePrompt',
      },
      {
        id: `house-sofa-${houseId}`,
        type: 'sitSofa',
        houseId,
        x: sofaWorld.x,
        y: floorY + 0.6,
        z: sofaWorld.z,
        seatX: sofaWorld.x,
        seatY: floorY + 0.45,
        seatZ: sofaWorld.z,
        seatYaw: rotY,
        radius: 2.1,
        promptKey: 'sitSofaPrompt',
      },
      {
        id: `house-lamp-${houseId}`,
        type: 'lampToggle',
        houseId,
        x: lampWorld.x,
        y: floorY + 1.4,
        z: lampWorld.z,
        lampShadeMat,
        radius: 2.1,
        promptKey: 'lampTogglePrompt',
      }
    );

    return { group, furnitureMeshes, bedWorld, wardrobeWorld, deskWorld, lampShadeMat, isPenthouse };
  };

  // Build 24 Physical Walkable Street Villas (#1..#24)
  VILLA_SPECS.forEach((spec) => {
    const baseH = terrainHeightAt(spec.x, spec.z);
    const floorY = baseH + 0.22;
    const W = 7.6;
    const D = 6.6;
    const H = 3.6;
    const wallT = 0.28;
    const doorW = 2.6;

    const interior = buildInteriorSet({
      cx: spec.x,
      cz: spec.z,
      baseH,
      floorY,
      rotY: spec.rotY,
      W,
      D,
      H,
      wallT,
      houseId: spec.id,
      isPenthouse: false,
    });
    const group = interior.group;

    const step = new THREE.Mesh(track(new THREE.BoxGeometry(3.0, 0.14, 1.3)), stoneMat);
    step.position.set(0, 0.07, D * 0.5 + 0.65);
    step.receiveShadow = true;
    group.add(step);

    const backWall = new THREE.Mesh(track(new THREE.BoxGeometry(W, H, wallT)), houseWallMat);
    backWall.position.set(0, H * 0.5 + 0.2, -D * 0.5 + wallT * 0.5);
    backWall.castShadow = true;
    backWall.receiveShadow = true;
    group.add(backWall);

    const leftWall = new THREE.Mesh(track(new THREE.BoxGeometry(wallT, H, D)), houseWallMat);
    leftWall.position.set(-W * 0.5 + wallT * 0.5, H * 0.5 + 0.2, 0);
    leftWall.castShadow = true;
    leftWall.receiveShadow = true;
    group.add(leftWall);

    const rightWall = new THREE.Mesh(track(new THREE.BoxGeometry(wallT, H, D)), houseWallMat);
    rightWall.position.set(W * 0.5 - wallT * 0.5, H * 0.5 + 0.2, 0);
    rightWall.castShadow = true;
    rightWall.receiveShadow = true;
    group.add(rightWall);

    const sideW = (W - doorW) * 0.5;
    const fLeft = new THREE.Mesh(track(new THREE.BoxGeometry(sideW, H, wallT)), houseWallMat);
    fLeft.position.set(-W * 0.5 + sideW * 0.5, H * 0.5 + 0.2, D * 0.5 - wallT * 0.5);
    fLeft.castShadow = true;
    group.add(fLeft);

    const fRight = new THREE.Mesh(track(new THREE.BoxGeometry(sideW, H, wallT)), houseWallMat);
    fRight.position.set(W * 0.5 - sideW * 0.5, H * 0.5 + 0.2, D * 0.5 - wallT * 0.5);
    fRight.castShadow = true;
    group.add(fRight);

    const fHeader = new THREE.Mesh(track(new THREE.BoxGeometry(doorW, 0.9, wallT)), houseWallMat);
    fHeader.position.set(0, H - 0.25, D * 0.5 - wallT * 0.5);
    group.add(fHeader);

    // Hinged Front Door (swings INWARD cleanly!)
    const doorPivot = new THREE.Group();
    doorPivot.position.set(-doorW * 0.5, 0.22, D * 0.5 - wallT * 0.5);
    const doorPanel = new THREE.Mesh(track(new THREE.BoxGeometry(doorW - 0.08, 2.65, 0.14)), houseTrimMat);
    doorPanel.position.set((doorW - 0.08) * 0.5, 1.32, 0);
    doorPanel.castShadow = true;
    doorPivot.add(doorPanel);
    const doorKnob = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.09, 8, 8)),
      track(new THREE.MeshStandardMaterial({ color: 0xf4c542, metalness: 0.7, roughness: 0.3 }))
    );
    doorKnob.position.set(doorW - 0.32, 1.25, 0.11);
    doorPivot.add(doorKnob);
    group.add(doorPivot);

    const initialSignTex = track(makeSignTexture(spec.id + 1, '', 'open', 'ar'));
    const signMat = track(new THREE.MeshBasicMaterial({ map: initialSignTex }));
    const signBoard = new THREE.Mesh(track(new THREE.PlaneGeometry(3.2, 1.05)), signMat);
    signBoard.position.set(0, 3.3, D * 0.5 + 0.08);
    group.add(signBoard);

    const roofGroup = new THREE.Group();
    const roofMesh = new THREE.Mesh(
      track(new THREE.ConeGeometry(5.9, 2.3, 4)),
      track(new THREE.MeshStandardMaterial({ color: spec.roofColor, roughness: 0.72, flatShading: true }))
    );
    roofMesh.rotation.y = Math.PI / 4;
    roofMesh.position.set(0, H + 1.2, 0);
    roofMesh.castShadow = true;
    roofGroup.add(roofMesh);
    group.add(roofGroup);

    scene.add(group);

    const hw = W * 0.5;
    const hd = D * 0.5;
    boxColliders.push(
      { ...makeWorldAABBFromLocal(spec.x, spec.z, spec.rotY, -hw, hw, -hd, -hd + wallT), yTop: baseH + H, active: true },
      { ...makeWorldAABBFromLocal(spec.x, spec.z, spec.rotY, -hw, -hw + wallT, -hd, hd), yTop: baseH + H, active: true },
      { ...makeWorldAABBFromLocal(spec.x, spec.z, spec.rotY, hw - wallT, hw, -hd, hd), yTop: baseH + H, active: true },
      { ...makeWorldAABBFromLocal(spec.x, spec.z, spec.rotY, -hw, -doorW * 0.5, hd - wallT, hd), yTop: baseH + H, active: true },
      { ...makeWorldAABBFromLocal(spec.x, spec.z, spec.rotY, doorW * 0.5, hw, hd - wallT, hd), yTop: baseH + H, active: true }
    );

    const doorCollider = {
      ...makeWorldAABBFromLocal(spec.x, spec.z, spec.rotY, -doorW * 0.5, doorW * 0.5, hd - wallT - 0.1, hd + 0.1),
      yTop: baseH + H,
      active: true,
      houseId: spec.id,
    };
    boxColliders.push(doorCollider);

    walkableFloors.push({
      ...makeWorldAABBFromLocal(spec.x, spec.z, spec.rotY, -hw - 0.3, hw + 0.3, -hd - 0.3, hd + 1.4),
      y: floorY,
      houseId: spec.id,
    });

    const doorWorld = rotateLocalToWorld(spec.x, spec.z, spec.rotY, 0, hd + 0.9);

    housePlots.push({
      id: spec.id,
      plotNumber: spec.id + 1,
      isApartment: false,
      towerIndex: -1,
      x: spec.x,
      z: spec.z,
      baseY: baseH,
      floorY,
      rotY: spec.rotY,
      halfW: hw,
      halfD: hd,
      group,
      roofGroup,
      doorPivot,
      doorOpenTarget: 0,
      doorAngle: 0,
      doorCollider,
      signMat,
      signTex: initialSignTex,
      furnitureMeshes: interior.furnitureMeshes,
      lampShadeMat: interior.lampShadeMat,
      doorWorld,
      bedWorld: interior.bedWorld,
      wardrobeWorld: interior.wardrobeWorld,
      deskWorld: interior.deskWorld,
      ownerPeerId: null,
      ownerName: '',
      accessMode: 'open',
      allowedNames: [],
      allowedPeerIds: [],
      placedFurniture: [],
    });

    interactables.push({
      id: `house-door-${spec.id}`,
      type: 'houseDoor',
      houseId: spec.id,
      x: doorWorld.x,
      y: floorY + 1.4,
      z: doorWorld.z,
      radius: 2.7,
      promptKey: 'houseOpenDoor',
    });
  });

  // ==========================================================
  // 3 RESIDENTIAL SKY TOWERS + SHARED PANORAMIC PENTHOUSE SUITE (#25..#120)
  // ==========================================================
  SKY_TOWERS.forEach((tw) => {
    const ty = terrainHeightAt(tw.x, tw.z);
    const tg = new THREE.Group();
    tg.position.set(tw.x, ty, tw.z);
    tg.rotation.y = tw.rotY;

    const podium = new THREE.Mesh(track(new THREE.BoxGeometry(10.4, 3.6, 10.4)), wallCreamMat);
    podium.position.y = 1.8;
    podium.castShadow = true;
    tg.add(podium);

    const shaft = new THREE.Mesh(
      track(new THREE.BoxGeometry(8.6, 22, 8.6)),
      track(new THREE.MeshStandardMaterial({ color: tw.color, roughness: 0.45, metalness: 0.25 }))
    );
    shaft.position.y = 14.5;
    shaft.castShadow = true;
    tg.add(shaft);

    const crown = new THREE.Mesh(track(new THREE.ConeGeometry(6.4, 3.5, 4)), mGoldMat);
    crown.rotation.y = Math.PI / 4;
    crown.position.y = 27.2;
    tg.add(crown);

    const tSign = new THREE.Mesh(
      track(new THREE.PlaneGeometry(6.4, 1.5)),
      track(
        new THREE.MeshBasicMaterial({
          map: track(
            makeShopSignTexture(
              `${tw.nameAr}`,
              '#ffd166',
              `#${tw.startPlot + 1} - #${tw.startPlot + tw.count}`
            )
          ),
        })
      )
    );
    tSign.position.set(0, 2.7, 5.28);
    tg.add(tSign);

    scene.add(tg);

    boxColliders.push({
      ...makeWorldAABBFromLocal(tw.x, tw.z, tw.rotY, -5.2, 5.2, -5.2, 5.2),
      yTop: ty + 28,
      active: true,
    });

    const front = rotateLocalToWorld(tw.x, tw.z, tw.rotY, 0, 6.4);
    interactables.push({
      id: `tower-elevator-${tw.id}`,
      type: 'towerElevator',
      towerIndex: tw.id,
      x: front.x,
      y: ty + 1.4,
      z: front.z,
      radius: 4.2,
      promptKey: 'towerPrompt',
    });

    // Register all 32 apartment units per tower into housePlots (#25..#120)
    for (let u = 0; u < tw.count; u++) {
      const unitId = tw.startPlot + u;
      housePlots.push({
        id: unitId,
        plotNumber: unitId + 1,
        isApartment: true,
        towerIndex: tw.id,
        x: front.x,
        z: front.z,
        baseY: ty,
        floorY: PENTHOUSE_ORIGIN.y + 0.22,
        rotY: tw.rotY,
        halfW: 5,
        halfD: 5,
        doorCollider: { active: false },
        doorWorld: { x: front.x, z: front.z },
        furnitureMeshes: {},
        ownerPeerId: null,
        ownerName: '',
        accessMode: 'open',
        allowedNames: [],
        allowedPeerIds: [],
        placedFurniture: [],
      });
    }
  });

  // Walkable Panoramic Sky Penthouse Suite (shared high-altitude suite for apartments #25..#120)
  const pentW = 10.6;
  const pentD = 8.8;
  const pentBaseY = PENTHOUSE_ORIGIN.y;
  const pentFloorY = pentBaseY + 0.22;
  const pentInterior = buildInteriorSet({
    cx: PENTHOUSE_ORIGIN.x,
    cz: PENTHOUSE_ORIGIN.z,
    baseH: pentBaseY,
    floorY: pentFloorY,
    rotY: 0,
    W: pentW,
    D: pentD,
    H: 3.8,
    wallT: 0.28,
    houseId: 120,
    isPenthouse: true,
  });
  const pentGroup = pentInterior.group;

  // Scenic open glass railings around Panoramic Penthouse Terrace
  const railMat = track(new THREE.MeshStandardMaterial({ color: 0x90e0ef, transparent: true, opacity: 0.55, roughness: 0.2 }));
  const pBackRail = new THREE.Mesh(track(new THREE.BoxGeometry(pentW, 1.1, 0.16)), railMat);
  pBackRail.position.set(0, 0.75, -pentD * 0.5 + 0.1);
  const pLeftRail = new THREE.Mesh(track(new THREE.BoxGeometry(0.16, 1.1, pentD)), railMat);
  pLeftRail.position.set(-pentW * 0.5 + 0.1, 0.75, 0);
  const pRightRail = new THREE.Mesh(track(new THREE.BoxGeometry(0.16, 1.1, pentD)), railMat);
  pRightRail.position.set(pentW * 0.5 - 0.1, 0.75, 0);
  const pFrontRail = new THREE.Mesh(track(new THREE.BoxGeometry(pentW, 1.1, 0.16)), railMat);
  pFrontRail.position.set(0, 0.75, pentD * 0.5 - 0.1);

  const pentSignTex = track(makeSignTexture(25, '', 'open', 'ar'));
  const pentSignMat = track(new THREE.MeshBasicMaterial({ map: pentSignTex }));
  const pentSign = new THREE.Mesh(track(new THREE.PlaneGeometry(4.0, 1.2)), pentSignMat);
  pentSign.position.set(0, 2.2, -pentD * 0.5 + 0.25);

  const exitPad = new THREE.Mesh(
    track(new THREE.CylinderGeometry(1.1, 1.1, 0.15, 16)),
    track(new THREE.MeshStandardMaterial({ color: 0x3d96e3, emissive: 0x1b4965, emissiveIntensity: 0.5 }))
  );
  exitPad.position.set(0, 0.26, 2.8);
  pentGroup.add(pBackRail, pLeftRail, pRightRail, pFrontRail, pentSign, exitPad);
  scene.add(pentGroup);

  boxColliders.push(
    { ...makeWorldAABBFromLocal(PENTHOUSE_ORIGIN.x, PENTHOUSE_ORIGIN.z, 0, -pentW * 0.5, pentW * 0.5, -pentD * 0.5, -pentD * 0.5 + 0.3), yTop: pentBaseY + 2, active: true },
    { ...makeWorldAABBFromLocal(PENTHOUSE_ORIGIN.x, PENTHOUSE_ORIGIN.z, 0, -pentW * 0.5, -pentW * 0.5 + 0.3, -pentD * 0.5, pentD * 0.5), yTop: pentBaseY + 2, active: true },
    { ...makeWorldAABBFromLocal(PENTHOUSE_ORIGIN.x, PENTHOUSE_ORIGIN.z, 0, pentW * 0.5 - 0.3, pentW * 0.5, -pentD * 0.5, pentD * 0.5), yTop: pentBaseY + 2, active: true },
    { ...makeWorldAABBFromLocal(PENTHOUSE_ORIGIN.x, PENTHOUSE_ORIGIN.z, 0, -pentW * 0.5, pentW * 0.5, pentD * 0.5 - 0.3, pentD * 0.5), yTop: pentBaseY + 2, active: true }
  );
  walkableFloors.push({
    ...makeWorldAABBFromLocal(PENTHOUSE_ORIGIN.x, PENTHOUSE_ORIGIN.z, 0, -pentW * 0.5 - 0.4, pentW * 0.5 + 0.4, -pentD * 0.5 - 0.4, pentD * 0.5 + 0.4),
    y: pentFloorY,
    houseId: 120,
  });
  interactables.push({
    id: 'penthouse-exit-elevator',
    type: 'exitPenthouse',
    x: PENTHOUSE_ORIGIN.x,
    y: pentFloorY + 0.6,
    z: PENTHOUSE_ORIGIN.z + 2.8,
    radius: 2.3,
    promptKey: 'exitPenthousePrompt',
  });

  // ==========================================================
  // GRAND ROYAL SKY PALACE (4 Floors, Elevator, Sports Stadium, Pool & Crown Penthouse)
  // ==========================================================
  const palaceBaseY = 3.2;
  const palaceGroup = new THREE.Group();
  palaceGroup.position.set(PALACE_CENTER.x, palaceBaseY, PALACE_CENTER.z);

  const pMarbleMat = track(new THREE.MeshStandardMaterial({ color: 0xfaf5eb, roughness: 0.42, metalness: 0.08 }));
  const pTrimMat = track(new THREE.MeshStandardMaterial({ color: 0xe6d7bd, roughness: 0.58 }));
  const pCrimsonMat = track(new THREE.MeshStandardMaterial({ color: 0x8d152f, roughness: 0.72 }));
  const pTurfMat = track(new THREE.MeshStandardMaterial({ color: 0x2a8f4d, roughness: 0.88 }));
  const pCourtMat = track(new THREE.MeshStandardMaterial({ color: 0xc86442, roughness: 0.78 }));
  const pLineMat = track(new THREE.MeshBasicMaterial({ color: 0xffffff }));
  const pGlassMat = track(
    new THREE.MeshStandardMaterial({ color: 0x8be0f4, transparent: true, opacity: 0.42, roughness: 0.14, metalness: 0.25 })
  );
  const pElevPadMat = track(
    new THREE.MeshStandardMaterial({ color: 0xf5c44c, emissive: 0xc28812, emissiveIntensity: 0.75, roughness: 0.3 })
  );

  // --- Floor 1: Ground Royal Foyer (15m x 12m, y = 3.2..9.4, walkable y = 3.45) ---
  const pfW = 15;
  const pfD = 12;
  const pfH = 6.2;
  const pFoyerFloor = new THREE.Mesh(track(new THREE.BoxGeometry(pfW + 0.8, 0.26, pfD + 0.8)), pMarbleMat);
  pFoyerFloor.position.y = 0.12;
  pFoyerFloor.receiveShadow = true;
  pFoyerFloor.userData.isGround = true;
  palaceGroup.add(pFoyerFloor);

  // Grand Marble Steps on South Front (+Z)
  for (let s = 0; s < 3; s++) {
    const step = new THREE.Mesh(track(new THREE.BoxGeometry(9.6 + s * 0.8, 0.16, 1.4 - s * 0.2)), pTrimMat);
    step.position.set(0, 0.08 + (2 - s) * 0.05, pfD * 0.5 + 0.55 + s * 0.45);
    step.receiveShadow = true;
    palaceGroup.add(step);
  }

  // Crimson Royal Carpet inside Ground Foyer
  const foyerCarpet = new THREE.Mesh(track(new THREE.BoxGeometry(7.2, 0.05, 10.6)), pCrimsonMat);
  foyerCarpet.position.set(0, 0.26, 0.2);
  palaceGroup.add(foyerCarpet);

  // Ground Foyer Walls (Back, Left, Right, Front flanking 3.2m Royal Double Doors)
  const pfBack = new THREE.Mesh(track(new THREE.BoxGeometry(pfW, pfH, 0.48)), pMarbleMat);
  pfBack.position.set(0, pfH * 0.5, -pfD * 0.5 + 0.24);
  pfBack.castShadow = true;
  const pfLeft = new THREE.Mesh(track(new THREE.BoxGeometry(0.48, pfH, pfD)), pMarbleMat);
  pfLeft.position.set(-pfW * 0.5 + 0.24, pfH * 0.5, 0);
  pfLeft.castShadow = true;
  const pfRight = new THREE.Mesh(track(new THREE.BoxGeometry(0.48, pfH, pfD)), pMarbleMat);
  pfRight.position.set(pfW * 0.5 - 0.24, pfH * 0.5, 0);
  pfRight.castShadow = true;
  palaceGroup.add(pfBack, pfLeft, pfRight);

  for (const fx of [-pfW * 0.5 + 2.95, pfW * 0.5 - 2.95]) {
    const frontSeg = new THREE.Mesh(track(new THREE.BoxGeometry(5.9, pfH, 0.48)), pMarbleMat);
    frontSeg.position.set(fx, pfH * 0.5, pfD * 0.5 - 0.24);
    frontSeg.castShadow = true;
    palaceGroup.add(frontSeg);
  }
  const pfLint = new THREE.Mesh(track(new THREE.BoxGeometry(3.4, 1.8, 0.56)), pMarbleMat);
  pfLint.position.set(0, pfH - 0.9, pfD * 0.5 - 0.24);
  const pfArch = new THREE.Mesh(track(new THREE.TorusGeometry(1.7, 0.2, 8, 18, Math.PI)), mGoldMat);
  pfArch.position.set(0, 3.85, pfD * 0.5 + 0.05);
  palaceGroup.add(pfLint, pfArch);

  // Portico Golden Columns + Royal Signboard
  for (const px of [-6.6, -2.5, 2.5, 6.6]) {
    const col = new THREE.Mesh(track(new THREE.CylinderGeometry(0.36, 0.44, pfH + 0.4, 14)), pMarbleMat);
    col.position.set(px, pfH * 0.5, pfD * 0.5 + 0.75);
    col.castShadow = true;
    const cap = new THREE.Mesh(track(new THREE.BoxGeometry(1.05, 0.36, 1.05)), mGoldMat);
    cap.position.set(px, pfH + 0.1, pfD * 0.5 + 0.75);
    palaceGroup.add(col, cap);
  }
  const palaceSignTex = track(
    makeShopSignTexture('القصر الملكي السماوي · Royal Sky Palace', '#f5c44c', 'دخول خاص · مصعد · ملاعب · مسبح')
  );
  const palaceSign = new THREE.Mesh(
    track(new THREE.PlaneGeometry(7.2, 1.55)),
    track(new THREE.MeshBasicMaterial({ map: palaceSignTex }))
  );
  palaceSign.position.set(0, pfH + 1.05, pfD * 0.5 + 0.35);
  palaceGroup.add(palaceSign);

  // Royal Golden Double Doors (swing inward cleanly when authorized)
  const palaceLeftDoorPivot = new THREE.Group();
  palaceLeftDoorPivot.position.set(-1.55, 0.25, pfD * 0.5 - 0.24);
  const pLeftLeaf = new THREE.Mesh(track(new THREE.BoxGeometry(1.52, 4.1, 0.18)), mGoldMat);
  pLeftLeaf.position.set(0.76, 2.05, 0);
  palaceLeftDoorPivot.add(pLeftLeaf);

  const palaceRightDoorPivot = new THREE.Group();
  palaceRightDoorPivot.position.set(1.55, 0.25, pfD * 0.5 - 0.24);
  const pRightLeaf = new THREE.Mesh(track(new THREE.BoxGeometry(1.52, 4.1, 0.18)), mGoldMat);
  pRightLeaf.position.set(-0.76, 2.05, 0);
  palaceRightDoorPivot.add(pRightLeaf);
  palaceGroup.add(palaceLeftDoorPivot, palaceRightDoorPivot);

  // Ground Foyer Wall & Door Colliders
  const palaceDoorCollider = {
    minX: PALACE_CENTER.x - 1.7,
    maxX: PALACE_CENTER.x + 1.7,
    minZ: PALACE_CENTER.z + pfD * 0.5 - 0.5,
    maxZ: PALACE_CENTER.z + pfD * 0.5 + 0.2,
    yBottom: palaceBaseY,
    yTop: palaceBaseY + pfH,
    active: true,
  };
  boxColliders.push(
    palaceDoorCollider,
    { minX: PALACE_CENTER.x - pfW * 0.5, maxX: PALACE_CENTER.x + pfW * 0.5, minZ: PALACE_CENTER.z - pfD * 0.5, maxZ: PALACE_CENTER.z - pfD * 0.5 + 0.55, yBottom: palaceBaseY, yTop: palaceBaseY + pfH + 1.2, active: true },
    { minX: PALACE_CENTER.x - pfW * 0.5, maxX: PALACE_CENTER.x - pfW * 0.5 + 0.55, minZ: PALACE_CENTER.z - pfD * 0.5, maxZ: PALACE_CENTER.z + pfD * 0.5, yBottom: palaceBaseY, yTop: palaceBaseY + pfH + 1.2, active: true },
    { minX: PALACE_CENTER.x + pfW * 0.5 - 0.55, maxX: PALACE_CENTER.x + pfW * 0.5, minZ: PALACE_CENTER.z - pfD * 0.5, maxZ: PALACE_CENTER.z + pfD * 0.5, yBottom: palaceBaseY, yTop: palaceBaseY + pfH + 1.2, active: true },
    { minX: PALACE_CENTER.x - pfW * 0.5, maxX: PALACE_CENTER.x - 1.55, minZ: PALACE_CENTER.z + pfD * 0.5 - 0.55, maxZ: PALACE_CENTER.z + pfD * 0.5 + 0.1, yBottom: palaceBaseY, yTop: palaceBaseY + pfH + 1.2, active: true },
    { minX: PALACE_CENTER.x + 1.55, maxX: PALACE_CENTER.x + pfW * 0.5, minZ: PALACE_CENTER.z + pfD * 0.5 - 0.55, maxZ: PALACE_CENTER.z + pfD * 0.5 + 0.1, yBottom: palaceBaseY, yTop: palaceBaseY + pfH + 1.2, active: true }
  );
  walkableFloors.push({
    minX: PALACE_CENTER.x - pfW * 0.5 + 0.2,
    maxX: PALACE_CENTER.x + pfW * 0.5 - 0.2,
    minZ: PALACE_CENTER.z - pfD * 0.5 + 0.2,
    maxZ: PALACE_CENTER.z + pfD * 0.5 + 0.8,
    y: PALACE_FLOORS[0],
    isPalaceFloor: true,
  });

  // Central Monumental Glass & Gold Tower Core + Panoramic Elevator Shaft (y = 6.2 to 40.8 local)
  const coreTower = new THREE.Mesh(track(new THREE.BoxGeometry(11.4, 34.8, 9.6)), pMarbleMat);
  coreTower.position.set(0, 23.6, -1.0);
  coreTower.castShadow = true;
  palaceGroup.add(coreTower);

  const glassAtrium = new THREE.Mesh(track(new THREE.BoxGeometry(7.2, 34.4, 9.85)), pGlassMat);
  glassAtrium.position.set(0, 23.6, -1.0);
  palaceGroup.add(glassAtrium);

  for (const gx of [-5.8, 5.8]) {
    for (const gz of [-5.8, 3.8]) {
      const rib = new THREE.Mesh(track(new THREE.BoxGeometry(0.55, 35.4, 0.55)), mGoldMat);
      rib.position.set(gx, 23.6, gz);
      palaceGroup.add(rib);
    }
  }

  // --- Floor 2: Royal Banquet & Lounge Hall (18m x 16m at localY = 18.8 -> world y = 22.25) ---
  const f2LocalY = PALACE_FLOORS[1] - palaceBaseY - 0.25;
  const f2W = 18;
  const f2D = 16;
  const f2Slab = new THREE.Mesh(track(new THREE.BoxGeometry(f2W, 0.5, f2D)), pMarbleMat);
  f2Slab.position.set(0, f2LocalY, 0);
  f2Slab.receiveShadow = true;
  f2Slab.castShadow = true;
  f2Slab.userData.isGround = true;
  palaceGroup.add(f2Slab);

  const f2Carpet = new THREE.Mesh(track(new THREE.BoxGeometry(f2W - 2.4, 0.06, f2D - 2.4)), pCrimsonMat);
  f2Carpet.position.set(0, f2LocalY + 0.26, 0);
  palaceGroup.add(f2Carpet);

  // Perimeter glass railings on Floor 2
  const addFloorRailings = (worldCenterY, localFloorY, w, d) => {
    const rFront = new THREE.Mesh(track(new THREE.BoxGeometry(w, 1.15, 0.18)), pGlassMat);
    rFront.position.set(0, localFloorY + 0.82, d * 0.5 - 0.1);
    const rBack = new THREE.Mesh(track(new THREE.BoxGeometry(w, 1.15, 0.18)), pGlassMat);
    rBack.position.set(0, localFloorY + 0.82, -d * 0.5 + 0.1);
    const rLeft = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 1.15, d)), pGlassMat);
    rLeft.position.set(-w * 0.5 + 0.1, localFloorY + 0.82, 0);
    const rRight = new THREE.Mesh(track(new THREE.BoxGeometry(0.18, 1.15, d)), pGlassMat);
    rRight.position.set(w * 0.5 - 0.1, localFloorY + 0.82, 0);
    palaceGroup.add(rFront, rBack, rLeft, rRight);

    const cx = PALACE_CENTER.x;
    const cz = PALACE_CENTER.z;
    boxColliders.push(
      { minX: cx - w * 0.5, maxX: cx + w * 0.5, minZ: cz + d * 0.5 - 0.3, maxZ: cz + d * 0.5 + 0.15, yBottom: worldCenterY, yTop: worldCenterY + 2.4, active: true },
      { minX: cx - w * 0.5, maxX: cx + w * 0.5, minZ: cz - d * 0.5 - 0.15, maxZ: cz - d * 0.5 + 0.3, yBottom: worldCenterY, yTop: worldCenterY + 2.4, active: true },
      { minX: cx - w * 0.5 - 0.15, maxX: cx - w * 0.5 + 0.3, minZ: cz - d * 0.5, maxZ: cz + d * 0.5, yBottom: worldCenterY, yTop: worldCenterY + 2.4, active: true },
      { minX: cx + w * 0.5 - 0.3, maxX: cx + w * 0.5 + 0.15, minZ: cz - d * 0.5, maxZ: cz + d * 0.5, yBottom: worldCenterY, yTop: worldCenterY + 2.4, active: true }
    );
  };
  addFloorRailings(PALACE_FLOORS[1], f2LocalY, f2W, f2D);
  walkableFloors.push({
    minX: PALACE_CENTER.x - f2W * 0.5,
    maxX: PALACE_CENTER.x + f2W * 0.5,
    minZ: PALACE_CENTER.z - f2D * 0.5,
    maxZ: PALACE_CENTER.z + f2D * 0.5,
    y: PALACE_FLOORS[1],
    isPalaceFloor: true,
  });

  // Floor 2 Royal Banquet Feast Table + Golden Platter
  const feastTable = new THREE.Mesh(track(new THREE.BoxGeometry(5.6, 0.88, 2.2)), darkWoodMat);
  feastTable.position.set(2.8, f2LocalY + 0.68, -2.8);
  const feastCloth = new THREE.Mesh(track(new THREE.BoxGeometry(5.2, 0.06, 1.8)), mGoldMat);
  feastCloth.position.set(2.8, f2LocalY + 1.14, -2.8);
  palaceGroup.add(feastTable, feastCloth);
  boxColliders.push({
    minX: PALACE_CENTER.x - 0.1,
    maxX: PALACE_CENTER.x + 5.7,
    minZ: PALACE_CENTER.z - 4.0,
    maxZ: PALACE_CENTER.z - 1.6,
    yBottom: PALACE_FLOORS[1],
    yTop: PALACE_FLOORS[1] + 2.0,
    active: true,
  });
  interactables.push({
    id: 'palace-feast',
    type: 'palaceFeast',
    x: PALACE_CENTER.x + 2.8,
    y: PALACE_FLOORS[1] + 1.0,
    z: PALACE_CENTER.z - 0.5,
    radius: 3.4,
    promptKey: 'palaceFeastPrompt',
  });

  // Floor 2 Golden Sofas (Sittable)
  for (const sx of [-3.4, 3.4]) {
    const sofaBase = new THREE.Mesh(track(new THREE.BoxGeometry(3.0, 0.52, 1.05)), pCrimsonMat);
    sofaBase.position.set(sx, f2LocalY + 0.5, 4.2);
    const sofaBack = new THREE.Mesh(track(new THREE.BoxGeometry(3.0, 0.6, 0.24)), mGoldMat);
    sofaBack.position.set(sx, f2LocalY + 0.9, 4.62);
    palaceGroup.add(sofaBase, sofaBack);
    interactables.push({
      id: `palace-sofa-${sx}`,
      type: 'sitBench',
      x: PALACE_CENTER.x + sx,
      y: PALACE_FLOORS[1] + 0.65,
      z: PALACE_CENTER.z + 4.2,
      seatX: PALACE_CENTER.x + sx,
      seatY: PALACE_FLOORS[1] + 0.58,
      seatZ: PALACE_CENTER.z + 4.05,
      seatYaw: Math.PI,
      radius: 2.3,
      promptKey: 'sitSofaPrompt',
    });
  }

  // --- Floor 3: Sky Sports Stadium, Basketball Court & Pool Deck (34m x 28m at world y = 44.25!) ---
  const f3LocalY = PALACE_FLOORS[2] - palaceBaseY - 0.25;
  const f3W = 34;
  const f3D = 28;
  const f3Slab = new THREE.Mesh(track(new THREE.BoxGeometry(f3W, 0.55, f3D)), pMarbleMat);
  f3Slab.position.set(0, f3LocalY, 0);
  f3Slab.receiveShadow = true;
  f3Slab.castShadow = true;
  f3Slab.userData.isGround = true;
  palaceGroup.add(f3Slab);

  const f3GoldTrim = new THREE.Mesh(track(new THREE.BoxGeometry(f3W + 0.4, 0.28, f3D + 0.4)), mGoldMat);
  f3GoldTrim.position.set(0, f3LocalY - 0.14, 0);
  palaceGroup.add(f3GoldTrim);

  addFloorRailings(PALACE_FLOORS[2], f3LocalY, f3W, f3D);
  walkableFloors.push({
    minX: PALACE_CENTER.x - f3W * 0.5,
    maxX: PALACE_CENTER.x + f3W * 0.5,
    minZ: PALACE_CENTER.z - f3D * 0.5,
    maxZ: PALACE_CENTER.z + f3D * 0.5,
    y: PALACE_FLOORS[2],
    isPalaceFloor: true,
  });

  // 3A. Sky Football / Soccer Pitch (West Half: local x = -8, z = -2.5, 13.5m x 20m)
  const pitchX = -8.0;
  const pitchZ = -2.5;
  const pitchMesh = new THREE.Mesh(track(new THREE.BoxGeometry(13.5, 0.06, 20.0)), pTurfMat);
  pitchMesh.position.set(pitchX, f3LocalY + 0.28, pitchZ);
  pitchMesh.receiveShadow = true;
  palaceGroup.add(pitchMesh);

  const midLine = new THREE.Mesh(track(new THREE.PlaneGeometry(13.2, 0.16)), pLineMat);
  midLine.rotation.x = -Math.PI / 2;
  midLine.position.set(pitchX, f3LocalY + 0.32, pitchZ);
  const centerCircle = new THREE.Mesh(track(new THREE.RingGeometry(1.8, 1.96, 24)), pLineMat);
  centerCircle.rotation.x = -Math.PI / 2;
  centerCircle.position.set(pitchX, f3LocalY + 0.32, pitchZ);
  palaceGroup.add(midLine, centerCircle);

  // Two Soccer Goals (North & South)
  const buildGoal = (gz) => {
    const postL = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.11, 2.2, 8)), pLineMat);
    postL.position.set(pitchX - 2.2, f3LocalY + 1.38, gz);
    const postR = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.11, 2.2, 8)), pLineMat);
    postR.position.set(pitchX + 2.2, f3LocalY + 1.38, gz);
    const crossbar = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.11, 4.5, 8)), pLineMat);
    crossbar.rotation.z = Math.PI / 2;
    crossbar.position.set(pitchX, f3LocalY + 2.48, gz);
    palaceGroup.add(postL, postR, crossbar);
  };
  buildGoal(pitchZ - 9.4);
  buildGoal(pitchZ + 9.4);

  // Interactive 3D Soccer Ball!
  const ballHomeX = PALACE_CENTER.x + pitchX;
  const ballHomeZ = PALACE_CENTER.z + pitchZ;
  const soccerBall = new THREE.Mesh(
    track(new THREE.IcosahedronGeometry(0.4, 1)),
    track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, flatShading: true }))
  );
  soccerBall.position.set(ballHomeX, PALACE_FLOORS[2] + 0.4, ballHomeZ);
  soccerBall.castShadow = true;
  scene.add(soccerBall);
  const ballState = { vx: 0, vz: 0, goalCooldown: 0 };
  const soccerInteract = {
    id: 'palace-soccer-ball',
    type: 'kickBall',
    x: ballHomeX,
    y: PALACE_FLOORS[2] + 0.6,
    z: ballHomeZ,
    radius: 2.6,
    promptKey: 'palaceKickBallPrompt',
  };
  interactables.push(soccerInteract);

  // 3B. Basketball Half-Court (NE Quadrant: local x = +8.5, z = -6.5)
  const courtMesh = new THREE.Mesh(track(new THREE.BoxGeometry(12.2, 0.06, 12.2)), pCourtMat);
  courtMesh.position.set(8.5, f3LocalY + 0.28, -6.5);
  courtMesh.receiveShadow = true;
  palaceGroup.add(courtMesh);

  const hoopPole = new THREE.Mesh(track(new THREE.CylinderGeometry(0.14, 0.16, 3.6, 8)), darkWoodMat);
  hoopPole.position.set(8.5, f3LocalY + 2.0, -12.0);
  const hoopBoard = new THREE.Mesh(track(new THREE.BoxGeometry(2.1, 1.35, 0.14)), pLineMat);
  hoopBoard.position.set(8.5, f3LocalY + 3.4, -11.8);
  const hoopRim = new THREE.Mesh(
    track(new THREE.TorusGeometry(0.42, 0.06, 8, 16)),
    track(new THREE.MeshStandardMaterial({ color: 0xff6b35, roughness: 0.4 }))
  );
  hoopRim.rotation.x = Math.PI / 2;
  hoopRim.position.set(8.5, f3LocalY + 3.05, -11.3);
  palaceGroup.add(hoopPole, hoopBoard, hoopRim);

  const bballMesh = new THREE.Mesh(
    track(new THREE.SphereGeometry(0.28, 12, 12)),
    track(new THREE.MeshStandardMaterial({ color: 0xef6c29, roughness: 0.6 }))
  );
  bballMesh.position.set(PALACE_CENTER.x + 8.5, PALACE_FLOORS[2] + 0.35, PALACE_CENTER.z - 6.8);
  scene.add(bballMesh);
  const bballAnim = { active: false, t: 0, startX: bballMesh.position.x, startZ: bballMesh.position.z };

  interactables.push({
    id: 'palace-basketball',
    type: 'shootHoop',
    x: PALACE_CENTER.x + 8.5,
    y: PALACE_FLOORS[2] + 0.9,
    z: PALACE_CENTER.z - 6.8,
    radius: 3.6,
    promptKey: 'palaceShootHoopPrompt',
  });

  // 3C. Heated Sky Swimming Pool & Sun Loungers (SE Quadrant: local x = +8.5, z = +6.5)
  const poolBorder = new THREE.Mesh(track(new THREE.BoxGeometry(11.4, 0.35, 6.8)), pMarbleMat);
  poolBorder.position.set(8.5, f3LocalY + 0.34, 6.5);
  const poolWater = new THREE.Mesh(track(new THREE.BoxGeometry(10.2, 0.22, 5.6)), waterMat);
  poolWater.position.set(8.5, f3LocalY + 0.44, 6.5);
  palaceGroup.add(poolBorder, poolWater);

  interactables.push({
    id: 'palace-pool',
    type: 'palacePool',
    x: PALACE_CENTER.x + 8.5,
    y: PALACE_FLOORS[2] + 0.9,
    z: PALACE_CENTER.z + 6.5,
    radius: 5.8,
    promptKey: 'palacePoolPrompt',
  });

  for (const lx of [5.5, 11.5]) {
    const lounger = new THREE.Mesh(track(new THREE.BoxGeometry(1.4, 0.38, 2.4)), mGoldMat);
    lounger.position.set(lx, f3LocalY + 0.44, 1.5);
    palaceGroup.add(lounger);
    interactables.push({
      id: `palace-lounger-${lx}`,
      type: 'sitBench',
      x: PALACE_CENTER.x + lx,
      y: PALACE_FLOORS[2] + 0.65,
      z: PALACE_CENTER.z + 1.5,
      seatX: PALACE_CENTER.x + lx,
      seatY: PALACE_FLOORS[2] + 0.56,
      seatZ: PALACE_CENTER.z + 1.5,
      seatYaw: 0,
      radius: 2.0,
      promptKey: 'sitBenchPrompt',
    });
  }

  // Support Columns between Floor 3 and Floor 4 (4 corners of Floor 4)
  const f4LocalY = PALACE_FLOORS[3] - palaceBaseY - 0.25;
  for (const px of [-6.0, 6.0]) {
    for (const pz of [-6.0, 6.0]) {
      const col = new THREE.Mesh(track(new THREE.CylinderGeometry(0.45, 0.55, f4LocalY - f3LocalY, 12)), pMarbleMat);
      col.position.set(px, (f3LocalY + f4LocalY) * 0.5, pz);
      col.castShadow = true;
      palaceGroup.add(col);
    }
  }

  // --- Floor 4: Highest Royal Crown Penthouse (14m x 14m at world y = 52.25, Dome crest ~63m!) ---
  const f4Size = 14;
  const f4Slab = new THREE.Mesh(track(new THREE.BoxGeometry(f4Size, 0.55, f4Size)), pMarbleMat);
  f4Slab.position.set(0, f4LocalY, 0);
  f4Slab.receiveShadow = true;
  f4Slab.castShadow = true;
  f4Slab.userData.isGround = true;
  palaceGroup.add(f4Slab);

  const f4Carpet = new THREE.Mesh(track(new THREE.BoxGeometry(f4Size - 2.2, 0.06, f4Size - 2.2)), pCrimsonMat);
  f4Carpet.position.set(0, f4LocalY + 0.28, 0);
  palaceGroup.add(f4Carpet);

  addFloorRailings(PALACE_FLOORS[3], f4LocalY, f4Size, f4Size);
  walkableFloors.push({
    minX: PALACE_CENTER.x - f4Size * 0.5,
    maxX: PALACE_CENTER.x + f4Size * 0.5,
    minZ: PALACE_CENTER.z - f4Size * 0.5,
    maxZ: PALACE_CENTER.z + f4Size * 0.5,
    y: PALACE_FLOORS[3],
    isPalaceFloor: true,
  });

  // Floor 4 Golden Canopy Crown Dome (hides when player stands on Floor 4 for clear sky view!)
  const palaceCrownGroup = new THREE.Group();
  for (const px of [-5.8, 5.8]) {
    for (const pz of [-5.8, 5.8]) {
      const pCol = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.36, 4.8, 12)), mGoldMat);
      pCol.position.set(px, f4LocalY + 2.65, pz);
      palaceCrownGroup.add(pCol);
    }
  }
  const crownRoof = new THREE.Mesh(track(new THREE.BoxGeometry(f4Size + 0.8, 0.45, f4Size + 0.8)), pMarbleMat);
  crownRoof.position.set(0, f4LocalY + 5.1, 0);
  const crownDome = new THREE.Mesh(
    track(new THREE.SphereGeometry(5.2, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.54)),
    mGoldMat
  );
  crownDome.position.set(0, f4LocalY + 5.2, 0);
  crownDome.castShadow = true;
  const crownSpire = new THREE.Mesh(track(new THREE.ConeGeometry(0.45, 2.8, 8)), mGoldMat);
  crownSpire.position.set(0, f4LocalY + 11.1, 0);
  palaceCrownGroup.add(crownRoof, crownDome, crownSpire);
  palaceGroup.add(palaceCrownGroup);

  // Floor 4 Royal Bed (sleep for 100% energy)
  const rBedGroup = new THREE.Group();
  rBedGroup.position.set(-3.6, f4LocalY + 0.3, -3.5);
  const rBedFrame = new THREE.Mesh(track(new THREE.BoxGeometry(2.6, 0.45, 3.0)), mGoldMat);
  rBedFrame.position.y = 0.22;
  const rMattress = new THREE.Mesh(track(new THREE.BoxGeometry(2.35, 0.32, 2.75)), pCrimsonMat);
  rMattress.position.y = 0.54;
  const rPillow = new THREE.Mesh(track(new THREE.BoxGeometry(1.7, 0.18, 0.55)), pillowMat);
  rPillow.position.set(0, 0.74, -0.95);
  rBedGroup.add(rBedFrame, rMattress, rPillow);
  palaceGroup.add(rBedGroup);
  interactables.push({
    id: 'palace-royal-bed',
    type: 'bed',
    x: PALACE_CENTER.x - 3.6,
    y: PALACE_FLOORS[3] + 0.8,
    z: PALACE_CENTER.z - 2.0,
    radius: 3.1,
    promptKey: 'sleepInBed',
  });

  // Floor 4 Golden Royal Throne (facing South overlooking entire Sky City!)
  const throneSeat = new THREE.Mesh(track(new THREE.BoxGeometry(1.6, 0.65, 1.3)), mGoldMat);
  throneSeat.position.set(3.6, f4LocalY + 0.58, -3.5);
  const throneBack = new THREE.Mesh(track(new THREE.BoxGeometry(1.6, 1.65, 0.28)), pCrimsonMat);
  throneBack.position.set(3.6, f4LocalY + 1.45, -4.05);
  palaceGroup.add(throneSeat, throneBack);
  interactables.push({
    id: 'palace-throne',
    type: 'sitBench',
    x: PALACE_CENTER.x + 3.6,
    y: PALACE_FLOORS[3] + 0.8,
    z: PALACE_CENTER.z - 3.2,
    seatX: PALACE_CENTER.x + 3.6,
    seatY: PALACE_FLOORS[3] + 0.82,
    seatZ: PALACE_CENTER.z - 3.35,
    seatYaw: 0,
    radius: 2.5,
    promptKey: 'palaceThronePrompt',
  });

  // Royal Elevator Pads on All 4 Floors + Royal Front Door Interactable
  const palaceElevCoords = [
    { floor: 0, lx: -4.2, lz: -2.6 },
    { floor: 1, lx: -4.8, lz: -4.2 },
    { floor: 2, lx: 0, lz: 11.4 },
    { floor: 3, lx: 0, lz: 4.5 },
  ];
  palaceElevCoords.forEach((ec) => {
    const worldFloorY = PALACE_FLOORS[ec.floor];
    const localY = worldFloorY - palaceBaseY;
    const pad = new THREE.Mesh(track(new THREE.CylinderGeometry(1.15, 1.25, 0.14, 18)), pElevPadMat);
    pad.position.set(ec.lx, localY + 0.06, ec.lz);
    palaceGroup.add(pad);
    interactables.push({
      id: `palace-elev-${ec.floor}`,
      type: 'palaceElevator',
      floorIndex: ec.floor,
      x: PALACE_CENTER.x + ec.lx,
      y: worldFloorY + 0.8,
      z: PALACE_CENTER.z + ec.lz,
      radius: 2.6,
      promptKey: 'palaceElevatorPrompt',
    });
  });

  interactables.push({
    id: 'palace-front-door',
    type: 'palaceDoor',
    x: PALACE_CENTER.x,
    y: palaceBaseY + 1.4,
    z: PALACE_CENTER.z + pfD * 0.5 + 1.2,
    radius: 3.4,
    promptKey: 'palaceDoorPrompt',
  });

  scene.add(palaceGroup);

  let palaceDoorOpenTarget = 0;
  let palaceDoorAngle = 0;
  const setPalaceDoorOpen = (isOpen) => {
    palaceDoorOpenTarget = isOpen ? Math.PI * 0.52 : 0;
    palaceDoorCollider.active = !isOpen;
  };

  const kickSoccerBall = (dirX, dirZ, power = 14) => {
    const len = Math.hypot(dirX, dirZ) || 1;
    ballState.vx = (dirX / len) * power;
    ballState.vz = (dirZ / len) * power;
  };

  const shootBasketball = () => {
    bballAnim.active = true;
    bballAnim.t = 0;
    bballAnim.startX = bballMesh.position.x;
    bballAnim.startZ = bballMesh.position.z;
  };

  const isInsidePalace = (x, y, z) => {
    if (
      y < 14 &&
      x > PALACE_CENTER.x - pfW * 0.5 + 0.45 &&
      x < PALACE_CENTER.x + pfW * 0.5 - 0.45 &&
      z > PALACE_CENTER.z - pfD * 0.5 + 0.45 &&
      z < PALACE_CENTER.z + pfD * 0.5 - 0.25
    ) {
      return true;
    }
    if (
      y >= 16 &&
      x >= PALACE_CENTER.x - f3W * 0.5 - 1 &&
      x <= PALACE_CENTER.x + f3W * 0.5 + 1 &&
      z >= PALACE_CENTER.z - f3D * 0.5 - 1 &&
      z <= PALACE_CENTER.z + f3D * 0.5 + 1
    ) {
      return true;
    }
    return false;
  };

  // Delivery Waypoint Beacon Ring
  const waypointGroup = new THREE.Group();
  const wpRing = new THREE.Mesh(
    track(new THREE.TorusGeometry(1.5, 0.12, 10, 24)),
    track(new THREE.MeshStandardMaterial({ color: 0xffc847, emissive: 0xffa000, emissiveIntensity: 1.1 }))
  );
  wpRing.rotation.x = Math.PI / 2;
  const wpPillar = new THREE.Mesh(
    track(new THREE.CylinderGeometry(0.45, 0.85, 8, 12, 1, true)),
    track(
      new THREE.MeshBasicMaterial({
        color: 0xffd166,
        transparent: true,
        opacity: 0.35,
        side: THREE.DoubleSide,
      })
    )
  );
  wpPillar.position.y = 4;
  waypointGroup.add(wpRing, wpPillar);
  waypointGroup.visible = false;
  scene.add(waypointGroup);

  // ==========================================================
  // INSTANCED NATURE + INTERACTIVE ORCHARD FRUIT TREES
  // ==========================================================
  const isClearForNature = (x, z) => {
    const dist = Math.hypot(x, z);
    if (dist < 34 || dist > mainIslandRadiusAt(Math.atan2(z, x)) - 7) return false;
    if (Math.hypot(x - POND_CENTER.x, z - POND_CENTER.z) < POND_CENTER.radius + 4) return false;
    if (Math.hypot(x - FUNLAND_CENTER.x, z - FUNLAND_CENTER.z) < 34) return false;
    if (Math.hypot(x - 40, z) < 20) return false;
    if (Math.hypot(x - 10, z + 50) < 7) return false;
    if (Math.hypot(x - BRIDGE_START.x, z - BRIDGE_START.z) < 6) return false;
    if (Math.abs(x) < 6 && Math.abs(z) < 88) return false;
    if (Math.abs(z) < 6 && x > -104 && x < 84) return false;
    for (const h of VILLA_SPECS) {
      if (Math.hypot(x - h.x, z - h.z) < 9.2) return false;
    }
    for (const tw of SKY_TOWERS) {
      if (Math.hypot(x - tw.x, z - tw.z) < 12) return false;
    }
    for (const c of COMMERCIAL_SPECS) {
      if (Math.hypot(x - c.x, z - c.z) < 8.5) return false;
    }
    return true;
  };

  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // 5 Interactive Orchard Fruit Trees in Park & Residential Greens
  const fruitTreeCoords = [
    { x: -18, z: -36 },
    { x: 14, z: -34 },
    { x: -34, z: -38 },
    { x: 52, z: -36 },
    { x: -58, z: 68 },
  ];
  const trunkGeo = track(new THREE.CylinderGeometry(0.28, 0.42, 2.4, 6));
  const trunkMat = track(new THREE.MeshStandardMaterial({ color: 0x7b5134, roughness: 0.9 }));
  const fruitCrownGeo = track(new THREE.DodecahedronGeometry(1.8, 0));
  const fruitCrownMat = track(new THREE.MeshStandardMaterial({ color: 0x4ca65a, roughness: 0.82, flatShading: true }));
  const appleMat = track(new THREE.MeshStandardMaterial({ color: 0xff595e, roughness: 0.5 }));

  fruitTreeCoords.forEach((fc, idx) => {
    const fy = terrainHeightAt(fc.x, fc.z);
    const fg = new THREE.Group();
    fg.position.set(fc.x, fy, fc.z);
    const tr = new THREE.Mesh(trunkGeo, trunkMat);
    tr.position.y = 1.2;
    const cr = new THREE.Mesh(fruitCrownGeo, fruitCrownMat);
    cr.position.y = 3.2;
    cr.castShadow = true;
    fg.add(tr, cr);
    const fruits = [];
    for (let f = 0; f < 3; f++) {
      const a = (f / 3) * Math.PI * 2;
      const orb = new THREE.Mesh(track(new THREE.SphereGeometry(0.24, 8, 8)), appleMat);
      orb.position.set(Math.cos(a) * 1.15, 2.55, Math.sin(a) * 1.15);
      fg.add(orb);
      fruits.push(orb);
    }
    scene.add(fg);
    colliders.push({ x: fc.x, z: fc.z, radius: 0.7 });
    fruitTrees.push({ fruits, readyAt: 0 });
    interactables.push({
      id: `fruit-tree-${idx}`,
      type: 'fruitTree',
      treeIndex: idx,
      x: fc.x,
      y: fy + 1.4,
      z: fc.z,
      radius: 3.1,
      promptKey: 'fruitTreePrompt',
    });
  });

  // Instanced Trees (~190 across expanded island)
  const treeCoords = [];
  for (let i = 0; i < 820 && treeCoords.length < 190; i++) {
    const ang = rand() * Math.PI * 2;
    const rad = 34 + rand() * 94;
    const tx = Math.cos(ang) * rad;
    const tz = Math.sin(ang) * rad;
    if (!isClearForNature(tx, tz)) continue;
    let tooClose = false;
    for (const t of treeCoords) {
      if (Math.hypot(tx - t.x, tz - t.z) < 5.4) {
        tooClose = true;
        break;
      }
    }
    if (!tooClose) {
      treeCoords.push({ x: tx, z: tz, scale: 0.78 + rand() * 0.58 });
    }
  }

  const crownGeo = track(new THREE.ConeGeometry(1.75, 4.2, 7));
  const crownMat = track(new THREE.MeshStandardMaterial({ color: 0x3b8c52, roughness: 0.85, flatShading: true }));
  const trunksInst = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCoords.length);
  const crownsInst = new THREE.InstancedMesh(crownGeo, crownMat, treeCoords.length);
  trunksInst.castShadow = true;
  crownsInst.castShadow = true;
  crownsInst.receiveShadow = true;

  const dummy = new THREE.Object3D();
  treeCoords.forEach((t, idx) => {
    const ty = terrainHeightAt(t.x, t.z);
    dummy.position.set(t.x, ty + 1.1 * t.scale, t.z);
    dummy.scale.setScalar(t.scale);
    dummy.rotation.y = rand() * Math.PI * 2;
    dummy.updateMatrix();
    trunksInst.setMatrixAt(idx, dummy.matrix);

    dummy.position.set(t.x, ty + 3.4 * t.scale, t.z);
    dummy.scale.setScalar(t.scale);
    dummy.updateMatrix();
    crownsInst.setMatrixAt(idx, dummy.matrix);
    colliders.push({ x: t.x, z: t.z, radius: 0.55 * t.scale });
  });
  trunksInst.computeBoundingSphere();
  crownsInst.computeBoundingSphere();
  scene.add(trunksInst, crownsInst);

  // Rocks Instanced
  const rockCoords = [];
  for (let i = 0; i < 360 && rockCoords.length < 90; i++) {
    const ang = rand() * Math.PI * 2;
    const rad = 32 + rand() * 96;
    const rx = Math.cos(ang) * rad;
    const rz = Math.sin(ang) * rad;
    if (isClearForNature(rx, rz)) {
      rockCoords.push({ x: rx, z: rz, scale: 0.5 + rand() * 0.9 });
    }
  }
  const rockInstGeo = track(new THREE.DodecahedronGeometry(0.9, 0));
  const rockInstMat = track(new THREE.MeshStandardMaterial({ color: 0x7d8a99, roughness: 0.92, flatShading: true }));
  const rocksInst = new THREE.InstancedMesh(rockInstGeo, rockInstMat, rockCoords.length);
  rockCoords.forEach((r, idx) => {
    const ry = terrainHeightAt(r.x, r.z);
    dummy.position.set(r.x, ry + 0.35 * r.scale, r.z);
    dummy.scale.set(r.scale * 1.1, r.scale * 0.75, r.scale);
    dummy.rotation.set(rand(), rand() * Math.PI, rand());
    dummy.updateMatrix();
    rocksInst.setMatrixAt(idx, dummy.matrix);
    colliders.push({ x: r.x, z: r.z, radius: 0.8 * r.scale });
  });
  rocksInst.computeBoundingSphere();
  scene.add(rocksInst);

  // Flowers Instanced
  const flowerCount = 260;
  const flowerGeo = track(new THREE.ConeGeometry(0.24, 0.3, 5));
  const flowerMat = track(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }));
  const flowersInst = new THREE.InstancedMesh(flowerGeo, flowerMat, flowerCount);
  const fPalette = [0xff6b8b, 0xffd166, 0x9b72ff, 0x64dfdf];
  const fCol = new THREE.Color();
  let placedF = 0;
  for (let i = 0; i < 700 && placedF < flowerCount; i++) {
    const ang = rand() * Math.PI * 2;
    const rad = 20 + rand() * 102;
    const fx = Math.cos(ang) * rad;
    const fz = Math.sin(ang) * rad;
    if (!isClearForNature(fx, fz)) continue;
    const fy = terrainHeightAt(fx, fz);
    dummy.position.set(fx, fy + 0.18, fz);
    dummy.scale.setScalar(0.8 + rand() * 0.6);
    dummy.rotation.set(Math.PI, rand() * Math.PI, 0);
    dummy.updateMatrix();
    flowersInst.setMatrixAt(placedF, dummy.matrix);
    fCol.setHex(fPalette[placedF % fPalette.length]);
    flowersInst.setColorAt(placedF, fCol);
    placedF++;
  }
  flowersInst.count = placedF;
  flowersInst.computeBoundingSphere();
  scene.add(flowersInst);

  // Drifting Stylized Clouds
  const clouds = [];
  const cloudMat = track(
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, flatShading: true })
  );
  const cloudPuffGeo = track(new THREE.DodecahedronGeometry(3.5, 0));
  for (let i = 0; i < 26; i++) {
    const cg = new THREE.Group();
    const puffs = 3 + (i % 3);
    for (let p = 0; p < puffs; p++) {
      const m = new THREE.Mesh(cloudPuffGeo, cloudMat);
      m.position.set((p - 1) * 3.4, (p % 2) * 0.9, (p % 2) * 1.4);
      m.scale.set(1.2, 0.65, 1.0);
      cg.add(m);
    }
    const ang = (i / 26) * Math.PI * 2;
    const dist = 145 + rand() * 150;
    const cy = -18 + rand() * 62;
    cg.position.set(Math.cos(ang) * dist, cy, Math.sin(ang) * dist);
    scene.add(cg);
    clouds.push({ group: cg, speed: 1.4 + rand() * 1.8 });
  }

  // Soaring Sky Birds
  const birds = [];
  const birdMat = track(new THREE.MeshStandardMaterial({ color: 0x263238, roughness: 0.8 }));
  const wingGeo = track(new THREE.BoxGeometry(0.9, 0.06, 0.35));
  for (let i = 0; i < 10; i++) {
    const bg = new THREE.Group();
    const lw = new THREE.Mesh(wingGeo, birdMat);
    lw.position.x = -0.45;
    const rw = new THREE.Mesh(wingGeo, birdMat);
    rw.position.x = 0.45;
    bg.add(lw, rw);
    scene.add(bg);
    birds.push({
      group: bg,
      lw,
      rw,
      angle: (i / 10) * Math.PI * 2,
      radius: 40 + i * 8,
      y: 24 + (i % 4) * 5,
      speed: 0.14 + (i % 3) * 0.04,
      phase: i * 1.1,
    });
  }

  // ==========================================================
  // SURFACE & HOUSE LOOKUP QUERIES
  // ==========================================================
  let activePenthouseUnitId = 24;

  const getSurfaceInfo = (x, z, currentY = null) => {
    let bestFloor = null;
    for (let i = 0; i < walkableFloors.length; i++) {
      const f = walkableFloors[i];
      if (x >= f.minX && x <= f.maxX && z >= f.minZ && z <= f.maxZ) {
        if (currentY === null) {
          if (f.y <= 10 && (!bestFloor || f.y > bestFloor.y)) bestFloor = f;
        } else if (f.y <= currentY + 1.65 && (!bestFloor || f.y > bestFloor.y)) {
          bestFloor = f;
        }
      }
    }
    if (bestFloor) {
      return { onGround: true, height: bestFloor.y, houseId: bestFloor.houseId ?? -1 };
    }
    const projLen =
      ((x - BRIDGE_START.x) * bridgeVec.x + (z - BRIDGE_START.z) * bridgeVec.z) /
      (bridgeVec.x * bridgeVec.x + bridgeVec.z * bridgeVec.z);
    if (projLen >= -0.05 && projLen <= 1.05) {
      const cx = BRIDGE_START.x + bridgeVec.x * Math.max(0, Math.min(1, projLen));
      const cz = BRIDGE_START.z + bridgeVec.z * Math.max(0, Math.min(1, projLen));
      if (Math.hypot(x - cx, z - cz) <= 2.85) {
        const y = BRIDGE_START.y + bridgeVec.y * Math.max(0, Math.min(1, projLen));
        return { onGround: true, height: y, houseId: -1 };
      }
    }
    if (Math.abs(x - POND_CENTER.x) <= 5.0 && Math.abs(z - POND_CENTER.z) <= 1.65) {
      return { onGround: true, height: pondBridgeY, houseId: -1 };
    }
    if (Math.hypot(x - MOSQUE_CENTER.x, z - MOSQUE_CENTER.z) <= MOSQUE_CENTER.radius + 0.5) {
      return { onGround: true, height: mosqueHeightAt(), houseId: -1 };
    }
    const dist = Math.hypot(x, z);
    const rim = mainIslandRadiusAt(Math.atan2(z, x));
    if (dist <= rim) {
      return { onGround: true, height: terrainHeightAt(x, z), houseId: -1 };
    }
    return { onGround: false, height: -50, houseId: -1 };
  };

  const getHouseAt = (x, z) => {
    for (let i = 0; i < 24; i++) {
      const h = housePlots[i];
      const check = pointInRotatedBox(x, z, h.x, h.z, h.rotY, h.halfW + 0.35, h.halfD + 0.55);
      if (check.inside) return h;
    }
    const pCheck = pointInRotatedBox(x, z, PENTHOUSE_ORIGIN.x, PENTHOUSE_ORIGIN.z, 0, pentW * 0.5, pentD * 0.5);
    if (pCheck.inside) {
      return housePlots[activePenthouseUnitId] || housePlots[24];
    }
    return null;
  };

  const loadPenthouseForUnit = (houseId, lang = 'ar') => {
    const h = housePlots[houseId] || housePlots[24];
    activePenthouseUnitId = h.id;
    for (const [key, mesh] of Object.entries(pentInterior.furnitureMeshes)) {
      mesh.visible = h.placedFurniture.includes(key);
    }
    pentSignTex.dispose();
    const newTex = makeSignTexture(h.plotNumber, h.ownerName, h.accessMode, lang);
    pentSignMat.map = newTex;
    pentSignMat.needsUpdate = true;
  };

  const updateHouseVisual = (houseId, state, lang) => {
    const h = housePlots[houseId];
    if (!h) return;
    h.ownerPeerId = state.ownerPeerId || null;
    h.ownerName = state.ownerName || '';
    h.accessMode = state.accessMode || 'open';
    h.allowedNames = Array.isArray(state.allowedNames) ? state.allowedNames : [];
    h.allowedPeerIds = Array.isArray(state.allowedPeerIds) ? state.allowedPeerIds : [];
    h.placedFurniture = Array.isArray(state.placedFurniture) ? state.placedFurniture : [];

    if (!h.isApartment) {
      if (h.signTex) h.signTex.dispose();
      h.signTex = makeSignTexture(h.plotNumber, h.ownerName, h.accessMode, lang);
      h.signMat.map = h.signTex;
      h.signMat.needsUpdate = true;

      for (const [key, mesh] of Object.entries(h.furnitureMeshes)) {
        mesh.visible = h.placedFurniture.includes(key);
      }
    } else if (houseId === activePenthouseUnitId) {
      loadPenthouseForUnit(houseId, lang);
    }
  };

  const updateMarketBooth = (boothId, { ownerName, bizTitle, color }) => {
    const b = marketBooths[boothId];
    if (!b) return;
    b.ownerName = ownerName || '';
    b.bizTitle = bizTitle || '';
    if (b.signTex) b.signTex.dispose();
    const title = ownerName ? bizTitle : `كشك #${b.id + 1} (متاح)`;
    const sub = ownerName ? `${ownerName}` : '';
    b.signTex = makeShopSignTexture(title, color || b.accent, sub);
    b.signMat.map = b.signTex;
    b.signMat.needsUpdate = true;
    if (color) b.roofMat.color.set(color);
  };

  const setHouseDoorOpen = (houseId, isOpen) => {
    const h = housePlots[houseId];
    if (!h || h.isApartment) return;
    // Swings INWARD cleanly!
    h.doorOpenTarget = isOpen ? Math.PI * 0.52 : 0;
    h.doorCollider.active = !isOpen;
  };

  const setDeliveryWaypoint = (x, z, visible) => {
    if (!visible) {
      waypointGroup.visible = false;
      return;
    }
    const y = getSurfaceInfo(x, z).height;
    waypointGroup.position.set(x, y + 0.4, z);
    waypointGroup.visible = true;
  };

  const setQuality = (quality, shadows) => {
    sunLight.castShadow = !!shadows;
    if (quality === 'low') {
      scene.fog.density = 0.0033;
    } else if (quality === 'medium') {
      scene.fog.density = 0.0026;
    } else {
      scene.fog.density = 0.0021;
    }
  };

  const update = (dt, elapsed, localX, localZ, localY = 3.2, onGoalScored = null) => {
    for (let i = 0; i < clouds.length; i++) {
      const c = clouds[i];
      c.group.position.x += c.speed * dt;
      if (c.group.position.x > 310) c.group.position.x = -310;
    }
    for (let i = 0; i < birds.length; i++) {
      const b = birds[i];
      b.angle += b.speed * dt;
      b.group.position.set(
        Math.cos(b.angle) * b.radius,
        b.y + Math.sin(elapsed * 1.4 + b.phase) * 0.9,
        Math.sin(b.angle) * b.radius
      );
      b.group.rotation.y = -b.angle;
      const flap = Math.sin(elapsed * 7 + b.phase) * 0.45;
      b.lw.rotation.z = flap;
      b.rw.rotation.z = -flap;
    }
    flameMesh.scale.y = 0.85 + Math.sin(elapsed * 12) * 0.2;
    campLight.intensity = 2.0 + Math.sin(elapsed * 15) * 0.45;
    refOrb.rotation.y = elapsed * 0.9;
    refOrb.position.y = 2.6 + Math.sin(elapsed * 2) * 0.18;
    dhikrLantern.rotation.y = elapsed * 0.55;
    dhikrLantern.position.y = 1.45 + Math.sin(elapsed * 2.2) * 0.09;

    // Animated Ferris Wheel (cabins stay level while wheel rotates!)
    ferrisWheelSpin.rotation.z = elapsed * 0.22;
    for (let i = 0; i < ferrisCabins.length; i++) {
      ferrisCabins[i].rotation.z = -ferrisWheelSpin.rotation.z;
    }

    // Animated Carousel
    carSpin.rotation.y = elapsed * 0.65;
    for (let i = 0; i < carouselSeats.length; i++) {
      carouselSeats[i].mount.position.y = 1.35 + Math.sin(elapsed * 3.0 + i) * 0.3;
    }

    // Renewable Crystals & Fruit Trees respawn
    const now = performance.now();
    for (let i = 0; i < crystalNodes.length; i++) {
      const cn = crystalNodes[i];
      if (!cn.available && now >= cn.respawnAt) {
        cn.available = true;
        cn.mesh.visible = true;
      }
      if (cn.available) {
        cn.mesh.rotation.y = elapsed * 1.4 + i;
        cn.mesh.position.y = cn.baseY + Math.sin(elapsed * 2.4 + i) * 0.16;
      }
    }
    for (let i = 0; i < fruitTrees.length; i++) {
      const ft = fruitTrees[i];
      const ready = now >= ft.readyAt;
      ft.fruits.forEach((f) => (f.visible = ready));
    }

    // House doors smooth swing & roof hide (only check 24 physical villas)
    const insideHouse = getHouseAt(localX, localZ);
    for (let i = 0; i < 24; i++) {
      const h = housePlots[i];
      h.doorAngle += (h.doorOpenTarget - h.doorAngle) * Math.min(1, dt * 10);
      h.doorPivot.rotation.y = h.doorAngle;
      h.roofGroup.visible = !(insideHouse && insideHouse.id === h.id);
    }

    // Royal Palace Doors smooth swing & Floor 4 crown visibility
    palaceDoorAngle += (palaceDoorOpenTarget - palaceDoorAngle) * Math.min(1, dt * 10);
    palaceLeftDoorPivot.rotation.y = -palaceDoorAngle;
    palaceRightDoorPivot.rotation.y = palaceDoorAngle;
    const insideF4 =
      localY >= 50 &&
      Math.abs(localX - PALACE_CENTER.x) < f4Size * 0.5 &&
      Math.abs(localZ - PALACE_CENTER.z) < f4Size * 0.5;
    palaceCrownGroup.visible = !insideF4;

    // Palace Floor 3 Soccer Ball Dribbling & Goal Physics
    if (localY >= 42 && localY <= 48) {
      const dxB = soccerBall.position.x - localX;
      const dzB = soccerBall.position.z - localZ;
      const dB = Math.hypot(dxB, dzB);
      if (dB < 1.05 && dB > 0.001) {
        kickSoccerBall(dxB, dzB, 8.5);
      }
    }
    if (Math.abs(ballState.vx) > 0.04 || Math.abs(ballState.vz) > 0.04) {
      soccerBall.position.x += ballState.vx * dt;
      soccerBall.position.z += ballState.vz * dt;
      soccerBall.rotation.x += ballState.vz * dt * 1.4;
      soccerBall.rotation.z -= ballState.vx * dt * 1.4;
      const damp = Math.pow(0.18, dt);
      ballState.vx *= damp;
      ballState.vz *= damp;

      const minPitchX = ballHomeX - 6.3;
      const maxPitchX = ballHomeX + 6.3;
      const minPitchZ = ballHomeZ - 9.4;
      const maxPitchZ = ballHomeZ + 9.4;
      if (soccerBall.position.x < minPitchX) {
        soccerBall.position.x = minPitchX;
        ballState.vx = Math.abs(ballState.vx) * 0.7;
      } else if (soccerBall.position.x > maxPitchX) {
        soccerBall.position.x = maxPitchX;
        ballState.vx = -Math.abs(ballState.vx) * 0.7;
      }
      if (soccerBall.position.z < minPitchZ || soccerBall.position.z > maxPitchZ) {
        const inGoalWidth = Math.abs(soccerBall.position.x - ballHomeX) < 2.2;
        if (inGoalWidth && now > ballState.goalCooldown) {
          ballState.goalCooldown = now + 2000;
          ballState.vx = 0;
          ballState.vz = 0;
          soccerBall.position.set(ballHomeX, PALACE_FLOORS[2] + 0.4, ballHomeZ);
          onGoalScored?.();
        } else {
          soccerBall.position.z = Math.max(minPitchZ, Math.min(maxPitchZ, soccerBall.position.z));
          ballState.vz = -ballState.vz * 0.7;
        }
      }
      soccerInteract.x = soccerBall.position.x;
      soccerInteract.z = soccerBall.position.z;
    }

    // Palace Floor 3 Basketball Shot Arc
    if (bballAnim.active) {
      bballAnim.t += dt * 1.45;
      const u = Math.min(1, bballAnim.t);
      const targetX = PALACE_CENTER.x + 8.5;
      const targetZ = PALACE_CENTER.z - 11.3;
      const targetY = PALACE_FLOORS[2] + 3.05;
      bballMesh.position.x = bballAnim.startX + (targetX - bballAnim.startX) * u;
      bballMesh.position.z = bballAnim.startZ + (targetZ - bballAnim.startZ) * u;
      bballMesh.position.y = PALACE_FLOORS[2] + 0.35 + (targetY - (PALACE_FLOORS[2] + 0.35)) * u + Math.sin(u * Math.PI) * 2.6;
      if (u >= 1) {
        bballAnim.active = false;
        bballMesh.position.set(PALACE_CENTER.x + 8.5, PALACE_FLOORS[2] + 0.35, PALACE_CENTER.z - 6.8);
      }
    }

    // Hide Mosque roof when inside prayer hall
    const inMosqueCheck = pointInRotatedBox(localX, localZ, hallCenterX, hallCenterZ, 0, hallW * 0.5 - 0.1, hallD * 0.5 - 0.1);
    mosqueRoofGroup.visible = !inMosqueCheck.inside;

    if (waypointGroup.visible) {
      wpRing.scale.setScalar(1 + Math.sin(elapsed * 4) * 0.12);
    }
    for (let i = 0; i < waterfallMeshes.length; i++) {
      waterfallMeshes[i].material.opacity = 0.72 + Math.sin(elapsed * 6 + i) * 0.08;
    }
  };

  const dispose = () => {
    housePlots.forEach((h) => {
      if (h.signTex) h.signTex.dispose();
    });
    marketBooths.forEach((b) => {
      if (b.signTex) b.signTex.dispose();
    });
    disposables.forEach((dItem) => {
      if (dItem && typeof dItem.dispose === 'function') dItem.dispose();
    });
  };

  return {
    scene,
    mainGroundMesh,
    shrineGroundMesh,
    colliders,
    boxColliders,
    interactables,
    beacons,
    crystalNodes,
    housePlots,
    trampolines,
    marketBooths,
    fruitTrees,
    getActivePenthouseUnitId: () => activePenthouseUnitId,
    loadPenthouseForUnit,
    updateMarketBooth,
    getFerrisSeatTransform,
    getCarouselSeatTransform,
    getSurfaceInfo,
    getHouseAt,
    updateHouseVisual,
    setHouseDoorOpen,
    setPalaceDoorOpen,
    kickSoccerBall,
    shootBasketball,
    isInsidePalace,
    setDeliveryWaypoint,
    setQuality,
    update,
    dispose,
  };
}
