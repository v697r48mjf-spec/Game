import { t, getLang, formatPlayerCountLabel } from './i18n.js';
import {
  SKIN_COLORS,
  CLOTH_COLORS,
  HAIR_COLORS,
  LOOK_PRESETS,
  createAvatarPreview,
} from './player.js';
import { BUILD_COLORS } from './building.js';
import {
  RESTAURANT_MENU,
  CAFE_MENU,
  FURNITURE_CATALOG,
  PROJECTS_CATALOG,
  QURAN_RECITERS,
  QURAN_SURAHS,
  DHIKR_PHRASES,
} from './economy.js';
import {
  getDistrictIdAt,
  COMMERCIAL_SPECS,
  PALACE_CENTER,
  MOSQUE_CENTER,
  FUNLAND_CENTER,
  SKY_TOWERS,
} from './world.js';

export function createUIController(ctx) {
  const {
    prefs,
    lifeState,
    onWelcomeSubmit,
    onLangToggle,
    onSaveCustomize,
    onSettingsChange,
    onResetPrefs,
    onCreatePrivateRoom,
    onReturnPublicRoom,
    onCopyRoomLink,
    onReconnect,
    onToggleAudio,
    onSelectEmote,
    onToggleBuild,
    onSelectBuildTool,
    onSelectBuildColor,
    onRotateBuild,
    onRespawn,
    onInteractTrigger,
    onPeerWave,
    onPeerGreet,
    onPeerInviteHouse,
    onHouseModeChange,
    onHouseAddAllowedName,
    onHouseRemoveAllowedName,
    onHouseToggleFurniture,
    onTeleportTo,
    onBuyFood,
    onBuyFurniture,
    onOpenJobsModal,
    onCancelJob,
    onAllowKnock,
    onDismissKnock,
    onOpenProject,
    onCollectProfits,
    onDeployProjectBooth,
    onProjectShift,
    onOpenArcadeModal,
    onCloseArcadeModal,
    onSendMoney,
    onQuranToggle,
    onQuranReciterChange,
    onQuranSurahChange,
    onQuranPrevNext,
    onQuranSeek,
    onQuranVolumeChange,
    onQuranAutoPlayChange,
    onDhikrClick,
  } = ctx;

  const $ = (id) => document.getElementById(id);

  const welcomeScreen = $('welcome-screen');
  const welcomeForm = $('welcome-form');
  const welcomeNameInput = $('welcome-name-input');
  const welcomeNameError = $('welcome-name-error');
  const welcomeRoomNote = $('welcome-room-note');
  const welcomeLangBtn = $('welcome-lang-btn');
  const welcomeSkinSwatches = $('welcome-skin-swatches');
  const welcomeClothSwatches = $('welcome-cloth-swatches');

  const hud = $('hud');
  const connectionDot = $('connection-dot');
  const connectionLabel = $('connection-label');
  const onlineCount = $('online-count');
  const onlineLabel = $('online-label');
  const roomMenuBtn = $('room-menu-btn');
  const roomDisplayName = $('room-display-name');
  const roomPopover = $('room-popover');
  const roomIdCode = $('room-id-code');
  const joinPublicBtn = $('join-public-btn');
  const reconnectBtn = $('reconnect-btn');
  const roomErrorDetail = $('room-error-detail');

  const hudCoins = $('hud-coins');
  const hudEnergyFill = $('hud-energy-fill');
  const hudEnergyVal = $('hud-energy-val');
  const hudHungerFill = $('hud-hunger-fill');
  const hudHungerVal = $('hud-hunger-val');

  const activeJobBanner = $('active-job-banner');
  const activeJobTitle = $('active-job-title');
  const activeJobDetail = $('active-job-detail');
  const activeJobTimer = $('active-job-timer');

  const quranMiniBar = $('quran-mini-bar');
  const quranMiniOpen = $('quran-mini-open');
  const quranMiniTitle = $('quran-mini-title');
  const quranMiniToggle = $('quran-mini-toggle');

  const audioToggleBtn = $('audio-toggle-btn');
  const audioIconOn = $('audio-icon-on');
  const audioIconOff = $('audio-icon-off');
  const hudLangBtn = $('hud-lang-btn');

  const minimapCanvas = $('minimap-canvas');
  const districtLabel = $('district-label');
  const fullmapCanvas = $('fullmap-canvas');
  const mapLandmarksEl = $('map-landmarks');

  const toastContainer = $('toast-container');
  const knockBanner = $('knock-banner');
  const knockText = $('knock-text');
  const sleepVeil = $('sleep-veil');

  const dockWrapper = $('dock-wrapper');
  const dockCollapseBtn = $('dock-collapse-btn');
  const interactPromptBtn = $('interact-prompt-btn');
  const interactPromptLabel = $('interact-prompt-label');
  const emotesTray = $('emotes-tray');
  const buildTray = $('build-tray');
  const buildCounter = $('build-counter');
  const buildSwatches = $('build-swatches');
  const dockEmotesBtn = $('dock-emotes-btn');
  const dockBuildBtn = $('dock-build-btn');

  const peerMenu = $('peer-menu');
  const peerMenuSwatch = $('peer-menu-swatch');
  const peerMenuName = $('peer-menu-name');

  const modalBackdrop = $('modal-backdrop');
  const houseModal = $('house-modal');
  const shopModal = $('shop-modal');
  const jobsModal = $('jobs-modal');
  const projectsModal = $('projects-modal');
  const arcadeModal = $('arcade-modal');
  const towerModal = $('tower-modal');
  const transferModal = $('transfer-modal');
  const mosqueModal = $('mosque-modal');
  const mapModal = $('map-modal');
  const customizeModal = $('customize-modal');
  const settingsModal = $('settings-modal');
  const royalAuthModal = $('royal-auth-modal');
  const royalPanelModal = $('royal-panel-modal');

  const hudRoyalBadge = $('hud-royal-badge');
  const peerInvitePalaceBtn = $('peer-invite-palace-btn');
  const royalAuthForm = $('royal-auth-form');
  const royalAuthInput = $('royal-auth-input');
  const royalAuthError = $('royal-auth-error');

  let activeModal = null;
  let activePeerMenuTarget = null;
  let selectedTransferPeerId = '';
  let avatarPreview = null;
  let draftLook = {
    name: prefs.name || '',
    skinColor: prefs.skinColor,
    clothColor: prefs.clothColor,
    hairColor: prefs.hairColor,
  };
  let resetConfirmArmed = false;
  let resetConfirmTimer = null;

  const showToast = (msg, _kind = 'info') => {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-hiding');
      setTimeout(() => el.remove(), 250);
    }, 3200);
  };

  const renderSwatches = (container, colors, selected, onSelect) => {
    container.textContent = '';
    colors.forEach((hex) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch-btn';
      if (hex.toLowerCase() === String(selected).toLowerCase()) {
        b.classList.add('is-selected');
      }
      b.style.backgroundColor = hex;
      b.setAttribute('aria-label', hex);
      b.addEventListener('click', () => {
        container.querySelectorAll('.swatch-btn').forEach((n) => n.classList.remove('is-selected'));
        b.classList.add('is-selected');
        onSelect(hex);
      });
      container.appendChild(b);
    });
  };

  const syncLanguageButtons = () => {
    const lang = getLang();
    welcomeLangBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
    hudLangBtn.textContent = lang === 'ar' ? 'EN' : 'ع';
    document.querySelectorAll('[data-lang-choice]').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-lang-choice') === lang);
    });
  };

  renderSwatches(welcomeSkinSwatches, SKIN_COLORS, draftLook.skinColor, (hex) => {
    draftLook.skinColor = hex;
  });
  renderSwatches(welcomeClothSwatches, CLOTH_COLORS, draftLook.clothColor, (hex) => {
    draftLook.clothColor = hex;
  });
  renderSwatches(buildSwatches, BUILD_COLORS, BUILD_COLORS[0], (hex) => {
    onSelectBuildColor?.(hex);
  });

  if (prefs.name) {
    welcomeNameInput.value = prefs.name;
  }

  welcomeForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const rawName = welcomeNameInput.value.trim();
    if (!rawName) {
      welcomeNameError.classList.remove('hidden');
      welcomeNameInput.focus();
      return;
    }
    welcomeNameError.classList.add('hidden');
    draftLook.name = rawName.slice(0, 20);
    onWelcomeSubmit?.(draftLook);
  });

  welcomeNameInput.addEventListener('input', () => {
    if (welcomeNameInput.value.trim()) {
      welcomeNameError.classList.add('hidden');
    }
  });

  const allModals = [
    houseModal,
    shopModal,
    jobsModal,
    projectsModal,
    arcadeModal,
    towerModal,
    transferModal,
    mosqueModal,
    mapModal,
    customizeModal,
    settingsModal,
    royalAuthModal,
    royalPanelModal,
  ];

  const closeAllModals = () => {
    if (avatarPreview) {
      avatarPreview.dispose();
      avatarPreview = null;
    }
    if (activeModal === arcadeModal) {
      onCloseArcadeModal?.();
    }
    allModals.forEach((m) => m?.classList.add('hidden'));
    modalBackdrop.classList.add('hidden');
    activeModal = null;
  };

  const openModal = (modalEl) => {
    closeAllModals();
    roomPopover.classList.add('hidden');
    roomMenuBtn.setAttribute('aria-expanded', 'false');
    peerMenu.classList.add('hidden');
    activeModal = modalEl;
    modalBackdrop.classList.remove('hidden');
    modalEl.classList.remove('hidden');
  };

  modalBackdrop.addEventListener('click', closeAllModals);
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });
  document.querySelectorAll('[data-close-panel]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-close-panel');
      if (targetId) $(targetId)?.classList.add('hidden');
      if (targetId === 'room-popover') roomMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  roomMenuBtn.addEventListener('click', () => {
    const opening = roomPopover.classList.contains('hidden');
    roomPopover.classList.toggle('hidden', !opening);
    roomMenuBtn.setAttribute('aria-expanded', String(opening));
  });
  $('copy-room-url-btn').addEventListener('click', () => onCopyRoomLink?.());
  $('create-private-btn').addEventListener('click', () => onCreatePrivateRoom?.());
  joinPublicBtn.addEventListener('click', () => onReturnPublicRoom?.());
  reconnectBtn.addEventListener('click', () => onReconnect?.());

  welcomeLangBtn.addEventListener('click', () => onLangToggle?.());
  hudLangBtn.addEventListener('click', () => onLangToggle?.());
  audioToggleBtn.addEventListener('click', () => onToggleAudio?.());

  dockCollapseBtn.addEventListener('click', () => {
    const collapsed = dockWrapper.classList.toggle('is-collapsed');
    dockCollapseBtn.setAttribute('aria-expanded', String(!collapsed));
  });
  $('dock-respawn-btn').addEventListener('click', () => onRespawn?.());
  $('dock-jobs-btn').addEventListener('click', () => {
    openModal(jobsModal);
    onOpenJobsModal?.($('jobs-content'));
  });
  $('dock-projects-btn').addEventListener('click', () => {
    renderProjectsModal();
    openModal(projectsModal);
  });
  $('dock-transfer-btn').addEventListener('click', () => {
    ctx.onOpenTransferModal?.();
  });
  $('dock-house-btn').addEventListener('click', () => ctx.onOpenHouseModal?.());
  $('dock-mosque-btn').addEventListener('click', () => ctx.onOpenMosqueModal?.());
  $('dock-map-btn').addEventListener('click', () => ctx.onOpenMapModal?.());
  $('minimap-btn').addEventListener('click', () => ctx.onOpenMapModal?.());
  quranMiniOpen.addEventListener('click', () => ctx.onOpenMosqueModal?.());
  quranMiniToggle.addEventListener('click', () => onQuranToggle?.());

  dockEmotesBtn.addEventListener('click', () => {
    const open = emotesTray.classList.toggle('hidden');
    dockEmotesBtn.setAttribute('aria-pressed', String(!open));
    if (!open) {
      buildTray.classList.add('hidden');
      dockBuildBtn.setAttribute('aria-pressed', 'false');
      onToggleBuild?.(false);
    }
  });

  dockBuildBtn.addEventListener('click', () => {
    const open = buildTray.classList.toggle('hidden');
    const isActive = !open;
    dockBuildBtn.setAttribute('aria-pressed', String(isActive));
    if (isActive) {
      emotesTray.classList.add('hidden');
      dockEmotesBtn.setAttribute('aria-pressed', 'false');
    }
    onToggleBuild?.(isActive);
  });

  document.querySelectorAll('[data-emote]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onSelectEmote?.(btn.getAttribute('data-emote'));
    });
  });

  document.querySelectorAll('[data-build-tool]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-build-tool]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const nextTool = btn.getAttribute('data-build-tool');
      $('build-color-row').classList.toggle('hidden', nextTool === 'delete');
      onSelectBuildTool?.(nextTool);
    });
  });

  $('build-rotate-btn').addEventListener('click', () => onRotateBuild?.());
  interactPromptBtn.addEventListener('click', () => onInteractTrigger?.());
  $('cancel-job-btn').addEventListener('click', () => onCancelJob?.());

  $('knock-allow-btn').addEventListener('click', () => onAllowKnock?.());
  $('knock-dismiss-btn').addEventListener('click', () => onDismissKnock?.());

  $('peer-wave-btn').addEventListener('click', () => {
    if (activePeerMenuTarget) onPeerWave?.(activePeerMenuTarget);
    peerMenu.classList.add('hidden');
  });
  $('peer-greet-btn').addEventListener('click', () => {
    if (activePeerMenuTarget) onPeerGreet?.(activePeerMenuTarget);
    peerMenu.classList.add('hidden');
  });
  $('peer-pay-btn').addEventListener('click', () => {
    const target = activePeerMenuTarget;
    peerMenu.classList.add('hidden');
    if (target) ctx.onOpenTransferModal?.(target);
  });
  $('peer-invite-house-btn').addEventListener('click', () => {
    if (activePeerMenuTarget) onPeerInviteHouse?.(activePeerMenuTarget);
    peerMenu.classList.add('hidden');
  });
  peerInvitePalaceBtn.addEventListener('click', () => {
    if (activePeerMenuTarget) ctx.onPeerInvitePalace?.(activePeerMenuTarget);
    peerMenu.classList.add('hidden');
  });

  hudRoyalBadge.addEventListener('click', () => ctx.onOpenRoyalPanel?.());

  royalAuthForm.addEventListener('submit', (e) => {
    e.preventDefault();
    ctx.onRoyalAuthSubmit?.(royalAuthInput.value);
  });

  document.querySelectorAll('[data-palace-floor]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-palace-floor'));
      closeAllModals();
      ctx.onPalaceSelectFloor?.(idx);
    });
  });

  $('palace-exit-btn').addEventListener('click', () => {
    closeAllModals();
    ctx.onPalaceExit?.();
  });

  $('royal-style-toggle-btn').addEventListener('click', () => {
    ctx.onToggleRoyalStyle?.();
  });

  // Customize Modal
  const openCustomizeModal = () => {
    draftLook = {
      name: prefs.name || '',
      skinColor: prefs.skinColor,
      clothColor: prefs.clothColor,
      hairColor: prefs.hairColor,
    };
    $('custom-name-input').value = draftLook.name;

    const presetsWrap = $('preset-buttons');
    presetsWrap.textContent = '';
    LOOK_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.textContent = t(p.labelKey);
      btn.addEventListener('click', () => {
        draftLook.skinColor = p.skin;
        draftLook.clothColor = p.cloth;
        draftLook.hairColor = p.hair;
        renderCustomizeSwatches();
        avatarPreview?.updateLook(draftLook);
      });
      presetsWrap.appendChild(btn);
    });

    const renderCustomizeSwatches = () => {
      renderSwatches($('custom-skin-swatches'), SKIN_COLORS, draftLook.skinColor, (hex) => {
        draftLook.skinColor = hex;
        avatarPreview?.updateLook(draftLook);
      });
      renderSwatches($('custom-cloth-swatches'), CLOTH_COLORS, draftLook.clothColor, (hex) => {
        draftLook.clothColor = hex;
        avatarPreview?.updateLook(draftLook);
      });
      renderSwatches($('custom-hair-swatches'), HAIR_COLORS, draftLook.hairColor, (hex) => {
        draftLook.hairColor = hex;
        avatarPreview?.updateLook(draftLook);
      });
    };
    renderCustomizeSwatches();
    openModal(customizeModal);

    avatarPreview = createAvatarPreview($('avatar-preview-canvas'), draftLook);
  };

  $('open-customize-btn').addEventListener('click', openCustomizeModal);
  $('customize-save-btn').addEventListener('click', () => {
    const cleanName = $('custom-name-input').value.trim();
    if (cleanName) draftLook.name = cleanName.slice(0, 20);
    onSaveCustomize?.(draftLook);
    closeAllModals();
  });

  // Settings Modal
  const syncSettingsUI = () => {
    syncLanguageButtons();
    document.querySelectorAll('[data-quality]').forEach((b) => {
      b.classList.toggle('is-active', b.getAttribute('data-quality') === prefs.quality);
    });
    $('setting-shadows').checked = !!prefs.shadows;
    $('setting-sound').checked = !!prefs.sound;
    $('setting-footsteps').checked = !!prefs.footsteps;
    $('setting-volume').value = String(Math.round((prefs.volume ?? 0.6) * 100));
    $('setting-volume-val').textContent = `${$('setting-volume').value}%`;
    $('setting-mouse-sens').value = String(Math.round((prefs.mouseSensitivity ?? 1) * 100));
    $('setting-mouse-sens-val').textContent = `${(prefs.mouseSensitivity ?? 1).toFixed(1)}×`;
    $('setting-cam-sens').value = String(Math.round((prefs.cameraSensitivity ?? 1) * 100));
    $('setting-cam-sens-val').textContent = `${(prefs.cameraSensitivity ?? 1).toFixed(1)}×`;

    audioToggleBtn.setAttribute('aria-pressed', String(!prefs.sound));
    audioIconOn.classList.toggle('hidden', !prefs.sound);
    audioIconOff.classList.toggle('hidden', !!prefs.sound);
  };

  $('open-settings-btn').addEventListener('click', () => {
    syncSettingsUI();
    openModal(settingsModal);
  });
  $('settings-close-btn').addEventListener('click', closeAllModals);

  document.querySelectorAll('[data-lang-choice]').forEach((b) => {
    b.addEventListener('click', () => {
      const targetLang = b.getAttribute('data-lang-choice');
      if (targetLang !== getLang()) onLangToggle?.();
      syncSettingsUI();
    });
  });

  document.querySelectorAll('[data-quality]').forEach((b) => {
    b.addEventListener('click', () => {
      prefs.quality = b.getAttribute('data-quality');
      syncSettingsUI();
      onSettingsChange?.();
    });
  });

  $('setting-shadows').addEventListener('change', (e) => {
    prefs.shadows = e.target.checked;
    onSettingsChange?.();
  });
  $('setting-sound').addEventListener('change', (e) => {
    prefs.sound = e.target.checked;
    syncSettingsUI();
    onSettingsChange?.();
  });
  $('setting-footsteps').addEventListener('change', (e) => {
    prefs.footsteps = e.target.checked;
    onSettingsChange?.();
  });
  $('setting-volume').addEventListener('input', (e) => {
    prefs.volume = Number(e.target.value) / 100;
    $('setting-volume-val').textContent = `${e.target.value}%`;
    onSettingsChange?.();
  });
  $('setting-mouse-sens').addEventListener('input', (e) => {
    prefs.mouseSensitivity = Number(e.target.value) / 100;
    $('setting-mouse-sens-val').textContent = `${prefs.mouseSensitivity.toFixed(1)}×`;
    onSettingsChange?.();
  });
  $('setting-cam-sens').addEventListener('input', (e) => {
    prefs.cameraSensitivity = Number(e.target.value) / 100;
    $('setting-cam-sens-val').textContent = `${prefs.cameraSensitivity.toFixed(1)}×`;
    onSettingsChange?.();
  });

  const resetBtn = $('reset-prefs-btn');
  resetBtn.addEventListener('click', () => {
    if (!resetConfirmArmed) {
      resetConfirmArmed = true;
      resetBtn.textContent = t('resetPrefsConfirm');
      resetConfirmTimer = setTimeout(() => {
        resetConfirmArmed = false;
        resetBtn.textContent = t('resetPrefs');
      }, 3000);
      return;
    }
    clearTimeout(resetConfirmTimer);
    resetConfirmArmed = false;
    resetBtn.textContent = t('resetPrefs');
    closeAllModals();
    onResetPrefs?.();
  });

  // House Modal
  document.querySelectorAll('[data-house-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      onHouseModeChange?.(btn.getAttribute('data-house-mode'));
    });
  });

  $('house-allow-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('house-allow-input');
    const val = inp.value.trim();
    if (!val) return;
    inp.value = '';
    onHouseAddAllowedName?.(val);
  });

  const renderHouseModalContent = (myHouse, remotePlayers) => {
    $('house-plot-num').textContent = `#${myHouse ? myHouse.plotNumber : 1}`;
    $('house-go-btn').onclick = () => {
      if (myHouse) {
        if (myHouse.isApartment) {
          ctx.onEnterApartment?.(myHouse.id);
        } else {
          onTeleportTo?.(myHouse.doorWorld.x, myHouse.doorWorld.z);
        }
        closeAllModals();
      }
    };

    document.querySelectorAll('[data-house-mode]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-house-mode') === lifeState.houseAccessMode);
    });

    const whitelistBox = $('house-whitelist-box');
    whitelistBox.classList.toggle('hidden', lifeState.houseAccessMode !== 'whitelist');

    const peersRow = $('house-online-peers');
    peersRow.textContent = '';
    remotePlayers.slice(0, 12).forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary btn-sm';
      btn.textContent = `+ ${p.name}`;
      btn.addEventListener('click', () => onHouseAddAllowedName?.(p.name, p.peerId));
      peersRow.appendChild(btn);
    });

    const allowedList = $('house-allowed-list');
    allowedList.textContent = '';
    lifeState.allowedNames.forEach((n) => {
      const chip = document.createElement('span');
      chip.className = 'allowed-chip';
      const label = document.createElement('span');
      label.textContent = n;
      const del = document.createElement('button');
      del.type = 'button';
      del.textContent = '×';
      del.addEventListener('click', () => onHouseRemoveAllowedName?.(n));
      chip.append(label, del);
      allowedList.appendChild(chip);
    });

    const furnWrap = $('house-furniture-list');
    furnWrap.textContent = '';
    if (lifeState.ownedFurniture.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'muted-label';
      empty.textContent = t('noFurnitureYet');
      furnWrap.appendChild(empty);
    } else {
      lifeState.ownedFurniture.forEach((fid) => {
        const meta = FURNITURE_CATALOG.find((f) => f.id === fid);
        if (!meta) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'furniture-btn';
        b.classList.toggle('is-active', lifeState.placedFurniture.includes(fid));
        b.textContent = `${meta.icon} ${t(meta.labelKey)}`;
        b.addEventListener('click', () => onHouseToggleFurniture?.(fid));
        furnWrap.appendChild(b);
      });
    }
  };

  // Royal Sky Palace Elevator & Guest Controls Modal
  const renderRoyalPanelModal = ({
    isOwner,
    currentFloorIdx,
    peers = [],
    allowedSet,
    lookActive,
  }) => {
    document.querySelectorAll('[data-palace-floor]').forEach((btn) => {
      btn.classList.toggle(
        'is-current',
        Number(btn.getAttribute('data-palace-floor')) === currentFloorIdx
      );
    });

    const guestsSection = $('royal-guests-section');
    guestsSection.classList.toggle('hidden', !isOwner);
    if (!isOwner) return;

    const styleBtn = $('royal-style-toggle-btn');
    styleBtn.classList.toggle('is-active', !!lookActive);

    const list = $('royal-guests-list');
    list.textContent = '';
    if (!peers || peers.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'muted-label';
      empty.textContent = t('noPeersOnline');
      list.appendChild(empty);
      return;
    }

    peers.forEach((p) => {
      const isAllowed = !!(allowedSet && allowedSet.has(p.peerId));
      const row = document.createElement('div');
      row.className = 'royal-peer-row';

      const left = document.createElement('span');
      left.style.display = 'inline-flex';
      left.style.alignItems = 'center';
      left.style.gap = '8px';
      const sw = document.createElement('span');
      sw.className = 'inline-swatch';
      sw.style.backgroundColor = p.clothColor || '#3d96e3';
      const nm = document.createElement('strong');
      nm.textContent = p.name;
      left.append(sw, nm);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = isAllowed ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
      btn.textContent = t(isAllowed ? 'royalRevokeBtn' : 'royalInviteBtn');
      btn.addEventListener('click', () => {
        ctx.onToggleRoyalGuest?.(p.peerId, !isAllowed);
      });

      row.append(left, btn);
      list.appendChild(row);
    });
  };

  // Business Projects Modal
  const renderProjectsModal = () => {
    const container = $('projects-content');
    if (!container) return;
    container.textContent = '';

    const sub = document.createElement('p');
    sub.className = 'modal-subtitle';
    sub.textContent = t('projectsSub');
    container.appendChild(sub);

    // Pending profits banner
    const banner = document.createElement('div');
    banner.className = 'project-banner-card';
    const bankInfo = document.createElement('div');
    const lbl = document.createElement('div');
    lbl.className = 'muted-label';
    lbl.textContent = t('pendingProfitsLabel');
    const amt = document.createElement('strong');
    amt.className = 'house-plot-val tabular-nums';
    amt.textContent = `${Math.floor(lifeState.projectBank || 0)} ${t('currencyUnit')}`;
    bankInfo.append(lbl, amt);

    const collectBtn = document.createElement('button');
    collectBtn.type = 'button';
    collectBtn.className = 'btn btn-primary btn-sm';
    collectBtn.textContent = t('collectProfitBtn');
    collectBtn.addEventListener('click', () => {
      onCollectProfits?.();
      renderProjectsModal();
    });
    banner.append(bankInfo, collectBtn);
    container.appendChild(banner);

    const grid = document.createElement('div');
    grid.className = 'shop-grid';
    PROJECTS_CATALOG.forEach((biz) => {
      const owned = lifeState.ownedProjects?.includes(biz.id);
      const active = lifeState.activeProjectId === biz.id;
      const card = document.createElement('div');
      card.className = 'shop-card';

      const top = document.createElement('div');
      top.className = 'shop-card-top';
      const title = document.createElement('h3');
      title.className = 'shop-card-title';
      title.textContent = `${biz.icon} ${t(biz.titleKey)}`;
      const price = document.createElement('span');
      price.className = 'shop-card-price';
      price.textContent = active ? t('activeBadge') : owned ? t('ownedBadge') : `${biz.price} ${t('currencyUnit')}`;
      top.append(title, price);

      const desc = document.createElement('p');
      desc.className = 'shop-card-desc';
      desc.textContent = `${t(biz.descKey)} · ${t('incomeRateLabel')} +${biz.ratePerMin} ${t('perMinuteUnit')}`;

      card.append(top, desc);

      if (!owned) {
        const buyBtn = document.createElement('button');
        buyBtn.type = 'button';
        buyBtn.className = 'btn btn-primary btn-sm';
        buyBtn.textContent = t('openProjectBtn');
        buyBtn.addEventListener('click', () => {
          onOpenProject?.(biz.id);
          renderProjectsModal();
        });
        card.appendChild(buyBtn);
      } else {
        const row = document.createElement('div');
        row.className = 'peer-menu-actions';
        const deployBtn = document.createElement('button');
        deployBtn.type = 'button';
        deployBtn.className = 'btn btn-secondary btn-sm';
        deployBtn.textContent = t('deployBoothBtn');
        deployBtn.addEventListener('click', () => {
          onDeployProjectBooth?.(biz.id);
          renderProjectsModal();
        });
        const shiftBtn = document.createElement('button');
        shiftBtn.type = 'button';
        shiftBtn.className = 'btn btn-primary btn-sm';
        shiftBtn.textContent = t('workShiftBtn');
        shiftBtn.addEventListener('click', () => {
          onProjectShift?.(biz.id);
          renderProjectsModal();
        });
        row.append(deployBtn, shiftBtn);
        card.appendChild(row);
      }

      grid.appendChild(card);
    });
    container.appendChild(grid);
  };

  // Friends & Money Transfer Modal (handles 100+ peers with instant search!)
  const transferSearchInput = $('transfer-search');
  const transferAmountInput = $('transfer-amount-input');
  let latestPeersSnapshot = [];

  const renderTransferList = () => {
    const list = $('transfer-peers-list');
    list.textContent = '';
    const balText = lifeState._royal ? '∞' : `${lifeState.wallet} ${t('currencyUnit')}`;
    $('transfer-balance-val').textContent = balText;

    const q = transferSearchInput.value.trim().toLowerCase();
    const filtered = latestPeersSnapshot.filter((p) =>
      !q || String(p.name || '').toLowerCase().includes(q)
    );

    if (filtered.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'muted-label';
      empty.textContent = t('noPeersOnline');
      list.appendChild(empty);
      return;
    }

    filtered.forEach((p) => {
      const row = document.createElement('button');
      row.type = 'button';
      row.className = 'transfer-peer-row';
      if (p.peerId === selectedTransferPeerId) row.classList.add('is-selected');

      const left = document.createElement('span');
      left.style.display = 'inline-flex';
      left.style.alignItems = 'center';
      left.style.gap = '8px';
      const sw = document.createElement('span');
      sw.className = 'inline-swatch';
      sw.style.backgroundColor = p.clothColor || '#3d96e3';
      const nm = document.createElement('strong');
      nm.textContent = p.name;
      left.append(sw, nm);

      const badge = document.createElement('span');
      badge.className = 'muted-label';
      badge.textContent = p.houseId >= 0 ? `#${p.houseId + 1}` : '';

      row.append(left, badge);
      row.addEventListener('click', () => {
        selectedTransferPeerId = p.peerId;
        renderTransferList();
      });
      list.appendChild(row);
    });
  };

  transferSearchInput.addEventListener('input', renderTransferList);
  document.querySelectorAll('[data-quick-pay]').forEach((btn) => {
    btn.addEventListener('click', () => {
      transferAmountInput.value = btn.getAttribute('data-quick-pay') || '25';
    });
  });
  $('transfer-send-btn').addEventListener('click', () => {
    onSendMoney?.(selectedTransferPeerId, transferAmountInput.value);
    renderTransferList();
  });

  // Sky Tower Directory Modal (apartments #25..#120)
  const openTowerModal = (towerSpec, houses, myHouseId, onVisitUnit) => {
    $('tower-heading').textContent = getLang() === 'en' ? towerSpec.nameEn : towerSpec.nameAr;
    $('tower-subtitle').textContent = t('towerSubtitleText');

    const myUnitBtn = $('tower-my-unit-btn');
    const myHouse = houses[myHouseId];
    if (myHouse && myHouse.isApartment) {
      myUnitBtn.classList.remove('hidden');
      myUnitBtn.onclick = () => {
        closeAllModals();
        onVisitUnit(myHouseId);
      };
    } else {
      myUnitBtn.classList.add('hidden');
    }

    const list = $('tower-apartments-list');
    list.textContent = '';
    for (let u = 0; u < towerSpec.count; u++) {
      const unitId = towerSpec.startPlot + u;
      const h = houses[unitId];
      if (!h) continue;
      const row = document.createElement('div');
      row.className = 'transfer-peer-row';

      const info = document.createElement('span');
      const ownerLabel = h.ownerName || t('unitAvailable');
      info.textContent = `#${h.plotNumber} · ${ownerLabel}`;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = unitId === myHouseId ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
      btn.textContent = t('visitAction');
      btn.addEventListener('click', () => {
        closeAllModals();
        onVisitUnit(unitId);
      });

      row.append(info, btn);
      list.appendChild(row);
    }

    openModal(towerModal);
  };

  // Grand Mosque Quran & Dhikr Modal Controls
  const reciterSelect = $('mosque-reciter-select');
  const surahSelect = $('mosque-surah-select');
  const surahChipsWrap = $('mosque-surah-chips');
  const mosquePrevBtn = $('mosque-prev-btn');
  const mosquePlayBtn = $('mosque-play-btn');
  const mosqueNextBtn = $('mosque-next-btn');
  const mosqueSeekInput = $('mosque-seek-input');
  const mosqueTimeCur = $('mosque-time-cur');
  const mosqueTimeDur = $('mosque-time-dur');
  const mosqueEq = $('mosque-eq');
  const mosqueVolInput = $('mosque-vol-input');
  const mosqueVolVal = $('mosque-vol-val');
  const mosqueAutoPlay = $('mosque-auto-play');
  const mosqueDhikrGrid = $('mosque-dhikr-grid');
  const mosqueDhikrTotal = $('mosque-dhikr-total');
  const mosqueTasbihPersonal = $('mosque-tasbih-personal');
  const mosqueAttendeesRow = $('mosque-attendees-row');
  const mosqueAudioStatus = $('mosque-audio-status');

  const formatAudioTime = (sec) => {
    if (!Number.isFinite(sec) || sec <= 0) return '00:00';
    const mins = Math.floor(sec / 60);
    const rem = Math.floor(sec % 60);
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const syncQuranMiniBar = (quranState) => {
    const lang = getLang();
    const reciter = QURAN_RECITERS.find((r) => r.id === quranState.reciterId) || QURAN_RECITERS[0];
    const surah = QURAN_SURAHS[(quranState.surahNum || 1) - 1] || QURAN_SURAHS[0];
    const recName = lang === 'ar' ? reciter.nameAr : reciter.nameEn;
    const surName = lang === 'ar' ? surah.ar : surah.en;
    quranMiniTitle.textContent = `${t('surahWord')} ${surName} · ${recName}`;
    quranMiniToggle.textContent = quranState.playing ? t('pauseQuran') : t('playQuran');
    const showMini = quranState.playing || quranState.statusKey === 'quranLoading';
    quranMiniBar.classList.toggle('hidden', !showMini);
  };

  const syncQuranProgress = (quranState) => {
    mosquePlayBtn.textContent = quranState.playing ? t('pauseQuran') : t('playQuran');
    mosqueAudioStatus.textContent = t(quranState.statusKey || 'quranStopped');
    mosqueEq.classList.toggle('is-active', !!quranState.playing);
    const dur = quranState.duration || 0;
    const cur = quranState.currentTime || 0;
    mosqueTimeCur.textContent = formatAudioTime(cur);
    mosqueTimeDur.textContent = formatAudioTime(dur);
    if (dur > 0) {
      mosqueSeekInput.value = String(Math.round((cur / dur) * 1000));
    } else {
      mosqueSeekInput.value = '0';
    }
    syncQuranMiniBar(quranState);
  };

  const QUICK_SURAHS = [1, 2, 18, 36, 55, 67, 112, 114];

  const populateMosqueUI = (quranState, dhikrTotal, attendeesCount) => {
    const lang = getLang();

    reciterSelect.textContent = '';
    QURAN_RECITERS.forEach((r) => {
      const opt = document.createElement('option');
      opt.value = r.id;
      opt.textContent = lang === 'ar' ? r.nameAr : r.nameEn;
      if (r.id === quranState.reciterId) opt.selected = true;
      reciterSelect.appendChild(opt);
    });

    surahSelect.textContent = '';
    QURAN_SURAHS.forEach((s) => {
      const opt = document.createElement('option');
      opt.value = String(s.num);
      opt.textContent = `${s.num}. ${lang === 'ar' ? s.ar : s.en}`;
      if (s.num === quranState.surahNum) opt.selected = true;
      surahSelect.appendChild(opt);
    });

    surahChipsWrap.textContent = '';
    QUICK_SURAHS.forEach((sNum) => {
      const s = QURAN_SURAHS[sNum - 1];
      if (!s) return;
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `btn btn-sm ${sNum === quranState.surahNum ? 'btn-primary' : 'btn-secondary'}`;
      chip.textContent = lang === 'ar' ? s.ar : s.en;
      chip.addEventListener('click', () => {
        onQuranSurahChange?.(sNum, true);
      });
      surahChipsWrap.appendChild(chip);
    });

    mosqueVolInput.value = String(Math.round((quranState.volume ?? 0.75) * 100));
    mosqueVolVal.textContent = `${mosqueVolInput.value}%`;
    mosqueAutoPlay.checked = !!quranState.autoPlay;
    syncQuranProgress(quranState);

    mosqueDhikrTotal.textContent = String(dhikrTotal);
    mosqueTasbihPersonal.textContent = String(lifeState.tasbihCount || 0);
    mosqueAttendeesRow.textContent = t('mosqueAttendeesCount', { count: attendeesCount });

    mosqueDhikrGrid.textContent = '';
    DHIKR_PHRASES.forEach((d) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dhikr-btn';
      btn.textContent = t(d.key);
      btn.addEventListener('click', () => {
        onDhikrClick?.(d.key);
      });
      mosqueDhikrGrid.appendChild(btn);
    });
  };

  reciterSelect.addEventListener('change', (e) => {
    onQuranReciterChange?.(e.target.value);
  });
  surahSelect.addEventListener('change', (e) => {
    onQuranSurahChange?.(Number(e.target.value), false);
  });
  mosquePrevBtn.addEventListener('click', () => onQuranPrevNext?.(-1));
  mosqueNextBtn.addEventListener('click', () => onQuranPrevNext?.(1));
  mosquePlayBtn.addEventListener('click', () => onQuranToggle?.());
  mosqueSeekInput.addEventListener('change', (e) => {
    onQuranSeek?.(Number(e.target.value) / 1000);
  });
  mosqueVolInput.addEventListener('input', (e) => {
    const val = Number(e.target.value) / 100;
    mosqueVolVal.textContent = `${e.target.value}%`;
    onQuranVolumeChange?.(val);
  });
  mosqueAutoPlay.addEventListener('change', (e) => {
    onQuranAutoPlayChange?.(e.target.checked);
  });

  // Shop Modal (Restaurant, Café, Furniture Store)
  const openShopModal = (kind) => {
    const heading = $('shop-heading');
    const sub = $('shop-subtitle');
    const grid = $('shop-items-grid');
    const formatBal = () => (lifeState._royal ? '∞' : `${lifeState.wallet} ${t('currencyUnit')}`);
    $('shop-balance-val').textContent = formatBal();
    grid.textContent = '';

    if (kind === 'restaurant' || kind === 'cafe') {
      heading.textContent = t(kind === 'restaurant' ? 'restaurantTitle' : 'cafeTitle');
      sub.textContent = t(kind === 'restaurant' ? 'restaurantSub' : 'cafeSub');
      const menu = kind === 'restaurant' ? RESTAURANT_MENU : CAFE_MENU;
      menu.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'shop-card';
        const top = document.createElement('div');
        top.className = 'shop-card-top';
        const title = document.createElement('h3');
        title.className = 'shop-card-title';
        title.textContent = `${item.icon} ${t(item.id)}`;
        const price = document.createElement('span');
        price.className = 'shop-card-price';
        price.textContent = `${item.price} ${t('currencyUnit')}`;
        top.append(title, price);

        const desc = document.createElement('p');
        desc.className = 'shop-card-desc';
        desc.textContent = `+${item.hunger}% ${t('hungerShort')} · +${item.energy}% ${t('energyShort')}`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn btn-primary btn-sm';
        btn.textContent = t('buyAction');
        btn.addEventListener('click', () => {
          onBuyFood?.(item.id);
          $('shop-balance-val').textContent = formatBal();
        });
        card.append(top, desc, btn);
        grid.appendChild(card);
      });
    } else {
      heading.textContent = t('furnitureShopTitle');
      sub.textContent = t('furnitureShopSub');
      FURNITURE_CATALOG.forEach((item) => {
        const owned = lifeState.ownedFurniture.includes(item.id);
        const card = document.createElement('div');
        card.className = 'shop-card';
        const top = document.createElement('div');
        top.className = 'shop-card-top';
        const title = document.createElement('h3');
        title.className = 'shop-card-title';
        title.textContent = `${item.icon} ${t(item.labelKey)}`;
        const price = document.createElement('span');
        price.className = 'shop-card-price';
        price.textContent = owned ? t('ownedLabel') : `${item.price} ${t('currencyUnit')}`;
        top.append(title, price);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = owned ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm';
        btn.textContent = owned ? t('ownedLabel') : t('buyAction');
        btn.disabled = owned;
        btn.addEventListener('click', () => {
          onBuyFurniture?.(item.id);
          openShopModal('shop');
        });
        card.append(top, btn);
        grid.appendChild(card);
      });
    }

    openModal(shopModal);
  };

  // Map Rendering (Expanded Sky City + Grand 92m Mosque + Funland + 24 Villas + 3 Sky Towers)
  const drawCityMapCanvas = (canvas, { localPos, houses, remotePlayers, job }) => {
    if (!canvas) return;
    const c = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const toX = (wx) => ((wx + 155) / 362) * w;
    const toY = (wz) => ((wz + 165) / 322) * h;

    c.fillStyle = '#0f233a';
    c.fillRect(0, 0, w, h);

    // Main Island
    c.fillStyle = '#479455';
    c.beginPath();
    c.ellipse(toX(0), toY(0), (134 / 362) * w, (134 / 322) * h, 0, 0, Math.PI * 2);
    c.fill();

    // Funland Peninsula
    c.fillStyle = '#e0b775';
    c.beginPath();
    c.arc(toX(FUNLAND_CENTER.x), toY(FUNLAND_CENTER.z), (30 / 362) * w, 0, Math.PI * 2);
    c.fill();

    // Grand Al-Noor Mosque Island (92m diameter)
    c.fillStyle = '#ebe2cf';
    c.beginPath();
    c.arc(toX(MOSQUE_CENTER.x), toY(MOSQUE_CENTER.z), (MOSQUE_CENTER.radius / 362) * w, 0, Math.PI * 2);
    c.fill();
    // Grand Mosque Sanctuary footprint + dome marker
    c.fillStyle = '#15734e';
    c.fillRect(toX(MOSQUE_CENTER.x + 5 - 14), toY(MOSQUE_CENTER.z - 10 - 12), (28 / 362) * w, (24 / 322) * h);
    c.fillStyle = '#f5c44c';
    c.beginPath();
    c.arc(toX(MOSQUE_CENTER.x + 5), toY(MOSQUE_CENTER.z - 11), (6 / 362) * w, 0, Math.PI * 2);
    c.fill();
    // Dhikr Circle on Map
    c.fillStyle = '#1d8a60';
    c.beginPath();
    c.arc(toX(MOSQUE_CENTER.x - 20.5), toY(MOSQUE_CENTER.z + 10.5), (7.5 / 362) * w, 0, Math.PI * 2);
    c.fill();

    // Grand Skybridge
    c.strokeStyle = '#9b643b';
    c.lineWidth = Math.max(2.5, w * 0.016);
    c.beginPath();
    c.moveTo(toX(88), toY(-62));
    c.lineTo(toX(114), toY(-81));
    c.stroke();

    // Pond
    c.fillStyle = '#2ec4b6';
    c.beginPath();
    c.arc(toX(36), toY(-46), (13.5 / 362) * w, 0, Math.PI * 2);
    c.fill();

    // Plaza
    c.fillStyle = '#d7cab4';
    c.beginPath();
    c.arc(toX(0), toY(0), (19 / 362) * w, 0, Math.PI * 2);
    c.fill();

    // Grand Royal Sky Palace at center
    c.fillStyle = '#8d152f';
    c.strokeStyle = '#f5c44c';
    c.lineWidth = Math.max(1.5, w * 0.012);
    const pw = (16 / 362) * w;
    const pd = (13 / 322) * h;
    c.fillRect(toX(PALACE_CENTER.x) - pw * 0.5, toY(PALACE_CENTER.z) - pd * 0.5, pw, pd);
    c.strokeRect(toX(PALACE_CENTER.x) - pw * 0.5, toY(PALACE_CENTER.z) - pd * 0.5, pw, pd);

    // Commercial Buildings
    COMMERCIAL_SPECS.forEach((sp) => {
      c.fillStyle = `#${sp.awning.toString(16).padStart(6, '0')}`;
      const s = Math.max(4, w * 0.028);
      c.fillRect(toX(sp.x) - s * 0.5, toY(sp.z) - s * 0.5, s, s);
    });

    // 3 Sky Towers
    SKY_TOWERS.forEach((tw) => {
      c.fillStyle = '#6ec1ff';
      const s = Math.max(5, w * 0.036);
      c.fillRect(toX(tw.x) - s * 0.5, toY(tw.z) - s * 0.5, s, s);
    });

    // 24 Villas
    for (let i = 0; i < 24 && i < houses.length; i++) {
      const hs = houses[i];
      const isMine = hs.ownerPeerId === ctx.getSelfId?.();
      c.fillStyle = isMine ? '#f2b44b' : hs.ownerPeerId ? '#7cc6fe' : '#8ea0b5';
      const s = isMine ? Math.max(4.5, w * 0.03) : Math.max(3, w * 0.02);
      c.fillRect(toX(hs.x) - s * 0.5, toY(hs.z) - s * 0.5, s, s);
    }

    // Active Job Target
    if (job && (job.type === 'courier' || job.type === 'crystal' || job.type === 'promoter')) {
      const tx = job.type === 'crystal' ? 10 : job.targetX;
      const tz = job.type === 'crystal' ? -50 : job.targetZ;
      c.strokeStyle = '#ffd166';
      c.lineWidth = 2.5;
      c.beginPath();
      c.arc(toX(tx), toY(tz), Math.max(6, w * 0.042), 0, Math.PI * 2);
      c.stroke();
    }

    // Remote Players (supports 100+ dots fast!)
    c.fillStyle = '#64dfdf';
    const rDot = Math.max(2, w * 0.015);
    for (let i = 0; i < remotePlayers.length; i++) {
      const rp = remotePlayers[i];
      c.beginPath();
      c.arc(toX(rp.root.position.x), toY(rp.root.position.z), rDot, 0, Math.PI * 2);
      c.fill();
    }

    // Local Player
    c.fillStyle = '#ffffff';
    c.strokeStyle = '#f2b44b';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(toX(localPos.x), toY(localPos.z), Math.max(3.5, w * 0.022), 0, Math.PI * 2);
    c.fill();
    c.stroke();
  };

  const renderLandmarksList = (myHouse) => {
    mapLandmarksEl.textContent = '';
    const landmarks = [
      myHouse
        ? {
            label: t('landmarkMyHouse', { plot: myHouse.plotNumber }),
            onClick: () => {
              if (myHouse.isApartment) ctx.onEnterApartment?.(myHouse.id);
              else onTeleportTo?.(myHouse.doorWorld.x, myHouse.doorWorld.z);
            },
          }
        : null,
      { label: t('landmarkPlaza'), x: 0, z: 18 },
      { label: t('landmarkPalace'), x: PALACE_CENTER.x, z: PALACE_CENTER.z + 9.5 },
      { label: t('landmarkShrine'), x: MOSQUE_CENTER.x - 14, z: MOSQUE_CENTER.z + 20 },
      { label: t('landmarkFunland'), x: FUNLAND_CENTER.x - 6, z: FUNLAND_CENTER.z - 6 },
      { label: t('landmarkMarket'), x: 28, z: -4 },
      { label: t('landmarkTowerA'), x: SKY_TOWERS[0].x + 6, z: SKY_TOWERS[0].z - 6 },
      { label: t('landmarkTowerB'), x: SKY_TOWERS[1].x, z: SKY_TOWERS[1].z - 8 },
      { label: t('landmarkTowerC'), x: SKY_TOWERS[2].x - 6, z: SKY_TOWERS[2].z + 6 },
      { label: t('landmarkRestaurant'), x: -18, z: -15 },
      { label: t('landmarkCafe'), x: 18, z: -15 },
      { label: t('landmarkShop'), x: -18, z: 15 },
      { label: t('landmarkPost'), x: 18, z: 15 },
      { label: t('landmarkCrystals'), x: 10, z: -44 },
    ].filter(Boolean);

    landmarks.forEach((lm) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-secondary btn-sm btn-block';
      btn.textContent = lm.label;
      btn.addEventListener('click', () => {
        if (lm.onClick) lm.onClick();
        else onTeleportTo?.(lm.x, lm.z);
        closeAllModals();
      });
      mapLandmarksEl.appendChild(btn);
    });
  };

  syncLanguageButtons();

  return {
    showWelcome(roomState) {
      welcomeScreen.classList.remove('hidden');
      hud.classList.add('hidden');
      if (roomState.invalidParam) {
        welcomeRoomNote.textContent = t('welcomeInvalidRoom');
        welcomeRoomNote.classList.remove('hidden');
      } else if (roomState.isPrivate) {
        welcomeRoomNote.textContent = t('welcomePrivateJoin', { room: roomState.roomId });
        welcomeRoomNote.classList.remove('hidden');
      } else {
        welcomeRoomNote.classList.add('hidden');
      }
    },
    enterWorldUI() {
      welcomeScreen.classList.add('hidden');
      hud.classList.remove('hidden');
    },
    updateLifeStats() {
      hudCoins.textContent = lifeState._royal ? '∞' : String(lifeState.wallet);
      const e = Math.round(lifeState.energy);
      const h = Math.round(lifeState.hunger);
      hudEnergyFill.style.width = `${e}%`;
      hudEnergyFill.classList.toggle('is-low', e < 25);
      hudEnergyVal.textContent = `${e}%`;
      hudHungerFill.style.width = `${h}%`;
      hudHungerFill.classList.toggle('is-low', h < 25);
      hudHungerVal.textContent = `${h}%`;
      if (activeModal === transferModal) {
        $('transfer-balance-val').textContent = lifeState._royal
          ? '∞'
          : `${lifeState.wallet} ${t('currencyUnit')}`;
      }
    },
    updateNetworkStatus({ status, detail, peerCount, roomId }) {
      connectionDot.className = 'status-dot';
      if (status === 'connected') connectionDot.classList.add('is-connected');
      else if (status === 'waiting') connectionDot.classList.add('is-waiting');
      else if (status === 'connecting') connectionDot.classList.add('is-connecting');
      else if (status === 'offline') connectionDot.classList.add('is-disconnected');
      else connectionDot.classList.add('is-error');

      const labelMap = {
        connected: 'statusConnected',
        waiting: 'statusWaiting',
        connecting: 'statusConnecting',
        offline: 'statusDisconnected',
        error: 'statusError',
      };
      connectionLabel.textContent = t(labelMap[status] || 'statusConnecting');
      onlineCount.textContent = String(peerCount);
      onlineLabel.textContent = formatPlayerCountLabel(peerCount);

      const isPublic = roomId === 'global-3d-island-v1';
      roomDisplayName.textContent = isPublic ? t('publicWorldName') : t('privateIslandName');
      roomIdCode.textContent = roomId;
      joinPublicBtn.classList.toggle('hidden', isPublic);
      reconnectBtn.classList.toggle('hidden', status === 'connected' || status === 'waiting');

      if (detail) {
        roomErrorDetail.textContent = t(detail);
        roomErrorDetail.classList.remove('hidden');
      } else {
        roomErrorDetail.classList.add('hidden');
      }
    },
    updateBuildCounter(count, max) {
      buildCounter.textContent = `${count}/${max}`;
    },
    setInteractPrompt(text) {
      if (!text) {
        interactPromptBtn.classList.add('hidden');
      } else {
        interactPromptLabel.textContent = text;
        interactPromptBtn.classList.remove('hidden');
      }
    },
    updateJobBanner(info) {
      if (!info) {
        activeJobBanner.classList.add('hidden');
      } else {
        activeJobTitle.textContent = info.title;
        activeJobDetail.textContent = info.detail;
        activeJobTimer.textContent = info.timer;
        activeJobBanner.classList.remove('hidden');
      }
    },
    showKnockBanner(visitorName) {
      knockText.textContent = t('knockIncoming', { name: visitorName });
      knockBanner.classList.remove('hidden');
    },
    hideKnockBanner() {
      knockBanner.classList.add('hidden');
    },
    setSleepVeil(visible) {
      sleepVeil.classList.toggle('hidden', !visible);
    },
    openPeerMenu(peer, screenX, screenY, canInvitePalace = false) {
      activePeerMenuTarget = peer.peerId;
      peerMenuSwatch.style.backgroundColor = peer.clothColor;
      peerMenuName.textContent = peer.name;
      peerInvitePalaceBtn.classList.toggle('hidden', !canInvitePalace);
      peerMenu.style.left = `${Math.min(window.innerWidth - 230, Math.max(12, screenX))}px`;
      peerMenu.style.top = `${Math.min(window.innerHeight - 200, Math.max(12, screenY))}px`;
      peerMenu.classList.remove('hidden');
    },
    setRoyalHudVisible(flag) {
      hudRoyalBadge.classList.toggle('hidden', !flag);
    },
    openRoyalAuthModal() {
      royalAuthInput.value = '';
      royalAuthError.textContent = '';
      royalAuthError.classList.add('hidden');
      openModal(royalAuthModal);
      setTimeout(() => royalAuthInput.focus(), 40);
    },
    setRoyalAuthError(msgKey) {
      if (!msgKey) {
        royalAuthError.classList.add('hidden');
        royalAuthError.textContent = '';
      } else {
        royalAuthError.textContent = t(msgKey);
        royalAuthError.classList.remove('hidden');
      }
    },
    openRoyalPanelModal(opts) {
      renderRoyalPanelModal(opts);
      openModal(royalPanelModal);
    },
    refreshRoyalPanelIfOpen(opts) {
      if (activeModal === royalPanelModal) {
        renderRoyalPanelModal(opts);
      }
    },
    openHouseModal(myHouse, remotePlayers) {
      renderHouseModalContent(myHouse, remotePlayers);
      openModal(houseModal);
    },
    refreshHouseModalIfOpen(myHouse, remotePlayers) {
      if (activeModal === houseModal) {
        renderHouseModalContent(myHouse, remotePlayers);
      }
    },
    openShopModal,
    openJobsModal() {
      openModal(jobsModal);
    },
    openProjectsModal() {
      renderProjectsModal();
      openModal(projectsModal);
    },
    refreshProjectsModalIfOpen() {
      if (activeModal === projectsModal) renderProjectsModal();
    },
    openArcadeModal() {
      openModal(arcadeModal);
      onOpenArcadeModal?.($('arcade-content'));
    },
    openTowerModal,
    openTransferModal(peers, preselectPeerId = '') {
      latestPeersSnapshot = peers || [];
      if (preselectPeerId) selectedTransferPeerId = preselectPeerId;
      else if (selectedTransferPeerId && !latestPeersSnapshot.some((p) => p.peerId === selectedTransferPeerId)) {
        selectedTransferPeerId = '';
      }
      renderTransferList();
      openModal(transferModal);
    },
    refreshTransferModalIfOpen(peers) {
      if (activeModal === transferModal) {
        latestPeersSnapshot = peers || [];
        renderTransferList();
      }
    },
    openMosqueModal(quranState, dhikrTotal, attendeesCount) {
      populateMosqueUI(quranState, dhikrTotal, attendeesCount);
      openModal(mosqueModal);
    },
    refreshMosqueModalIfOpen(quranState, dhikrTotal, attendeesCount) {
      syncQuranMiniBar(quranState);
      if (activeModal === mosqueModal) {
        populateMosqueUI(quranState, dhikrTotal, attendeesCount);
      }
    },
    syncQuranProgress,
    openMapModal(mapState, myHouse) {
      renderLandmarksList(myHouse);
      drawCityMapCanvas(fullmapCanvas, mapState);
      openModal(mapModal);
    },
    updateMinimap(mapState) {
      drawCityMapCanvas(minimapCanvas, mapState);
      if (activeModal === mapModal) {
        drawCityMapCanvas(fullmapCanvas, mapState);
      }
      const dId = getDistrictIdAt(mapState.localPos.x, mapState.localPos.z);
      const dMap = {
        plaza: 'districtPlaza',
        residential: 'districtResidential',
        nature: 'districtNature',
        shrine: 'districtShrine',
        funland: 'districtFunland',
      };
      districtLabel.textContent = t(dMap[dId] || 'districtPlaza');
    },
    toggleDock() {
      const collapsed = dockWrapper.classList.toggle('is-collapsed');
      dockCollapseBtn.setAttribute('aria-expanded', String(!collapsed));
    },
    toggleBuildMode() {
      dockBuildBtn.click();
    },
    closeAllModals,
    hasOpenModal: () => !!activeModal,
    showToast,
    syncLanguageButtons,
    syncSettingsUI,
  };
}
