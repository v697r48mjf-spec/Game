export const PUBLIC_ROOM_ID = 'global-3d-island-v1';
const APP_ID = 'skybound-city-p2p-v1';
const ROOM_PATTERN = /^[a-zA-Z0-9_-]{3,40}$/;

const SAFE_STATES = new Set(['idle', 'walk', 'run', 'jump', 'land', 'sit']);
const SAFE_EMOTES = new Set(['', 'wave', 'dance', 'sit', 'cheer', 'laugh', 'greet']);
const SAFE_ACCESS = new Set(['open', 'whitelist', 'locked']);
const SAFE_FURNITURE = new Set(['sofa', 'lamp', 'plant', 'rug', 'table', 'painting']);

export function isValidRoomId(roomId) {
  return typeof roomId === 'string' && ROOM_PATTERN.test(roomId);
}

export function generatePrivateRoomId() {
  const bytes = new Uint8Array(6);
  crypto.getRandomValues(bytes);
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `sky-${hex}`;
}

export function resolveRoomFromUrl() {
  if (typeof window === 'undefined') {
    return { roomId: PUBLIC_ROOM_ID, isPrivate: false, invalidParam: false };
  }
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('room');
  if (!raw) {
    return { roomId: PUBLIC_ROOM_ID, isPrivate: false, invalidParam: false };
  }
  const trimmed = raw.trim();
  if (!isValidRoomId(trimmed)) {
    return { roomId: PUBLIC_ROOM_ID, isPrivate: false, invalidParam: true };
  }
  return {
    roomId: trimmed,
    isPrivate: trimmed !== PUBLIC_ROOM_ID,
    invalidParam: false,
  };
}

export function writeRoomToUrl(roomId, replace = false) {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (!roomId || roomId === PUBLIC_ROOM_ID) {
    url.searchParams.delete('room');
  } else {
    url.searchParams.set('room', roomId);
  }
  if (replace) {
    window.history.replaceState({}, '', url.toString());
  } else {
    window.history.pushState({}, '', url.toString());
  }
}

export function sanitizeHexColor(val, fallback = '#2f80ed') {
  if (typeof val !== 'string') return fallback;
  const clean = val.trim();
  return /^#[0-9a-fA-F]{6}$/.test(clean) ? clean : fallback;
}

export function sanitizeName(raw, fallback = 'Sky Traveler') {
  if (typeof raw !== 'string') return fallback;
  const cleaned = raw.replace(/[\u0000-\u001f\u007f<>]/g, '').trim().slice(0, 20);
  return cleaned || fallback;
}

export function sanitizeChatMessage(raw) {
  if (!raw || typeof raw !== 'object') return null;
  if (typeof raw.text !== 'string') return null;
  const text = raw.text.replace(/[\u0000-\u001f\u007f]/g, '').trim().slice(0, 160);
  if (!text) return null;
  return {
    text,
    name: sanitizeName(raw.name, 'Player'),
    ts: Number.isFinite(raw.ts) ? raw.ts : Date.now(),
  };
}

export function sanitizePlayerState(raw, fallbackName = 'Player') {
  if (!raw || typeof raw !== 'object') return null;
  const clamp = (n, min, max, def) => (Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : def);
  const state = SAFE_STATES.has(raw.state) ? raw.state : 'idle';
  const emote = SAFE_EMOTES.has(raw.emote) ? raw.emote : '';
  return {
    x: clamp(raw.x, -260, 260, 0),
    y: clamp(raw.y, -40, 140, 3.2),
    z: clamp(raw.z, -260, 260, 10),
    yaw: clamp(raw.yaw, -Math.PI * 4, Math.PI * 4, 0),
    state,
    emote,
    name: sanitizeName(raw.name, fallbackName),
    skinColor: sanitizeHexColor(raw.skinColor, '#f4c7a1'),
    clothColor: sanitizeHexColor(raw.clothColor, '#2f80ed'),
    hairColor: sanitizeHexColor(raw.hairColor, '#2c221e'),
    houseId: Number.isInteger(raw.houseId) && raw.houseId >= 0 && raw.houseId < 120 ? raw.houseId : -1,
    holdingParcel: !!raw.holdingParcel,
    isRoyal: !!raw.isRoyal,
  };
}

export function sanitizeBuildObject(raw, senderId) {
  if (!raw || typeof raw !== 'object') return null;
  const op = raw.op === 'del' ? 'del' : 'add';
  const id = typeof raw.id === 'string' ? raw.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 36) : '';
  if (!id) return null;
  if (op === 'del') return { op: 'del', id, owner: senderId };

  const type = raw.type === 'torch' || raw.type === 'beacon' ? raw.type : 'cube';
  const clamp = (n, min, max, def) => (Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : def);
  return {
    op: 'add',
    id,
    owner: senderId,
    type,
    x: clamp(raw.x, -250, 250, 0),
    y: clamp(raw.y, -15, 90, 3.2),
    z: clamp(raw.z, -250, 250, 0),
    rotY: clamp(raw.rotY, -Math.PI * 2, Math.PI * 2, 0),
    color: sanitizeHexColor(raw.color, '#4ea8de'),
  };
}

