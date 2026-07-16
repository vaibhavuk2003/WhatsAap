/**
 * OCL Chat â€” script.js
 * Oriental College of Law â€” 4th Year BA LLB 2026-27
 * Educational Demo â€” Pixel-Perfect WhatsApp-Inspired UI
 * No frameworks. No libraries. Pure Vanilla JS.
 */

'use strict';

/* ============================================================
   1. DATA â€” Chats & Messages
============================================================ */

/**
 * Avatar colour palette for initials-based avatars
 * (used when no image is available)
 */
const AVATAR_COLORS = [
  '#1e7e5a', '#6b3fa0', '#b5450a', '#0e6ea8',
  '#8b2252', '#3d6b2e', '#a3622a', '#1a5f7a',
];

/**
 * getAvatarColor â€” consistent colour from a string seed
 */
function getAvatarColor(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

/**
 * Chat list data
 * Each chat: { id, name, avatar, subtitle, lastMsg, time, unread, pinned, muted, isGroup, messages[] }
 */
const CHATS = [
  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ PINNED GROUP â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 'group-4th-ba-llb',
    name: '4th Year BA LLB 2026â€“27',
    avatar: 'assets/college-logo.svg',    /* College logo */
    subtitle: '186 participants',
    lastMsg: 'Dr. Priyanka Singh: NOTICE: Commencement of Academic Year 2026â€“27',
    time: '09:42 AM',
    unread: 12,
    pinned: true,
    muted: false,
    isGroup: true,
    messages: [
      {
        id: 'm001', sender: 'Admin', senderAvatar: 'assets/college-logo.svg',
        text: 'Good morning everyone. ðŸ™\nWelcome to the official group of 4th Year BA LLB 2026â€“27.',
        time: '09:00 AM', date: 'July 15, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm002', sender: 'Admin', senderAvatar: 'assets/college-logo.svg',
        text: 'Please note: Semester VII classes for Academic Year 2026â€“27 commence from 1st July 2026. All students are requested to check the timetable.',
        time: '09:01 AM', date: 'July 15, 2026', incoming: true, isFirst: false
      },
      {
        id: 'm003', sender: 'Shahida Ma\'am', senderAvatar: null,
        text: 'ðŸ“‹ *TIMETABLE â€” Sem VII*\n\nMonday to Saturday:\nâ€¢ 7:30 AM â€“ Admin Law\nâ€¢ 8:20 AM â€“ Admin Law\nâ€¢ 9:10 AM â€“ TOPA\nâ€¢ 10:00 AM â€“ TOPA\n\n*From 01/07/2026*',
        time: '09:15 AM', date: 'July 15, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm004', sender: 'You', senderAvatar: null,
        text: 'Thank you Ma\'am. ðŸ™',
        time: '09:18 AM', date: 'July 15, 2026', incoming: false, isFirst: true
      },
      {
        id: 'm005', sender: 'Priya Sharma', senderAvatar: null,
        text: 'Thank you Ma\'am. ðŸ™',
        time: '09:19 AM', date: 'July 15, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm006', sender: 'Rahul Desai', senderAvatar: null,
        text: 'Noted. Thank you.',
        time: '09:20 AM', date: 'July 15, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm007', sender: 'Admin', senderAvatar: 'assets/college-logo.svg',
        text: 'Internal examination timetable for Semester VII will be shared tomorrow. Kindly check regularly.',
        time: '10:00 AM', date: 'July 15, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm008', sender: 'Sneha Kulkarni', senderAvatar: null,
        text: 'Noted sir. ðŸ™',
        time: '10:04 AM', date: 'July 15, 2026', incoming: true, isFirst: true
      },
      {
        id: 'sys001', type: 'system',
        text: 'July 16, 2026',
        date: 'July 16, 2026', time: ''
      },
      {
        id: 'm009', sender: 'Shahida Ma\'am', senderAvatar: null,
        text: 'ðŸ”” *ATTENDANCE NOTICE*\n\nSemester VII attendance will be taken from Monday. Students who fail to maintain 75% attendance will not be permitted to appear for the semester exam.',
        time: '08:30 AM', date: 'July 16, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm010', sender: 'Shahida Ma\'am', senderAvatar: null,
        text: 'Please carry your valid college ID card every day. Entry without ID will not be permitted.',
        time: '08:31 AM', date: 'July 16, 2026', incoming: true, isFirst: false
      },
      {
        id: 'm011', sender: 'Arjun Patil', senderAvatar: null,
        text: 'Understood Ma\'am. Thank you for the reminder.',
        time: '08:45 AM', date: 'July 16, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm012', sender: 'Admin', senderAvatar: 'assets/college-logo.svg',
        text: 'Project reviews for Sem VII begin next week. All students must prepare a progress report.\n\nFormat will be shared separately.',
        time: '09:00 AM', date: 'July 16, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm013', sender: 'Kavya Nair', senderAvatar: null,
        text: 'Sir, will the project review be individual or group-wise?',
        time: '09:10 AM', date: 'July 16, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm014', sender: 'Admin', senderAvatar: 'assets/college-logo.svg',
        text: 'Both individual and group projects will be reviewed. Detailed schedule to follow.',
        time: '09:15 AM', date: 'July 16, 2026', incoming: true, isFirst: false
      },
      {
        id: 'm015', sender: 'You', senderAvatar: null,
        text: 'Thank you Sir. Will the project format be shared on this group?',
        time: '09:20 AM', date: 'July 16, 2026', incoming: false, isFirst: true
      },
      {
        id: 'm016', sender: 'Admin', senderAvatar: 'assets/college-logo.svg',
        text: 'Yes, it will be shared on this group by tomorrow evening.',
        time: '09:22 AM', date: 'July 16, 2026', incoming: true, isFirst: false
      },
      {
        id: 'm017', sender: 'Dr. Priyanka Singh', senderAvatar: null,
        text: 'ðŸ“¢ *NOTICE*\n*Date: 29 June 2026*\n*Subject: Commencement of Academic Year 2026â€“2027*\n\nThis is to inform all students that classes for Academic Year 2026â€“2027 will commence from 1st July 2026. Students are requested to check the official timetable and attend classes as per their schedule. For any clarification, please contact the college.\n\nWishing everyone a productive and successful academic year ahead.\n\n*Dr. Priyanka Singh*\n*I/c Principal, OCL*',
        time: '09:42 AM', date: 'July 16, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm018', sender: 'Rohit Mehta', senderAvatar: null,
        text: 'Thank you Ma\'am. ðŸ™',
        time: '09:44 AM', date: 'July 16, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm019', sender: 'Divya Rao', senderAvatar: null,
        text: 'Noted. Thank you. ðŸ™',
        time: '09:45 AM', date: 'July 16, 2026', incoming: true, isFirst: true
      },
      {
        id: 'm020', sender: 'You', senderAvatar: null,
        text: 'Thank you Ma\'am for the detailed notice. ðŸ™',
        time: '09:46 AM', date: 'July 16, 2026', incoming: false, isFirst: true
      },
    ]
  },

  /* â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ OTHER CHATS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€ */
  {
    id: 'atharva-jadhav',
    name: 'Atharva Jadhav',
    avatar: 'assets/profile1.jpg',
    subtitle: 'online',
    lastMsg: 'âœ“âœ“ 9167183446 Ya phone vr phone kr sâ€¦',
    time: '7/12/26',
    unread: 0,
    pinned: false,
    muted: false,
    isGroup: false,
    messages: [
      {
        id: 'a001', sender: 'Atharva Jadhav', senderAvatar: 'assets/profile1.jpg',
        text: 'Bro, 9167183446 ya number vr call kr sakto ka tu?',
        time: '6:30 PM', date: 'July 12, 2026', incoming: true, isFirst: true
      },
      {
        id: 'a002', sender: 'You', senderAvatar: null,
        text: 'Haan bro, koni che number?',
        time: '6:45 PM', date: 'July 12, 2026', incoming: false, isFirst: true
      },
      {
        id: 'a003', sender: 'Atharva Jadhav', senderAvatar: 'assets/profile1.jpg',
        text: 'Adv. Sharma sir cha ahe. Project baadal boluych hota.',
        time: '6:46 PM', date: 'July 12, 2026', incoming: true, isFirst: true
      },
      {
        id: 'a004', sender: 'You', senderAvatar: null,
        text: 'Ok ok. Mi call karto.',
        time: '6:50 PM', date: 'July 12, 2026', incoming: false, isFirst: true
      },
    ]
  },
  {
    id: 'jiohome',
    name: 'JioHome',
    avatar: 'assets/profile2.jpg',
    subtitle: '',
    lastMsg: 'ðŸ–¼ âœ¨New JioHome Offerâœ¨ Get 1 Mâ€¦',
    time: '7/12/26',
    unread: 1,
    pinned: false,
    muted: false,
    isGroup: false,
    messages: [
      {
        id: 'j001', sender: 'JioHome', senderAvatar: 'assets/profile2.jpg',
        text: 'âœ¨ *New JioHome Offer* âœ¨\n\nGet 1 Month FREE broadband with any new connection!\nðŸ“± Call: 1800-XXX-XXXX\nðŸŒ jio.com/jiohome',
        time: '10:00 AM', date: 'July 12, 2026', incoming: true, isFirst: true
      },
    ]
  },
  {
    id: 'rbi',
    name: 'Reserve Bank of India',
    avatar: 'assets/profile4.jpg',
    subtitle: '',
    lastMsg: 'à¤•à¥à¤¯à¤¾ à¤¹à¥‹ à¤¯à¤¦à¤¿ à¤¨à¤•à¤¦ à¤ªà¥ˆà¤¸à¥‡ à¤†à¤ªà¤•à¥‡ à¤«à¥‹à¤¨ à¤®à¥‡à¤‚â€¦',
    time: '7/11/26',
    unread: 2,
    pinned: false,
    muted: false,
    isGroup: false,
    messages: [
      {
        id: 'r001', sender: 'RBI', senderAvatar: 'assets/profile4.jpg',
        text: 'ðŸ¦ *à¤­à¤¾à¤°à¤¤à¥€à¤¯ à¤°à¤¿à¤œà¤¼à¤°à¥à¤µ à¤¬à¥ˆà¤‚à¤• â€” à¤¸à¤¤à¤°à¥à¤• à¤°à¤¹à¥‡à¤‚*\n\nà¤•à¥à¤¯à¤¾ à¤¹à¥‹ à¤¯à¤¦à¤¿ à¤¨à¤•à¤¦ à¤ªà¥ˆà¤¸à¥‡ à¤†à¤ªà¤•à¥‡ à¤«à¥‹à¤¨ à¤®à¥‡à¤‚ à¤¹à¥€ à¤† à¤œà¤¾à¤à¤? UPI à¤•à¥‡ à¤®à¤¾à¤§à¥à¤¯à¤® à¤¸à¥‡ à¤¸à¥à¤°à¤•à¥à¤·à¤¿à¤¤ à¤²à¥‡à¤¨-à¤¦à¥‡à¤¨ à¤•à¤°à¥‡à¤‚à¥¤ à¤•à¤¿à¤¸à¥€ à¤…à¤œà¥à¤žà¤¾à¤¤ à¤²à¤¿à¤‚à¤• à¤ªà¤° à¤•à¥à¤²à¤¿à¤• à¤¨ à¤•à¤°à¥‡à¤‚à¥¤\n\nâ€”RBI',
        time: '9:00 AM', date: 'July 11, 2026', incoming: true, isFirst: true
      },
      {
        id: 'r002', sender: 'RBI', senderAvatar: 'assets/profile4.jpg',
        text: 'âš ï¸ Beware of fraudulent calls claiming to be from RBI. RBI never asks for OTP or personal details.',
        time: '9:05 AM', date: 'July 11, 2026', incoming: true, isFirst: false
      },
    ]
  },
  {
    id: 'aseem-ckt',
    name: 'Aseem Ckt',
    avatar: 'assets/profile5.jpg',
    subtitle: 'last seen today at 3:12 PM',
    lastMsg: 'Aseem Ckt reacted ðŸ‘ to "ðŸ“¸ Je mi first lâ€¦"',
    time: '7/10/26',
    unread: 0,
    pinned: false,
    muted: false,
    isGroup: false,
    messages: [
      {
        id: 'as001', sender: 'Aseem Ckt', senderAvatar: 'assets/profile5.jpg',
        text: 'Yaar, je mi first lecture photo gheto tha, tyavar react kela. ðŸ˜‚',
        time: '2:00 PM', date: 'July 10, 2026', incoming: true, isFirst: true
      },
      {
        id: 'as002', sender: 'You', senderAvatar: null,
        text: 'Haha sahi ahe! ðŸ˜„ Kidding. Kiti vela hota tu?',
        time: '2:10 PM', date: 'July 10, 2026', incoming: false, isFirst: true
      },
    ]
  },
  {
    id: 'siddhesh',
    name: 'Siddhesh',
    avatar: 'assets/profile5.jpg',
    subtitle: 'last seen recently',
    lastMsg: 'ðŸ“¸ Photo',
    time: '7/10/26',
    unread: 0,
    pinned: false,
    muted: true,
    isGroup: false,
    messages: [
      {
        id: 'si001', sender: 'Siddhesh', senderAvatar: 'assets/profile5.jpg',
        text: 'Bhai notes aahes ka tuzhe Adm Law che?',
        time: '1:00 PM', date: 'July 10, 2026', incoming: true, isFirst: true
      },
      {
        id: 'si002', sender: 'You', senderAvatar: null,
        text: 'Ha bhai, group la share karto tonight.',
        time: '1:15 PM', date: 'July 10, 2026', incoming: false, isFirst: true
      },
      {
        id: 'si003', sender: 'Siddhesh', senderAvatar: 'assets/profile5.jpg',
        text: 'Thanks bhai! ðŸ™',
        time: '1:16 PM', date: 'July 10, 2026', incoming: true, isFirst: true
      },
    ]
  },
  {
    id: 'nikita-tai',
    name: 'Nikita Tai',
    avatar: 'assets/profile2.jpg',
    subtitle: 'last seen today at 8:50 AM',
    lastMsg: 'ðŸ“ž Voice call',
    time: '7/9/26',
    unread: 0,
    pinned: false,
    muted: false,
    isGroup: false,
    messages: [
      {
        id: 'ni001', sender: 'Nikita Tai', senderAvatar: 'assets/profile2.jpg',
        text: 'Resham, kashi ahe?',
        time: '7:30 PM', date: 'July 9, 2026', incoming: true, isFirst: true
      },
      {
        id: 'ni002', sender: 'You', senderAvatar: null,
        text: 'Thik ahe Tai. College suru jhale. Busy ahe thoda.',
        time: '8:00 PM', date: 'July 9, 2026', incoming: false, isFirst: true
      },
      {
        id: 'ni003', sender: 'Nikita Tai', senderAvatar: 'assets/profile2.jpg',
        text: 'Ok. Kahi lage tar sang. ðŸ¤—',
        time: '8:05 PM', date: 'July 9, 2026', incoming: true, isFirst: true
      },
    ]
  },
  {
    id: 'suvarna-kaki',
    name: 'Suvarna Kaki',
    avatar: 'assets/profile4.jpg',
    subtitle: 'last seen yesterday',
    lastMsg: 'à¤§à¤¨à¥à¤¯à¤µà¤¾à¤¦ à¤°à¥‡à¤¶à¤® ðŸ™',
    time: '7/8/26',
    unread: 0,
    pinned: false,
    muted: false,
    isGroup: false,
    messages: [
      {
        id: 'su001', sender: 'Suvarna Kaki', senderAvatar: 'assets/profile4.jpg',
        text: 'Resham, college kadhipasun suru zali?',
        time: '10:00 AM', date: 'July 8, 2026', incoming: true, isFirst: true
      },
      {
        id: 'su002', sender: 'You', senderAvatar: null,
        text: '1 July paasuun Kaki. Maze 4th year ahe aata.',
        time: '10:30 AM', date: 'July 8, 2026', incoming: false, isFirst: true
      },
      {
        id: 'su003', sender: 'Suvarna Kaki', senderAvatar: 'assets/profile4.jpg',
        text: 'Arrey wah! Khup chan. Khup shika. Lawyer vha mota. ðŸ™',
        time: '10:35 AM', date: 'July 8, 2026', incoming: true, isFirst: true
      },
      {
        id: 'su004', sender: 'You', senderAvatar: null,
        text: 'Hahaha hoil Kaki. Tumhi aashirwad dya. ðŸ˜„ðŸ™',
        time: '10:40 AM', date: 'July 8, 2026', incoming: false, isFirst: true
      },
      {
        id: 'su005', sender: 'Suvarna Kaki', senderAvatar: 'assets/profile4.jpg',
        text: 'à¤§à¤¨à¥à¤¯à¤µà¤¾à¤¦ à¤°à¥‡à¤¶à¤® ðŸ™',
        time: '10:41 AM', date: 'July 8, 2026', incoming: true, isFirst: true
      },
    ]
  },
];

