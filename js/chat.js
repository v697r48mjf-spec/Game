export function createChatController({
  messagesEl,
  formEl,
  inputEl,
  toggleBtn,
  panelEl,
  collapseBtn,
  unreadBadgeEl,
  t,
  onSendMessage,
  onToast,
}) {
  let collapsed = false;
  let unread = 0;
  let lastSentAt = 0;

  const setCollapsed = (next) => {
    collapsed = !!next;
    panelEl.classList.toggle('is-collapsed', collapsed);
    toggleBtn.classList.toggle('hidden', !collapsed);
    toggleBtn.setAttribute('aria-expanded', String(!collapsed));
    if (!collapsed) {
      unread = 0;
      unreadBadgeEl.textContent = '0';
      unreadBadgeEl.classList.add('hidden');
      messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  };

  const appendRow = ({ sender = '', text = '', type = 'peer' }) => {
    const row = document.createElement('div');
    row.className = type === 'system' ? 'chat-msg chat-system' : `chat-msg is-${type}`;

    if (sender) {
      const nameSpan = document.createElement('strong');
      nameSpan.className = 'chat-sender';
      nameSpan.textContent = `${sender}: `;
      row.appendChild(nameSpan);
    }

    const bodySpan = document.createElement('span');
    bodySpan.className = 'chat-body';
    bodySpan.textContent = text;
    row.appendChild(bodySpan);

    messagesEl.appendChild(row);
    while (messagesEl.children.length > 60) {
      messagesEl.removeChild(messagesEl.firstChild);
    }
    messagesEl.scrollTop = messagesEl.scrollHeight;

    if (collapsed && type !== 'self') {
      unread++;
      unreadBadgeEl.textContent = String(unread);
      unreadBadgeEl.classList.remove('hidden');
    }
  };

  formEl.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = inputEl.value.trim();
    if (!raw) return;
    if (raw.length > 160) {
      onToast?.(t('chatTooLong'), 'warning');
      return;
    }
    const now = performance.now();
    if (now - lastSentAt < 550) {
      onToast?.(t('chatRateLimit'), 'warning');
      return;
    }
    lastSentAt = now;
    inputEl.value = '';
    onSendMessage?.(raw);
  });

  collapseBtn.addEventListener('click', () => setCollapsed(true));
  toggleBtn.addEventListener('click', () => setCollapsed(false));

  return {
    addSystem(text) {
      appendRow({ text, type: 'system' });
    },
    addOwn(sender, text) {
      appendRow({ sender, text, type: 'self' });
    },
    addRemote(sender, text) {
      appendRow({ sender, text, type: 'peer' });
    },
    focusInput() {
      if (collapsed) setCollapsed(false);
      inputEl.focus();
    },
    clear() {
      messagesEl.textContent = '';
    },
  };
}
