import * as THREE from 'three';
import { setLang, getLang, t } from './i18n.js';
import {
  createWorld,
  detectSoftwareWebGL,
  PLAZA_SPAWN,
  PALACE_CENTER,
  PALACE_FLOORS,
  MOSQUE_CENTER,
  PENTHOUSE_ORIGIN,
  SKY_TOWERS,
  TOTAL_RESIDENCES,
} from './world.js';
import {
  createPlayerRig,
  updateRemoteInterpolation,
  SKIN_COLORS,
  CLOTH_COLORS,
  HAIR_COLORS,
} from './player.js';
import { createControls } from './controls.js';
import {
  PUBLIC_ROOM_ID,
  resolveRoomFromUrl,
  writeRoomToUrl,
  generatePrivateRoomId,
  createNetworkManager,
  sanitizeName,
} from './network.js';
import {
  PROJECTS_CATALOG,
  QURAN_RECITERS,
  QURAN_SURAHS,
  buildQuranAudioUrls,
  loadLifeState,
  saveLifeState,
  resetLifeState,
  buyAndEatFood,
  buyFurnitureItem,
  toggleFurniturePlaced,
  buyProject,
  tickProjectIncome,
  collectProjectProfits,
  transferCoinsLocal,
  receiveCoinsLocal,
  canVisitorEnterHouse,
  createJobController,
  createArcadeController,
  verifyPalaceKey,
} from './economy.js';
import { createBuildingSystem } from './building.js';
import { createChatController } from './chat.js';
import { createAudioEngine } from './audio.js';
import { createUIController } from './ui.js';

const PREFS_KEY = 'skybound_prefs_v1';

function defaultPrefs() {
  return {
    lang: 'ar',
    name: '',
    skinColor: SKIN_COLORS[0],
    clothColor: CLOTH_COLORS[0],
    hairColor: HAIR_COLORS[0],
    quality: 'medium',
    shadows: true,
    sound: true,
    footsteps: true,
    volume: 0.6,
    mouseSensitivity: 1.0,
    cameraSensitivity: 1.0,
  };
}

function loadPrefs() {
  const def = defaultPrefs();
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (!raw) return def;
    return { ...def, ...JSON.parse(raw) };
  } catch {
    return def;
  }
}

function savePrefs(prefs) {
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  } catch {
    // ignore
  }
}

function hashPlotId(idStr) {
  let h = 0;
  const s = String(idStr || 'local');
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  return h % TOTAL_RESIDENCES;
}