/* ============================================================
   2. STATE
============================================================ */
const state = {
  activeChat: null,          /* currently open chat id */
  searchQuery: '',
  isMobile: false,
};

/* ============================================================
   3. DOM REFERENCES
============================================================ */
const DOM = {
  app:              () => document.getElementById('app'),
  sidebar:          () => document.getElementById('sidebar'),
  chatList:         () => document.getElementById('chat-list'),
  searchInput:      () => document.getElementById('search-input'),
  searchClear:      () => document.getElementById('search-clear'),
  chatWindow:       () => document.getElementById('chat-window'),
  emptyState:       () => document.getElementById('empty-state'),
  chatContainer:    () => document.getElementById('chat-container'),
  chatHeaderName:   () => document.getElementById('chat-header-name'),
  chatHeaderSub:    () => document.getElementById('chat-header-subtitle'),
  chatHeaderAvatar: () => document.getElementById('chat-header-avatar'),
  messagesInner:    () => document.getElementById('messages-inner'),
  messageInput:     () => document.getElementById('message-input'),
  sendBtn:          () => document.getElementById('btn-send'),
  typingIndicator:  () => document.getElementById('typing-indicator'),
  scrollBottomBtn:  () => document.getElementById('scroll-bottom-btn'),
  messagesArea:     () => document.getElementById('messages-area'),
  btnBack:          () => document.getElementById('btn-back'),
  btnMenu:          () => document.getElementById('btn-menu'),
  btnChatMenu:      () => document.getElementById('btn-chat-menu'),
  iconMic:          () => document.querySelector('.icon-mic'),
  iconSend:         () => document.querySelector('.icon-send'),
};

