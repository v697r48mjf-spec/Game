import * as THREE from 'three';

export const SKIN_COLORS = [
  '#f4c7a1',
  '#e8b48b',
  '#d3956a',
  '#a66a46',
  '#70442b',
  '#f7d9c4',
];

export const CLOTH_COLORS = [
  '#2f80ed',
  '#e05a47',
  '#3ca374',
  '#f2a93b',
  '#8b5cf6',
  '#1f9d9c',
  '#e85d88',
  '#3b4d63',
];

export const HAIR_COLORS = [
  '#2c221e',
  '#5a3825',
  '#b57c3a',
  '#e3b85b',
  '#a33b3b',
  '#d8dde6',
];

export const LOOK_PRESETS = [
  { id: 'skyExplorer', labelKey: 'presetSkyExplorer', skin: '#f4c7a1', cloth: '#2f80ed', hair: '#2c221e' },
  { id: 'forestKeeper', labelKey: 'presetForestKeeper', skin: '#e8b48b', cloth: '#3ca374', hair: '#5a3825' },
  { id: 'beaconGuard', labelKey: 'presetBeaconGuard', skin: '#d3956a', cloth: '#f2a93b', hair: '#2c221e' },
  { id: 'dawnTraveler', labelKey: 'presetDawnTraveler', skin: '#f7d9c4', cloth: '#e85d88', hair: '#b57c3a' },
  { id: 'seaBreeze', labelKey: 'presetSeaBreeze', skin: '#a66a46', cloth: '#1f9d9c', hair: '#2c221e' },
];

