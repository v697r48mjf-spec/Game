import * as THREE from 'three';

export function createControls({
  domElement,
  camera,
  localPlayer,
  world,
  settings,
  callbacks,
}) {
  const keys = new Set();
  let camYaw = 0;
  let camPitch = 0.36;
  let camDist = 9.2;
  let targetCamDist = 9.2;
  let velY = 0;
  let grounded = true;
  let dragActive = false;
  let dragMoved = false;
  let lastPointerX = 0;
  let lastPointerY = 0;
  let pointerDownX = 0;
  let pointerDownY = 0;
  let jumpBufferMs = 0;

  // Mobile touch joystick state
  let joyX = 0;
  let joyY = 0;
  let joyPointerId = null;
  let touchSprint = false;

  // Mounted seat/ride state
  let mountedSeat = null; // { getTransform(outPos) => yaw, onDismount? }
  const seatPosScratch = new THREE.Vector3();

  // Scratch vectors to avoid per-frame allocations
  const moveDir = new THREE.Vector3();
  const camLookAt = new THREE.Vector3();
  const desiredCamPos = new THREE.Vector3();

  const joystickBase = document.getElementById('joystick-base');
  const joystickKnob = document.getElementById('joystick-knob');
  const touchJumpBtn = document.getElementById('touch-jump-btn');
  const touchSprintBtn = document.getElementById('touch-sprint-btn');

  const isTypingFocus = () => {
    const el = document.activeElement;
    if (!el) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || el.isContentEditable;
  };

  const onKeyDown = (e) => {
    if (e.code === 'Escape') {
      callbacks.onEscape?.();
      return;
    }
    if (isTypingFocus()) return;

    if (e.code === 'Enter') {
      e.preventDefault();
      callbacks.onFocusChat?.();
      return;
    }
    if (e.code === 'KeyE') {
      e.preventDefault();
      if (mountedSeat) {
        dismount();
      } else {
        callbacks.onInteract?.();
      }
      return;
    }
    if (e.code === 'KeyM') {
      e.preventDefault();
      callbacks.onToggleMap?.();
      return;
    }
    if (e.code === 'KeyB') {
      e.preventDefault();
      callbacks.onToggleBuild?.();
      return;
    }
    if (e.code === 'KeyR') {
      e.preventDefault();
      callbacks.onRotateBuild?.();
      return;
    }
    if (e.code === 'KeyH') {
      e.preventDefault();
      callbacks.onToggleDock?.();
      return;
    }
    if (e.code === 'Space') {
      e.preventDefault();
      jumpBufferMs = performance.now() + 140;
    }
    keys.add(e.code);
  };

  const onKeyUp = (e) => {
    keys.delete(e.code);
  };

  const onPointerDown = (e) => {
    if (e.target !== domElement) return;
    if (e.button === 0 || e.button === 2) {
      dragActive = true;
      dragMoved = false;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    }
  };

  const onPointerMove = (e) => {
    if (!dragActive) return;
    const dx = e.clientX - lastPointerX;
    const dy = e.clientY - lastPointerY;
    lastPointerX = e.clientX;
    lastPointerY = e.clientY;
    if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 6) {
      dragMoved = true;
    }
    const sens = 0.0055 * (settings.mouseSensitivity || 1.0);
    camYaw -= dx * sens;
    camPitch = Math.max(0.1, Math.min(1.18, camPitch + dy * sens));
  };

  const onPointerUp = (e) => {
    if (!dragActive) return;
    dragActive = false;
    if (!dragMoved && e.button === 0 && e.target === domElement) {
      callbacks.onWorldClick?.(e.clientX, e.clientY);
    }
  };

  const onWheel = (e) => {
    if (e.target !== domElement) return;
    targetCamDist = Math.max(4.5, Math.min(16, targetCamDist + e.deltaY * 0.006));
  };

  const onContextMenu = (e) => {
    if (e.target === domElement) e.preventDefault();
  };

  // Mobile Touch Joystick & Action Buttons
  const updateJoystick = (clientX, clientY) => {
    if (!joystickBase || !joystickKnob) return;
    const rect = joystickBase.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = rect.width * 0.36;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > maxR) {
      dx = (dx / d) * maxR;
      dy = (dy / d) * maxR;
    }
    joystickKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    joyX = dx / maxR;
    joyY = dy / maxR;
  };

  const resetJoystick = () => {
    joyX = 0;
    joyY = 0;
    joyPointerId = null;
    if (joystickKnob) joystickKnob.style.transform = 'translate(0px, 0px)';
  };

  if (joystickBase) {
    joystickBase.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      joyPointerId = e.pointerId;
      joystickBase.setPointerCapture(e.pointerId);
      updateJoystick(e.clientX, e.clientY);
    });
    joystickBase.addEventListener('pointermove', (e) => {
      if (e.pointerId === joyPointerId) updateJoystick(e.clientX, e.clientY);
    });
    joystickBase.addEventListener('pointerup', (e) => {
      if (e.pointerId === joyPointerId) resetJoystick();
    });
    joystickBase.addEventListener('pointercancel', resetJoystick);
  }

  if (touchJumpBtn) {
    touchJumpBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      jumpBufferMs = performance.now() + 140;
    });
  }

  if (touchSprintBtn) {
    touchSprintBtn.addEventListener('click', () => {
      touchSprint = !touchSprint;
      touchSprintBtn.setAttribute('aria-pressed', String(touchSprint));
      touchSprintBtn.classList.toggle('is-active', touchSprint);
    });
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  domElement.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  domElement.addEventListener('wheel', onWheel, { passive: true });
  domElement.addEventListener('contextmenu', onContextMenu);

  const resolveCollisions = (pos) => {
    const pRadius = 0.42;

    // 1. Cylinder obstacles (trees, rocks, fountain, campfire, shrine)
    for (let i = 0; i < world.colliders.length; i++) {
      const c = world.colliders[i];
      const dx = pos.x - c.x;
      const dz = pos.z - c.z;
      const minD = c.radius + pRadius;
      const distSq = dx * dx + dz * dz;
      if (distSq < minD * minD && distSq > 1e-6) {
        const dist = Math.sqrt(distSq);
        const push = (minD - dist) / dist;
        pos.x += dx * push;
        pos.z += dz * push;
      }
    }

    // 2. AABB box obstacles (house walls, closed doors, commercial shops, palace floors)
    for (let i = 0; i < world.boxColliders.length; i++) {
      const b = world.boxColliders[i];
      if (!b.active) continue;
      if (pos.y > b.yTop) continue;
      if (b.yBottom !== undefined && pos.y + 1.5 < b.yBottom) continue;
      const closestX = Math.max(b.minX, Math.min(pos.x, b.maxX));
      const closestZ = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const dSq = dx * dx + dz * dz;
      if (dSq < pRadius * pRadius) {
        if (dSq > 1e-6) {
          const d = Math.sqrt(dSq);
          const push = (pRadius - d) / d;
          pos.x += dx * push;
          pos.z += dz * push;
        } else {
          // Inside AABB fallback: push out along nearest edge
          const penLeft = Math.abs(pos.x - b.minX);
          const penRight = Math.abs(b.maxX - pos.x);
          const penTop = Math.abs(pos.z - b.minZ);
          const penBot = Math.abs(b.maxZ - pos.z);
          const m = Math.min(penLeft, penRight, penTop, penBot);
          if (m === penLeft) pos.x = b.minX - pRadius;
          else if (m === penRight) pos.x = b.maxX + pRadius;
          else if (m === penTop) pos.z = b.minZ - pRadius;
          else pos.z = b.maxZ + pRadius;
        }
      }
    }
  };

  const dismount = () => {
    if (!mountedSeat) return;
    const cb = mountedSeat.onDismount;
    mountedSeat = null;
    grounded = false;
    velY = 4.5;
    localPlayer.state = 'idle';
    cb?.();
  };

  const mountSeat = (config) => {
    mountedSeat = config;
    velY = 0;
    grounded = true;
    localPlayer.clearEmote();
    localPlayer.state = 'sit';
  };

  const update = (dt, elapsed, lifeStats) => {
    let inputX = joyX;
    let inputZ = joyY;
    if (!isTypingFocus()) {
      if (keys.has('KeyA') || keys.has('ArrowLeft')) inputX -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) inputX += 1;
      if (keys.has('KeyW') || keys.has('ArrowUp')) inputZ -= 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) inputZ += 1;
    }

    const inputLen = Math.hypot(inputX, inputZ);
    const hasMove = inputLen > 0.08;
    const isSprinting =
      (keys.has('ShiftLeft') || keys.has('ShiftRight') || touchSprint) &&
      (lifeStats?.energy ?? 100) > 4;

    if (mountedSeat) {
      if (performance.now() < jumpBufferMs || hasMove) {
        jumpBufferMs = 0;
        dismount();
      } else {
        const yaw = mountedSeat.getTransform(seatPosScratch);
        localPlayer.root.position.copy(seatPosScratch);
        if (Number.isFinite(yaw)) {
          localPlayer.root.rotation.y = yaw;
        }
        localPlayer.state = 'sit';
        localPlayer.updateAnimation(dt, elapsed);

        const goalDist = targetCamDist;
        camDist += (goalDist - camDist) * Math.min(1, dt * 8);
        const camAlpha = Math.min(1, dt * 10 * (settings.cameraSensitivity || 1.0));
        camLookAt.set(
          localPlayer.root.position.x,
          localPlayer.root.position.y + 1.35,
          localPlayer.root.position.z
        );
        const horiz = Math.cos(camPitch) * camDist;
        const vert = Math.sin(camPitch) * camDist;
        desiredCamPos.set(
          camLookAt.x + Math.sin(camYaw) * horiz,
          camLookAt.y + vert,
          camLookAt.z + Math.cos(camYaw) * horiz
        );
        camera.position.lerp(desiredCamPos, camAlpha);
        camera.lookAt(camLookAt);
        return { moving: false, sprinting: false, insideHouse: null, seated: true };
      }
    }

    const hungerMul = (lifeStats?.hunger ?? 100) <= 0 ? 0.72 : 1.0;
    const baseSpeed = (isSprinting ? 11.4 : 6.8) * hungerMul;

    if (hasMove) {
      localPlayer.clearEmote();
      const nx = inputX / Math.max(1, inputLen);
      const nz = inputZ / Math.max(1, inputLen);
      const sin = Math.sin(camYaw);
      const cos = Math.cos(camYaw);
      moveDir.set(nx * cos + nz * sin, 0, -nx * sin + nz * cos).normalize();

      localPlayer.root.position.x += moveDir.x * baseSpeed * dt;
      localPlayer.root.position.z += moveDir.z * baseSpeed * dt;

      const desiredYaw = Math.atan2(moveDir.x, moveDir.z);
      let diff = desiredYaw - localPlayer.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      localPlayer.root.rotation.y += diff * Math.min(1, dt * 14);
    }

    resolveCollisions(localPlayer.root.position);

    const surface = world.getSurfaceInfo(
      localPlayer.root.position.x,
      localPlayer.root.position.z,
      localPlayer.root.position.y
    );

    // Check Funland Trampoline Super-Bounce
    let bounced = false;
    if (world.trampolines && velY <= 0.5) {
      for (let i = 0; i < world.trampolines.length; i++) {
        const tr = world.trampolines[i];
        const dTr = Math.hypot(localPlayer.root.position.x - tr.x, localPlayer.root.position.z - tr.z);
        if (dTr <= tr.radius && localPlayer.root.position.y <= tr.y + 0.55) {
          velY = 18.8;
          grounded = false;
          bounced = true;
          localPlayer.clearEmote();
          callbacks.onJump?.();
          break;
        }
      }
    }

    if (!bounced && grounded && performance.now() < jumpBufferMs) {
      velY = 9.4;
      grounded = false;
      jumpBufferMs = 0;
      localPlayer.clearEmote();
      callbacks.onJump?.();
    }

    velY -= 25 * dt;
    localPlayer.root.position.y += velY * dt;

    if (surface.onGround && localPlayer.root.position.y <= surface.height) {
      if (!grounded && velY < -6) {
        localPlayer.landUntil = performance.now() + 140;
      }
      localPlayer.root.position.y = surface.height;
      velY = 0;
      grounded = true;
    } else if (!surface.onGround || localPlayer.root.position.y > surface.height + 0.12) {
      grounded = false;
    }

    if (localPlayer.root.position.y < -18) {
      callbacks.onFallOff?.();
    }

    if (!grounded) {
      localPlayer.state = 'jump';
    } else if (hasMove) {
      localPlayer.state = isSprinting ? 'run' : 'walk';
    } else {
      localPlayer.state = 'idle';
    }
    localPlayer.updateAnimation(dt, elapsed);

    const insideHouse = world.getHouseAt(
      localPlayer.root.position.x,
      localPlayer.root.position.z
    );
    const goalDist = insideHouse ? Math.min(targetCamDist, 5.1) : targetCamDist;
    camDist += (goalDist - camDist) * Math.min(1, dt * 8);

    const camAlpha = Math.min(1, dt * 10 * (settings.cameraSensitivity || 1.0));
    camLookAt.set(
      localPlayer.root.position.x,
      localPlayer.root.position.y + 1.55,
      localPlayer.root.position.z
    );

    const horiz = Math.cos(camPitch) * camDist;
    const vert = Math.sin(camPitch) * camDist;
    desiredCamPos.set(
      camLookAt.x + Math.sin(camYaw) * horiz,
      camLookAt.y + vert,
      camLookAt.z + Math.cos(camYaw) * horiz
    );

    // Keep camera above ground
    const camGround = world.getSurfaceInfo(desiredCamPos.x, desiredCamPos.z, desiredCamPos.y);
    if (camGround.onGround && desiredCamPos.y < camGround.height + 1.1) {
      desiredCamPos.y = camGround.height + 1.1;
    }

    camera.position.lerp(desiredCamPos, camAlpha);
    camera.lookAt(camLookAt);

    return {
      moving: hasMove && grounded,
      sprinting: isSprinting && hasMove,
      insideHouse,
    };
  };

  const dispose = () => {
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
    domElement.removeEventListener('pointerdown', onPointerDown);
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    domElement.removeEventListener('wheel', onWheel);
    domElement.removeEventListener('contextmenu', onContextMenu);
  };

  return {
    update,
    dispose,
    mountSeat,
    dismount,
    isMounted: () => !!mountedSeat,
    getCameraYaw: () => camYaw,
  };
}