/* ============================================================
   4. UTILITY HELPERS
============================================================ */

/**
 * Build an avatar element â€” img or initials fallback
 */
function buildAvatarEl(src, name, size = '') {
  const wrap = document.createElement('div');
  wrap.className = 'user-avatar' + (size ? ' user-avatar--' + size : '');

  if (src) {
    const img = document.createElement('img');
    img.src = src;
    img.alt = name || 'Avatar';
    img.loading = 'lazy';
    img.onerror = function () {
      // Fallback to initials on image load error
      this.parentElement.innerHTML = '';
      this.parentElement.appendChild(buildInitialsEl(name));
    };
    wrap.appendChild(img);
  } else {
    wrap.appendChild(buildInitialsEl(name));
  }
  return wrap;
}

/**
 * Build initials element for avatar fallback
 */
function buildInitialsEl(name) {
  const div = document.createElement('div');
  div.className = 'avatar-initials';
  div.textContent = getInitials(name);
  div.style.background = getAvatarColor(name || 'default');
  return div;
}

/**
 * Extract 1â€“2 initials from a name string
 */
function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Format WhatsApp-style markdown in text
 * Supports *bold*, _italic_, ~strikethrough~
 */
function formatMsgText(text) {
  return text
    .replace(/\*(.*?)\*/g, '<strong>$1</strong>')
    .replace(/_(.*?)_/g,   '<em>$1</em>')
    .replace(/~(.*?)~/g,   '<s>$1</s>');
}