export function sanitizeMoneyTransfer(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const targetId = typeof raw.targetId === 'string' ? raw.targetId.slice(0, 48) : '';
  const amount = Math.floor(Number(raw.amount));
  if (!targetId || !Number.isFinite(amount) || amount < 1 || amount > 10000) return null;
  return {
    type: 'pay',
    targetId,
    amount,
    senderName: sanitizeName(raw.senderName, 'Friend'),
  };
}

export function sanitizeBusinessSync(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const boothId = Number.isInteger(raw.boothId) ? raw.boothId : -1;
  if (boothId < 0 || boothId >= 6) return null;
  return {
    type: 'biz',
    boothId,
    bizId: sanitizeName(raw.bizId, 'bizJuice'),
    bizTitle: sanitizeName(raw.bizTitle, 'Shop'),
    ownerName: sanitizeName(raw.ownerName, 'Owner'),
    color: sanitizeHexColor(raw.color, '#f2b44b'),
  };
}

export function sanitizeHouseSync(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const houseId = Number.isInteger(raw.houseId) ? raw.houseId : -1;
  if (houseId < 0 || houseId >= 120) return null;

  if (raw.type === 'knock') {
    return {
      type: 'knock',
      houseId,
      visitorName: sanitizeName(raw.visitorName, 'Visitor'),
    };
  }
  if (raw.type === 'allow') {
    const visitorPeerId =
      typeof raw.visitorPeerId === 'string' ? raw.visitorPeerId.slice(0, 48) : '';
    return {
      type: 'allow',
      houseId,
      visitorPeerId,
      visitorName: sanitizeName(raw.visitorName, 'Visitor'),
    };
  }
  const accessMode = SAFE_ACCESS.has(raw.accessMode) ? raw.accessMode : 'open';
  const allowedNames = Array.isArray(raw.allowedNames)
    ? raw.allowedNames.slice(0, 20).map((n) => sanitizeName(n, '')).filter(Boolean)
    : [];
  const allowedPeerIds = Array.isArray(raw.allowedPeerIds)
    ? raw.allowedPeerIds.slice(0, 20).filter((id) => typeof id === 'string' && id.length <= 48)
    : [];
  const placedFurniture = Array.isArray(raw.placedFurniture)
    ? raw.placedFurniture.filter((f) => SAFE_FURNITURE.has(f))
    : [];

  return {
    type: 'state',
    houseId,
    ownerName: sanitizeName(raw.ownerName, 'Owner'),
    accessMode,
    allowedNames,
    allowedPeerIds,
    placedFurniture,
  };
}

function createLimiter(minMs) {
  const lastByPeer = new Map();
  return (peerId) => {
    const now = performance.now();
    const prev = lastByPeer.get(peerId) || 0;
    if (now - prev < minMs) return false;
    lastByPeer.set(peerId, now);
    return true;
  };
}