function createNameplateTexture(name, isLocal, isRoyal = false) {
  const canvas = document.createElement('canvas');
  canvas.width = 380;
  canvas.height = 76;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = 'bold 27px "IBM Plex Sans Arabic", sans-serif';
  const baseText = (name || 'Sky Traveler').slice(0, 20);
  const text = isRoyal ? `👑 ${baseText}` : baseText;
  const measured = Math.min(344, Math.max(120, ctx.measureText(text).width + 48));
  const rx = (canvas.width - measured) * 0.5;

  ctx.fillStyle = isRoyal
    ? 'rgba(72, 12, 34, 0.92)'
    : isLocal
      ? 'rgba(20, 42, 66, 0.86)'
      : 'rgba(22, 33, 48, 0.8)';
  ctx.beginPath();
  ctx.roundRect(rx, 10, measured, 54, 16);
  ctx.fill();

  ctx.strokeStyle = isRoyal ? '#ffd166' : isLocal ? '#f5b841' : 'rgba(255,255,255,0.28)';
  ctx.lineWidth = isRoyal ? 4 : 3;
  ctx.stroke();

  ctx.fillStyle = isRoyal ? '#fff4d1' : '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width * 0.5, 38);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpeechTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 460;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255, 253, 247, 0.96)';
  ctx.beginPath();
  ctx.roundRect(14, 10, 432, 92, 18);
  ctx.fill();
  ctx.strokeStyle = '#3d96e3';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Tail triangle
  ctx.beginPath();
  ctx.moveTo(216, 102);
  ctx.lineTo(230, 120);
  ctx.lineTo(244, 102);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#1d2d3e';
  ctx.font = '600 22px "IBM Plex Sans Arabic", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const clean = String(text || '').slice(0, 56);
  if (clean.length > 28) {
    const mid = clean.lastIndexOf(' ', 28);
    const splitAt = mid > 10 ? mid : 28;
    ctx.fillText(clean.slice(0, splitAt), 230, 42);
    ctx.fillText(clean.slice(splitAt).trim(), 230, 74);
  } else {
    ctx.fillText(clean, 230, 56);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createPlayerRig(options = {}) {
  const {
    peerId = 'local',
    name = 'Sky Traveler',
    skinColor = SKIN_COLORS[0],
    clothColor = CLOTH_COLORS[0],
    hairColor = HAIR_COLORS[0],
    isLocal = false,
    showNameplate = true,
  } = options;

  const root = new THREE.Group();
  root.userData.peerId = peerId;

  const bodyPivot = new THREE.Group();
  root.add(bodyPivot);

  const skinMat = new THREE.MeshStandardMaterial({ color: skinColor, roughness: 0.72 });
  const clothMat = new THREE.MeshStandardMaterial({ color: clothColor, roughness: 0.78 });
  const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.85 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.85 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x262626, roughness: 0.88 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x1b2028 });

  // Torso
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.72, 0.36), clothMat);
  torso.position.y = 1.06;
  torso.castShadow = true;
  bodyPivot.add(torso);

  // Scarf accent
  const collar = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.12, 0.4), hairMat);
  collar.position.y = 1.4;
  bodyPivot.add(collar);

  // Head Group
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.66;
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.46), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  const hairTop = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.16, 0.5), hairMat);
  hairTop.position.set(0, 0.21, -0.01);
  headGroup.add(hairTop);
  const hairBack = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.34, 0.14), hairMat);
  hairBack.position.set(0, 0.04, -0.2);
  headGroup.add(hairBack);

  const eyeGeo = new THREE.BoxGeometry(0.07, 0.09, 0.04);
  const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
  leftEye.position.set(-0.11, 0.02, 0.23);
  const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
  rightEye.position.set(0.11, 0.02, 0.23);
  headGroup.add(leftEye, rightEye);
  bodyPivot.add(headGroup);

  // Arms
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.41, 1.35, 0);
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.42, 0.18), clothMat);
    sleeve.position.y = -0.18;
    sleeve.castShadow = true;
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.2, 0.16), skinMat);
    hand.position.y = -0.46;
    pivot.add(sleeve, hand);
    bodyPivot.add(pivot);
    return pivot;
  };

  const leftArmPivot = makeArm(-1);
  const rightArmPivot = makeArm(1);

  // Held Courier Parcel Box (visible during Courier job!)
  const parcelBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.32, 0.42),
    new THREE.MeshStandardMaterial({ color: 0xd99b52, roughness: 0.78 })
  );
  const parcelTape = new THREE.Mesh(
    new THREE.BoxGeometry(0.43, 0.08, 0.12),
    new THREE.MeshStandardMaterial({ color: 0xf4e3b2, roughness: 0.5 })
  );
  parcelTape.position.y = 0.13;
  parcelBox.add(parcelTape);
  parcelBox.position.set(0, 0.96, 0.44);
  parcelBox.visible = false;
  bodyPivot.add(parcelBox);

  // Held Snack/Cup (briefly visible when eating at restaurant/cafe)
  const cupMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.07, 0.2, 8),
    new THREE.MeshStandardMaterial({ color: 0xffe8d6, roughness: 0.5 })
  );
  cupMesh.position.set(0, -0.52, 0.12);
  cupMesh.visible = false;
  rightArmPivot.add(cupMesh);

  // Legs
  const makeLeg = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.16, 0.7, 0);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.52, 0.24), pantsMat);
    leg.position.y = -0.26;
    leg.castShadow = true;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.16, 0.32), shoeMat);
    foot.position.set(0, -0.58, 0.04);
    pivot.add(leg, foot);
    bodyPivot.add(pivot);
    return pivot;
  };

  const leftLegPivot = makeLeg(-1);
  const rightLegPivot = makeLeg(1);

  // Exclusive Luxury Royal Attire (Crown + Crimson/Gold Mantle Cape + Epaulets + Golden Aura)
  const royalGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf7c948,
    emissive: 0xa6740e,
    emissiveIntensity: 0.42,
    metalness: 0.78,
    roughness: 0.22,
  });
  const royalVelvetMat = new THREE.MeshStandardMaterial({
    color: 0x991230,
    emissive: 0x2b040e,
    emissiveIntensity: 0.2,
    roughness: 0.65,
  });
  const royalRubyMat = new THREE.MeshStandardMaterial({
    color: 0xff2a55,
    emissive: 0xd90429,
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });

  const crownGroup = new THREE.Group();
  crownGroup.position.set(0, 0.3, 0);
  const crownBand = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.09, 12), royalGoldMat);
  crownGroup.add(crownBand);
  for (let p = 0; p < 5; p++) {
    const a = (p / 5) * Math.PI * 2;
    const peak = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.17, 4), royalGoldMat);
    peak.position.set(Math.sin(a) * 0.21, 0.12, Math.cos(a) * 0.21);
    crownGroup.add(peak);
  }
  const frontGem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), royalRubyMat);
  frontGem.position.set(0, 0.05, 0.27);
  crownGroup.add(frontGem);
  crownGroup.visible = false;
  headGroup.add(crownGroup);

  const royalBodyGroup = new THREE.Group();
  const royalCape = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.98, 0.06), royalVelvetMat);
  royalCape.position.set(0, 0.92, -0.23);
  royalCape.rotation.x = 0.14;
  const royalCapeTrim = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.12, 0.08), royalGoldMat);
  royalCapeTrim.position.set(0, 0.48, -0.29);
  const leftEpaulet = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.24), royalGoldMat);
  leftEpaulet.position.set(-0.42, 1.44, 0);
  const rightEpaulet = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.09, 0.24), royalGoldMat);
  rightEpaulet.position.set(0.42, 1.44, 0);
  const royalSash = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.14, 0.4), royalGoldMat);
  royalSash.position.set(0, 0.76, 0);
  royalBodyGroup.add(royalCape, royalCapeTrim, leftEpaulet, rightEpaulet, royalSash);
  royalBodyGroup.visible = false;
  bodyPivot.add(royalBodyGroup);

  const auraRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.66, 0.045, 8, 26),
    new THREE.MeshBasicMaterial({ color: 0xffd166, transparent: true, opacity: 0.75 })
  );
  auraRing.rotation.x = Math.PI / 2;
  auraRing.position.y = 0.07;
  auraRing.visible = false;
  root.add(auraRing);

  // Nameplate + Speech Bubble
  let nameplateSprite = null;
  let nameplateTex = null;
  let speechSprite = null;
  let speechTex = null;

  if (showNameplate) {
    nameplateTex = createNameplateTexture(name, isLocal, false);
    const npMat = new THREE.SpriteMaterial({ map: nameplateTex, transparent: true, depthWrite: false });
    nameplateSprite = new THREE.Sprite(npMat);
    nameplateSprite.position.set(0, 2.48, 0);
    nameplateSprite.scale.set(2.3, 0.46, 1);
    root.add(nameplateSprite);

    const spMat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false });
    speechSprite = new THREE.Sprite(spMat);
    speechSprite.position.set(0, 3.15, 0);
    speechSprite.scale.set(2.9, 0.82, 1);
    speechSprite.visible = false;
    root.add(speechSprite);
  }

  // Click hit proxy for remote peer interaction
  const hitMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 2.1, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitMesh.position.y = 1.05;
  hitMesh.userData.peerId = peerId;
  root.add(hitMesh);

  const player = {
    peerId,
    name,
    skinColor,
    clothColor,
    hairColor,
    isLocal,
    root,
    hitMesh,
    bodyPivot,
    headGroup,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    parcelBox,
    cupMesh,
    state: 'idle',
    emote: '',
    emoteUntil: 0,
    eatUntil: 0,
    holdingParcel: false,
    isRoyal: false,
    speechUntil: 0,
    landUntil: 0,
    walkPhase: 0,
    lodAccum: 0,
    targetPos: new THREE.Vector3(),
    targetYaw: 0,

    setLodDistanceSq(distSq) {
      if (isLocal) return;
      if (nameplateSprite) {
        nameplateSprite.visible = distSq < 2025; // 45m nameplate cutoff for 100+ player clarity
      }
      const near = distSq < 5625; // 75m shadow cutoff
      torso.castShadow = near;
      head.castShadow = near;
    },

    setAppearance({ name: nextName, skinColor: nextSkin, clothColor: nextCloth, hairColor: nextHair }) {
      if (nextSkin) {
        this.skinColor = nextSkin;
        skinMat.color.set(nextSkin);
      }
      if (nextCloth) {
        this.clothColor = nextCloth;
        clothMat.color.set(nextCloth);
      }
      if (nextHair) {
        this.hairColor = nextHair;
        hairMat.color.set(nextHair);
      }
      if (nextName && nextName !== this.name) {
        this.name = nextName;
        if (nameplateSprite) {
          if (nameplateTex) nameplateTex.dispose();
          nameplateTex = createNameplateTexture(this.name, isLocal, this.isRoyal);
          nameplateSprite.material.map = nameplateTex;
          nameplateSprite.material.needsUpdate = true;
        }
      }
    },

    setRoyalStyle(flag) {
      const next = !!flag;
      if (this.isRoyal === next) return;
      this.isRoyal = next;
      crownGroup.visible = next;
      royalBodyGroup.visible = next;
      auraRing.visible = next;
      if (nameplateSprite) {
        if (nameplateTex) nameplateTex.dispose();
        nameplateTex = createNameplateTexture(this.name, isLocal, next);
        nameplateSprite.material.map = nameplateTex;
        nameplateSprite.material.needsUpdate = true;
      }
    },

    setHoldingParcel(flag) {
      this.holdingParcel = !!flag;
      parcelBox.visible = this.holdingParcel;
    },

    triggerEat() {
      this.eatUntil = performance.now() + 2600;
      cupMesh.visible = true;
    },

    triggerEmote(emoteId, durationMs = 2600) {
      this.emote = emoteId;
      this.emoteUntil = emoteId === 'sit' ? performance.now() + 60000 : performance.now() + durationMs;
    },

    clearEmote() {
      this.emote = '';
      this.emoteUntil = 0;
    },

    showSpeech(text) {
      if (!speechSprite) return;
      if (speechTex) speechTex.dispose();
      speechTex = createSpeechTexture(text);
      speechSprite.material.map = speechTex;
      speechSprite.material.needsUpdate = true;
      speechSprite.visible = true;
      this.speechUntil = performance.now() + 5000;
    },

    updateAnimation(dt, elapsed) {
      const now = performance.now();
      if (speechSprite && speechSprite.visible && now > this.speechUntil) {
        speechSprite.visible = false;
      }
      if (cupMesh.visible && now > this.eatUntil) {
        cupMesh.visible = false;
      }
      if (this.emote && now > this.emoteUntil) {
        this.emote = '';
      }

      // Reset default pivots smoothly
      let lLegX = 0;
      let rLegX = 0;
      let lArmX = 0;
      let rArmX = 0;
      let lArmZ = 0.06;
      let rArmZ = -0.06;
      let bodyY = 0;
      let bodyRotZ = 0;
      let headX = 0;

      if (this.state === 'jump') {
        lLegX = 0.45;
        rLegX = -0.35;
        lArmX = -0.8;
        rArmX = -0.8;
      } else if (this.state === 'walk' || this.state === 'run') {
        const speedMul = this.state === 'run' ? 14 : 9.2;
        const amp = this.state === 'run' ? 0.85 : 0.56;
        this.walkPhase += dt * speedMul;
        const sw = Math.sin(this.walkPhase);
        lLegX = sw * amp;
        rLegX = -sw * amp;
        lArmX = -sw * amp * 0.8;
        rArmX = sw * amp * 0.8;
        bodyY = Math.abs(Math.cos(this.walkPhase)) * 0.07;
      } else if (this.state === 'sit' || this.emote === 'sit') {
        bodyY = -0.42;
        lLegX = -1.35;
        rLegX = -1.35;
        lArmX = -0.3;
        rArmX = -0.3;
      } else {
        // Idle breathing
        bodyY = Math.sin(elapsed * 2.4) * 0.025;
        lArmZ = 0.07 + Math.sin(elapsed * 2.1) * 0.02;
        rArmZ = -0.07 - Math.sin(elapsed * 2.1) * 0.02;
      }

      // Holding Parcel overrides arm pose
      if (this.holdingParcel) {
        lArmX = -0.95;
        rArmX = -0.95;
        lArmZ = -0.22;
        rArmZ = 0.22;
      } else if (cupMesh.visible) {
        rArmX = -1.05 + Math.sin(elapsed * 7) * 0.25;
      } else if (this.emote === 'wave' || this.emote === 'greet') {
        rArmZ = -2.35 + Math.sin(elapsed * 10) * 0.35;
        rArmX = -0.25;
      } else if (this.emote === 'dance') {
        bodyY = Math.abs(Math.sin(elapsed * 8)) * 0.14;
        bodyRotZ = Math.sin(elapsed * 4) * 0.14;
        lArmZ = 1.4 + Math.sin(elapsed * 8) * 0.6;
        rArmZ = -1.4 + Math.sin(elapsed * 8) * 0.6;
      } else if (this.emote === 'cheer') {
        bodyY = Math.abs(Math.sin(elapsed * 9)) * 0.18;
        lArmZ = 2.45;
        rArmZ = -2.45;
      } else if (this.emote === 'laugh') {
        headX = -0.18 + Math.sin(elapsed * 16) * 0.1;
        bodyY = Math.sin(elapsed * 16) * 0.04;
      }

      if (now < this.landUntil) {
        bodyY -= 0.1;
      }

      const blend = Math.min(1, dt * 14);
      leftLegPivot.rotation.x += (lLegX - leftLegPivot.rotation.x) * blend;
      rightLegPivot.rotation.x += (rLegX - rightLegPivot.rotation.x) * blend;
      leftArmPivot.rotation.x += (lArmX - leftArmPivot.rotation.x) * blend;
      rightArmPivot.rotation.x += (rArmX - rightArmPivot.rotation.x) * blend;
      leftArmPivot.rotation.z += (lArmZ - leftArmPivot.rotation.z) * blend;
      rightArmPivot.rotation.z += (rArmZ - rightArmPivot.rotation.z) * blend;
      bodyPivot.position.y += (bodyY - bodyPivot.position.y) * blend;
      bodyPivot.rotation.z += (bodyRotZ - bodyPivot.rotation.z) * blend;
      headGroup.rotation.x += (headX - headGroup.rotation.x) * blend;
      if (auraRing.visible) {
        auraRing.rotation.z = elapsed * 1.1;
        auraRing.scale.setScalar(1 + Math.sin(elapsed * 3.2) * 0.08);
      }
    },

    dispose() {
      if (nameplateTex) nameplateTex.dispose();
      if (speechTex) speechTex.dispose();
      root.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    },
  };

  return player;
}