/**
 * Get current time as "h:mm AM/PM"
 */
function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });
}

/**
 * Escape HTML special characters
 */
function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

/* ============================================================
   5. CHAT LIST RENDERING
============================================================ */

/**
 * Render all chats (or filtered subset) into #chat-list
 */
function renderChatList(filter = '') {
  const list = DOM.chatList();
  list.innerHTML = '';

  const query = filter.toLowerCase().trim();
  const filtered = CHATS.filter(c =>
    c.name.toLowerCase().includes(query) ||
    c.lastMsg.toLowerCase().includes(query)
  );

  if (filtered.length === 0) {
    // Empty search state
    const empty = document.createElement('li');
    empty.className = 'chat-list-empty';
    empty.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
      <span>No chats found for "<strong>${escHtml(filter)}</strong>"</span>`;
    list.appendChild(empty);
    return;
  }

  filtered.forEach(chat => {
    list.appendChild(buildChatItem(chat));
  });
}

/**
 * Build a single chat list <li> element
 */
function buildChatItem(chat) {
  const li = document.createElement('li');
  li.className = 'chat-item' + (state.activeChat === chat.id ? ' is-active' : '');
  li.setAttribute('role', 'option');
  li.setAttribute('aria-selected', state.activeChat === chat.id ? 'true' : 'false');
  li.dataset.chatId = chat.id;
  li.tabIndex = 0;

  // â”€â”€ Avatar â”€â”€
  const avatarWrap = document.createElement('div');
  avatarWrap.className = 'chat-item__avatar-wrap';

  const avatarEl = document.createElement('div');
  avatarEl.className = 'chat-item__avatar';

  if (chat.avatar) {
    const img = document.createElement('img');
    img.src = chat.avatar;
    img.alt = chat.name;
    img.loading = 'lazy';
    img.onerror = function () {
      avatarEl.innerHTML = '';
      avatarEl.appendChild(buildInitialsEl(chat.name));
    };
    avatarEl.appendChild(img);
  } else {
    avatarEl.appendChild(buildInitialsEl(chat.name));
  }
  avatarWrap.appendChild(avatarEl);

  // Pinned icon
  if (chat.pinned) {
    const pin = document.createElement('span');
    pin.className = 'chat-item__pin';
    pin.setAttribute('title', 'Pinned');
    pin.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M16 3l-1 1-3.293-3.293L9.5 2 7 4.5 8.293 5.793 4 10.086l-.5.5 1.5 1.5-3 3v1h1l3-3 1.5 1.5.5-.5 4.293-4.293L13.5 11l1.5-1.5L8 2.707 9 1.707 12.293 5l1-1 2.707 2.707z" />
    </svg>`;
    avatarWrap.appendChild(pin);
  }

  li.appendChild(avatarWrap);

  // â”€â”€ Body â”€â”€
  const body = document.createElement('div');
  body.className = 'chat-item__body';

  // Top row
  const top = document.createElement('div');
  top.className = 'chat-item__top';

  const name = document.createElement('span');
  name.className = 'chat-item__name';
  name.textContent = chat.name;
  top.appendChild(name);

  const time = document.createElement('span');
  time.className = 'chat-item__time' + (chat.unread > 0 ? ' has-unread' : '');
  time.textContent = chat.time;
  top.appendChild(time);

  body.appendChild(top);

  // Bottom row
  const bottom = document.createElement('div');
  bottom.className = 'chat-item__bottom';

  const lastMsg = document.createElement('span');
  lastMsg.className = 'chat-item__last-msg';

  // Double tick icon for outgoing read messages
  if (!chat.isGroup && chat.unread === 0) {
    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.innerHTML = `<svg viewBox="0 0 16 11" fill="none">
      <path d="M1 5.5L5.5 10L15 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M4 5.5L8.5 10L18 1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    lastMsg.appendChild(tick);
  }

  const msgText = document.createElement('span');
  msgText.textContent = chat.lastMsg;
  lastMsg.appendChild(msgText);

  bottom.appendChild(lastMsg);

  const meta = document.createElement('div');
  meta.className = 'chat-item__meta';

  if (chat.unread > 0) {
    const badge = document.createElement('span');
    badge.className = 'unread-badge';
    badge.textContent = chat.unread;
    meta.appendChild(badge);
  }

  if (chat.muted) {
    const muted = document.createElement('span');
    muted.className = 'muted-icon';
    muted.setAttribute('title', 'Muted');
    muted.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M11 5L6 9H2v6h4l5 4V5z"/>
      <path d="M23 9l-6 6M17 9l6 6"/>
    </svg>`;
    meta.appendChild(muted);
  }

  bottom.appendChild(meta);
  body.appendChild(bottom);
  li.appendChild(body);

  // â”€â”€ Events â”€â”€
  li.addEventListener('click', () => openChat(chat.id));
  li.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openChat(chat.id);
    }
  });

  return li;
}