(function bootstrap() {
  const prefs = loadPrefs();
  let lifeState = loadLifeState();
  setLang(prefs.lang);

  if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
    document.body.classList.add('has-touch');
  }

  const viewportEl = document.getElementById('viewport');
  const loadingVeil = document.getElementById('loading-veil');
  const webglFallback = document.getElementById('webgl-fallback');
  document.getElementById('fallback-reload').addEventListener('click', () => window.location.reload());

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
  } catch {
    loadingVeil.classList.add('hidden');
    webglFallback.classList.remove('hidden');
    return;
  }

  const isSoftwareGL = detectSoftwareWebGL(renderer);
  const applyRendererQuality = () => {
    const dprCap = isSoftwareGL ? 1 : prefs.quality === 'high' ? 2 : prefs.quality === 'medium' ? 1.5 : 1;
    renderer.setPixelRatio(Math.min(dprCap, window.devicePixelRatio || 1));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGL && !!prefs.shadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  };

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  applyRendererQuality();
  viewportEl.appendChild(renderer.domElement);

  const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.2, 760);
  const world = createWorld(renderer, prefs);
  world.setQuality(prefs.quality, !isSoftwareGL && prefs.shadows);

  const localPlayer = createPlayerRig({
    peerId: 'local',
    name: prefs.name || t('defaultPlayerName'),
    skinColor: prefs.skinColor,
    clothColor: prefs.clothColor,
    hairColor: prefs.hairColor,
    isLocal: true,
    showNameplate: true,
  });
  const spawnY = world.getSurfaceInfo(PLAZA_SPAWN.x, PLAZA_SPAWN.z).height;
  localPlayer.root.position.set(PLAZA_SPAWN.x, spawnY, PLAZA_SPAWN.z);
  world.scene.add(localPlayer.root);

  const remotePlayers = new Map();
  const temporaryAllowedHouses = new Set();
  const peerHouseMap = new Map(); // peerId -> houseId
  let myHouseId = hashPlotId('local');
  let myBoothId = -1;
  let lastTowerVisited = 0;
  let enteredWorld = false;
  let pendingKnock = null;
  let activeInteractTarget = null;
  let lastNeedsWarnAt = 0;
  let dhikrCircleTotal = 0;

  // Session-only runtime privilege state (never persisted)
  let isRoyalOwner = false;
  let royalGuestGranted = false;
  let palaceDoorIsOpen = false;
  const royalAllowedPeers = new Set();
  let doorTapCount = 0;
  let doorTapResetAt = 0;
  let royalFailCount = 0;
  let royalCooldownUntil = 0;

  const audio = createAudioEngine(prefs);

  // ==========================================================
  // REAL QURAN AUDIO PLAYER (Al-Noor Grand Sky Mosque — 8 Reciters × 114 Surahs)
  // ==========================================================
  const quranEl = new Audio();
  quranEl.preload = 'none';
  const quranState = {
    reciterId: lifeState.quranReciterId || QURAN_RECITERS[0].id,
    surahNum: lifeState.quranSurahNum || 1,
    playing: false,
    autoPlay: lifeState.quranAutoPlay !== undefined ? !!lifeState.quranAutoPlay : true,
    autoStarted: false,
    volume: 0.75,
    currentTime: 0,
    duration: 0,
    statusKey: 'quranStopped',
    usedFallback: false,
  };
  quranEl.volume = quranState.volume;

  let ui;

  const getNearMosqueCount = () => {
    let count = 1;
    remotePlayers.forEach((rp) => {
      if (Math.hypot(rp.root.position.x - MOSQUE_CENTER.x, rp.root.position.z - MOSQUE_CENTER.z) < 50) {
        count++;
      }
    });
    return count;
  };

  const refreshMosqueIfVisible = () => {
    ui?.refreshMosqueModalIfOpen(quranState, dhikrCircleTotal, getNearMosqueCount());
  };

  const playQuran = (reciterId = quranState.reciterId, surahNum = quranState.surahNum, isAuto = false) => {
    const info = buildQuranAudioUrls(reciterId, surahNum);
    quranState.reciterId = info.reciter.id;
    quranState.surahNum = info.surah.num;
    quranState.usedFallback = false;
    quranState.autoStarted = isAuto;
    quranState.currentTime = 0;
    quranState.duration = 0;
    quranState.statusKey = 'quranLoading';

    lifeState.quranReciterId = quranState.reciterId;
    lifeState.quranSurahNum = quranState.surahNum;
    saveLifeState(lifeState);

    quranEl.src = info.url;
    quranEl.volume = quranState.volume;
    audio.setAmbientPaused(true);
    quranEl
      .play()
      .then(() => {
        quranState.playing = true;
        quranState.statusKey = 'quranPlaying';
        refreshMosqueIfVisible();
      })
      .catch(() => {
        quranState.playing = false;
        quranState.statusKey = 'quranStopped';
        audio.setAmbientPaused(false);
        refreshMosqueIfVisible();
      });
    refreshMosqueIfVisible();
  };

  const pauseQuran = () => {
    quranEl.pause();
    quranState.playing = false;
    quranState.autoStarted = false;
    quranState.statusKey = 'quranStopped';
    audio.setAmbientPaused(false);
    refreshMosqueIfVisible();
  };

  quranEl.addEventListener('loadedmetadata', () => {
    quranState.duration = Number.isFinite(quranEl.duration) ? quranEl.duration : 0;
    ui?.syncQuranProgress(quranState);
  });

  quranEl.addEventListener('timeupdate', () => {
    quranState.currentTime = quranEl.currentTime || 0;
    quranState.duration = Number.isFinite(quranEl.duration) ? quranEl.duration : quranState.duration;
    ui?.syncQuranProgress(quranState);
  });

  quranEl.addEventListener('error', () => {
    const info = buildQuranAudioUrls(quranState.reciterId, quranState.surahNum);
    if (info && !quranState.usedFallback && quranEl.src !== info.fallbackUrl) {
      quranState.usedFallback = true;
      quranEl.src = info.fallbackUrl;
      quranEl.play().catch(() => {
        quranState.playing = false;
        quranState.statusKey = 'quranError';
        audio.setAmbientPaused(false);
        refreshMosqueIfVisible();
      });
      return;
    }
    quranState.playing = false;
    quranState.statusKey = 'quranError';
    audio.setAmbientPaused(false);
    refreshMosqueIfVisible();
  });

  quranEl.addEventListener('ended', () => {
    const nextNum = (quranState.surahNum % QURAN_SURAHS.length) + 1;
    playQuran(quranState.reciterId, nextNum, quranState.autoStarted);
  });

  // Assign local residence cleanly (clearing any stale local-self ownership!)
  const assignMyHouse = () => {
    const selfId = network.getSelfId();
    // Clear orphaned local ownership before reassigning
    world.housePlots.forEach((h) => {
      if (h.ownerPeerId === 'local-self' || h.ownerPeerId === selfId) {
        world.updateHouseVisual(
          h.id,
          { ownerPeerId: null, ownerName: '', accessMode: 'open', allowedNames: [], allowedPeerIds: [], placedFurniture: [] },
          getLang()
        );
      }
    });

    const occupied = new Set();
    for (const h of world.housePlots) {
      if (h.ownerPeerId && h.ownerPeerId !== selfId) {
        occupied.add(h.id);
      }
    }
    const preferred = hashPlotId(selfId);
    if (!occupied.has(preferred)) {
      myHouseId = preferred;
    } else {
      const free = world.housePlots.find((h) => !occupied.has(h.id));
      myHouseId = free ? free.id : preferred;
    }
    syncMyHouseToWorldAndPeers();
  };

  const getMyHouseStatePayload = () => ({
    type: 'state',
    houseId: myHouseId,
    ownerName: prefs.name || t('defaultPlayerName'),
    accessMode: lifeState.houseAccessMode,
    allowedNames: lifeState.allowedNames,
    allowedPeerIds: lifeState.allowedPeerIds,
    placedFurniture: lifeState.placedFurniture,
  });

  const syncMyHouseToWorldAndPeers = (targetPeerId) => {
    const payload = getMyHouseStatePayload();
    world.updateHouseVisual(
      myHouseId,
      { ...payload, ownerPeerId: network.getSelfId() },
      getLang()
    );
    if (enteredWorld) {
      network.sendHouseSync(payload, targetPeerId);
    }
  };

  const syncMyActiveBooth = (targetPeerId) => {
    if (!lifeState.activeProjectId) return;
    const biz = PROJECTS_CATALOG.find((p) => p.id === lifeState.activeProjectId);
    if (!biz) return;
    if (myBoothId < 0) {
      myBoothId = hashPlotId(network.getSelfId()) % world.marketBooths.length;
    }
    const payload = {
      type: 'biz',
      boothId: myBoothId,
      bizId: biz.id,
      bizTitle: t(biz.titleKey),
      ownerName: localPlayer.name,
      color: biz.color,
    };
    world.updateMarketBooth(myBoothId, payload);
    if (enteredWorld) {
      network.sendWorldEvent(payload, targetPeerId);
    }
  };

  const refreshAllHouseSignsLanguage = () => {
    world.housePlots.forEach((h) => {
      if (!h.isApartment) {
        world.updateHouseVisual(
          h.id,
          {
            ownerPeerId: h.ownerPeerId,
            ownerName: h.ownerName,
            accessMode: h.accessMode,
            allowedNames: h.allowedNames,
            allowedPeerIds: h.allowedPeerIds,
            placedFurniture: h.placedFurniture,
          },
          getLang()
        );
      }
    });
  };

  const roomInit = resolveRoomFromUrl();
  if (roomInit.invalidParam) {
    writeRoomToUrl(PUBLIC_ROOM_ID, true);
  }

  let chat;
  let building;
  let jobs;
  let arcade;

  const getPeersListForUI = () =>
    Array.from(remotePlayers.values()).map((rp) => ({
      peerId: rp.peerId,
      name: rp.name,
      clothColor: rp.clothColor,
      houseId: peerHouseMap.get(rp.peerId) ?? -1,
    }));

  const network = createNetworkManager({
    onStatus(info) {
      ui?.updateNetworkStatus(info);
    },
    onPeerJoin(peerId) {
      // Stagger initial sync between 50..350ms to prevent WebRTC burst at 100+ players
      const jitter = 50 + Math.random() * 300;
      setTimeout(() => {
        if (!enteredWorld) return;
        const pos = localPlayer.root.position;
        network.sendState(
          {
            x: pos.x,
            y: pos.y,
            z: pos.z,
            yaw: localPlayer.root.rotation.y,
            state: localPlayer.state,
            emote: localPlayer.emote,
            name: localPlayer.name,
            skinColor: localPlayer.skinColor,
            clothColor: localPlayer.clothColor,
            hairColor: localPlayer.hairColor,
            houseId: myHouseId,
            holdingParcel: localPlayer.holdingParcel,
            isRoyal: isRoyalOwner && localPlayer.isRoyal,
          },
          peerId
        );
        building?.syncAllToPeer(peerId);
        syncMyHouseToWorldAndPeers(peerId);
        syncMyActiveBooth(peerId);
        if (isRoyalOwner && royalAllowedPeers.has(peerId)) {
          network.sendWorldEvent({ type: 'royalAllow', targetId: peerId, allow: true }, peerId);
        }
      }, jitter);
    },
    onPeerLeave(peerId) {
      const rp = remotePlayers.get(peerId);
      if (rp) {
        chat?.addSystem(t('chatLeft', { name: rp.name }));
        world.scene.remove(rp.root);
        rp.dispose();
        remotePlayers.delete(peerId);
      }
      peerHouseMap.delete(peerId);
      royalAllowedPeers.delete(peerId);
      world.housePlots.forEach((h) => {
        if (h.ownerPeerId === peerId) {
          world.updateHouseVisual(
            h.id,
            { ownerPeerId: null, ownerName: '', accessMode: 'open', allowedNames: [], allowedPeerIds: [], placedFurniture: [] },
            getLang()
          );
        }
      });
      ui?.refreshHouseModalIfOpen(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
      ui?.refreshTransferModalIfOpen(getPeersListForUI());
      ui?.refreshRoyalPanelIfOpen?.(getRoyalPanelOpts());
    },
    onPeerState(peerId, data) {
      if (data.houseId >= 0) peerHouseMap.set(peerId, data.houseId);
      let rp = remotePlayers.get(peerId);
      if (!rp) {
        rp = createPlayerRig({
          peerId,
          name: data.name,
          skinColor: data.skinColor,
          clothColor: data.clothColor,
          hairColor: data.hairColor,
          isLocal: false,
        });
        rp.root.position.set(data.x, data.y, data.z);
        rp.targetPos.set(data.x, data.y, data.z);
        rp.root.rotation.y = data.yaw;
        rp.targetYaw = data.yaw;
        world.scene.add(rp.root);
        remotePlayers.set(peerId, rp);
        chat?.addSystem(t('chatJoined', { name: data.name }));
        ui?.refreshHouseModalIfOpen(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
        ui?.refreshTransferModalIfOpen(getPeersListForUI());
      } else {
        rp.setAppearance({
          name: data.name,
          skinColor: data.skinColor,
          clothColor: data.clothColor,
          hairColor: data.hairColor,
        });
      }
      rp.targetPos.set(data.x, data.y, data.z);
      rp.targetYaw = data.yaw;
      rp.state = data.state;
      rp.emote = data.emote;
      rp.setHoldingParcel(data.holdingParcel);
      rp.setRoyalStyle(!!data.isRoyal);
    },
    onPeerChat(peerId, msg) {
      const rp = remotePlayers.get(peerId);
      const displayName = rp ? rp.name : msg.name;
      chat?.addRemote(displayName, msg.text);
      rp?.showSpeech(msg.text);
    },
    onPeerBuild(_peerId, obj) {
      building?.applyRemoteObject(obj);
    },
    onPeerEmote(peerId, emote) {
      remotePlayers.get(peerId)?.triggerEmote(emote);
    },
    onWorldEvent(peerId, evt) {
      const rp = remotePlayers.get(peerId);
      const actor = rp ? rp.name : 'Player';
      if (evt.type === 'campfire') {
        chat?.addSystem(t('chatStokedCampfire', { name: actor }));
      } else if (evt.type === 'beacon') {
        audio.playSfx('chime');
        chat?.addSystem(t('chatBeaconChime', { name: actor }));
      } else if (evt.type === 'greet') {
        if (!evt.targetId || evt.targetId === network.getSelfId()) {
          ui?.showToast(t('chatGreetedYou', { name: actor }));
          chat?.addSystem(t('chatGreetedYou', { name: actor }));
          audio.playSfx('chime');
        }
      } else if (evt.type === 'pay') {
        if (evt.targetId === network.getSelfId()) {
          const gained = receiveCoinsLocal(lifeState, evt.amount);
          if (gained > 0) {
            ui?.updateLifeStats();
            audio.playSfx('coin');
            ui?.showToast(t('moneyReceivedToast', { name: evt.senderName || actor, amount: gained }), 'success');
          }
        }
      } else if (evt.type === 'biz') {
        world.updateMarketBooth(evt.boothId, evt);
      } else if (evt.type === 'dhikr') {
        dhikrCircleTotal++;
        const phrase = t(evt.phraseKey);
        rp?.showSpeech(phrase);
        refreshMosqueIfVisible();
      } else if (evt.type === 'royalAllow') {
        if (evt.targetId === network.getSelfId()) {
          royalGuestGranted = !!evt.allow;
          palaceDoorIsOpen = royalGuestGranted;
          world.setPalaceDoorOpen(royalGuestGranted);
          if (royalGuestGranted) {
            audio.playSfx('door');
            ui?.showToast(t('royalReceivedInviteToast'), 'success');
          } else {
            ui?.showToast(t('royalRevokedToast'), 'warning');
            const p = localPlayer.root.position;
            if (!isRoyalOwner && world.isInsidePalace(p.x, p.y, p.z)) {
              teleportTo(0, 5.2);
            }
          }
        }
      }
    },
    onHouseSync(peerId, data) {
      if (data.type === 'state') {
        world.housePlots.forEach((h) => {
          if (h.ownerPeerId === peerId && h.id !== data.houseId) {
            world.updateHouseVisual(
              h.id,
              { ownerPeerId: null, ownerName: '', accessMode: 'open', allowedNames: [], allowedPeerIds: [], placedFurniture: [] },
              getLang()
            );
          }
        });
        world.updateHouseVisual(
          data.houseId,
          { ...data, ownerPeerId: peerId },
          getLang()
        );
      } else if (data.type === 'knock') {
        if (data.houseId === myHouseId) {
          pendingKnock = {
            peerId,
            visitorName: data.visitorName,
            houseId: myHouseId,
          };
          audio.playSfx('knock');
          ui?.showKnockBanner(data.visitorName);
        }
      } else if (data.type === 'allow') {
        if (!data.visitorPeerId || data.visitorPeerId === network.getSelfId()) {
          temporaryAllowedHouses.add(data.houseId);
          world.setHouseDoorOpen(data.houseId, true);
          audio.playSfx('door');
          const house = world.housePlots[data.houseId];
          ui?.showToast(t('ownerAllowedYou', { owner: house?.ownerName || '' }));
        }
      }
    },
  });

  chat = createChatController({
    messagesEl: document.getElementById('chat-messages'),
    formEl: document.getElementById('chat-form'),
    inputEl: document.getElementById('chat-input'),
    toggleBtn: document.getElementById('chat-mobile-toggle'),
    panelEl: document.getElementById('chat-panel'),
    collapseBtn: document.getElementById('chat-collapse-btn'),
    unreadBadgeEl: document.getElementById('chat-unread-count'),
    t,
    onSendMessage(text) {
      chat.addOwn(localPlayer.name, text);
      localPlayer.showSpeech(text);
      network.sendChat({ name: localPlayer.name, text, ts: Date.now() });
    },
    onToast(msg, kind) {
      ui?.showToast(msg, kind);
    },
  });

  building = createBuildingSystem({
    scene: world.scene,
    camera,
    world,
    localPlayer,
    getSelfId: () => network.getSelfId(),
    network,
    t,
    onToast(msg, kind) {
      ui?.showToast(msg, kind);
    },
    onCounterChange(count, max) {
      ui?.updateBuildCounter(count, max);
    },
  });

  jobs = createJobController({
    lifeState,
    t,
    getHouses: () => world.housePlots,
    getMarketBooths: () => world.marketBooths,
    getMyHouseId: () => myHouseId,
    onReward() {
      ui?.updateLifeStats();
    },
    onStatsChanged() {
      ui?.updateLifeStats();
    },
    onToast(msg, kind) {
      ui?.showToast(msg, kind);
    },
    onSfx(name) {
      audio.playSfx(name);
    },
    onParcelChange(holding) {
      localPlayer.setHoldingParcel(holding);
    },
    onWaypointChange(x, z, vis) {
      world.setDeliveryWaypoint(x, z, vis);
    },
    onBannerUpdate(info) {
      ui?.updateJobBanner(info);
    },
    onOpenJobsModal() {
      ui?.openJobsModal();
    },
    onCloseJobsModal() {
      ui?.closeAllModals();
    },
  });

  arcade = createArcadeController({
    lifeState,
    t,
    onStatsChanged() {
      ui?.updateLifeStats();
    },
    onToast(msg, kind) {
      ui?.showToast(msg, kind);
    },
    onSfx(name) {
      audio.playSfx(name);
    },
  });

  const teleportTo = (x, z, customY = null) => {
    controls.dismount();
    const sy = customY !== null ? customY : world.getSurfaceInfo(x, z).height;
    localPlayer.root.position.set(x, sy + 0.15, z);
    audio.playSfx('chime');
  };

  const PALACE_ELEV_OFFSETS = [
    { lx: -4.2, lz: -2.6 },
    { lx: -4.8, lz: -4.2 },
    { lx: 0, lz: 11.4 },
    { lx: 0, lz: 4.5 },
  ];

  const getPalaceFloorIndex = (y) => {
    if (y < 14) return 0;
    if (y < 34) return 1;
    if (y < 48) return 2;
    return 3;
  };

  const getRoyalPanelOpts = () => ({
    isOwner: isRoyalOwner,
    currentFloorIdx: getPalaceFloorIndex(localPlayer.root.position.y),
    peers: getPeersListForUI(),
    allowedSet: royalAllowedPeers,
    lookActive: localPlayer.isRoyal,
  });

  const teleportPalaceFloor = (floorIdx) => {
    if (!isRoyalOwner && !royalGuestGranted) {
      ui?.showToast(t('palaceLockedToast'), 'warning');
      return;
    }
    const idx = Math.max(0, Math.min(PALACE_FLOORS.length - 1, Math.floor(Number(floorIdx) || 0)));
    const off = PALACE_ELEV_OFFSETS[idx];
    teleportTo(PALACE_CENTER.x + off.lx, PALACE_CENTER.z + off.lz, PALACE_FLOORS[idx] + 0.08);
  };

  const setPalaceGuestAccess = (peerId, allow) => {
    if (!isRoyalOwner || !peerId) return;
    const rp = remotePlayers.get(peerId);
    if (allow) {
      royalAllowedPeers.add(peerId);
      ui?.showToast(t('royalGuestGrantedToast', { name: rp ? rp.name : 'Player' }), 'success');
    } else {
      royalAllowedPeers.delete(peerId);
      ui?.showToast(t('royalGuestRevokedToast', { name: rp ? rp.name : 'Player' }), 'info');
    }
    network.sendWorldEvent({ type: 'royalAllow', targetId: peerId, allow: !!allow }, peerId);
    ui?.refreshRoyalPanelIfOpen?.(getRoyalPanelOpts());
  };

  const enterApartmentUnit = (unitId) => {
    const h = world.housePlots[unitId];
    if (!h || !h.isApartment) return;
    const allowed =
      h.id === myHouseId ||
      temporaryAllowedHouses.has(h.id) ||
      canVisitorEnterHouse(h, network.getSelfId(), localPlayer.name);
    if (!allowed) {
      if (h.ownerPeerId) {
        network.sendHouseSync(
          { type: 'knock', houseId: h.id, visitorName: localPlayer.name },
          h.ownerPeerId
        );
      }
      audio.playSfx('knock');
      ui?.showToast(t('houseKnockedSent', { owner: h.ownerName || `#${h.plotNumber}` }));
      return;
    }
    lastTowerVisited = h.towerIndex >= 0 ? h.towerIndex : 0;
    world.loadPenthouseForUnit(h.id, getLang());
    teleportTo(PENTHOUSE_ORIGIN.x, PENTHOUSE_ORIGIN.z + 1.4, PENTHOUSE_ORIGIN.y + 0.25);
  };

  const triggerSleep = () => {
    ui?.setSleepVeil(true);
    audio.playSfx('sleep');
    setTimeout(() => {
      lifeState.energy = 100;
      saveLifeState(lifeState);
      ui?.updateLifeStats();
      ui?.setSleepVeil(false);
      ui?.showToast(t('wokeUpToast'), 'success');
    }, 1350);
  };

  const handleInteract = () => {
    if (controls.isMounted()) {
      controls.dismount();
      return;
    }
    if (!activeInteractTarget) return;
    const item = activeInteractTarget;

    if (item.type === 'houseDoor') {
      const h = world.housePlots[item.houseId];
      if (!h) return;
      if (jobs.handleHouseDoorCourierCheck(h.id)) return;
      const allowed =
        h.id === myHouseId ||
        temporaryAllowedHouses.has(h.id) ||
        canVisitorEnterHouse(h, network.getSelfId(), localPlayer.name);
      if (allowed) {
        world.setHouseDoorOpen(h.id, h.doorCollider.active);
        audio.playSfx('door');
      } else {
        if (h.ownerPeerId) {
          network.sendHouseSync(
            { type: 'knock', houseId: h.id, visitorName: localPlayer.name },
            h.ownerPeerId
          );
        }
        audio.playSfx('knock');
        ui?.showToast(t('houseKnockedSent', { owner: h.ownerName || `#${h.plotNumber}` }));
      }
      return;
    }

    if (item.type === 'towerElevator') {
      const tw = SKY_TOWERS[item.towerIndex];
      if (tw) {
        ui?.openTowerModal(tw, world.housePlots, myHouseId, enterApartmentUnit);
      }
      return;
    }

    if (item.type === 'exitPenthouse') {
      const tw = SKY_TOWERS[lastTowerVisited] || SKY_TOWERS[0];
      const elev = world.interactables.find((i) => i.id === `tower-elevator-${tw.id}`);
      if (elev) teleportTo(elev.x, elev.z);
      else teleportTo(PLAZA_SPAWN.x, PLAZA_SPAWN.z);
      return;
    }

    if (item.type === 'bed') {
      triggerSleep();
      return;
    }

    if (item.type === 'wardrobe') {
      document.getElementById('open-customize-btn').click();
      return;
    }

    if (item.type === 'houseDesk') {
      const checkId = item.houseId === 120 ? world.getActivePenthouseUnitId() : item.houseId;
      if (checkId === myHouseId) {
        ui?.openHouseModal(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
      } else {
        ui?.showToast(t('houseLockedToast', { owner: world.housePlots[checkId]?.ownerName || '' }));
      }
      return;
    }

    if (item.type === 'lampToggle') {
      if (item.lampShadeMat) {
        const isOn = item.lampShadeMat.emissiveIntensity > 0.1;
        item.lampShadeMat.emissiveIntensity = isOn ? 0.0 : 0.9;
        audio.playSfx('click');
        ui?.showToast(t('lampToggledToast'));
      }
      return;
    }

    if (item.type === 'sitBench' || item.type === 'sitSofa' || item.type === 'dhikrSeat') {
      controls.mountSeat({
        getTransform: (outPos) => {
          outPos.set(item.seatX, item.seatY, item.seatZ);
          return item.seatYaw;
        },
      });
      audio.playSfx('click');
      ui?.showToast(t('dismountHint'));
      return;
    }

    if (item.type === 'ferris') {
      const cabinIdx = Math.floor(Math.random() * 8);
      controls.mountSeat({
        getTransform: (outPos) => world.getFerrisSeatTransform(cabinIdx, outPos),
        onDismount: () => teleportTo(item.x, item.z),
      });
      audio.playSfx('chime');
      ui?.showToast(t('ridingToast'));
      return;
    }

    if (item.type === 'carousel') {
      const seatIdx = Math.floor(Math.random() * 6);
      controls.mountSeat({
        getTransform: (outPos) => world.getCarouselSeatTransform(seatIdx, outPos),
        onDismount: () => teleportTo(item.x, item.z),
      });
      audio.playSfx('chime');
      ui?.showToast(t('ridingToast'));
      return;
    }

    if (item.type === 'arcade') {
      ui?.openArcadeModal();
      return;
    }

    if (item.type === 'bank') {
      ui?.openTransferModal(getPeersListForUI());
      return;
    }

    if (item.type === 'marketBooth') {
      if (jobs.handleBoothPromoterCheck(item.boothId)) return;
      ui?.openProjectsModal();
      return;
    }

    if (item.type === 'mosqueQuran') {
      ui?.openMosqueModal(quranState, dhikrCircleTotal, getNearMosqueCount());
      return;
    }

    if (item.type === 'wuduFountain') {
      lifeState.energy = Math.min(100, Math.round(lifeState.energy + 8));
      saveLifeState(lifeState);
      ui?.updateLifeStats();
      audio.playSfx('chime');
      ui?.showToast(t('wuduToast'), 'success');
      return;
    }

    if (item.type === 'palaceDoor') {
      if (isRoyalOwner || royalGuestGranted) {
        palaceDoorIsOpen = !palaceDoorIsOpen;
        world.setPalaceDoorOpen(palaceDoorIsOpen);
        audio.playSfx('door');
        return;
      }
      const now = performance.now();
      if (now > doorTapResetAt) doorTapCount = 0;
      doorTapCount++;
      doorTapResetAt = now + 4500;
      if (doorTapCount < 5) {
        audio.playSfx('knock');
        ui?.showToast(t('palaceLockedToast'), 'warning');
      } else {
        doorTapCount = 0;
        doorTapResetAt = 0;
        ui?.openRoyalAuthModal();
      }
      return;
    }

    if (item.type === 'palaceElevator') {
      if (!isRoyalOwner && !royalGuestGranted) {
        ui?.showToast(t('palaceLockedToast'), 'warning');
        return;
      }
      ui?.openRoyalPanelModal(getRoyalPanelOpts());
      return;
    }

    if (item.type === 'palaceFeast') {
      lifeState.hunger = 100;
      lifeState.energy = 100;
      saveLifeState(lifeState);
      localPlayer.triggerEat();
      ui?.updateLifeStats();
      audio.playSfx('eat');
      ui?.showToast(t('palaceFeastToast'), 'success');
      return;
    }

    if (item.type === 'kickBall') {
      const dx = item.x - localPlayer.root.position.x;
      const dz = item.z - localPlayer.root.position.z;
      world.kickSoccerBall(dx, dz, 16);
      audio.playSfx('jump');
      return;
    }

    if (item.type === 'shootHoop') {
      world.shootBasketball();
      audio.playSfx('chime');
      ui?.showToast(t('palaceHoopToast'), 'success');
      return;
    }

    if (item.type === 'palacePool') {
      lifeState.energy = Math.min(100, Math.round(lifeState.energy + 25));
      saveLifeState(lifeState);
      ui?.updateLifeStats();
      audio.playSfx('chime');
      ui?.showToast(t('palacePoolToast'), 'success');
      return;
    }

    if (item.type === 'fountainWish') {
      if (!lifeState._royal && lifeState.wallet < 2) {
        audio.playSfx('error');
        ui?.showToast(t('notEnoughCoins'), 'warning');
        return;
      }
      if (!lifeState._royal) lifeState.wallet -= 2;
      lifeState.energy = Math.min(100, Math.round(lifeState.energy + 6));
      saveLifeState(lifeState);
      ui?.updateLifeStats();
      audio.playSfx('chime');
      ui?.showToast(t('fountainWishToast'), 'success');
      return;
    }

    if (item.type === 'snackCart') {
      if (!lifeState._royal && lifeState.wallet < 8) {
        audio.playSfx('error');
        ui?.showToast(t('notEnoughCoins'), 'warning');
        return;
      }
      if (!lifeState._royal) lifeState.wallet -= 8;
      lifeState.hunger = Math.min(100, Math.round(lifeState.hunger + 25));
      lifeState.energy = Math.min(100, Math.round(lifeState.energy + 8));
      saveLifeState(lifeState);
      localPlayer.triggerEat();
      ui?.updateLifeStats();
      audio.playSfx('eat');
      ui?.showToast(t('snackCartToast'), 'success');
      return;
    }

    if (item.type === 'fruitTree') {
      const ft = world.fruitTrees[item.treeIndex];
      if (!ft || performance.now() < ft.readyAt) return;
      ft.readyAt = performance.now() + 35000;
      lifeState.hunger = Math.min(100, Math.round(lifeState.hunger + 10));
      lifeState.energy = Math.min(100, Math.round(lifeState.energy + 4));
      saveLifeState(lifeState);
      localPlayer.triggerEat();
      ui?.updateLifeStats();
      audio.playSfx('eat');
      ui?.showToast(t('fruitTreeToast'), 'success');
      return;
    }

    if (item.type === 'restaurant' || item.type === 'cafe' || item.type === 'shop') {
      ui?.openShopModal(item.type);
      return;
    }

    if (item.type === 'postOffice') {
      jobs.startJob('courier', null, world.housePlots, myHouseId);
      return;
    }

    if (item.type === 'crystal') {
      const cn = world.crystalNodes[item.crystalIndex];
      if (cn && cn.available) {
        cn.available = false;
        cn.mesh.visible = false;
        cn.respawnAt = performance.now() + 18000;
        if (!jobs.handleCrystalCollected()) {
          lifeState.wallet += 6;
          saveLifeState(lifeState);
          ui?.updateLifeStats();
          audio.playSfx('crystal');
          ui?.showToast('+6 ' + t('currencyUnit'));
        }
      }
      return;
    }

    if (item.type === 'refinery') {
      if (!jobs.handleRefineryInteract()) {
        jobs.startJob('crystal', null, world.housePlots, myHouseId);
      }
      return;
    }

    if (item.type === 'campfire') {
      lifeState.hunger = Math.min(100, Math.round(lifeState.hunger + 6));
      saveLifeState(lifeState);
      ui?.updateLifeStats();
      audio.playSfx('chime');
      ui?.showToast(t('campfireToast'), 'success');
      chat.addSystem(t('chatStokedCampfire', { name: localPlayer.name }));
      network.sendWorldEvent({ type: 'campfire' });
      return;
    }

    if (item.type === 'beacon') {
      audio.playSfx('chime');
      chat.addSystem(t('chatBeaconChime', { name: localPlayer.name }));
      network.sendWorldEvent({ type: 'beacon' });
    }
  };

  ui = createUIController({
    prefs,
    lifeState,
    getSelfId: () => network.getSelfId(),
    onWelcomeSubmit(look) {
      audio.unlock();
      prefs.name = sanitizeName(look.name, t('defaultPlayerName'));
      prefs.skinColor = look.skinColor;
      prefs.clothColor = look.clothColor;
      prefs.hairColor = look.hairColor;
      savePrefs(prefs);

      localPlayer.setAppearance({
        name: prefs.name,
        skinColor: prefs.skinColor,
        clothColor: prefs.clothColor,
        hairColor: prefs.hairColor,
      });

      enteredWorld = true;
      ui.enterWorldUI();
      ui.updateLifeStats();

      assignMyHouse();
      syncMyActiveBooth();
      const myHouse = world.housePlots[myHouseId];
      if (myHouse?.isApartment) {
        const tw = SKY_TOWERS[myHouse.towerIndex];
        ui.showToast(t('apartmentAssignedToast', { plot: myHouse.plotNumber, tower: getLang() === 'en' ? tw.nameEn : tw.nameAr }));
      } else {
        ui.showToast(t('houseAssignedToast', { plot: myHouse ? myHouse.plotNumber : 1 }));
      }

      chat.clear();
      chat.addSystem(
        roomInit.isPrivate
          ? t('chatWelcomePrivate', { room: roomInit.roomId })
          : t('chatWelcomePublic')
      );

      network.connect(roomInit.roomId).then(() => {
        assignMyHouse();
        syncMyActiveBooth();
      });
    },
    onLangToggle() {
      const next = getLang() === 'ar' ? 'en' : 'ar';
      prefs.lang = next;
      setLang(next);
      savePrefs(prefs);
      ui.syncLanguageButtons();
      ui.updateLifeStats();
      refreshAllHouseSignsLanguage();
      syncMyActiveBooth();
    },
    onSaveCustomize(look) {
      prefs.name = sanitizeName(look.name, prefs.name || t('defaultPlayerName'));
      prefs.skinColor = look.skinColor;
      prefs.clothColor = look.clothColor;
      prefs.hairColor = look.hairColor;
      savePrefs(prefs);
      localPlayer.setAppearance({
        name: prefs.name,
        skinColor: prefs.skinColor,
        clothColor: prefs.clothColor,
        hairColor: prefs.hairColor,
      });
      syncMyHouseToWorldAndPeers();
      syncMyActiveBooth();
    },
    onSettingsChange() {
      savePrefs(prefs);
      applyRendererQuality();
      world.setQuality(prefs.quality, !isSoftwareGL && prefs.shadows);
      audio.setSound(prefs.sound);
      audio.setFootsteps(prefs.footsteps);
      audio.setVolume(prefs.volume);
    },
    onResetPrefs() {
      const fresh = defaultPrefs();
      Object.assign(prefs, fresh);
      savePrefs(prefs);
      lifeState = resetLifeState();
      setLang(prefs.lang);
      ui.syncLanguageButtons();
      ui.updateLifeStats();
      ui.showToast(t('prefsResetDone'));
      setTimeout(() => window.location.reload(), 650);
    },
    onCreatePrivateRoom() {
      const roomId = generatePrivateRoomId();
      writeRoomToUrl(roomId, false);
      building.clearAll();
      remotePlayers.forEach((rp) => {
        world.scene.remove(rp.root);
        rp.dispose();
      });
      remotePlayers.clear();
      peerHouseMap.clear();
      chat.clear();
      chat.addSystem(t('chatWelcomePrivate', { room: roomId }));
      network.connect(roomId).then(() => {
        assignMyHouse();
        syncMyActiveBooth();
      });
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(window.location.href)
          .then(() => ui.showToast(t('privateCreatedCopied')))
          .catch(() => ui.showToast(t('privateCreatedNoCopy')));
      } else {
        ui.showToast(t('privateCreatedNoCopy'));
      }
    },
    onReturnPublicRoom() {
      writeRoomToUrl(PUBLIC_ROOM_ID, false);
      building.clearAll();
      remotePlayers.forEach((rp) => {
        world.scene.remove(rp.root);
        rp.dispose();
      });
      remotePlayers.clear();
      peerHouseMap.clear();
      chat.clear();
      chat.addSystem(t('chatWelcomePublic'));
      network.connect(PUBLIC_ROOM_ID).then(() => {
        assignMyHouse();
        syncMyActiveBooth();
      });
      ui.showToast(t('returnedPublic'));
    },
    onCopyRoomLink() {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard
          .writeText(window.location.href)
          .then(() => ui.showToast(t('linkCopied')))
          .catch(() => ui.showToast(t('linkCopyFallback')));
      } else {
        ui.showToast(t('linkCopyFallback'));
      }
    },
    onReconnect() {
      ui.showToast(t('reconnectingToast'));
      network.connect(network.getRoomId());
    },
    onToggleAudio() {
      audio.unlock();
      prefs.sound = !prefs.sound;
      savePrefs(prefs);
      audio.setSound(prefs.sound);
      ui.syncSettingsUI();
    },
    onSelectEmote(emote) {
      localPlayer.triggerEmote(emote);
      network.sendEmote(emote);
    },
    onToggleBuild(isActive) {
      building.setActive(isActive);
    },
    onSelectBuildTool(tool) {
      building.setTool(tool);
    },
    onSelectBuildColor(hex) {
      building.setColor(hex);
    },
    onRotateBuild() {
      building.rotate();
    },
    onRespawn() {
      teleportTo(PLAZA_SPAWN.x, PLAZA_SPAWN.z);
      ui.showToast(t('updraftRespawn'));
    },
    onInteractTrigger: handleInteract,
    onPeerWave(peerId) {
      localPlayer.triggerEmote('wave');
      network.sendEmote('wave');
      const rp = remotePlayers.get(peerId);
      if (rp) ui.showToast(t('chatYouGreeted', { name: rp.name }));
    },
    onPeerGreet(peerId) {
      localPlayer.triggerEmote('greet');
      network.sendEmote('greet');
      network.sendWorldEvent({ type: 'greet', targetId: peerId }, peerId);
      const rp = remotePlayers.get(peerId);
      if (rp) ui.showToast(t('chatYouGreeted', { name: rp.name }));
    },
    onPeerInviteHouse(peerId) {
      const rp = remotePlayers.get(peerId);
      if (!rp) return;
      if (!lifeState.allowedPeerIds.includes(peerId)) lifeState.allowedPeerIds.push(peerId);
      if (!lifeState.allowedNames.includes(rp.name)) lifeState.allowedNames.push(rp.name);
      if (lifeState.houseAccessMode === 'locked') lifeState.houseAccessMode = 'whitelist';
      saveLifeState(lifeState);
      syncMyHouseToWorldAndPeers();
      network.sendHouseSync(
        { type: 'allow', houseId: myHouseId, visitorPeerId: peerId, visitorName: rp.name },
        peerId
      );
      ui.showToast(t('visitorAllowedToast', { name: rp.name }));
    },
    onOpenHouseModal() {
      ui.openHouseModal(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
    },
    onEnterApartment: enterApartmentUnit,
    onHouseModeChange(mode) {
      lifeState.houseAccessMode = mode;
      saveLifeState(lifeState);
      syncMyHouseToWorldAndPeers();
      ui.refreshHouseModalIfOpen(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
    },
    onHouseAddAllowedName(name, peerId) {
      const clean = sanitizeName(name, '');
      if (!clean) return;
      if (!lifeState.allowedNames.includes(clean)) lifeState.allowedNames.push(clean);
      if (peerId && !lifeState.allowedPeerIds.includes(peerId)) lifeState.allowedPeerIds.push(peerId);
      saveLifeState(lifeState);
      syncMyHouseToWorldAndPeers();
      if (peerId) {
        network.sendHouseSync(
          { type: 'allow', houseId: myHouseId, visitorPeerId: peerId, visitorName: clean },
          peerId
        );
      }
      ui.refreshHouseModalIfOpen(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
    },
    onHouseRemoveAllowedName(name) {
      lifeState.allowedNames = lifeState.allowedNames.filter((n) => n !== name);
      saveLifeState(lifeState);
      syncMyHouseToWorldAndPeers();
      ui.refreshHouseModalIfOpen(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
    },
    onHouseToggleFurniture(fid) {
      toggleFurniturePlaced(lifeState, fid);
      syncMyHouseToWorldAndPeers();
      ui.refreshHouseModalIfOpen(world.housePlots[myHouseId], Array.from(remotePlayers.values()));
    },
    onTeleportTo: teleportTo,
    onBuyFood(itemId) {
      const res = buyAndEatFood(lifeState, itemId);
      if (!res.ok) {
        audio.playSfx('error');
        ui.showToast(t('notEnoughCoins'), 'warning');
        return;
      }
      audio.playSfx('eat');
      localPlayer.triggerEat();
      ui.updateLifeStats();
      ui.showToast(
        t('ateMealToast', { item: t(itemId), hunger: res.item.hunger, energy: res.item.energy }),
        'success'
      );
    },
    onBuyFurniture(itemId) {
      const res = buyFurnitureItem(lifeState, itemId);
      if (!res.ok) {
        if (res.reason === 'funds') {
          audio.playSfx('error');
          ui.showToast(t('notEnoughCoins'), 'warning');
        }
        return;
      }
      audio.playSfx('coin');
      syncMyHouseToWorldAndPeers();
      ui.updateLifeStats();
      ui.showToast(t('boughtFurnitureToast', { item: t(res.item.labelKey) }), 'success');
    },
    onOpenJobsModal(container) {
      jobs.renderJobsUI(container);
    },
    onCancelJob() {
      jobs.cancelJob();
    },
    onOpenProject(projectId) {
      const res = buyProject(lifeState, projectId);
      if (!res.ok) {
        if (res.reason === 'funds') {
          audio.playSfx('error');
          ui.showToast(t('notEnoughCoins'), 'warning');
        }
        return;
      }
      audio.playSfx('coin');
      syncMyActiveBooth();
      ui.updateLifeStats();
      ui.showToast(t('projectOpenedToast', { title: t(res.biz.titleKey) }), 'success');
    },
    onCollectProfits() {
      const gained = collectProjectProfits(lifeState);
      if (gained <= 0) {
        ui.showToast(t('noProfitYet'), 'info');
        return;
      }
      audio.playSfx('coin');
      ui.updateLifeStats();
      ui.showToast(t('collectedProfitToast', { coins: gained }), 'success');
    },
    onDeployProjectBooth(projectId) {
      lifeState.activeProjectId = projectId;
      saveLifeState(lifeState);
      syncMyActiveBooth();
      audio.playSfx('chime');
      ui.showToast(t('boothDeployedToast'), 'success');
    },
    onProjectShift(projectId) {
      ui.closeAllModals();
      const map = {
        bizJuice: 'barista',
        bizBakery: 'chef',
        bizGift: 'promoter',
        bizArcade: 'operator',
      };
      jobs.startJob(map[projectId] || 'barista', document.getElementById('jobs-content'), world.housePlots, myHouseId);
    },
    onOpenArcadeModal(container) {
      arcade.renderArcadeMenu(container);
    },
    onCloseArcadeModal() {
      arcade.stopArcadeTimers();
    },
    onOpenTransferModal(preselectPeerId = '') {
      ui.openTransferModal(getPeersListForUI(), preselectPeerId);
    },
    onSendMoney(targetId, rawAmount) {
      if (!targetId) {
        audio.playSfx('error');
        ui.showToast(t('selectPeerFirst'), 'warning');
        return;
      }
      const res = transferCoinsLocal(lifeState, rawAmount);
      if (!res.ok) {
        audio.playSfx('error');
        ui.showToast(t(res.reason === 'funds' ? 'notEnoughCoins' : 'invalidTransferAmount'), 'warning');
        return;
      }
      const rp = remotePlayers.get(targetId);
      network.sendWorldEvent(
        { type: 'pay', targetId, amount: res.amount, senderName: localPlayer.name },
        targetId
      );
      audio.playSfx('coin');
      ui.updateLifeStats();
      ui.showToast(t('moneySentToast', { amount: res.amount, name: rp ? rp.name : 'Friend' }), 'success');
    },
    onOpenMosqueModal() {
      ui.openMosqueModal(quranState, dhikrCircleTotal, getNearMosqueCount());
    },
    onQuranToggle() {
      if (quranState.playing) pauseQuran();
      else playQuran(quranState.reciterId, quranState.surahNum, false);
    },
    onQuranReciterChange(reciterId) {
      quranState.reciterId = reciterId;
      lifeState.quranReciterId = reciterId;
      saveLifeState(lifeState);
      if (quranState.playing) playQuran(reciterId, quranState.surahNum, false);
      else refreshMosqueIfVisible();
    },
    onQuranSurahChange(surahNum, autoStart = false) {
      const n = Math.max(1, Math.min(114, Math.floor(Number(surahNum) || 1)));
      quranState.surahNum = n;
      lifeState.quranSurahNum = n;
      saveLifeState(lifeState);
      if (quranState.playing || autoStart) playQuran(quranState.reciterId, n, false);
      else refreshMosqueIfVisible();
    },
    onQuranPrevNext(delta) {
      const nextNum = ((quranState.surahNum - 1 + delta + 114) % 114) + 1;
      playQuran(quranState.reciterId, nextNum, false);
    },
    onQuranSeek(ratio) {
      if (Number.isFinite(quranEl.duration) && quranEl.duration > 0) {
        quranEl.currentTime = Math.max(0, Math.min(quranEl.duration, ratio * quranEl.duration));
        quranState.currentTime = quranEl.currentTime;
        ui.syncQuranProgress(quranState);
      }
    },
    onQuranVolumeChange(vol) {
      quranState.volume = Math.max(0, Math.min(1, vol));
      quranEl.volume = quranState.volume;
    },
    onQuranAutoPlayChange(flag) {
      quranState.autoPlay = !!flag;
      lifeState.quranAutoPlay = quranState.autoPlay;
      saveLifeState(lifeState);
    },
    onDhikrClick(phraseKey) {
      dhikrCircleTotal++;
      lifeState.tasbihCount = (lifeState.tasbihCount || 0) + 1;
      lifeState.energy = Math.min(100, Math.round(lifeState.energy + 2));
      saveLifeState(lifeState);
      ui.updateLifeStats();
      const phrase = t(phraseKey);
      localPlayer.showSpeech(phrase);
      audio.playSfx('chime');
      network.sendWorldEvent({ type: 'dhikr', phraseKey });
      refreshMosqueIfVisible();
    },
    onAllowKnock() {
      if (!pendingKnock) return;
      const { peerId, visitorName, houseId } = pendingKnock;
      if (!lifeState.allowedPeerIds.includes(peerId)) lifeState.allowedPeerIds.push(peerId);
      if (!lifeState.allowedNames.includes(visitorName)) lifeState.allowedNames.push(visitorName);
      if (lifeState.houseAccessMode === 'locked') lifeState.houseAccessMode = 'whitelist';
      saveLifeState(lifeState);
      syncMyHouseToWorldAndPeers();
      network.sendHouseSync(
        { type: 'allow', houseId, visitorPeerId: peerId, visitorName },
        peerId
      );
      ui.hideKnockBanner();
      ui.showToast(t('visitorAllowedToast', { name: visitorName }));
      pendingKnock = null;
    },
    onDismissKnock() {
      ui.hideKnockBanner();
      pendingKnock = null;
    },
    onOpenMapModal() {
      ui.openMapModal(
        {
          localPos: localPlayer.root.position,
          houses: world.housePlots,
          remotePlayers: Array.from(remotePlayers.values()),
          job: jobs.getActiveJob(),
        },
        world.housePlots[myHouseId]
      );
    },
    onOpenRoyalPanel() {
      if (!isRoyalOwner && !royalGuestGranted) return;
      ui.openRoyalPanelModal(getRoyalPanelOpts());
    },
    onRoyalAuthSubmit(secret) {
      const now = performance.now();
      if (now < royalCooldownUntil) {
        ui.setRoyalAuthError('royalAuthCooldown');
        audio.playSfx('error');
        return;
      }
      if (!verifyPalaceKey(secret)) {
        royalFailCount++;
        if (royalFailCount >= 3) {
          royalCooldownUntil = now + 15000;
          royalFailCount = 0;
          ui.setRoyalAuthError('royalAuthCooldown');
        } else {
          ui.setRoyalAuthError('royalAuthWrong');
        }
        audio.playSfx('error');
        return;
      }
      royalFailCount = 0;
      royalCooldownUntil = 0;
      isRoyalOwner = true;
      lifeState._royal = true;
      palaceDoorIsOpen = true;
      localPlayer.setRoyalStyle(true);
      world.setPalaceDoorOpen(true);
      ui.setRoyalHudVisible(true);
      ui.updateLifeStats();
      ui.closeAllModals();
      audio.playSfx('chime');
      ui.showToast(t('royalUnlockedToast'), 'success');
    },
    onPalaceSelectFloor: teleportPalaceFloor,
    onPalaceExit() {
      teleportTo(0, 5.2);
    },
    onToggleRoyalStyle() {
      if (!isRoyalOwner) return;
      localPlayer.setRoyalStyle(!localPlayer.isRoyal);
      ui.refreshRoyalPanelIfOpen(getRoyalPanelOpts());
    },
    onToggleRoyalGuest: setPalaceGuestAccess,
    onPeerInvitePalace(peerId) {
      const nextAllow = !royalAllowedPeers.has(peerId);
      setPalaceGuestAccess(peerId, nextAllow);
    },
  });

  const raycaster = new THREE.Raycaster();
  const clickNdc = new THREE.Vector2();

  const controls = createControls({
    domElement: renderer.domElement,
    camera,
    localPlayer,
    world,
    settings: prefs,
    callbacks: {
      onInteract: handleInteract,
      onToggleMap() {
        if (!enteredWorld) return;
        if (ui.hasOpenModal()) ui.closeAllModals();
        else {
          ui.openMapModal(
            {
              localPos: localPlayer.root.position,
              houses: world.housePlots,
              remotePlayers: Array.from(remotePlayers.values()),
              job: jobs.getActiveJob(),
            },
            world.housePlots[myHouseId]
          );
        }
      },
      onToggleBuild() {
        if (enteredWorld) ui.toggleBuildMode();
      },
      onRotateBuild() {
        if (enteredWorld && building.isActive()) building.rotate();
      },
      onToggleDock() {
        if (enteredWorld) ui.toggleDock();
      },
      onFocusChat() {
        if (enteredWorld && !ui.hasOpenModal()) chat.focusInput();
      },
      onEscape() {
        ui.closeAllModals();
      },
      onJump() {
        audio.playSfx('jump');
      },
      onFallOff() {
        teleportTo(PLAZA_SPAWN.x, PLAZA_SPAWN.z);
        ui.showToast(t('updraftRespawn'));
      },
      onWorldClick(clientX, clientY) {
        if (!enteredWorld) return;
        audio.unlock();
        if (building.isActive() && building.handleClick(clientX, clientY)) {
          return;
        }
        clickNdc.x = (clientX / window.innerWidth) * 2 - 1;
        clickNdc.y = -(clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(clickNdc, camera);
        const hitsTargets = Array.from(remotePlayers.values()).map((rp) => rp.hitMesh);
        if (hitsTargets.length > 0) {
          const hits = raycaster.intersectObjects(hitsTargets, false);
          if (hits.length > 0) {
            const peerId = hits[0].object.userData.peerId;
            const rp = remotePlayers.get(peerId);
            if (rp) ui.openPeerMenu(rp, clientX, clientY, isRoyalOwner);
          }
        }
      },
    },
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (enteredWorld && building.isActive()) {
      building.updateGhost(e.clientX, e.clientY);
    }
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    applyRendererQuality();
  });

  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    document.getElementById('fallback-title').textContent = t('webglLostTitle');
    document.getElementById('fallback-desc').textContent = t('webglLostDesc');
    webglFallback.classList.remove('hidden');
  });

  window.addEventListener('popstate', () => {
    const next = resolveRoomFromUrl();
    network.connect(next.roomId).then(() => {
      assignMyHouse();
      syncMyActiveBooth();
    });
  });

  ui.showWelcome(roomInit);
  loadingVeil.classList.add('hidden');

  let lastTime = performance.now();
  let lastNetBroadcast = 0;
  let lastMinimapDraw = 0;
  let lastLifeTick = performance.now();
  let wasAtMosqueIslet = false;

  const updateProximityAndDoors = () => {
    const px = localPlayer.root.position.x;
    const py = localPlayer.root.position.y;
    const pz = localPlayer.root.position.z;

    if (!isRoyalOwner && !royalGuestGranted && world.isInsidePalace(px, py, pz)) {
      teleportTo(0, 5.2);
      ui.showToast(t('palaceLockedToast'), 'warning');
      return;
    }

    if (controls.isMounted()) {
      activeInteractTarget = null;
      ui.setInteractPrompt(t('dismountHint'));
      return;
    }

    // 1. Auto door control for 24 physical Villas
    for (let i = 0; i < 24; i++) {
      const h = world.housePlots[i];
      const distDoor = Math.hypot(px - h.doorWorld.x, pz - h.doorWorld.z);
      const insideThis = world.getHouseAt(px, pz)?.id === h.id;
      const authorized =
        h.id === myHouseId ||
        temporaryAllowedHouses.has(h.id) ||
        canVisitorEnterHouse(h, network.getSelfId(), localPlayer.name);

      if (authorized && (distDoor < 2.6 || insideThis)) {
        world.setHouseDoorOpen(h.id, true);
      } else if (distDoor > 3.5 && !insideThis) {
        world.setHouseDoorOpen(h.id, false);
      }
    }

    // 2. Closest interactable within horizontal & vertical range (protects Sky Penthouse vs Plaza!)
    let best = null;
    let bestD = Infinity;
    for (let i = 0; i < world.interactables.length; i++) {
      const it = world.interactables[i];
      if (Math.abs(py + 1.0 - it.y) > 5.5) continue;
      if (it.type === 'crystal' && !world.crystalNodes[it.crystalIndex]?.available) continue;
      if (it.type === 'fruitTree' && performance.now() < (world.fruitTrees[it.treeIndex]?.readyAt || 0)) continue;
      if (it.type === 'houseDesk') {
        const realId = it.houseId === 120 ? world.getActivePenthouseUnitId() : it.houseId;
        if (realId !== myHouseId) continue;
      }
      if (it.type === 'sitSofa' || it.type === 'lampToggle') {
        const realId = it.houseId === 120 ? world.getActivePenthouseUnitId() : it.houseId;
        const h = world.housePlots[realId];
        const needed = it.type === 'sitSofa' ? 'sofa' : 'lamp';
        if (!h || !h.placedFurniture.includes(needed)) continue;
      }
      const d = Math.hypot(px - it.x, pz - it.z);
      if (d <= it.radius && d < bestD) {
        best = it;
        bestD = d;
      }
    }

    activeInteractTarget = best;
    if (!best) {
      ui.setInteractPrompt('');
      return;
    }

    if (best.type === 'houseDoor') {
      const h = world.housePlots[best.houseId];
      const job = jobs.getActiveJob();
      if (job && job.type === 'courier' && job.targetHouseId === h.id) {
        ui.setInteractPrompt(t('deliverParcel'));
        return;
      }
      const allowed =
        h.id === myHouseId ||
        temporaryAllowedHouses.has(h.id) ||
        canVisitorEnterHouse(h, network.getSelfId(), localPlayer.name);
      if (!allowed) {
        ui.setInteractPrompt(t('houseKnockDoor', { owner: h.ownerName || `#${h.plotNumber}` }));
      } else if (h.id === myHouseId) {
        ui.setInteractPrompt(t('houseEnterOwn'));
      } else if (h.ownerName) {
        ui.setInteractPrompt(t('houseOpenDoor', { owner: h.ownerName }));
      } else {
        ui.setInteractPrompt('');
      }
      return;
    }

    if (best.type === 'towerElevator') {
      const tw = SKY_TOWERS[best.towerIndex];
      ui.setInteractPrompt(
        t('towerPrompt', {
          tower: getLang() === 'en' ? tw.nameEn : tw.nameAr,
          range: `${tw.startPlot + 1}-${tw.startPlot + tw.count}`,
        })
      );
      return;
    }

    if (best.type === 'marketBooth') {
      const b = world.marketBooths[best.boothId];
      if (b && b.ownerName) {
        ui.setInteractPrompt(t('boothPrompt', { owner: b.ownerName, biz: b.bizTitle }));
      } else {
        ui.setInteractPrompt(t('boothEmptyPrompt'));
      }
      return;
    }

    ui.setInteractPrompt(t(best.promptKey));
  };

  const afterDraw = (cb) => {
    if (!isSoftwareGL) {
      requestAnimationFrame(cb);
      return;
    }
    try {
      const gl = renderer.getContext();
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        if (sync) gl.deleteSync(sync);
      }
    } catch {
      // ignore
    }
    setTimeout(() => requestAnimationFrame(cb), 80);
  };

  const frame = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    const elapsed = now * 0.001;

    if (!document.hidden) {
      world.update(
        dt,
        elapsed,
        localPlayer.root.position.x,
        localPlayer.root.position.z,
        localPlayer.root.position.y,
        () => {
          audio.playSfx('coin');
          ui?.showToast(t('palaceGoalToast'), 'success');
        }
      );

      if (enteredWorld) {
        const moveInfo = controls.update(dt, elapsed, lifeState);
        audio.update(dt, moveInfo.moving, moveInfo.sprinting, localPlayer.root.position);
        updateProximityAndDoors();
        jobs.tickWorldJobs();

        // Grand Mosque Quran proximity auto-play when entering Grand Mosque Island (92m diameter)
        const distMosque = Math.hypot(
          localPlayer.root.position.x - MOSQUE_CENTER.x,
          localPlayer.root.position.z - MOSQUE_CENTER.z
        );
        const atMosqueNow = distMosque < 48;
        if (atMosqueNow && !wasAtMosqueIslet) {
          wasAtMosqueIslet = true;
          if (quranState.autoPlay && !quranState.playing) {
            playQuran(quranState.reciterId, quranState.surahNum, true);
          }
        } else if (!atMosqueNow && wasAtMosqueIslet) {
          wasAtMosqueIslet = false;
          if (quranState.autoStarted && quranState.playing) {
            pauseQuran();
          }
        }

        // Update remote avatars with distance LOD (fast at 100+ peers!)
        const lx = localPlayer.root.position.x;
        const ly = localPlayer.root.position.y;
        const lz = localPlayer.root.position.z;
        for (const rp of remotePlayers.values()) {
          const dx = rp.root.position.x - lx;
          const dy = rp.root.position.y - ly;
          const dz = rp.root.position.z - lz;
          const distSq = dx * dx + dy * dy + dz * dz;
          updateRemoteInterpolation(rp, dt, elapsed, distSq);
        }

        // Life Needs, Seated Rest & Project Passive Profits every 1s
        if (now - lastLifeTick >= 1000) {
          lastLifeTick = now;
          lifeState.hunger = Math.max(0, lifeState.hunger - 0.14);
          if (moveInfo.seated) {
            lifeState.energy = Math.min(100, lifeState.energy + 1.2);
          } else {
            const drain = moveInfo.sprinting ? 1.1 : 0.05;
            lifeState.energy = Math.max(0, lifeState.energy - drain);
          }
          tickProjectIncome(lifeState, 1);
          saveLifeState(lifeState);
          ui.updateLifeStats();
          ui.refreshProjectsModalIfOpen();

          if (now - lastNeedsWarnAt > 48000) {
            if (lifeState.hunger < 20) {
              lastNeedsWarnAt = now;
              ui.showToast(t('hungryWarning'), 'warning');
            } else if (lifeState.energy < 20) {
              lastNeedsWarnAt = now;
              ui.showToast(t('tiredWarning'), 'warning');
            }
          }
        }

        // Adaptive P2P state broadcast (10Hz moving / 0.8Hz idle for 100+ scalability)
        const netInterval = moveInfo.moving ? 95 : 1200;
        if (now - lastNetBroadcast >= netInterval) {
          lastNetBroadcast = now;
          const pos = localPlayer.root.position;
          network.sendState({
            x: pos.x,
            y: pos.y,
            z: pos.z,
            yaw: localPlayer.root.rotation.y,
            state: localPlayer.state,
            emote: localPlayer.emote,
            name: localPlayer.name,
            skinColor: localPlayer.skinColor,
            clothColor: localPlayer.clothColor,
            hairColor: localPlayer.hairColor,
            houseId: myHouseId,
            holdingParcel: localPlayer.holdingParcel,
            isRoyal: isRoyalOwner && localPlayer.isRoyal,
          });
        }

        if (now - lastMinimapDraw >= 180) {
          lastMinimapDraw = now;
          ui.updateMinimap({
            localPos: localPlayer.root.position,
            houses: world.housePlots,
            remotePlayers: Array.from(remotePlayers.values()),
            job: jobs.getActiveJob(),
          });
        }
      } else {
        const angle = elapsed * 0.12;
        camera.position.set(Math.cos(angle) * 52, 26, Math.sin(angle) * 52);
        camera.lookAt(0, 4, 0);
      }

      renderer.render(world.scene, camera);
    }

    afterDraw(frame);
  };

  requestAnimationFrame(frame);
})();