export function updateRemoteInterpolation(player, dt, elapsed, distSq = 0) {
  player.setLodDistanceSq(distSq);
  const alpha = Math.min(1, dt * 10);
  player.root.position.lerp(player.targetPos, alpha);
  let diff = player.targetYaw - player.root.rotation.y;
  while (diff > Math.PI) diff -= Math.PI * 2;
  while (diff < -Math.PI) diff += Math.PI * 2;
  player.root.rotation.y += diff * alpha;

  // Throttle limb animation updates for distant peers (> 85m) to maintain high FPS with 100+ players
  if (distSq > 7225) {
    player.lodAccum += dt;
    if (player.lodAccum < 0.08) return;
    const step = player.lodAccum;
    player.lodAccum = 0;
    player.updateAnimation(step, elapsed);
  } else {
    player.updateAnimation(dt, elapsed);
  }
}

export function createAvatarPreview(canvas, initialLook) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.1, 30);
  camera.position.set(0, 1.35, 3.8);
  camera.lookAt(0, 1.1, 0);

  const hemi = new THREE.HemisphereLight(0xdff0ff, 0x627d58, 1.2);
  scene.add(hemi);
  const key = new THREE.DirectionalLight(0xfff4dd, 1.6);
  key.position.set(2.5, 4, 3);
  scene.add(key);

  const rig = createPlayerRig({
    peerId: 'preview',
    name: '',
    skinColor: initialLook.skinColor,
    clothColor: initialLook.clothColor,
    hairColor: initialLook.hairColor,
    showNameplate: false,
  });
  scene.add(rig.root);

  let yaw = 0.25;
  let dragging = false;
  let lastX = 0;
  let rafId = 0;
  let disposed = false;

  const onDown = (e) => {
    dragging = true;
    lastX = e.clientX;
  };
  const onMove = (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lastX) * 0.014;
    lastX = e.clientX;
  };
  const onUp = () => {
    dragging = false;
  };
  canvas.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  let lastTime = performance.now();
  const loop = (now) => {
    if (disposed) return;
    rafId = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    if (!dragging) yaw += dt * 0.45;
    rig.root.rotation.y = yaw;
    rig.updateAnimation(dt, now * 0.001);
    renderer.render(scene, camera);
  };
  rafId = requestAnimationFrame(loop);

  return {
    updateLook(look) {
      rig.setAppearance(look);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(rafId);
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      rig.dispose();
      renderer.dispose();
    },
  };
}