/* ============================================================
   6. CHAT OPENING â€” Load a conversation
============================================================ */

function openChat(chatId) {
  const chat = CHATS.find(c => c.id === chatId);
  if (!chat) return;

  // Update state
  state.activeChat = chatId;

  // Clear unread badge
  chat.unread = 0;

  // Re-render chat list to update active state & clear badge
  renderChatList(state.searchQuery);

  // Set header
  setChatHeader(chat);

  // Render messages
  renderMessages(chat);

  // Show chat container, hide empty state
  DOM.emptyState().style.display = 'none';
  DOM.chatContainer().style.display = 'flex';

  // Mobile: slide chat into view
  if (isMobileView()) {
    DOM.sidebar().classList.add('is-hidden');
    DOM.chatWindow().classList.add('is-visible');
  }

  // Scroll to bottom
  scrollToBottom(true);
}

/**
 * Set the chat header content for the active chat
 */
function setChatHeader(chat) {
  DOM.chatHeaderName().textContent = chat.name;
  DOM.chatHeaderSub().textContent = chat.isGroup
    ? chat.subtitle
    : chat.subtitle || 'tap for contact info';

  const avatarEl = DOM.chatHeaderAvatar();
  avatarEl.innerHTML = '';

  if (chat.avatar) {
    const img = document.createElement('img');
    img.src = chat.avatar;
    img.alt = chat.name;
    img.loading = 'lazy';
    img.onerror = function () {
      avatarEl.innerHTML = '';
      avatarEl.appendChild(buildInitialsEl(chat.name));
    };
    avatarEl.appendChild(img);
  } else {
    avatarEl.appendChild(buildInitialsEl(chat.name));
  }
}