export function createNetworkManager(handlers) {
  let room = null;
  let trysteroMod = null;
  let currentRoomId = PUBLIC_ROOM_ID;
  let selfId = 'local-self';
  let status = 'connecting';
  let relayTimer = null;
  let destroyed = false;

  const peers = new Set();
  const chatLimit = createLimiter(550);
  const knockLimit = createLimiter(1800);
  const emoteLimit = createLimiter(400);
  const payLimit = createLimiter(500);
  const dhikrLimit = createLimiter(280);

  let sendStateAct = null;
  let sendChatAct = null;
  let sendBuildAct = null;
  let sendWorldAct = null;
  let sendEmoteAct = null;
  let sendHouseAct = null;

  const emitStatus = (nextStatus, detail = '') => {
    status = nextStatus;
    handlers.onStatus?.({
      status,
      detail,
      peerCount: peers.size + 1,
      roomId: currentRoomId,
      selfId,
    });
  };

  const leave = () => {
    if (relayTimer) {
      clearInterval(relayTimer);
      relayTimer = null;
    }
    if (room) {
      try {
        room.leave();
      } catch {
        // ignore
      }
      room = null;
    }
    peers.clear();
    sendStateAct = null;
    sendChatAct = null;
    sendBuildAct = null;
    sendWorldAct = null;
    sendEmoteAct = null;
    sendHouseAct = null;
  };

  const connect = async (roomId) => {
    leave();
    currentRoomId = isValidRoomId(roomId) ? roomId : PUBLIC_ROOM_ID;
    emitStatus('connecting');

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      emitStatus('offline', 'netErrOffline');
      return;
    }

    try {
      if (!trysteroMod) {
        trysteroMod = await import('trystero/torrent');
      }
      if (destroyed) return;
      selfId = trysteroMod.selfId || selfId;
      room = trysteroMod.joinRoom(
        { appId: APP_ID },
        currentRoomId,
        () => emitStatus('error', 'netErrRelays')
      );
    } catch {
      emitStatus('error', 'netErrLoad');
      return;
    }

    const [sState, rState] = room.makeAction('pState');
    const [sChat, rChat] = room.makeAction('pChat');
    const [sBuild, rBuild] = room.makeAction('bObj');
    const [sWorld, rWorld] = room.makeAction('wEvt');
    const [sEmote, rEmote] = room.makeAction('pEmote');
    const [sHouse, rHouse] = room.makeAction('hSync');

    sendStateAct = sState;
    sendChatAct = sChat;
    sendBuildAct = sBuild;
    sendWorldAct = sWorld;
    sendEmoteAct = sEmote;
    sendHouseAct = sHouse;

    room.onPeerJoin((peerId) => {
      peers.add(peerId);
      emitStatus('connected');
      handlers.onPeerJoin?.(peerId);
    });

    room.onPeerLeave((peerId) => {
      peers.delete(peerId);
      emitStatus(peers.size > 0 ? 'connected' : 'waiting');
      handlers.onPeerLeave?.(peerId);
    });

    rState((data, peerId) => {
      const clean = sanitizePlayerState(data);
      if (clean) handlers.onPeerState?.(peerId, clean);
    });

    rChat((data, peerId) => {
      if (!chatLimit(peerId)) return;
      const clean = sanitizeChatMessage(data);
      if (clean) handlers.onPeerChat?.(peerId, clean);
    });

    rBuild((data, peerId) => {
      const clean = sanitizeBuildObject(data, peerId);
      if (clean) handlers.onPeerBuild?.(peerId, clean);
    });

    rWorld((data, peerId) => {
      if (!data || typeof data !== 'object') return;
      if (data.type === 'pay') {
        if (!payLimit(peerId)) return;
        const cleanPay = sanitizeMoneyTransfer(data);
        if (cleanPay) handlers.onWorldEvent?.(peerId, cleanPay);
        return;
      }
      if (data.type === 'biz') {
        const cleanBiz = sanitizeBusinessSync(data);
        if (cleanBiz) handlers.onWorldEvent?.(peerId, cleanBiz);
        return;
      }
      if (data.type === 'dhikr') {
        if (!dhikrLimit(peerId)) return;
        const phraseKey = sanitizeName(data.phraseKey, 'dhikrSubhan');
        handlers.onWorldEvent?.(peerId, { type: 'dhikr', phraseKey });
        return;
      }
      if (data.type === 'royalAllow') {
        const targetId = typeof data.targetId === 'string' ? data.targetId.slice(0, 48) : '';
        if (targetId) {
          handlers.onWorldEvent?.(peerId, { type: 'royalAllow', targetId, allow: !!data.allow });
        }
        return;
      }
      handlers.onWorldEvent?.(peerId, data);
    });

    rEmote((data, peerId) => {
      if (!emoteLimit(peerId) || !data || typeof data !== 'object') return;
      if (SAFE_EMOTES.has(data.emote)) {
        handlers.onPeerEmote?.(peerId, data.emote);
      }
    });

    rHouse((data, peerId) => {
      const clean = sanitizeHouseSync(data);
      if (!clean) return;
      if (clean.type === 'knock' && !knockLimit(peerId)) return;
      handlers.onHouseSync?.(peerId, clean);
    });

    // Relay check after initial join
    let checks = 0;
    relayTimer = setInterval(() => {
      checks++;
      if (peers.size > 0) {
        emitStatus('connected');
        clearInterval(relayTimer);
        relayTimer = null;
        return;
      }
      try {
        const sockets = trysteroMod.getRelaySockets?.() || {};
        const hasOpen = Object.values(sockets).some((ws) => ws && ws.readyState === 1);
        if (hasOpen) {
          emitStatus('waiting');
          clearInterval(relayTimer);
          relayTimer = null;
        } else if (checks > 12) {
          emitStatus('waiting');
          clearInterval(relayTimer);
          relayTimer = null;
        }
      } catch {
        emitStatus('waiting');
        clearInterval(relayTimer);
        relayTimer = null;
      }
    }, 500);
  };

  return {
    connect,
    leave,
    getSelfId: () => selfId,
    getRoomId: () => currentRoomId,
    getPeerCount: () => peers.size + 1,
    getPeers: () => Array.from(peers),
    sendState(payload, targetId) {
      try {
        if (sendStateAct) sendStateAct(payload, targetId);
      } catch {
        // ignore transient send errors
      }
    },
    sendChat(payload) {
      try {
        if (sendChatAct) sendChatAct(payload);
      } catch {
        // ignore
      }
    },
    sendBuild(payload, targetId) {
      try {
        if (sendBuildAct) sendBuildAct(payload, targetId);
      } catch {
        // ignore
      }
    },
    sendWorldEvent(payload, targetId) {
      try {
        if (sendWorldAct) sendWorldAct(payload, targetId);
      } catch {
        // ignore
      }
    },
    sendEmote(emote) {
      try {
        if (sendEmoteAct) sendEmoteAct({ emote });
      } catch {
        // ignore
      }
    },
    sendHouseSync(payload, targetId) {
      try {
        if (sendHouseAct) sendHouseAct(payload, targetId);
      } catch {
        // ignore
      }
    },
    destroy() {
      destroyed = true;
      leave();
    },
  };
}
