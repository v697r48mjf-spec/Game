import * as THREE from 'three';

export const BUILD_COLORS = [
  '#4ea8de',
  '#e07a5f',
  '#57cc99',
  '#f4a261',
  '#9b72ff',
  '#f2cc8f',
  '#e63946',
  '#f8f9fa',
];

const MAX_OWN_OBJECTS = 20;
const MAX_ROOM_OBJECTS = 40;

export function createBuildingSystem({
  scene,
  camera,
  world,
  localPlayer,
  getSelfId,
  network,
  t,
  onToast,
  onCounterChange,
}) {
  let active = false;
  let tool = 'cube'; // 'cube' | 'torch' | 'beacon' | 'delete'
  let color = BUILD_COLORS[0];
  let rotY = 0;
  let lastPlaceAt = 0;

  const objects = new Map(); // id -> { data, group, hitMesh }
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  // Translucent Ghost Preview
  const ghostMat = new THREE.MeshBasicMaterial({
    color: 0x4ea8de,
    transparent: true,
    opacity: 0.48,
    wireframe: false,
  });
  const ghostGroup = new THREE.Group();
  const ghostBox = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), ghostMat);
  ghostBox.position.y = 0.55;
  ghostGroup.add(ghostBox);
  ghostGroup.visible = false;
  scene.add(ghostGroup);

  const buildMesh = (obj) => {
    const g = new THREE.Group();
    g.position.set(obj.x, obj.y, obj.z);
    g.rotation.y = obj.rotY || 0;

    let hitMesh;
    if (obj.type === 'torch') {
      const stick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.14, 1.5, 6),
        new THREE.MeshStandardMaterial({ color: 0x6f4528, roughness: 0.85 })
      );
      stick.position.y = 0.75;
      stick.castShadow = true;
      const flame = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.24, 0),
        new THREE.MeshStandardMaterial({
          color: 0xff9f1c,
          emissive: 0xff5400,
          emissiveIntensity: 1.4,
        })
      );
      flame.position.y = 1.62;
      g.add(stick, flame);
      hitMesh = stick;
    } else if (obj.type === 'beacon') {
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.45, 0.55, 0.4, 8),
        new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.7 })
      );
      base.position.y = 0.2;
      const gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        new THREE.MeshStandardMaterial({
          color: obj.color,
          emissive: obj.color,
          emissiveIntensity: 0.85,
        })
      );
      gem.position.y = 1.25;
      gem.scale.set(0.85, 1.4, 0.85);
      g.add(base, gem);
      hitMesh = gem;
    } else {
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(1.1, 1.1, 1.1),
        new THREE.MeshStandardMaterial({ color: obj.color, roughness: 0.72 })
      );
      cube.position.y = 0.55;
      cube.castShadow = true;
      cube.receiveShadow = true;
      g.add(cube);
      hitMesh = cube;
    }
    hitMesh.userData.buildId = obj.id;
    scene.add(g);
    return { group: g, hitMesh };
  };

  const updateCounter = () => {
    onCounterChange?.(objects.size, MAX_ROOM_OBJECTS);
  };

  const applyRemoteObject = (obj) => {
    if (!obj) return;
    if (obj.op === 'del') {
      const existing = objects.get(obj.id);
      if (existing) {
        scene.remove(existing.group);
        existing.group.traverse((c) => {
          if (c.geometry) c.geometry.dispose();
          if (c.material) c.material.dispose();
        });
        objects.delete(obj.id);
        updateCounter();
      }
      return;
    }
    if (objects.has(obj.id) || objects.size >= MAX_ROOM_OBJECTS) return;
    const { group, hitMesh } = buildMesh(obj);
    objects.set(obj.id, { data: obj, group, hitMesh });
    updateCounter();
  };

  const ownCount = () => {
    const selfId = getSelfId();
    let n = 0;
    for (const entry of objects.values()) {
      if (entry.data.owner === selfId) n++;
    }
    return n;
  };

  const handleClick = (clientX, clientY) => {
    if (!active) return false;
    const now = performance.now();
    if (now - lastPlaceAt < 280) {
      onToast?.(t('buildRateLimit'), 'warning');
      return true;
    }

    pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
    pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);

    if (tool === 'delete') {
      const hitMeshes = Array.from(objects.values()).map((e) => e.hitMesh);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const id = hits[0].object.userData.buildId;
        const entry = objects.get(id);
        if (entry && entry.data.owner === getSelfId()) {
          applyRemoteObject({ op: 'del', id });
          network.sendBuild({ op: 'del', id });
          onToast?.(t('buildDeleted'), 'info');
          lastPlaceAt = now;
        } else {
          onToast?.(t('buildNotOwner'), 'warning');
        }
      }
      return true;
    }

    const targets = [world.mainGroundMesh, world.shrineGroundMesh];
    const hits = raycaster.intersectObjects(targets, false);
    if (hits.length === 0) return true;

    const pt = hits[0].point;
    const distToPlayer = Math.hypot(
      pt.x - localPlayer.root.position.x,
      pt.z - localPlayer.root.position.z
    );
    if (distToPlayer > 18) {
      onToast?.(t('buildTooFar'), 'warning');
      return true;
    }
    if (distToPlayer < 1.0) {
      onToast?.(t('buildBlockedPlayer'), 'warning');
      return true;
    }
    if (world.getHouseAt(pt.x, pt.z)) {
      return true; // Do not place external blocks inside residential houses
    }
    if (ownCount() >= MAX_OWN_OBJECTS) {
      onToast?.(t('buildLimitOwn', { max: MAX_OWN_OBJECTS }), 'warning');
      return true;
    }
    if (objects.size >= MAX_ROOM_OBJECTS) {
      onToast?.(t('buildLimitRoom', { max: MAX_ROOM_OBJECTS }), 'warning');
      return true;
    }

    const sx = Math.round(pt.x * 2) * 0.5;
    const sz = Math.round(pt.z * 2) * 0.5;
    const sy = world.getSurfaceInfo(sx, sz).height;
    const id = `${getSelfId().slice(0, 6)}-${Date.now().toString(36)}-${Math.floor(Math.random() * 999)}`;
    const obj = {
      op: 'add',
      id,
      owner: getSelfId(),
      type: tool,
      x: sx,
      y: sy,
      z: sz,
      rotY,
      color,
    };
    applyRemoteObject(obj);
    network.sendBuild(obj);
    lastPlaceAt = now;
    return true;
  };

  const updateGhost = (clientX, clientY) => {
    if (!active || tool === 'delete') {
      ghostGroup.visible = false;
      return;
    }
    pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
    pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects([world.mainGroundMesh, world.shrineGroundMesh], false);
    if (hits.length === 0) {
      ghostGroup.visible = false;
      return;
    }
    const pt = hits[0].point;
    const sx = Math.round(pt.x * 2) * 0.5;
    const sz = Math.round(pt.z * 2) * 0.5;
    ghostGroup.position.set(sx, world.getSurfaceInfo(sx, sz).height, sz);
    ghostGroup.rotation.y = rotY;
    ghostMat.color.set(color);
    ghostGroup.visible = true;
  };

  const syncAllToPeer = (peerId) => {
    const selfId = getSelfId();
    for (const entry of objects.values()) {
      if (entry.data.owner === selfId) {
        network.sendBuild(entry.data, peerId);
      }
    }
  };

  const clearAll = () => {
    for (const id of Array.from(objects.keys())) {
      applyRemoteObject({ op: 'del', id });
    }
    ghostGroup.visible = false;
  };

  return {
    setActive(flag) {
      active = !!flag;
      if (!active) ghostGroup.visible = false;
    },
    isActive: () => active,
    setTool(nextTool) {
      tool = nextTool;
      if (tool === 'delete') ghostGroup.visible = false;
    },
    setColor(c) {
      color = c;
    },
    rotate() {
      rotY = (rotY + Math.PI / 4) % (Math.PI * 2);
    },
    handleClick,
    updateGhost,
    applyRemoteObject,
    syncAllToPeer,
    clearAll,
  };
}