/* ============================================================
   7. MESSAGE RENDERING
============================================================ */

/**
 * Render all messages of a chat into #messages-inner
 */
function renderMessages(chat) {
  const container = DOM.messagesInner();
  container.innerHTML = '';

  let lastDate = null;

  chat.messages.forEach((msg, idx) => {
    // Date separator
    if (msg.date && msg.date !== lastDate) {
      if (msg.type !== 'system') {
        container.appendChild(buildDateSeparator(msg.date));
        lastDate = msg.date;
      }
    }

    // Determine if this is a consecutive bubble (no tail)
    const isNoTail = !msg.isFirst && msg.incoming &&
                     idx > 0 &&
                     chat.messages[idx - 1].incoming === msg.incoming &&
                     chat.messages[idx - 1].sender === msg.sender &&
                     chat.messages[idx - 1].type !== 'system';

    if (msg.type === 'system') {
      container.appendChild(buildSystemMsg(msg.text));
    } else {
      container.appendChild(buildMessageRow(msg, isNoTail, chat.isGroup));
    }
  });
}

/**
 * Build a date separator element
 */
function buildDateSeparator(dateStr) {
  const el = document.createElement('div');
  el.className = 'date-separator';
  el.innerHTML = `<span class="date-separator__label">${escHtml(dateStr)}</span>`;
  return el;
}

/**
 * Build a system notification element
 */
function buildSystemMsg(text) {
  const el = document.createElement('div');
  el.className = 'msg-system';
  const inner = document.createElement('span');
  inner.className = 'msg-system__text';
  inner.textContent = text;
  el.appendChild(inner);
  return el;
}

/**
 * Build a full message row element
 */
function buildMessageRow(msg, isNoTail = false, isGroup = false) {
  const row = document.createElement('div');
  row.className = 'msg-row' +
    (msg.incoming ? ' msg-row--incoming' : ' msg-row--outgoing') +
    (isNoTail ? ' msg-row--no-tail' : '');
  row.dataset.msgId = msg.id;

  if (msg.incoming) {
    // Avatar (only for first message in a group)
    if (!isNoTail) {
      const avatarEl = document.createElement('div');
      avatarEl.className = 'msg-avatar';
      if (msg.senderAvatar) {
        const img = document.createElement('img');
        img.src = msg.senderAvatar;
        img.alt = msg.sender;
        img.loading = 'lazy';
        img.onerror = function () {
          avatarEl.innerHTML = '';
          avatarEl.appendChild(buildInitialsEl(msg.sender));
        };
        avatarEl.appendChild(img);
      } else {
        avatarEl.appendChild(buildInitialsEl(msg.sender));
      }
      row.appendChild(avatarEl);
    }

    // Bubble
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';

    // Sender name for group chats
    if (isGroup && !isNoTail) {
      const senderEl = document.createElement('div');
      senderEl.className = 'msg-sender';
      senderEl.textContent = msg.sender;
      bubble.appendChild(senderEl);
    }

    // Text
    const textEl = document.createElement('div');
    textEl.className = 'msg-text';
    textEl.innerHTML = formatMsgText(escHtml(msg.text)).replace(/\n/g, '<br>');
    bubble.appendChild(textEl);

    // Footer: time
    const footer = document.createElement('div');
    footer.className = 'msg-footer';
    const timeEl = document.createElement('span');
    timeEl.className = 'msg-time';
    timeEl.textContent = msg.time;
    footer.appendChild(timeEl);
    bubble.appendChild(footer);

    row.appendChild(bubble);

  } else {
    // Outgoing message
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';

    // Text
    const textEl = document.createElement('div');
    textEl.className = 'msg-text';
    textEl.innerHTML = formatMsgText(escHtml(msg.text)).replace(/\n/g, '<br>');
    bubble.appendChild(textEl);

    // Footer: time + ticks
    const footer = document.createElement('div');
    footer.className = 'msg-footer';

    const timeEl = document.createElement('span');
    timeEl.className = 'msg-time';
    timeEl.textContent = msg.time;
    footer.appendChild(timeEl);

    // Double read tick
    const ticks = document.createElement('span');
    ticks.className = 'msg-ticks';
    ticks.setAttribute('aria-label', 'Read');
    ticks.innerHTML = `<svg viewBox="0 0 20 13" fill="none">
      <path d="M1 6.5L6.5 12L19 1.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M5 6.5L10.5 12L23 1.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
    footer.appendChild(ticks);
    bubble.appendChild(footer);

    row.appendChild(bubble);
  }

  return row;
}

/* ============================================================
   8. SEND MESSAGE
============================================================ */

/**
 * Send a new message from the user
 */
function sendMessage() {
  const input = DOM.messageInput();
  const rawText = input.innerText.trim();
  if (!rawText) return;

  const chat = CHATS.find(c => c.id === state.activeChat);
  if (!chat) return;

  // Clear input
  input.innerText = '';
  resetSendButton();

  const newMsg = {
    id: 'm_' + Date.now(),
    sender: 'You',
    senderAvatar: null,
    text: rawText,
    time: getCurrentTime(),
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
    incoming: false,
    isFirst: true,
  };

  // Add to data
  chat.messages.push(newMsg);

  // Update chat list preview
  chat.lastMsg = rawText;
  chat.time = newMsg.time;

  // Append to DOM
  const container = DOM.messagesInner();
  const row = buildMessageRow(newMsg, false, chat.isGroup);
  container.appendChild(row);
  scrollToBottom(true);

  // Update sidebar
  renderChatList(state.searchQuery);

  // Simulate typing + auto-reply for group chat
  if (chat.isGroup) {
    simulateGroupReply(chat);
  }
}

/**
 * Simulate a typing indicator and auto-reply (educational demo)
 */
function simulateGroupReply(chat) {
  const typing = DOM.typingIndicator();
  const replies = [
    { sender: 'Rohit Mehta',     text: 'ðŸ™' },
    { sender: 'Priya Sharma',    text: 'Noted. Thank you! ðŸ™' },
    { sender: 'Arjun Patil',     text: 'Thanks for sharing.' },
    { sender: 'Kavya Nair',      text: 'Okay, understood. ðŸ‘' },
    { sender: 'Admin',           text: 'Thank you for your participation.' },
    { sender: 'Divya Rao',       text: 'Appreciated! ðŸ™' },
    { sender: 'Sneha Kulkarni',  text: 'Noted sir/ma\'am. ðŸ™' },
  ];

  const reply = replies[Math.floor(Math.random() * replies.length)];

  // Show typing after a brief delay
  setTimeout(() => {
    typing.style.display = 'flex';
    DOM.messagesArea().scrollTop = DOM.messagesArea().scrollHeight;

    // Hide typing, append reply
    setTimeout(() => {
      typing.style.display = 'none';

      const autoMsg = {
        id: 'm_auto_' + Date.now(),
        sender: reply.sender,
        senderAvatar: null,
        text: reply.text,
        time: getCurrentTime(),
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
        incoming: true,
        isFirst: true,
      };

      chat.messages.push(autoMsg);
      chat.lastMsg = reply.sender + ': ' + reply.text;
      chat.time = autoMsg.time;

      const row = buildMessageRow(autoMsg, false, chat.isGroup);
      DOM.messagesInner().appendChild(row);
      scrollToBottom(true);
      renderChatList(state.searchQuery);

    }, 1400 + Math.random() * 800);
  }, 600);
}

/* ============================================================
   9. SCROLL HELPERS
============================================================ */

function scrollToBottom(smooth = false) {
  const area = DOM.messagesArea();
  if (!area) return;
  area.scrollTo({ top: area.scrollHeight, behavior: smooth ? 'smooth' : 'instant' });
}

function handleScrollPosition() {
  const area = DOM.messagesArea();
  const btn = DOM.scrollBottomBtn();
  if (!area || !btn) return;
  const isNearBottom = area.scrollHeight - area.scrollTop - area.clientHeight < 120;
  btn.style.display = isNearBottom ? 'none' : 'grid';
}

/* ============================================================
   10. INPUT â€” Mic / Send button toggle
============================================================ */

function updateSendButton() {
  const input = DOM.messageInput();
  const btn = DOM.sendBtn();
  const hasText = input.innerText.trim().length > 0;

  if (hasText) {
    btn.classList.add('is-typing');
  } else {
    btn.classList.remove('is-typing');
  }
}

function resetSendButton() {
  const btn = DOM.sendBtn();
  btn.classList.remove('is-typing');
}

/* ============================================================
   11. MOBILE VIEW DETECTION
============================================================ */

function isMobileView() {
  return window.innerWidth <= 640;
}

function handleResize() {
  const mobile = isMobileView();
  state.isMobile = mobile;

  if (!mobile) {
    // Reset mobile classes when resizing to desktop
    DOM.sidebar().classList.remove('is-hidden');
    DOM.chatWindow().classList.remove('is-visible');
  } else if (state.activeChat) {
    DOM.sidebar().classList.add('is-hidden');
    DOM.chatWindow().classList.add('is-visible');
  }
}

/* ============================================================
   12. SEARCH
============================================================ */

function handleSearch(query) {
  state.searchQuery = query;
  renderChatList(query);
  DOM.searchClear().style.display = query.length > 0 ? 'grid' : 'none';
}

/* ============================================================
   13. DROPDOWN MENUS
============================================================ */

let activeDropdown = null;

function openDropdown(anchorEl, items) {
  closeDropdown();

  const menu = document.createElement('div');
  menu.className = 'dropdown-menu';
  menu.id = 'active-dropdown';

  items.forEach(item => {
    const btn = document.createElement('button');
    btn.className = 'dropdown-menu__item';
    btn.textContent = item.label;
    btn.addEventListener('click', () => {
      item.action && item.action();
      closeDropdown();
    });
    menu.appendChild(btn);
  });

  // Position near anchor
  const sidebarEl = DOM.sidebar();
  sidebarEl.style.position = 'relative';
  sidebarEl.appendChild(menu);

  activeDropdown = menu;

  // Click outside to close
  setTimeout(() => {
    document.addEventListener('click', closeDropdown, { once: true });
  }, 0);
}

function closeDropdown() {
  if (activeDropdown) {
    activeDropdown.remove();
    activeDropdown = null;
  }
}

/* ============================================================
   14. EVENT LISTENERS SETUP
============================================================ */

function attachEventListeners() {

  /* â”€â”€ Search Input â”€â”€ */
  DOM.searchInput().addEventListener('input', e => handleSearch(e.target.value));

  DOM.searchClear().addEventListener('click', () => {
    DOM.searchInput().value = '';
    handleSearch('');
    DOM.searchInput().focus();
  });

  /* â”€â”€ Message Input â”€â”€ */
  const msgInput = DOM.messageInput();

  msgInput.addEventListener('input', updateSendButton);

  msgInput.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (msgInput.innerText.trim()) {
        sendMessage();
      }
    }
  });

  /* â”€â”€ Send Button â”€â”€ */
  DOM.sendBtn().addEventListener('click', () => {
    if (msgInput.innerText.trim()) {
      sendMessage();
    }
  });

  /* â”€â”€ Scroll to Bottom â”€â”€ */
  DOM.scrollBottomBtn().addEventListener('click', () => scrollToBottom(true));

  DOM.messagesArea().addEventListener('scroll', handleScrollPosition, { passive: true });

  /* â”€â”€ Back Button (Mobile) â”€â”€ */
  DOM.btnBack().addEventListener('click', () => {
    DOM.chatWindow().classList.remove('is-visible');
    DOM.sidebar().classList.remove('is-hidden');
    state.activeChat = null;
    DOM.emptyState().style.display = 'flex';
    DOM.chatContainer().style.display = 'none';
    renderChatList(state.searchQuery);
  });

  /* â”€â”€ Sidebar menu button â”€â”€ */
  DOM.btnMenu().addEventListener('click', e => {
    e.stopPropagation();
    openDropdown(DOM.btnMenu(), [
      { label: 'New group', action: () => alert('Educational demo â€” no real groups') },
      { label: 'New community', action: () => {} },
      { label: 'Archived',  action: () => {} },
      { label: 'Starred messages', action: () => {} },
      { label: 'Settings', action: () => {} },
      { label: 'Log out', action: () => {} },
    ]);
  });

  /* â”€â”€ Chat menu button â”€â”€ */
  DOM.btnChatMenu().addEventListener('click', e => {
    e.stopPropagation();
    openDropdown(DOM.btnChatMenu(), [
      { label: 'Contact info', action: () => {} },
      { label: 'Select messages', action: () => {} },
      { label: 'Search', action: () => {} },
      { label: 'Mute notifications', action: () => {} },
      { label: 'Disappearing messages', action: () => {} },
      { label: 'Clear chat', action: () => {} },
    ]);
  });

  /* â”€â”€ Tab nav (sidebar tabs) â”€â”€ */
  document.querySelectorAll('.sidebar-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.sidebar-tab').forEach(t => t.classList.remove('sidebar-tab--active'));
      tab.classList.add('sidebar-tab--active');
    });
  });

  /* â”€â”€ Attach / Emoji / Camera (demo alerts) â”€â”€ */
  document.getElementById('btn-emoji').addEventListener('click', () => {
    msgInput.focus();
  });

  document.getElementById('btn-attach').addEventListener('click', () => {
    if (!state.activeChat) return;
    showToast('File attachments disabled in educational demo');
  });

  document.getElementById('btn-camera-input').addEventListener('click', () => {
    if (!state.activeChat) return;
    showToast('Camera disabled in educational demo');
  });

  /* â”€â”€ Call / Video (demo) â”€â”€ */
  document.getElementById('btn-call').addEventListener('click', () => {
    showToast('Voice calls are disabled in educational demo');
  });

  document.getElementById('btn-video').addEventListener('click', () => {
    showToast('Video calls are disabled in educational demo');
  });

  /* â”€â”€ Window resize â”€â”€ */
  window.addEventListener('resize', handleResize, { passive: true });
}

/* ============================================================
   15. TOAST NOTIFICATIONS
============================================================ */

let toastTimeout = null;

function showToast(msg) {
  const existing = document.getElementById('toast-msg');
  if (existing) existing.remove();
  clearTimeout(toastTimeout);

  const toast = document.createElement('div');
  toast.id = 'toast-msg';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed;
    bottom: 88px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(32, 44, 51, 0.95);
    color: #e9edef;
    font-family: Inter, sans-serif;
    font-size: 13px;
    padding: 10px 20px;
    border-radius: 999px;
    z-index: 9999;
    white-space: nowrap;
    box-shadow: 0 4px 16px rgba(0,0,0,0.4);
    animation: fadeIn 200ms ease;
    border: 1px solid rgba(255,255,255,0.08);
  `;
  document.body.appendChild(toast);
  toastTimeout = setTimeout(() => toast.remove(), 3000);
}

/* ============================================================
   16. INIT
============================================================ */

function init() {
  // Render chat list
  renderChatList();

  // Check mobile
  handleResize();

  // Attach all event listeners
  attachEventListeners();

  // Auto-open the pinned group on desktop load
  if (!isMobileView()) {
    openChat('group-4th-ba-llb');
  }
}

/* â”€â”€ Run on DOM ready â”€â”€ */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
