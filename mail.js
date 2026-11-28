// =========================================================================
// CẤU HÌNH NGÔN NGỮ (Sửa trực tiếp text hiển thị cho 'vi' và 'en' tại đây)
// =========================================================================
const LANGUAGES = {
  vi: {
    missingEnv: 'Lỗi: Thiếu GMAIL_USER hoặc GMAIL_PASS trong file .env',
    accountLabel: 'Tài khoản',
    webhookOn: 'Discord: ON',
    webhookOff: 'Discord: OFF',
    diskLogOn: 'File Log: ON',
    diskLogOff: 'File Log: OFF',
    pressAnyKey: 'Nhấn phím bất kỳ để tiếp tục...',
    pressBackMenu: 'Nhấn phím bất kỳ để quay lại Menu...',
    unexpectedError: 'Lỗi không mong muốn:',

    // Màn hình cảm ơn khi thoát
    byeTitle: 'Cảm ơn vì đã sử dụng!',
    byeSubtitle: 'Hẹn gặp lại bạn ở google-mail-TUI.',
    byeLogSaved: 'Toàn bộ lịch sử đã được lưu tại log.txt',
    byeLogDisabled: 'Chế độ ghi file log đang tắt (log=false)',

    // Tooltip góc trên trái chế độ gửi / xóa
    tooltipBackMenu: 'Ctrl+C: Quay lại menu chính',

    // Cảnh báo terminal quá nhỏ
    tooSmallLine1: 'Terminal quá nhỏ, hãy kéo to ra!',
    tooSmallLine2: (cols, rows, minC, minR) => `Hiện tại: ${cols}x${rows}  |  Tối thiểu: ${minC}x${minR}`,
    tooSmallHint: '(Nhấn Ctrl+C hoặc q để thoát)',

    // Menu chính (4 ô lưới 2x2)
    menuTitle: 'google-mail-TUI',
    menuSend: 'Gửi email mới (SMTP)',
    menuRead: 'Xem mail đã gửi (IMAP)',
    menuDelete: 'Xóa mail đã gửi',
    menuExit: 'Thoát chương trình',
    hintMenu: '↑↓←→ hoặc Click chọn ô  |  Enter Mở  |  q / Ctrl+C Thoát',

    // Form Gửi mail
    sendHeader: 'GỬI EMAIL MỚI (SMTP)',
    fieldToLabel: '1. Gửi cho ai (To)',
    fieldToHint: 'Mẹo: Nhập mail rồi nhấn [Tab], [,] hoặc [Space] để tạo thẻ xanh • Backspace xóa thẻ',
    fieldToPlaceholder: 'Nhập email rồi nhấn Tab / , / Space...',
    fieldSubjectLabel: '2. Tiêu đề (Subject)',
    fieldSubjectPlaceholder: 'Nhập tiêu đề email...',
    fieldBodyLabel: '3. Nội dung (Body)',
    fieldBodyHint: 'Enter để xuống dòng',
    fieldAttachLabel: '4. File đính kèm (Attachments)',
    fieldAttachHint: 'Nhập hoặc kéo-thả đường dẫn file rồi nhấn [Tab]/[Enter] để thêm • Backspace xóa',
    fieldAttachPlaceholder: 'D:\\duong-dan\\file.pdf rồi nhấn Tab...',
    btnSendEmail: '➤ GỬI EMAIL (Ctrl+S)',
    sendFooterHint: 'Ctrl+Tab / Shift+Tab / Click: Đổi mục  |  Tab / , / Space (To): Tạo thẻ  |  Ctrl+S: Gửi',
    errNoRecipients: 'Vui lòng nhập ít nhất 1 email người nhận!',
    errFileNotFound: (p) => `Không tìm thấy file: ${p}`,
    errNotAFile: (p) => `Đường dẫn không phải là file: ${p}`,
    errDupAttach: 'File này đã được đính kèm rồi.',
    attachedOk: (name) => `Đã đính kèm: ${name}`,
    sendSuccess: 'Gửi mail thành công!',
    sendError: 'Lỗi khi gửi mail:',

    // Form Xóa mail
    deleteHeader: 'XÓA MAIL ĐÃ GỬI (THEO MESSAGE-ID)',
    deleteNotice: 'Lưu ý: SMTP không thu hồi được thư phía người nhận, chỉ xóa bản lưu trong hộp thư của bạn.',
    fieldMsgIdLabel: '1. Message-ID cần xóa',
    fieldMsgIdPlaceholder: '<d81aa8fe-0d08-e1ca-7768-0a1b750efe95@gmail.com>',
    fieldPermLabel: '2. Tùy chọn xóa',
    fieldPermText: 'Xóa vĩnh viễn khỏi Thùng rác luôn (nhấn Space / Enter / Click để bật tắt)',
    btnDeleteEmail: '✖ XÓA MAIL NÀY',
    deleteFooterHint: 'Ctrl+Tab / Shift+Tab / Click: Đổi mục  |  Enter: Thực hiện  |  Ctrl+C: Menu',
    errEmptyId: 'Message-ID không được để trống!',
    deleteNotFound: 'Không tìm thấy thư với Message-ID này trong mục Đã gửi.',
    deleteMovedTrash: 'Đã chuyển vào Thùng rác',
    deletePermanent: 'Đã xóa vĩnh viễn (không còn trong Thùng rác)',
    deleteError: 'Lỗi khi xóa mail:',
    confirmDeleteInView: 'Xác nhận xóa mail này? [y] Thùng rác  |  [p] Vĩnh viễn  |  [Esc/n] Hủy',

    // Duyệt & Xem chi tiết mail
    loadHeader: 'TẢI DANH SÁCH MAIL ĐÃ GỬI (IMAP)',
    loadPromptLabel: 'Số lượng mail gần nhất muốn tải (để trống = 15, nhập "all" để tải hết):',
    loadFooterHint: 'Enter: Tải danh sách  |  Ctrl+C / Esc: Quay lại Menu',
    loadError: 'Lỗi tải mail:',
    sentEmpty: 'Thư mục Đã gửi hiện đang trống.',
    listHeader: (count) => `DANH SÁCH MAIL ĐÃ GỬI (${count} thư)`,
    listEmpty: 'Danh sách đã trống.',
    itemCounter: (cur, total) => `Mục ${cur}/${total}`,
    hintList: '↑/↓ hoặc Cuộn chuột  |  PgUp/PgDn  |  Enter/Click Mở  |  q Menu',

    detailHeader: 'CHI TIẾT EMAIL ĐÃ GỬI',
    lblTime: 'Thời gian ',
    lblTo: 'Đến (To)  ',
    lblSubject: 'Tiêu đề   ',
    lblMessageId: 'Message-ID',
    emailCountUnit: (n) => `${n} email`,
    hintShowRecipients: '(nhấn [m] để hiện từng email)',
    hintHideRecipients: '(nhấn [m] để ẩn danh sách)',
    recipientsListHeader: (n) => `Danh sách người nhận (${n}):`,
    noRecipients: '(Không có người nhận)',
    noSubject: '(Không tiêu đề)',
    noBody: '(Không có nội dung)',
    noAttachment: 'Không có',
    noValue: '(Không có)',
    scrollInfo: (from, to, total) => `Dòng ${from}-${to}/${total}`,
    btnScroll: '↑/↓ Cuộn',
    btnShowRecip: '[m] Hiện người nhận',
    btnHideRecip: '[m] Ẩn người nhận',
    btnDelete: '[d] Xóa',
    btnBackList: '[q] Danh sách',

    // Terminal Title khi đang xử lý
    titleSending: 'Đang gửi email...',
    titleLoadingSent: 'Đang tải danh sách mail đã gửi...',
    titleDeleting: 'Đang tìm và xóa mail...',
    titleSendingDiscord: 'Đang gửi log lên Discord...',

    // Discord Embed Titles
    embedInfoTitle: 'Thông tin chung',
    embedRecipientsTitle: (n) => `Người nhận (${n})`,
    embedContentTitle: 'Nội dung',
    truncatedNotice: '\n... (đã cắt bớt do vượt giới hạn Discord)',
  },

  en: {
    missingEnv: 'Error: Missing GMAIL_USER or GMAIL_PASS in .env file',
    accountLabel: 'Account',
    webhookOn: 'Discord: ON',
    webhookOff: 'Discord: OFF',
    diskLogOn: 'File Log: ON',
    diskLogOff: 'File Log: OFF',
    pressAnyKey: 'Press any key to continue...',
    pressBackMenu: 'Press any key to return to Menu...',
    unexpectedError: 'Unexpected error:',

    // Exit thank-you screen
    byeTitle: 'Thank you for using!',
    byeSubtitle: 'See you again in google-mail-TUI.',
    byeLogSaved: 'All logs have been saved to log.txt',
    byeLogDisabled: 'Disk logging is disabled (log=false)',

    // Top-left tooltip in Send / Delete mode
    tooltipBackMenu: 'Ctrl+C: Back to main menu',

    // Terminal too small warning
    tooSmallLine1: 'Terminal is too small, please resize it!',
    tooSmallLine2: (cols, rows, minC, minR) => `Current: ${cols}x${rows}  |  Minimum: ${minC}x${minR}`,
    tooSmallHint: '(Press Ctrl+C or q to exit)',

    // Main menu (2x2 grid)
    menuTitle: 'google-mail-TUI',
    menuSend: 'Send new email (SMTP)',
    menuRead: 'View sent emails (IMAP)',
    menuDelete: 'Delete sent email',
    menuExit: 'Exit',
    hintMenu: '↑↓←→ or Click tile  |  Enter Open  |  q / Ctrl+C Quit',

    // Send mail form
    sendHeader: 'SEND NEW EMAIL (SMTP)',
    fieldToLabel: '1. Recipients (To)',
    fieldToHint: 'Tip: Type email then press [Tab], [,] or [Space] to create a blue tag • Backspace removes',
    fieldToPlaceholder: 'Type email then press Tab / , / Space...',
    fieldSubjectLabel: '2. Subject',
    fieldSubjectPlaceholder: 'Enter email subject...',
    fieldBodyLabel: '3. Body',
    fieldBodyHint: 'Enter for new line',
    fieldAttachLabel: '4. Attachments',
    fieldAttachHint: 'Type or drag-drop a file path then press [Tab]/[Enter] to attach • Backspace removes',
    fieldAttachPlaceholder: 'C:\\path\\to\\file.pdf then press Tab...',
    btnSendEmail: '➤ SEND EMAIL (Ctrl+S)',
    sendFooterHint: 'Ctrl+Tab / Shift+Tab / Click: Switch field  |  Tab / , / Space (To): Tag  |  Ctrl+S: Send',
    errNoRecipients: 'Please enter at least 1 recipient email!',
    errFileNotFound: (p) => `File not found: ${p}`,
    errNotAFile: (p) => `Path is not a file: ${p}`,
    errDupAttach: 'File is already attached.',
    attachedOk: (name) => `Attached: ${name}`,
    sendSuccess: 'Email sent successfully!',
    sendError: 'Failed to send email:',

    // Delete mail form
    deleteHeader: 'DELETE SENT EMAIL (BY MESSAGE-ID)',
    deleteNotice: 'Note: SMTP cannot recall emails from recipients; this only deletes your sent copy.',
    fieldMsgIdLabel: '1. Target Message-ID',
    fieldMsgIdPlaceholder: '<d81aa8fe-0d08-e1ca-7768-0a1b750efe95@gmail.com>',
    fieldPermLabel: '2. Delete option',
    fieldPermText: 'Permanently delete from Trash as well (Space / Enter / Click to toggle)',
    btnDeleteEmail: '✖ DELETE THIS EMAIL',
    deleteFooterHint: 'Ctrl+Tab / Shift+Tab / Click: Switch field  |  Enter: Execute  |  Ctrl+C: Menu',
    errEmptyId: 'Message-ID cannot be empty!',
    deleteNotFound: 'No email found with this Message-ID in Sent folder.',
    deleteMovedTrash: 'Moved to Trash',
    deletePermanent: 'Permanently deleted (removed from Trash)',
    deleteError: 'Failed to delete email:',
    confirmDeleteInView: 'Confirm delete? [y] Trash  |  [p] Permanent  |  [Esc/n] Cancel',

    // Browse & View mail
    loadHeader: 'LOAD SENT EMAILS (IMAP)',
    loadPromptLabel: 'Number of recent emails to load (empty = 15, type "all" for all):',
    loadFooterHint: 'Enter: Load emails  |  Ctrl+C / Esc: Back to Menu',
    loadError: 'Failed to load emails:',
    sentEmpty: 'Sent folder is currently empty.',
    listHeader: (count) => `SENT EMAILS (${count} messages)`,
    listEmpty: 'The list is now empty.',
    itemCounter: (cur, total) => `Item ${cur}/${total}`,
    hintList: '↑/↓ or Scroll  |  PgUp/PgDn  |  Enter/Click Open  |  q Menu',

    detailHeader: 'SENT EMAIL DETAILS',
    lblTime: 'Time      ',
    lblTo: 'To        ',
    lblSubject: 'Subject   ',
    lblMessageId: 'Message-ID',
    emailCountUnit: (n) => `${n} ${n === 1 ? 'email' : 'emails'}`,
    hintShowRecipients: '(press [m] to list each email)',
    hintHideRecipients: '(press [m] to hide list)',
    recipientsListHeader: (n) => `Recipients (${n}):`,
    noRecipients: '(No recipients)',
    noSubject: '(No subject)',
    noBody: '(No content)',
    noAttachment: 'None',
    noValue: '(None)',
    scrollInfo: (from, to, total) => `Lines ${from}-${to}/${total}`,
    btnScroll: '↑/↓ Scroll',
    btnShowRecip: '[m] Show recipients',
    btnHideRecip: '[m] Hide recipients',
    btnDelete: '[d] Delete',
    btnBackList: '[q] Back',

    // Terminal Title during loading
    titleSending: 'Sending email...',
    titleLoadingSent: 'Loading sent emails...',
    titleDeleting: 'Finding and deleting email...',
    titleSendingDiscord: 'Sending log to Discord...',

    // Discord Embed Titles
    embedInfoTitle: 'General Information',
    embedRecipientsTitle: (n) => `Recipients (${n})`,
    embedContentTitle: 'Content',
    truncatedNotice: '\n... (truncated due to Discord limit)',
  },
};

// =========================================================================
// KHỞI TẠO & CẤU HÌNH CHÍNH (TẮT HOÀN TOÀN LOG INJECT CỦA DOTENV)
// =========================================================================
process.env.DOTENV_CONFIG_QUIET = 'true';
require('dotenv').config({ quiet: true });

const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');
const { ImapFlow } = require('imapflow');
const { simpleParser } = require('mailparser');

const APP_NAME = 'google-mail-TUI';
const MIN_COLS = 100;
const MIN_ROWS = 20;

const GMAIL_USER = process.env.GMAIL_USER;
const GMAIL_PASS = process.env.GMAIL_PASS;
const SENDER_NAME = process.env.SENDER_NAME || GMAIL_USER;
const DISCORD_WEBHOOK_URL = (process.env.DISCORD_WEBHOOK_URL || '').trim();
// Avatar PNG dạng phong bì ASCII [\_/] cho Discord Webhook (có thể đổi qua DISCORD_AVATAR_URL trong .env)
const DISCORD_AVATAR_URL = (
  process.env.DISCORD_AVATAR_URL ||
  'https://dummyimage.com/256x256/111827/38bdf8.png&text=%5B%5C_%2F%5D'
).trim();

const LOG_ENV = (process.env.LOG ?? process.env.log ?? 'true').trim().toLowerCase();
const ENABLE_DISK_LOG = LOG_ENV !== 'false' && LOG_ENV !== '0' && LOG_ENV !== 'no';

const LANG_ENV = (process.env.LANGUAGE ?? process.env.language ?? 'vi').trim().toLowerCase();
const t = LANGUAGES[LANG_ENV] || LANGUAGES.vi;

const LOG_FILE = path.join(__dirname, 'log.txt');

if (!GMAIL_USER || !GMAIL_PASS) {
  console.error(`\x1b[31m${t.missingEnv}\x1b[0m`);
  process.exit(1);
}

// ================= BẢNG MÀU ANSI + HEX TRUECOLOR =================
function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

const hexFg = (hex) => {
  const [r, g, b] = hexToRgb(hex);
  return `\x1b[38;2;${r};${g};${b}m`;
};

const hexBg = (hex) => {
  const [r, g, b] = hexToRgb(hex);
  return `\x1b[48;2;${r};${g};${b}m`;
};

const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  inverse: '\x1b[7m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  gray: '\x1b[90m',
  bgCyan: '\x1b[46m',
  black: '\x1b[30m',

  emailChip: `${hexBg('#0077CC')}${hexFg('#FFFFFF')}\x1b[1m`,
  attachChip: `${hexBg('#1E7E5A')}${hexFg('#FFFFFF')}\x1b[1m`,
  tooltipBadge: `${hexBg('#F59E0B')}${hexFg('#111827')}\x1b[1m`,
  btnSendActive: `${hexBg('#1A73E8')}${hexFg('#FFFFFF')}\x1b[1m`,
  btnSendIdle: `${hexBg('#263238')}${hexFg('#90CAF9')}\x1b[1m`,
  btnDelActive: `${hexBg('#EA4335')}${hexFg('#FFFFFF')}\x1b[1m`,
  btnDelIdle: `${hexBg('#3B1D1D')}${hexFg('#F87171')}\x1b[1m`,
  inputFocusBg: hexBg('#1E293B'),
  cardFocusBg: hexBg('#111C2D'),
};

const DISCORD_COLORS = {
  success: 0x2ecc71,
  error: 0xe74c3c,
  delete: 0xe74c3c,
  info: 0x3498db,
  purple: 0x9b59b6,
  teal: 0x1abc9c,
};

// ================= TERMINAL CONTROL & SGR MOUSE =================
const enterAltScreen = () => process.stdout.write('\x1b[?1049h');
const leaveAltScreen = () => process.stdout.write('\x1b[?1049l');
const enableMouse = () => process.stdout.write('\x1b[?1000h\x1b[?1006h');
const disableMouse = () => process.stdout.write('\x1b[?1006l\x1b[?1000l');
const hideCursor = () => process.stdout.write('\x1b[?25l');
const showCursor = () => process.stdout.write('\x1b[?25h');
const setTerminalTitle = (title) => process.stdout.write(`\x1b]0;${title}\x07`);
const syncStart = '\x1b[?2026h';
const syncEnd = '\x1b[?2026l';
const rowCmd = (row, text) => `\x1b[${row};1H${text}\x1b[K`;
const cellCmd = (row, col, text) => `\x1b[${row};${col}H${text}`;

function applyBg(styledStr, bgCode) {
  if (!bgCode) return styledStr;
  return bgCode + styledStr.replace(/\x1b\[0m/g, `\x1b[0m${bgCode}`) + c.reset;
}

function getTermSize() {
  return {
    cols: process.stdout.columns || 100,
    rows: process.stdout.rows || 24,
  };
}

// ================= LOGO ASCII GMAIL (HEX TRUECOLOR) KHI THOÁT =================
function printGmailGoodbye() {
  const GMAIL_PALETTE = {
    B: hexFg('#4285F4'), // Xanh dương
    D: hexFg('#C5221F'), // Đỏ đậm
    R: hexFg('#EA4335'), // Đỏ tươi
    Y: hexFg('#FBBC04'), // Vàng
    G: hexFg('#34A853'), // Xanh lá
  };

  const LOGO_MAP = [
    '.DDDDD..................YYYYY.',
    'DDDDDDRRR............RRRYYYYYY',
    'DDDDDDRRRRR........RRRRRYYYYYY',
    'BBBBBB..RRRRR....RRRRR..GGGGGG',
    'BBBBBB....RRRRRRRRRR....GGGGGG',
    'BBBBBB......RRRRRR......GGGGGG',
    'BBBBBB........RR........GGGGGG',
    'BBBBBB..................GGGGGG',
    'BBBBBB..................GGGGGG',
    'BBBBBB..................GGGGGG',
    '.BBBBB..................GGGGG.',
  ];

  const brandLine =
    `${hexFg('#4285F4')}${c.bold}g${hexFg('#EA4335')}o${hexFg('#FBBC04')}o${hexFg('#4285F4')}g${hexFg('#34A853')}l${hexFg('#EA4335')}e` +
    `${c.white}${c.bold}-mail-TUI${c.reset}`;

  const rightTextByRow = {
    3: `${brandLine}`,
    5: `${hexFg('#FFFFFF')}${c.bold}${t.byeTitle}${c.reset}`,
    6: `${hexFg('#9CA3AF')}${t.byeSubtitle}${c.reset}`,
    8: ENABLE_DISK_LOG
      ? `${hexFg('#34A853')}● ${t.byeLogSaved}${c.reset}`
      : `${hexFg('#9CA3AF')}○ ${t.byeLogDisabled}${c.reset}`,
  };

  console.log('');
  LOGO_MAP.forEach((rowPattern, rowIdx) => {
    let rendered = '  ';
    let lastColor = '';
    for (const ch of rowPattern) {
      if (ch === '.') {
        if (lastColor) {
          rendered += c.reset;
          lastColor = '';
        }
        rendered += ' ';
      } else {
        const col = GMAIL_PALETTE[ch];
        if (col !== lastColor) {
          rendered += col;
          lastColor = col;
        }
        rendered += '█';
      }
    }
    if (lastColor) rendered += c.reset;

    const rightText = rightTextByRow[rowIdx] ? `     ${rightTextByRow[rowIdx]}` : '';
    console.log(rendered + rightText);
  });
  console.log('');
}

let hasExited = false;
function exitApp(code = 0, { showGoodbye = true, errorMsg = '' } = {}) {
  if (hasExited) return;
  hasExited = true;
  try {
    if (process.stdin.isTTY) process.stdin.setRawMode(false);
  } catch {}
  disableMouse();
  showCursor();
  leaveAltScreen();
  setTerminalTitle(APP_NAME);

  if (errorMsg) {
    console.error(errorMsg);
  } else if (showGoodbye) {
    printGmailGoodbye();
  }
  process.exit(code);
}

// ================= BỘ ĐỌC RAW INPUT + CHUỘT SGR =================
let eventQueue = [];
let eventWaiter = null;

function pushEvent(ev) {
  if (eventWaiter) {
    const resolve = eventWaiter;
    eventWaiter = null;
    resolve(ev);
    return;
  }

  if (ev.type === 'resize') {
    if (eventQueue.length > 0 && eventQueue[eventQueue.length - 1].type === 'resize') return;
    eventQueue.push(ev);
    return;
  }

  if (ev.type === 'key' && ['up', 'down', 'left', 'right', 'pageup', 'pagedown'].includes(ev.name)) {
    const sameCount = eventQueue.filter((q) => q.type === 'key' && q.name === ev.name).length;
    if (sameCount >= 2) return;
  }
  if (ev.type === 'mouse' && (ev.action === 'wheelup' || ev.action === 'wheeldown')) {
    const sameCount = eventQueue.filter((q) => q.type === 'mouse' && q.action === ev.action).length;
    if (sameCount >= 2) return;
  }

  eventQueue.push(ev);
}

function parseInputChunk(rawStr) {
  let i = 0;
  while (i < rawStr.length) {
    const ch = rawStr[i];
    const code = rawStr.charCodeAt(i);

    if (ch === '\x1b') {
      const rest = rawStr.slice(i);

      const mouseMatch = rest.match(/^\x1b\[<(\d+);(\d+);(\d+)([Mm])/);
      if (mouseMatch) {
        const btn = Number(mouseMatch[1]);
        const x = Number(mouseMatch[2]);
        const y = Number(mouseMatch[3]);
        const isPress = mouseMatch[4] === 'M';
        if (isPress) {
          if (btn === 0) pushEvent({ type: 'mouse', action: 'click', x, y });
          else if (btn === 64) pushEvent({ type: 'mouse', action: 'wheelup', x, y });
          else if (btn === 65) pushEvent({ type: 'mouse', action: 'wheeldown', x, y });
        }
        i += mouseMatch[0].length;
        continue;
      }

      const csiMatch = rest.match(/^\x1b\[([0-9;?]*)([a-zA-Z~])/);
      if (csiMatch) {
        const params = csiMatch[1];
        const final = csiMatch[2];

        if (final === 'A') pushEvent({ type: 'key', name: params === '1;5' ? 'ctrl+up' : 'up' });
        else if (final === 'B') pushEvent({ type: 'key', name: params === '1;5' ? 'ctrl+down' : 'down' });
        else if (final === 'C') pushEvent({ type: 'key', name: params === '1;5' ? 'ctrl+right' : 'right' });
        else if (final === 'D') pushEvent({ type: 'key', name: params === '1;5' ? 'ctrl+left' : 'left' });
        else if (final === 'Z') pushEvent({ type: 'key', name: 'shift+tab' });
        else if (final === 'H') pushEvent({ type: 'key', name: 'home' });
        else if (final === 'F') pushEvent({ type: 'key', name: 'end' });
        else if (final === '~') {
          if (params === '5') pushEvent({ type: 'key', name: 'pageup' });
          else if (params === '6') pushEvent({ type: 'key', name: 'pagedown' });
          else if (params === '3') pushEvent({ type: 'key', name: 'delete' });
          else if (params === '1' || params === '7') pushEvent({ type: 'key', name: 'home' });
          else if (params === '4' || params === '8') pushEvent({ type: 'key', name: 'end' });
          else if (params === '27;5;9') pushEvent({ type: 'key', name: 'ctrl+tab' });
          else if (params === '27;6;9' || params === '27;2;9') pushEvent({ type: 'key', name: 'shift+tab' });
        } else if (final === 'u') {
          if (params === '9;5') pushEvent({ type: 'key', name: 'ctrl+tab' });
          else if (params === '9;6' || params === '9;2') pushEvent({ type: 'key', name: 'shift+tab' });
          else if (params === '99;5') pushEvent({ type: 'key', name: 'ctrl+c' });
          else if (params === '115;5') pushEvent({ type: 'key', name: 'ctrl+s' });
          else if (params === '13;5') pushEvent({ type: 'key', name: 'ctrl+enter' });
        }

        i += csiMatch[0].length;
        continue;
      }

      const ss3Match = rest.match(/^\x1bO([A-Za-z])/);
      if (ss3Match) {
        const map = { A: 'up', B: 'down', C: 'right', D: 'left', H: 'home', F: 'end' };
        if (map[ss3Match[1]]) pushEvent({ type: 'key', name: map[ss3Match[1]] });
        i += ss3Match[0].length;
        continue;
      }

      if (i + 1 === rawStr.length) {
        pushEvent({ type: 'key', name: 'escape' });
        i += 1;
        continue;
      }

      i += 2;
      continue;
    }

    if (code === 0x03) {
      pushEvent({ type: 'key', name: 'ctrl+c' });
      i++;
      continue;
    }
    if (code === 0x09) {
      pushEvent({ type: 'key', name: 'tab' });
      i++;
      continue;
    }
    if (code === 0x0d || code === 0x0a) {
      pushEvent({ type: 'key', name: 'enter' });
      if (code === 0x0d && rawStr.charCodeAt(i + 1) === 0x0a) i++;
      i++;
      continue;
    }
    if (code === 0x08 || code === 0x7f) {
      pushEvent({ type: 'key', name: 'backspace' });
      i++;
      continue;
    }
    if (code === 0x13) {
      pushEvent({ type: 'key', name: 'ctrl+s' });
      i++;
      continue;
    }
    if (code < 0x20) {
      i++;
      continue;
    }

    let j = i;
    while (j < rawStr.length) {
      const cCode = rawStr.charCodeAt(j);
      if (cCode < 0x20 || cCode === 0x7f) break;
      j++;
    }
    const textChunk = rawStr.slice(i, j);
    if (textChunk) {
      pushEvent({ type: 'text', text: textChunk });
    }
    i = j;
  }
}

function initInputManager() {
  if (process.stdin.isTTY) process.stdin.setRawMode(true);
  process.stdin.resume();

  process.stdin.on('data', (buf) => {
    parseInputChunk(buf.toString('utf8'));
  });

  process.stdout.on('resize', () => {
    pushEvent({ type: 'resize' });
  });
}

function nextEvent() {
  if (eventQueue.length > 0) {
    return Promise.resolve(eventQueue.shift());
  }
  return new Promise((resolve) => {
    eventWaiter = resolve;
  });
}

// ================= TIỆN ÍCH ĐO ĐỘ RỘNG HIỂN THỊ =================
const ANSI_REGEX = /\x1b\[[0-9;]*m/g;
const stripAnsi = (str) => String(str).replace(ANSI_REGEX, '');

function sanitizeText(str) {
  return String(str)
    .replace(/\x1b\[[0-9;?]*[a-zA-Z]/g, '')
    .replace(/\t/g, '  ')
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '');
}

function charDisplayWidth(cp) {
  if (
    cp === 0x200d ||
    (cp >= 0x0300 && cp <= 0x036f) ||
    (cp >= 0xfe00 && cp <= 0xfe0f) ||
    (cp >= 0x1ab0 && cp <= 0x1aff) ||
    (cp >= 0x1dc0 && cp <= 0x1dff) ||
    (cp >= 0x20d0 && cp <= 0x20ff) ||
    (cp >= 0xfe20 && cp <= 0xfe2f)
  ) {
    return 0;
  }
  if (
    cp >= 0x1f000 ||
    (cp >= 0x1100 && cp <= 0x115f) ||
    (cp >= 0x2e80 && cp <= 0xa4cf && cp !== 0x303f) ||
    (cp >= 0xac00 && cp <= 0xd7a3) ||
    (cp >= 0xf900 && cp <= 0xfaff) ||
    (cp >= 0xfe10 && cp <= 0xfe19) ||
    (cp >= 0xfe30 && cp <= 0xfe6f) ||
    (cp >= 0xff00 && cp <= 0xff60) ||
    (cp >= 0xffe0 && cp <= 0xffe6)
  ) {
    return 2;
  }
  return 1;
}

function stringWidth(str) {
  const clean = stripAnsi(str);
  let w = 0;
  for (const ch of clean) {
    w += charDisplayWidth(ch.codePointAt(0));
  }
  return w;
}

function fitWidth(str, maxCols) {
  const clean = sanitizeText(str);
  if (maxCols <= 0) return '';
  if (stringWidth(clean) <= maxCols) return clean;
  if (maxCols <= 3) {
    let out = '';
    let w = 0;
    for (const ch of clean) {
      const cw = charDisplayWidth(ch.codePointAt(0));
      if (w + cw > maxCols) break;
      out += ch;
      w += cw;
    }
    return out;
  }
  let out = '';
  let w = 0;
  const limit = maxCols - 3;
  for (const ch of clean) {
    const cw = charDisplayWidth(ch.codePointAt(0));
    if (w + cw > limit) break;
    out += ch;
    w += cw;
  }
  return out + '...';
}

function padEndWidth(str, targetCols) {
  const w = stringWidth(str);
  if (w >= targetCols) return str;
  return str + ' '.repeat(targetCols - w);
}

function centerPlain(str, width) {
  const fitted = fitWidth(str, width);
  const w = stringWidth(fitted);
  const left = Math.max(0, Math.floor((width - w) / 2));
  const right = Math.max(0, width - w - left);
  return ' '.repeat(left) + fitted + ' '.repeat(right);
}

function centerStyled(styledStr, width) {
  const w = stringWidth(styledStr);
  if (w >= width) return styledStr;
  const left = Math.floor((width - w) / 2);
  const right = width - w - left;
  return ' '.repeat(left) + styledStr + ' '.repeat(right);
}

function wrapLinesByWidth(text, maxCols) {
  const limit = Math.max(10, maxCols);
  const clean = sanitizeText(text);
  const result = [];

  for (const rawLine of clean.split(/\r?\n/)) {
    if (stringWidth(rawLine) <= limit) {
      result.push(rawLine);
      continue;
    }
    let current = '';
    let w = 0;
    for (const ch of rawLine) {
      const cw = charDisplayWidth(ch.codePointAt(0));
      if (w + cw > limit && current.length > 0) {
        result.push(current);
        current = ch;
        w = cw;
      } else {
        current += ch;
        w += cw;
      }
    }
    if (current) result.push(current);
  }
  return result;
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderTextInputWithCursor(text, cursorIdx, maxWidth, isFocused, placeholder = '') {
  const safeWidth = Math.max(8, maxWidth);
  if (!text && !isFocused) {
    return `${c.gray}${fitWidth(placeholder, safeWidth)}${c.reset}`;
  }
  if (!isFocused) {
    return `${c.white}${fitWidth(text, safeWidth)}${c.reset}`;
  }

  const chars = Array.from(text);
  const cur = Math.max(0, Math.min(cursorIdx, chars.length));

  let start = 0;
  let widthUpToCur = 0;
  for (let k = 0; k < cur; k++) {
    widthUpToCur += charDisplayWidth(chars[k].codePointAt(0));
  }
  const budget = Math.max(4, safeWidth - 1);
  if (widthUpToCur > budget) {
    let w = 0;
    start = cur;
    while (start > 0) {
      const cw = charDisplayWidth(chars[start - 1].codePointAt(0));
      if (w + cw > budget) break;
      w += cw;
      start--;
    }
  }

  let out = '';
  let usedWidth = 0;
  for (let k = start; k < chars.length; k++) {
    const ch = chars[k];
    const cw = charDisplayWidth(ch.codePointAt(0));
    if (usedWidth + cw > safeWidth) break;
    if (k === cur) {
      out += `${c.inverse}${ch}${c.reset}${c.inputFocusBg}${c.white}`;
    } else {
      out += ch;
    }
    usedWidth += cw;
  }

  if (cur === chars.length && usedWidth < safeWidth) {
    out += `${c.inverse} ${c.reset}${c.inputFocusBg}`;
    usedWidth += 1;
  }

  return `${c.white}${out}`;
}

// ================= MÀN HÌNH CẢNH BÁO TERMINAL QUÁ NHỎ (< 100x20) =================
function renderTooSmallScreen(cols, rows) {
  hideCursor();
  const Y = `${c.yellow}${c.bold}`;
  const R = `${c.red}${c.bold}`;
  const Z = c.reset;

  const art = [
    { raw: '     _     ', styled: `${Y}     _     ${Z}` },
    { raw: '    / \\    ', styled: `${Y}    / \\    ${Z}` },
    { raw: '   / ! \\   ', styled: `${Y}   / ${R}!${Y} \\   ${Z}` },
    { raw: '  /  !  \\  ', styled: `${Y}  /  ${R}!${Y}  \\  ${Z}` },
    { raw: ' /   .   \\ ', styled: `${Y} /   ${R}.${Y}   \\ ${Z}` },
    { raw: '/_________\\', styled: `${Y}/_________\\${Z}` },
  ];

  const msg1 = fitWidth(t.tooSmallLine1, Math.max(1, cols - 2));
  const msg2 = fitWidth(t.tooSmallLine2(cols, rows, MIN_COLS, MIN_ROWS), Math.max(1, cols - 2));
  const hint = fitWidth(t.tooSmallHint, Math.max(1, cols - 2));

  const lines = [];
  if (rows >= 11 && cols >= 13) {
    for (const a of art) {
      const pad = ' '.repeat(Math.max(0, Math.floor((cols - a.raw.length) / 2)));
      lines.push(pad + a.styled);
    }
    lines.push('');
  } else if (cols >= 5) {
    const mini = `${Y}/${R}!${Y}\\${Z}`;
    const pad = ' '.repeat(Math.max(0, Math.floor((cols - 3) / 2)));
    lines.push(pad + mini);
  }

  lines.push(`${c.red}${c.bold}${centerPlain(msg1, Math.max(1, cols - 1))}${Z}`);
  if (rows >= 4) lines.push(`${c.yellow}${centerPlain(msg2, Math.max(1, cols - 1))}${Z}`);
  if (rows >= 6) lines.push(`${c.gray}${centerPlain(hint, Math.max(1, cols - 1))}${Z}`);

  const topPad = Math.max(0, Math.floor((rows - lines.length) / 2));
  let buf = syncStart + '\x1b[2J';
  for (let r = 1; r <= rows; r++) {
    const idx = r - 1 - topPad;
    const content = idx >= 0 && idx < lines.length ? lines[idx] : '';
    buf += rowCmd(r, content);
  }
  buf += syncEnd;
  process.stdout.write(buf);
}

// ================= HEADER & FOOTER CHUNG =================
function buildHeaderLines(title, cols) {
  const innerWidth = Math.max(10, cols - 2);
  const topBorder = `${c.cyan}${c.bold}╔${'═'.repeat(innerWidth)}╗${c.reset}`;
  const midLine = `${c.cyan}${c.bold}║${c.reset}${c.magenta}${c.bold}${centerPlain(title, innerWidth)}${c.reset}${c.cyan}${c.bold}║${c.reset}`;
  const botBorder = `${c.cyan}${c.bold}╚${'═'.repeat(innerWidth)}╝${c.reset}`;

  const leftPlain = ` ${t.accountLabel}: ${GMAIL_USER}`;
  const leftStyled = ` ${c.dim}${t.accountLabel}:${c.reset} ${c.yellow}${GMAIL_USER}${c.reset}`;

  const webhookPlain = DISCORD_WEBHOOK_URL ? `● ${t.webhookOn}` : `○ ${t.webhookOff}`;
  const webhookStyled = DISCORD_WEBHOOK_URL
    ? `${c.green}● ${t.webhookOn}${c.reset}`
    : `${c.gray}○ ${t.webhookOff}${c.reset}`;

  const logPlain = ENABLE_DISK_LOG ? `● ${t.diskLogOn}` : `○ ${t.diskLogOff}`;
  const logStyled = ENABLE_DISK_LOG
    ? `${c.green}● ${t.diskLogOn}${c.reset}`
    : `${c.gray}○ ${t.diskLogOff}${c.reset}`;

  const rightPlain = `${webhookPlain}  |  ${logPlain} `;
  const rightStyled = `${webhookStyled}  ${c.gray}|${c.reset}  ${logStyled} `;

  const gap = Math.max(2, cols - stringWidth(leftPlain) - stringWidth(rightPlain));
  const infoLine = leftStyled + ' '.repeat(gap) + rightStyled;
  const sep = `${c.gray}${'─'.repeat(cols)}${c.reset}`;

  return [topBorder, midLine, botBorder, infoLine, sep];
}

function buildFormTopBar(title, cols) {
  const tooltipPlain = ` ◄ ${t.tooltipBackMenu} `;
  const tooltipStyled = `${c.tooltipBadge}${tooltipPlain}${c.reset}`;
  const titleStyled = `${c.magenta}${c.bold}${title}${c.reset}`;
  const rightPlain = `${GMAIL_USER} `;
  const rightStyled = `${c.yellow}${GMAIL_USER}${c.reset} `;

  const leftW = stringWidth(tooltipPlain);
  const titleW = stringWidth(title);
  const rightW = stringWidth(rightPlain);

  const totalRemain = Math.max(2, cols - leftW - titleW - rightW);
  const gap1 = Math.max(1, Math.floor(totalRemain / 2));
  const gap2 = Math.max(1, totalRemain - gap1);

  const row1 = `${tooltipStyled}${' '.repeat(gap1)}${titleStyled}${' '.repeat(gap2)}${rightStyled}`;
  const row2 = `${c.cyan}${'═'.repeat(cols)}${c.reset}`;
  return {
    lines: [row1, row2],
    tooltipWidth: leftW,
  };
}

function buildFooterBar(leftStyled, rightStyled, cols) {
  const safeCols = cols - 1;
  const lLen = stringWidth(leftStyled);
  const rLen = stringWidth(rightStyled);
  const gap = safeCols - lLen - rLen - 2;

  if (rightStyled && gap >= 1) {
    return ` ${leftStyled}${' '.repeat(gap)}${rightStyled}`;
  }
  if (rightStyled) {
    return ` ${leftStyled}  ${rightStyled}`;
  }
  return ` ${leftStyled}`;
}

async function waitMessageScreen(title, messageLines, hintMsg = t.pressAnyKey) {
  let needFullRedraw = true;
  hideCursor();

  while (true) {
    const { cols, rows } = getTermSize();
    if (cols < MIN_COLS || rows < MIN_ROWS) {
      renderTooSmallScreen(cols, rows);
      const ev = await nextEvent();
      if (ev.type === 'key' && ev.name === 'ctrl+c') exitApp(0);
      if (ev.type === 'text' && ev.text.toLowerCase() === 'q') exitApp(0);
      needFullRedraw = true;
      continue;
    }

    if (needFullRedraw) {
      const header = buildHeaderLines(title, cols);
      const footerSep = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
      const footerBar = buildFooterBar(`${c.gray}${hintMsg}${c.reset}`, '', cols);

      let buf = syncStart + '\x1b[2J';
      header.forEach((line, i) => {
        buf += rowCmd(i + 1, line);
      });

      const bodyStart = header.length + 1;
      const bodyEnd = rows - 2;
      for (let r = bodyStart; r <= bodyEnd; r++) {
        const idx = r - bodyStart - 1;
        const text = idx >= 0 && idx < messageLines.length ? ` ${messageLines[idx]}` : '';
        buf += rowCmd(r, text);
      }

      buf += rowCmd(rows - 1, footerSep);
      buf += rowCmd(rows, footerBar);
      buf += syncEnd;
      process.stdout.write(buf);
      needFullRedraw = false;
    }

    const ev = await nextEvent();
    if (ev.type === 'resize') {
      needFullRedraw = true;
      continue;
    }
    if (ev.type === 'mouse' && ev.action !== 'click') continue;
    return;
  }
}

// ================= VÒNG TRÒN XOAY ASCII + TERMINAL TITLE =================
const CIRCLE_NODES = [
  [0, 6], [0, 9],
  [1, 11],
  [2, 12],
  [3, 11],
  [4, 9], [4, 6], [4, 3],
  [3, 1],
  [2, 0],
  [1, 1],
  [0, 3],
];

function renderAsciiCircleFrame(tick) {
  const { cols: termCols, rows: termRows } = getTermSize();
  const rows = 5;
  const cols = 13;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(' '));
  const total = CIRCLE_NODES.length;

  for (let i = 0; i < total; i++) {
    const [r, col] = CIRCLE_NODES[i];
    const dist = (tick - i + total) % total;

    if (dist === 0) grid[r][col] = `${c.bold}${c.cyan}@${c.reset}`;
    else if (dist === 1) grid[r][col] = `${c.cyan}O${c.reset}`;
    else if (dist === 2) grid[r][col] = `${c.blue}o${c.reset}`;
    else if (dist === 3) grid[r][col] = `${c.dim}${c.cyan}*${c.reset}`;
    else grid[r][col] = `${c.gray}.${c.reset}`;
  }

  const padLeft = ' '.repeat(Math.max(0, Math.floor((termCols - cols) / 2)));
  const topRow = Math.max(1, Math.floor((termRows - rows) / 2) + 1);

  let buf = syncStart;
  for (let r = 0; r < rows; r++) {
    const targetRow = topRow + r;
    if (targetRow <= termRows) {
      buf += rowCmd(targetRow, padLeft + grid[r].join(''));
    }
  }
  buf += syncEnd;
  process.stdout.write(buf);
}

async function withAsciiSpinner(statusTitle, asyncTask) {
  setTerminalTitle(`${APP_NAME} — ${statusTitle}`);
  hideCursor();
  process.stdout.write('\x1b[2J');

  let tick = 0;
  const onResize = () => {
    process.stdout.write('\x1b[2J');
    renderAsciiCircleFrame(tick);
  };
  process.stdout.on('resize', onResize);

  renderAsciiCircleFrame(tick);
  const timer = setInterval(() => {
    tick = (tick + 1) % CIRCLE_NODES.length;
    renderAsciiCircleFrame(tick);
  }, 75);

  try {
    return await asyncTask();
  } finally {
    clearInterval(timer);
    process.stdout.off('resize', onResize);
    setTerminalTitle(APP_NAME);
    eventQueue = [];
  }
}

// ================= TIỆN ÍCH THỜI GIAN, LOG & DISCORD WEBHOOK =================
function formatTimestamp(date = new Date()) {
  const d = new Date(date);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function truncateText(text, maxLen = 3800) {
  if (!text) return '';
  return text.length > maxLen ? text.slice(0, maxLen) + t.truncatedNotice : text;
}

function appendDiskLog(timestamp, content) {
  if (!ENABLE_DISK_LOG) return;
  const block = `====================\n${timestamp}\n${content}\n`;
  fs.appendFileSync(LOG_FILE, block, 'utf8');
}

async function postDiscordEmbed(embed) {
  if (!DISCORD_WEBHOOK_URL) return;
  try {
    const payload = {
      username: APP_NAME,
      embeds: [embed],
    };
    if (DISCORD_AVATAR_URL) {
      payload.avatar_url = DISCORD_AVATAR_URL;
    }

    const res = await fetch(DISCORD_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  } catch (err) {
    appendDiskLog(formatTimestamp(), `[DISCORD WEBHOOK WARNING] ${err.message}`);
  }
}

async function sendDiscordLog(timestamp, content, level = 'info') {
  if (!DISCORD_WEBHOOK_URL) return;

  await postDiscordEmbed({
    title: `${APP_NAME} | ${GMAIL_USER}`,
    description: `\`\`\`\n${truncateText(content, 3800)}\n\`\`\``,
    color: DISCORD_COLORS[level] || DISCORD_COLORS.info,
    footer: { text: `Timestamp: ${timestamp}` },
  });
}

async function sendMailViewDiscordEmbeds(mail, timestamp) {
  if (!DISCORD_WEBHOOK_URL) return;

  const attachmentsText =
    mail.attachments.length > 0 ? mail.attachments.join(', ') : t.noAttachment;

  const infoText = [
    `Seq: #${mail.seq}`,
    `${t.lblTime.trim()}: ${mail.timeStr}`,
    `From: ${mail.from}`,
    `${t.lblSubject.trim()}: ${mail.subject}`,
    `${t.lblMessageId.trim()}: ${mail.messageId}`,
    `Total Recipients: ${mail.toList.length}`,
    `Attachments: ${attachmentsText}`,
  ].join('\n');

  await postDiscordEmbed({
    title: t.embedInfoTitle,
    description: `\`\`\`\n${truncateText(infoText, 3800)}\n\`\`\``,
    color: DISCORD_COLORS.info,
    footer: { text: `${APP_NAME} | ${timestamp}` },
  });

  const recipientsText =
    mail.toList.length > 0 ? mail.toList.join('\n') : t.noRecipients;

  await postDiscordEmbed({
    title: t.embedRecipientsTitle(mail.toList.length),
    description: `\`\`\`\n${truncateText(recipientsText, 3800)}\n\`\`\``,
    color: DISCORD_COLORS.purple,
    footer: { text: `${APP_NAME} | ${timestamp}` },
  });

  await postDiscordEmbed({
    title: t.embedContentTitle,
    description: `\`\`\`\n${truncateText(mail.body, 3800)}\n\`\`\``,
    color: DISCORD_COLORS.teal,
    footer: { text: `${APP_NAME} | ${timestamp}` },
  });
}

async function writeLog(content, { level = 'info', sendDiscord = true } = {}) {
  const ts = formatTimestamp();
  appendDiskLog(ts, content);
  if (sendDiscord) {
    await sendDiscordLog(ts, content, level);
  }
  return ts;
}

// ================= SMTP & IMAP CLIENT =================
function createTransporter() {
  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user: GMAIL_USER, pass: GMAIL_PASS },
  });
}

function createImapClient() {
  return new ImapFlow({
    host: 'imap.gmail.com',
    port: 993,
    secure: true,
    auth: { user: GMAIL_USER, pass: GMAIL_PASS },
    logger: false,
  });
}

async function getSpecialBoxes(client) {
  const mailboxes = await client.list();
  const sentBox = mailboxes.find((b) => b.specialUse === '\\Sent');
  const trashBox = mailboxes.find((b) => b.specialUse === '\\Trash');
  return {
    sentPath: sentBox ? sentBox.path : '[Gmail]/Sent Mail',
    trashPath: trashBox ? trashBox.path : '[Gmail]/Trash',
  };
}

function extractBody(parsed) {
  if (parsed.text && parsed.text.trim()) return sanitizeText(parsed.text.trim());
  if (parsed.html) {
    return sanitizeText(
      parsed.html
        .replace(/<style[\s\S]*?<\/style>/gi, '')
        .replace(/<script[\s\S]*?<\/script>/gi, '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
    );
  }
  return t.noBody;
}

// ================= 1. FORM GỬI MAIL TƯƠNG TÁC =================
function buildChipsInputLine(chips, chipStyle, inputText, inputCursor, isFocused, boxWidth, placeholder) {
  const innerMax = Math.max(12, boxWidth);
  const renderedChips = chips.map((label) => ({
    styled: `${chipStyle} ${label} ${c.reset}`,
    width: stringWidth(label) + 2,
  }));

  const inputMinWidth = isFocused ? Math.min(28, Math.floor(innerMax * 0.4)) : 12;
  const maxChipsBudget = Math.max(0, innerMax - inputMinWidth);

  const visibleChips = [];
  let chipsWidth = 0;
  let hiddenCount = 0;

  for (let i = renderedChips.length - 1; i >= 0; i--) {
    const item = renderedChips[i];
    const sepW = visibleChips.length > 0 ? 1 : 0;
    if (chipsWidth + item.width + sepW <= maxChipsBudget) {
      visibleChips.unshift(item);
      chipsWidth += item.width + sepW;
    } else {
      hiddenCount = i + 1;
      break;
    }
  }

  let prefix = '';
  let prefixWidth = 0;
  if (hiddenCount > 0) {
    const moreLabel = `«+${hiddenCount} `;
    prefix += `${c.cyan}${c.bold}${moreLabel}${c.reset}`;
    prefixWidth += moreLabel.length;
  }
  if (visibleChips.length > 0) {
    prefix += visibleChips.map((x) => x.styled).join(' ') + ' ';
    prefixWidth += chipsWidth + 1;
  }

  const remainForInput = Math.max(6, innerMax - prefixWidth);
  const activeBg = isFocused ? c.inputFocusBg : '';
  const inputPart = renderTextInputWithCursor(
    inputText,
    inputCursor,
    remainForInput,
    isFocused,
    chips.length === 0 ? placeholder : ''
  );

  const combined = `${activeBg}${prefix}${activeBg}${inputPart}${c.reset}`;
  return padEndWidth(combined, innerMax);
}

async function handleSendMail() {
  const recipients = [];
  let toInput = '';
  let toCursor = 0;

  let subject = '';
  let subjectCursor = 0;

  let bodyLines = [''];
  let bodyRow = 0;
  let bodyCol = 0;
  let bodyScroll = 0;

  const attachments = [];
  let attachInput = '';
  let attachCursor = 0;

  // 0: To, 1: Subject, 2: Body, 3: Attachments, 4: Send Button
  let focus = 0;
  let statusMsg = '';
  let statusColor = c.yellow;
  let needClear = true;
  let hitBoxes = [];

  function addRecipientToken(token) {
    const email = token.trim();
    if (!email) return false;
    if (!recipients.includes(email)) {
      recipients.push(email);
      return true;
    }
    return false;
  }

  function commitToInput() {
    const raw = toInput.trim();
    if (!raw) return false;
    const parts = raw.split(/[,;\s]+/).filter(Boolean);
    let added = false;
    for (const email of parts) {
      if (addRecipientToken(email)) added = true;
    }
    toInput = '';
    toCursor = 0;
    return added;
  }

  // Hỗ trợ tách thẻ ngay lập tức bằng Tab, dấu phẩy (,), hoặc dấu cách (Space) — kể cả khi dán nhiều email
  function handleToTextInsert(rawText) {
    const chars = Array.from(toInput);
    const inserted = Array.from(rawText);
    chars.splice(toCursor, 0, ...inserted);
    const combined = chars.join('');

    if (/[,;\s]/.test(rawText)) {
      const endsWithSep = /[,;\s]$/.test(combined);
      const parts = combined.split(/[,;\s]+/).filter(Boolean);

      if (endsWithSep) {
        for (const p of parts) addRecipientToken(p);
        toInput = '';
        toCursor = 0;
      } else {
        for (let k = 0; k < parts.length - 1; k++) {
          addRecipientToken(parts[k]);
        }
        toInput = parts[parts.length - 1] || '';
        toCursor = Array.from(toInput).length;
      }
      statusMsg = '';
    } else {
      toInput = combined;
      toCursor += inserted.length;
      statusMsg = '';
    }
  }

  function commitAttachInput() {
    const cleaned = attachInput.trim().replace(/^["']+|["']+$/g, '');
    if (!cleaned) return false;

    const resolved = path.resolve(cleaned);
    if (!fs.existsSync(resolved)) {
      statusMsg = t.errFileNotFound(cleaned);
      statusColor = c.red;
      return false;
    }
    const stat = fs.statSync(resolved);
    if (!stat.isFile()) {
      statusMsg = t.errNotAFile(cleaned);
      statusColor = c.red;
      return false;
    }
    if (attachments.some((a) => a.path === resolved)) {
      statusMsg = t.errDupAttach;
      statusColor = c.yellow;
      attachInput = '';
      attachCursor = 0;
      return false;
    }

    const name = path.basename(resolved);
    attachments.push({ path: resolved, name, sizeStr: formatFileSize(stat.size) });
    attachInput = '';
    attachCursor = 0;
    statusMsg = t.attachedOk(name);
    statusColor = c.green;
    return true;
  }

  async function doSubmit() {
    commitToInput();
    if (attachInput.trim()) commitAttachInput();

    if (recipients.length === 0) {
      statusMsg = t.errNoRecipients;
      statusColor = c.red;
      focus = 0;
      return false;
    }

    const bodyText = bodyLines.join('\n');
    const result = await withAsciiSpinner(t.titleSending, async () => {
      const transporter = createTransporter();
      try {
        const info = await transporter.sendMail({
          from: `"${SENDER_NAME}" <${GMAIL_USER}>`,
          to: recipients.join(', '),
          subject,
          text: bodyText,
          attachments: attachments.map((a) => ({
            filename: a.name,
            path: a.path,
          })),
        });

        const resultLog = [
          '[ACTION] SEND MAIL - SUCCESS',
          `From: ${GMAIL_USER}`,
          `To (${recipients.length}): ${recipients.join(', ')}`,
          `Subject: ${subject}`,
          `Attachments (${attachments.length}): ${
            attachments.length > 0 ? attachments.map((a) => a.name).join(', ') : t.noAttachment
          }`,
          `Message-ID: ${info.messageId}`,
        ].join('\n');

        await writeLog(resultLog, { level: 'success', sendDiscord: true });
        return { ok: true, messageId: info.messageId };
      } catch (err) {
        const errLog = `[ACTION] SEND MAIL - ERROR\nTo: ${recipients.join(', ')}\nDetail: ${err.message}`;
        await writeLog(errLog, { level: 'error', sendDiscord: true });
        return { ok: false, error: err.message };
      }
    });

    if (result.ok) {
      await waitMessageScreen(t.sendHeader, [
        `${c.green}${c.bold}✔ ${t.sendSuccess}${c.reset}`,
        `${c.dim}To:${c.reset} ${c.white}${recipients.join(', ')}${c.reset}`,
        `${c.dim}Attachments:${c.reset} ${c.cyan}${
          attachments.length > 0 ? attachments.map((a) => a.name).join(', ') : t.noAttachment
        }${c.reset}`,
        `${c.dim}Message-ID:${c.reset} ${c.yellow}${result.messageId}${c.reset}`,
      ]);
      return true;
    } else {
      await waitMessageScreen(t.sendHeader, [
        `${c.red}${c.bold}✖ ${t.sendError}${c.reset} ${result.error}`,
      ]);
      needClear = true;
      return false;
    }
  }

  hideCursor();
  while (true) {
    const { cols, rows } = getTermSize();
    if (cols < MIN_COLS || rows < MIN_ROWS) {
      renderTooSmallScreen(cols, rows);
      const ev = await nextEvent();
      if (ev.type === 'key' && ev.name === 'ctrl+c') return;
      needClear = true;
      continue;
    }

    const topBar = buildFormTopBar(t.sendHeader, cols);
    const boxWidth = cols - 4;
    const footerSep = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
    const footerBar = buildFooterBar(`${c.cyan}${t.sendFooterHint}${c.reset}`, '', cols);

    const bodyViewHeight = Math.max(4, rows - 13);
    if (bodyRow < bodyScroll) bodyScroll = bodyRow;
    if (bodyRow >= bodyScroll + bodyViewHeight) bodyScroll = bodyRow - bodyViewHeight + 1;
    bodyScroll = Math.max(0, Math.min(bodyScroll, Math.max(0, bodyLines.length - bodyViewHeight)));

    hitBoxes = [];
    let curRow = 1;
    let buf = syncStart + (needClear ? '\x1b[2J' : '');
    needClear = false;

    // Row 1-2: Tooltip + Top bar
    buf += rowCmd(curRow, topBar.lines[0]);
    hitBoxes.push({ target: 'back', y1: curRow, y2: curRow, x1: 1, x2: topBar.tooltipWidth });
    curRow++;
    buf += rowCmd(curRow++, topBar.lines[1]);

    // Field 0: Người nhận (To)
    const toStartRow = curRow;
    const toIndicator = focus === 0 ? `${c.cyan}${c.bold}❯${c.reset}` : ' ';
    const toLabelLine = ` ${toIndicator} ${focus === 0 ? c.cyan + c.bold : c.white}${t.fieldToLabel}${c.reset}  ${c.yellow}${c.dim}${fitWidth(t.fieldToHint, cols - 28)}${c.reset}`;
    buf += rowCmd(curRow++, toLabelLine);

    const toBoxContent = buildChipsInputLine(
      recipients,
      c.emailChip,
      toInput,
      toCursor,
      focus === 0,
      boxWidth,
      t.fieldToPlaceholder
    );
    const toBorderColor = focus === 0 ? c.cyan : c.gray;
    buf += rowCmd(curRow++, ` ${toBorderColor}│${c.reset} ${toBoxContent} ${toBorderColor}│${c.reset}`);
    hitBoxes.push({ target: 0, y1: toStartRow, y2: curRow - 1, x1: 1, x2: cols });

    // Field 1: Tiêu đề (Subject)
    const subStartRow = curRow;
    const subIndicator = focus === 1 ? `${c.cyan}${c.bold}❯${c.reset}` : ' ';
    buf += rowCmd(curRow++, ` ${subIndicator} ${focus === 1 ? c.cyan + c.bold : c.white}${t.fieldSubjectLabel}${c.reset}`);
    const subBg = focus === 1 ? c.inputFocusBg : '';
    const subInner = padEndWidth(
      `${subBg}${renderTextInputWithCursor(subject, subjectCursor, boxWidth, focus === 1, t.fieldSubjectPlaceholder)}${c.reset}`,
      boxWidth
    );
    const subBorder = focus === 1 ? c.cyan : c.gray;
    buf += rowCmd(curRow++, ` ${subBorder}│${c.reset} ${subBg}${subInner}${c.reset} ${subBorder}│${c.reset}`);
    hitBoxes.push({ target: 1, y1: subStartRow, y2: curRow - 1, x1: 1, x2: cols });

    // Field 2: Nội dung (Body)
    const bodyStartRow = curRow;
    const bodyIndicator = focus === 2 ? `${c.cyan}${c.bold}❯${c.reset}` : ' ';
    buf += rowCmd(
      curRow++,
      ` ${bodyIndicator} ${focus === 2 ? c.cyan + c.bold : c.white}${t.fieldBodyLabel}${c.reset}  ${c.gray}(${t.fieldBodyHint} • ${bodyRow + 1}/${bodyLines.length})${c.reset}`
    );
    const bodyBorder = focus === 2 ? c.cyan : c.gray;
    const bodyBg = focus === 2 ? c.inputFocusBg : '';

    for (let i = 0; i < bodyViewHeight; i++) {
      const lineIdx = bodyScroll + i;
      const rawLine = lineIdx < bodyLines.length ? bodyLines[lineIdx] : '';
      const isCursorLine = focus === 2 && lineIdx === bodyRow;
      let inner;
      if (isCursorLine) {
        inner = padEndWidth(
          `${bodyBg}${renderTextInputWithCursor(rawLine, bodyCol, boxWidth, true, '')}${c.reset}`,
          boxWidth
        );
      } else {
        inner = padEndWidth(`${bodyBg}${c.white}${fitWidth(rawLine, boxWidth)}${c.reset}`, boxWidth);
      }
      buf += rowCmd(curRow++, ` ${bodyBorder}│${c.reset} ${bodyBg}${inner}${c.reset} ${bodyBorder}│${c.reset}`);
    }
    hitBoxes.push({ target: 2, y1: bodyStartRow, y2: curRow - 1, x1: 1, x2: cols });

    // Field 3: File đính kèm (Attachments)
    const attStartRow = curRow;
    const attIndicator = focus === 3 ? `${c.cyan}${c.bold}❯${c.reset}` : ' ';
    buf += rowCmd(
      curRow++,
      ` ${attIndicator} ${focus === 3 ? c.cyan + c.bold : c.white}${t.fieldAttachLabel}${c.reset}  ${c.gray}${fitWidth(t.fieldAttachHint, cols - 38)}${c.reset}`
    );
    const attLabels = attachments.map((a) => `📎 ${a.name} (${a.sizeStr})`);
    const attBoxContent = buildChipsInputLine(
      attLabels,
      c.attachChip,
      attachInput,
      attachCursor,
      focus === 3,
      boxWidth,
      t.fieldAttachPlaceholder
    );
    const attBorder = focus === 3 ? c.cyan : c.gray;
    buf += rowCmd(curRow++, ` ${attBorder}│${c.reset} ${attBoxContent} ${attBorder}│${c.reset}`);
    hitBoxes.push({ target: 3, y1: attStartRow, y2: curRow - 1, x1: 1, x2: cols });

    while (curRow < rows - 2) {
      buf += rowCmd(curRow++, '');
    }

    // Field 4: Nút Gửi Email
    const btnRow = rows - 2;
    const btnPlain = `  ${t.btnSendEmail}  `;
    const btnStyled = focus === 4 ? `${c.btnSendActive}${btnPlain}${c.reset}` : `${c.btnSendIdle}${btnPlain}${c.reset}`;
    const statusStyled = statusMsg ? `   ${statusColor}${fitWidth(statusMsg, cols - btnPlain.length - 8)}${c.reset}` : '';
    buf += rowCmd(btnRow, `  ${btnStyled}${statusStyled}`);
    hitBoxes.push({ target: 4, y1: btnRow, y2: btnRow, x1: 3, x2: 3 + stringWidth(btnPlain) });

    buf += rowCmd(rows - 1, footerSep);
    buf += rowCmd(rows, footerBar);
    buf += syncEnd;
    process.stdout.write(buf);

    const ev = await nextEvent();
    if (ev.type === 'resize') {
      needClear = true;
      continue;
    }

    if (ev.type === 'mouse') {
      if (ev.action === 'click') {
        const hit = hitBoxes.find(
          (b) => ev.y >= b.y1 && ev.y <= b.y2 && ev.x >= b.x1 && ev.x <= b.x2
        );
        if (hit) {
          if (hit.target === 'back') return;
          if (hit.target === 4) {
            focus = 4;
            const sent = await doSubmit();
            if (sent) return;
          } else {
            focus = hit.target;
          }
        }
      } else if (ev.action === 'wheelup' && focus === 2 && bodyRow > 0) {
        bodyRow--;
        bodyCol = Math.min(bodyCol, Array.from(bodyLines[bodyRow]).length);
      } else if (ev.action === 'wheeldown' && focus === 2 && bodyRow < bodyLines.length - 1) {
        bodyRow++;
        bodyCol = Math.min(bodyCol, Array.from(bodyLines[bodyRow]).length);
      }
      continue;
    }

    if (ev.type === 'key') {
      if (ev.name === 'ctrl+c') return;

      if (ev.name === 'ctrl+s') {
        const sent = await doSubmit();
        if (sent) return;
        continue;
      }

      if (ev.name === 'ctrl+tab' || ev.name === 'ctrl+down') {
        focus = (focus + 1) % 5;
        continue;
      }
      if (ev.name === 'shift+tab' || ev.name === 'ctrl+up') {
        focus = (focus + 4) % 5;
        continue;
      }

      if (focus === 0) {
        const chars = Array.from(toInput);
        if (ev.name === 'tab') {
          if (toInput.trim()) {
            commitToInput();
            statusMsg = '';
          } else {
            focus = 1;
          }
        } else if (ev.name === 'enter') {
          if (toInput.trim()) commitToInput();
          else focus = 1;
        } else if (ev.name === 'down') {
          focus = 1;
        } else if (ev.name === 'up') {
          focus = 4;
        } else if (ev.name === 'left' && toCursor > 0) {
          toCursor--;
        } else if (ev.name === 'right' && toCursor < chars.length) {
          toCursor++;
        } else if (ev.name === 'home') {
          toCursor = 0;
        } else if (ev.name === 'end') {
          toCursor = chars.length;
        } else if (ev.name === 'backspace') {
          if (toCursor > 0) {
            chars.splice(toCursor - 1, 1);
            toInput = chars.join('');
            toCursor--;
          } else if (toInput.length === 0 && recipients.length > 0) {
            recipients.pop();
          }
        } else if (ev.name === 'delete' && toCursor < chars.length) {
          chars.splice(toCursor, 1);
          toInput = chars.join('');
        }
      } else if (focus === 1) {
        const chars = Array.from(subject);
        if (ev.name === 'tab' || ev.name === 'enter' || ev.name === 'down') {
          focus = 2;
        } else if (ev.name === 'up') {
          focus = 0;
        } else if (ev.name === 'left' && subjectCursor > 0) {
          subjectCursor--;
        } else if (ev.name === 'right' && subjectCursor < chars.length) {
          subjectCursor++;
        } else if (ev.name === 'home') {
          subjectCursor = 0;
        } else if (ev.name === 'end') {
          subjectCursor = chars.length;
        } else if (ev.name === 'backspace' && subjectCursor > 0) {
          chars.splice(subjectCursor - 1, 1);
          subject = chars.join('');
          subjectCursor--;
        } else if (ev.name === 'delete' && subjectCursor < chars.length) {
          chars.splice(subjectCursor, 1);
          subject = chars.join('');
        }
      } else if (focus === 2) {
        const chars = Array.from(bodyLines[bodyRow]);
        if (ev.name === 'enter') {
          const leftPart = chars.slice(0, bodyCol).join('');
          const rightPart = chars.slice(bodyCol).join('');
          bodyLines[bodyRow] = leftPart;
          bodyLines.splice(bodyRow + 1, 0, rightPart);
          bodyRow++;
          bodyCol = 0;
        } else if (ev.name === 'tab') {
          chars.splice(bodyCol, 0, ' ', ' ');
          bodyLines[bodyRow] = chars.join('');
          bodyCol += 2;
        } else if (ev.name === 'up') {
          if (bodyRow > 0) {
            bodyRow--;
            bodyCol = Math.min(bodyCol, Array.from(bodyLines[bodyRow]).length);
          } else {
            focus = 1;
          }
        } else if (ev.name === 'down') {
          if (bodyRow < bodyLines.length - 1) {
            bodyRow++;
            bodyCol = Math.min(bodyCol, Array.from(bodyLines[bodyRow]).length);
          } else {
            focus = 3;
          }
        } else if (ev.name === 'left') {
          if (bodyCol > 0) {
            bodyCol--;
          } else if (bodyRow > 0) {
            bodyRow--;
            bodyCol = Array.from(bodyLines[bodyRow]).length;
          }
        } else if (ev.name === 'right') {
          if (bodyCol < chars.length) {
            bodyCol++;
          } else if (bodyRow < bodyLines.length - 1) {
            bodyRow++;
            bodyCol = 0;
          }
        } else if (ev.name === 'home') {
          bodyCol = 0;
        } else if (ev.name === 'end') {
          bodyCol = chars.length;
        } else if (ev.name === 'backspace') {
          if (bodyCol > 0) {
            chars.splice(bodyCol - 1, 1);
            bodyLines[bodyRow] = chars.join('');
            bodyCol--;
          } else if (bodyRow > 0) {
            const prevChars = Array.from(bodyLines[bodyRow - 1]);
            const newCol = prevChars.length;
            bodyLines[bodyRow - 1] = bodyLines[bodyRow - 1] + bodyLines[bodyRow];
            bodyLines.splice(bodyRow, 1);
            bodyRow--;
            bodyCol = newCol;
          }
        } else if (ev.name === 'delete') {
          if (bodyCol < chars.length) {
            chars.splice(bodyCol, 1);
            bodyLines[bodyRow] = chars.join('');
          } else if (bodyRow < bodyLines.length - 1) {
            bodyLines[bodyRow] = bodyLines[bodyRow] + bodyLines[bodyRow + 1];
            bodyLines.splice(bodyRow + 1, 1);
          }
        }
      } else if (focus === 3) {
        const chars = Array.from(attachInput);
        if (ev.name === 'tab' || ev.name === 'enter') {
          if (attachInput.trim()) {
            commitAttachInput();
          } else {
            focus = 4;
          }
        } else if (ev.name === 'down') {
          focus = 4;
        } else if (ev.name === 'up') {
          focus = 2;
        } else if (ev.name === 'left' && attachCursor > 0) {
          attachCursor--;
        } else if (ev.name === 'right' && attachCursor < chars.length) {
          attachCursor++;
        } else if (ev.name === 'home') {
          attachCursor = 0;
        } else if (ev.name === 'end') {
          attachCursor = chars.length;
        } else if (ev.name === 'backspace') {
          if (attachCursor > 0) {
            chars.splice(attachCursor - 1, 1);
            attachInput = chars.join('');
            attachCursor--;
          } else if (attachInput.length === 0 && attachments.length > 0) {
            attachments.pop();
            statusMsg = '';
          }
        } else if (ev.name === 'delete' && attachCursor < chars.length) {
          chars.splice(attachCursor, 1);
          attachInput = chars.join('');
        }
      } else if (focus === 4) {
        if (ev.name === 'enter') {
          const sent = await doSubmit();
          if (sent) return;
        } else if (ev.name === 'tab' || ev.name === 'down') {
          focus = 0;
        } else if (ev.name === 'up') {
          focus = 3;
        }
      }
      continue;
    }

    if (ev.type === 'text') {
      if (focus === 0) {
        handleToTextInsert(ev.text);
      } else if (focus === 1) {
        const chars = Array.from(subject);
        const inserted = Array.from(ev.text);
        chars.splice(subjectCursor, 0, ...inserted);
        subject = chars.join('');
        subjectCursor += inserted.length;
      } else if (focus === 2) {
        const chars = Array.from(bodyLines[bodyRow]);
        const inserted = Array.from(ev.text);
        chars.splice(bodyCol, 0, ...inserted);
        bodyLines[bodyRow] = chars.join('');
        bodyCol += inserted.length;
      } else if (focus === 3) {
        const chars = Array.from(attachInput);
        const inserted = Array.from(ev.text);
        chars.splice(attachCursor, 0, ...inserted);
        attachInput = chars.join('');
        attachCursor += inserted.length;
        statusMsg = '';
      } else if (focus === 4 && ev.text === ' ') {
        const sent = await doSubmit();
        if (sent) return;
      }
    }
  }
}

// ================= 2. XÓA MAIL (FORM TUI + TOOLTIP + EMBED ĐỎ) =================
async function deleteMailCore(rawId, isPermanent) {
  let targetId = rawId.trim();
  if (!targetId.startsWith('<')) targetId = `<${targetId}`;
  if (!targetId.endsWith('>')) targetId = `${targetId}>`;

  return await withAsciiSpinner(t.titleDeleting, async () => {
    const client = createImapClient();

    try {
      await client.connect();
      const { sentPath, trashPath } = await getSpecialBoxes(client);

      let moved = false;
      const sentLock = await client.getMailboxLock(sentPath);
      try {
        const uids = await client.search({ header: { 'message-id': targetId } }, { uid: true });
        if (uids && uids.length > 0) {
          await client.messageMove(uids, trashPath, { uid: true });
          moved = true;
        }
      } finally {
        sentLock.release();
      }

      if (!moved) {
        const notFoundLog = `[ACTION] DELETE MAIL - NOT FOUND\nMessage-ID: ${targetId}`;
        await writeLog(notFoundLog, { level: 'delete', sendDiscord: true });
        await client.logout();
        return { ok: false, message: t.deleteNotFound };
      }

      let statusText = t.deleteMovedTrash;
      if (isPermanent) {
        const trashLock = await client.getMailboxLock(trashPath);
        try {
          const trashUids = await client.search({ header: { 'message-id': targetId } }, { uid: true });
          if (trashUids && trashUids.length > 0) {
            await client.messageDelete(trashUids, { uid: true });
            statusText = t.deletePermanent;
          }
        } finally {
          trashLock.release();
        }
      }

      await client.logout();

      const successLog = [
        '[ACTION] DELETE MAIL - SUCCESS',
        `Message-ID: ${targetId}`,
        `Status: ${statusText}`,
      ].join('\n');

      await writeLog(successLog, { level: 'delete', sendDiscord: true });
      return { ok: true, message: statusText };
    } catch (err) {
      const errLog = `[ACTION] DELETE MAIL - ERROR\nMessage-ID: ${targetId}\nDetail: ${err.message}`;
      await writeLog(errLog, { level: 'delete', sendDiscord: true });
      return { ok: false, message: `${t.deleteError} ${err.message}` };
    }
  });
}

async function handleDeleteMailMenu() {
  let msgId = '';
  let msgCursor = 0;
  let permanent = false;
  let focus = 0;
  let errorMsg = '';
  let needClear = true;
  let hitBoxes = [];

  async function doDelete() {
    if (!msgId.trim()) {
      errorMsg = t.errEmptyId;
      focus = 0;
      return false;
    }
    const res = await deleteMailCore(msgId, permanent);
    await waitMessageScreen(t.deleteHeader, [
      res.ok
        ? `${c.green}${c.bold}✔ ${res.message}!${c.reset}`
        : `${c.red}${c.bold}✖ ${res.message}${c.reset}`,
    ]);
    return res.ok;
  }

  hideCursor();
  while (true) {
    const { cols, rows } = getTermSize();
    if (cols < MIN_COLS || rows < MIN_ROWS) {
      renderTooSmallScreen(cols, rows);
      const ev = await nextEvent();
      if (ev.type === 'key' && ev.name === 'ctrl+c') return;
      needClear = true;
      continue;
    }

    const topBar = buildFormTopBar(t.deleteHeader, cols);
    const boxWidth = cols - 4;
    const footerSep = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
    const footerBar = buildFooterBar(`${c.cyan}${t.deleteFooterHint}${c.reset}`, '', cols);

    hitBoxes = [];
    let curRow = 1;
    let buf = syncStart + (needClear ? '\x1b[2J' : '');
    needClear = false;

    buf += rowCmd(curRow, topBar.lines[0]);
    hitBoxes.push({ target: 'back', y1: curRow, y2: curRow, x1: 1, x2: topBar.tooltipWidth });
    curRow++;
    buf += rowCmd(curRow++, topBar.lines[1]);

    buf += rowCmd(curRow++, '');
    buf += rowCmd(curRow++, ` ${c.yellow}${fitWidth(t.deleteNotice, cols - 2)}${c.reset}`);
    buf += rowCmd(curRow++, '');

    const idStart = curRow;
    const ind0 = focus === 0 ? `${c.cyan}${c.bold}❯${c.reset}` : ' ';
    buf += rowCmd(curRow++, ` ${ind0} ${focus === 0 ? c.cyan + c.bold : c.white}${t.fieldMsgIdLabel}${c.reset}`);
    const bg0 = focus === 0 ? c.inputFocusBg : '';
    const inner0 = padEndWidth(
      `${bg0}${renderTextInputWithCursor(msgId, msgCursor, boxWidth, focus === 0, t.fieldMsgIdPlaceholder)}${c.reset}`,
      boxWidth
    );
    const bdr0 = focus === 0 ? c.cyan : c.gray;
    buf += rowCmd(curRow++, ` ${bdr0}│${c.reset} ${bg0}${inner0}${c.reset} ${bdr0}│${c.reset}`);
    hitBoxes.push({ target: 0, y1: idStart, y2: curRow - 1, x1: 1, x2: cols });

    buf += rowCmd(curRow++, '');

    const permStart = curRow;
    const ind1 = focus === 1 ? `${c.cyan}${c.bold}❯${c.reset}` : ' ';
    buf += rowCmd(curRow++, ` ${ind1} ${focus === 1 ? c.cyan + c.bold : c.white}${t.fieldPermLabel}${c.reset}`);
    const checkBox = permanent
      ? `${c.red}${c.bold}[✔]${c.reset}`
      : `${c.gray}[ ]${c.reset}`;
    const permRowStyled = focus === 1
      ? `${c.inputFocusBg}   ${checkBox} ${c.white}${c.bold}${t.fieldPermText}${c.reset}`
      : `   ${checkBox} ${c.white}${t.fieldPermText}${c.reset}`;
    buf += rowCmd(curRow++, permRowStyled);
    hitBoxes.push({ target: 1, y1: permStart, y2: curRow - 1, x1: 1, x2: cols });

    buf += rowCmd(curRow++, '');

    const btnRow = curRow++;
    const btnPlain = `  ${t.btnDeleteEmail}  `;
    const btnStyled = focus === 2 ? `${c.btnDelActive}${btnPlain}${c.reset}` : `${c.btnDelIdle}${btnPlain}${c.reset}`;
    const errStyled = errorMsg ? `   ${c.red}${fitWidth(errorMsg, cols - btnPlain.length - 8)}${c.reset}` : '';
    buf += rowCmd(btnRow, `  ${btnStyled}${errStyled}`);
    hitBoxes.push({ target: 2, y1: btnRow, y2: btnRow, x1: 3, x2: 3 + stringWidth(btnPlain) });

    while (curRow <= rows - 2) {
      buf += rowCmd(curRow++, '');
    }

    buf += rowCmd(rows - 1, footerSep);
    buf += rowCmd(rows, footerBar);
    buf += syncEnd;
    process.stdout.write(buf);

    const ev = await nextEvent();
    if (ev.type === 'resize') {
      needClear = true;
      continue;
    }

    if (ev.type === 'mouse' && ev.action === 'click') {
      const hit = hitBoxes.find(
        (b) => ev.y >= b.y1 && ev.y <= b.y2 && ev.x >= b.x1 && ev.x <= b.x2
      );
      if (hit) {
        if (hit.target === 'back') return;
        if (hit.target === 1) {
          focus = 1;
          permanent = !permanent;
        } else if (hit.target === 2) {
          focus = 2;
          const ok = await doDelete();
          if (ok) return;
          needClear = true;
        } else {
          focus = hit.target;
        }
      }
      continue;
    }

    if (ev.type === 'key') {
      if (ev.name === 'ctrl+c') return;

      if (ev.name === 'ctrl+tab' || ev.name === 'ctrl+down' || ev.name === 'tab') {
        focus = (focus + 1) % 3;
        continue;
      }
      if (ev.name === 'shift+tab' || ev.name === 'ctrl+up') {
        focus = (focus + 2) % 3;
        continue;
      }

      if (focus === 0) {
        const chars = Array.from(msgId);
        if (ev.name === 'enter' || ev.name === 'down') focus = 1;
        else if (ev.name === 'up') focus = 2;
        else if (ev.name === 'left' && msgCursor > 0) msgCursor--;
        else if (ev.name === 'right' && msgCursor < chars.length) msgCursor++;
        else if (ev.name === 'home') msgCursor = 0;
        else if (ev.name === 'end') msgCursor = chars.length;
        else if (ev.name === 'backspace' && msgCursor > 0) {
          chars.splice(msgCursor - 1, 1);
          msgId = chars.join('');
          msgCursor--;
        } else if (ev.name === 'delete' && msgCursor < chars.length) {
          chars.splice(msgCursor, 1);
          msgId = chars.join('');
        }
      } else if (focus === 1) {
        if (ev.name === 'enter') permanent = !permanent;
        else if (ev.name === 'down') focus = 2;
        else if (ev.name === 'up') focus = 0;
      } else if (focus === 2) {
        if (ev.name === 'enter') {
          const ok = await doDelete();
          if (ok) return;
          needClear = true;
        } else if (ev.name === 'down') focus = 0;
        else if (ev.name === 'up') focus = 1;
      }
      continue;
    }

    if (ev.type === 'text') {
      if (focus === 0) {
        const chars = Array.from(msgId);
        const inserted = Array.from(ev.text);
        chars.splice(msgCursor, 0, ...inserted);
        msgId = chars.join('');
        msgCursor += inserted.length;
        errorMsg = '';
      } else if (focus === 1 && ev.text === ' ') {
        permanent = !permanent;
      } else if (focus === 2 && ev.text === ' ') {
        const ok = await doDelete();
        if (ok) return;
        needClear = true;
      }
    }
  }
}

// ================= 3. XEM CHI TIẾT MAIL (CHỈ RENDER VÙNG NỘI DUNG) =================
async function showMailDetail(mail) {
  const viewLog = [
    '[ACTION] VIEW MAIL DETAIL',
    `Seq: #${mail.seq}`,
    `Time: ${mail.timeStr}`,
    `From: ${mail.from}`,
    `Subject: ${mail.subject}`,
    `Message-ID: ${mail.messageId}`,
    `Recipient Count: ${mail.toList.length}`,
    `Recipients:\n${mail.toList.join('\n') || t.noRecipients}`,
    `Content:\n${mail.body}`,
  ].join('\n');

  const ts = await writeLog(viewLog, { sendDiscord: false });

  if (DISCORD_WEBHOOK_URL) {
    await withAsciiSpinner(t.titleSendingDiscord, async () => {
      await sendMailViewDiscordEmbeds(mail, ts);
    });
  }

  let showRecipients = false;
  let confirmDeleteMode = false;
  let scrollOffset = 0;
  let needFullRedraw = true;
  let needContentOnly = false;
  let needMetaToRedraw = false;

  let cachedCols = 0;
  let cachedShowRecipients = null;
  let cachedScrollableLines = [];

  function getScrollableLines(cols) {
    if (cachedCols === cols && cachedShowRecipients === showRecipients) {
      return cachedScrollableLines;
    }
    const divider = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
    const lines = [];
    if (showRecipients) {
      lines.push(` ${c.magenta}${c.bold}${t.recipientsListHeader(mail.toList.length)}${c.reset}`);
      if (mail.toList.length === 0) {
        lines.push(`  ${c.gray}${t.noRecipients}${c.reset}`);
      } else {
        for (const email of mail.toList) {
          lines.push(`  ${c.green}${fitWidth(email, cols - 3)}${c.reset}`);
        }
      }
      lines.push(divider);
    }

    for (const line of wrapLinesByWidth(mail.body, cols - 2)) {
      lines.push(` ${line}`);
    }

    cachedCols = cols;
    cachedShowRecipients = showRecipients;
    cachedScrollableLines = lines;
    return lines;
  }

  hideCursor();
  while (true) {
    const { cols, rows } = getTermSize();
    if (cols < MIN_COLS || rows < MIN_ROWS) {
      renderTooSmallScreen(cols, rows);
      const ev = await nextEvent();
      if (ev.type === 'key' && ev.name === 'ctrl+c') exitApp(0);
      if (ev.type === 'text' && ev.text.toLowerCase() === 'q') exitApp(0);
      needFullRedraw = true;
      continue;
    }

    const header = buildHeaderLines(t.detailHeader, cols);
    const divider = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
    const valWidth = Math.max(15, cols - 15);
    const toHint = showRecipients
      ? `${c.yellow}${t.hintHideRecipients}${c.reset}`
      : `${c.gray}${t.hintShowRecipients}${c.reset}`;

    const toLine = ` ${c.cyan}${t.lblTo} :${c.reset} ${c.green}${c.bold}${t.emailCountUnit(mail.toList.length)}${c.reset} ${toHint}`;
    const metaLines = [
      ` ${c.cyan}${t.lblTime} :${c.reset} ${c.white}${fitWidth(mail.timeStr, valWidth)}${c.reset}`,
      toLine,
      ` ${c.cyan}${t.lblSubject} :${c.reset} ${c.bold}${c.white}${fitWidth(mail.subject, valWidth)}${c.reset}`,
      ` ${c.cyan}${t.lblMessageId} :${c.reset} ${c.yellow}${fitWidth(mail.messageId, valWidth)}${c.reset}`,
      divider,
    ];

    const contentStartRow = header.length + metaLines.length + 1;
    const contentEndRow = rows - 2;
    const viewportHeight = Math.max(1, contentEndRow - contentStartRow + 1);

    const scrollableLines = getScrollableLines(cols);
    const maxScroll = Math.max(0, scrollableLines.length - viewportHeight);
    scrollOffset = Math.max(0, Math.min(scrollOffset, maxScroll));

    const leftFooter = confirmDeleteMode
      ? `${c.red}${c.bold}${t.confirmDeleteInView}${c.reset}`
      : `${c.bgCyan}${c.black}${c.bold} ${t.btnScroll} ${c.reset}  ` +
        `${c.magenta}${c.bold}${showRecipients ? t.btnHideRecip : t.btnShowRecip}${c.reset}  ` +
        `${c.red}${c.bold}${t.btnDelete}${c.reset}  ` +
        `${c.yellow}${c.bold}${t.btnBackList}${c.reset}`;

    const visibleEnd = Math.min(scrollOffset + viewportHeight, scrollableLines.length);
    const rightFooter =
      !confirmDeleteMode && scrollableLines.length > viewportHeight
        ? `${c.gray}${t.scrollInfo(scrollOffset + 1, visibleEnd, scrollableLines.length)}${c.reset}`
        : '';

    const footerBar = buildFooterBar(leftFooter, rightFooter, cols);

    if (needFullRedraw) {
      let buf = syncStart + '\x1b[2J';
      header.forEach((line, i) => {
        buf += rowCmd(i + 1, line);
      });
      metaLines.forEach((line, i) => {
        buf += rowCmd(header.length + 1 + i, line);
      });
      for (let i = 0; i < viewportHeight; i++) {
        buf += rowCmd(contentStartRow + i, scrollableLines[scrollOffset + i] || '');
      }
      buf += rowCmd(rows - 1, divider);
      buf += rowCmd(rows, footerBar);
      buf += syncEnd;
      process.stdout.write(buf);

      needFullRedraw = false;
      needContentOnly = false;
      needMetaToRedraw = false;
    } else if (needContentOnly || needMetaToRedraw) {
      let buf = syncStart;
      if (needMetaToRedraw) {
        buf += rowCmd(header.length + 2, toLine);
      }
      for (let i = 0; i < viewportHeight; i++) {
        buf += rowCmd(contentStartRow + i, scrollableLines[scrollOffset + i] || '');
      }
      buf += rowCmd(rows, footerBar);
      buf += syncEnd;
      process.stdout.write(buf);

      needContentOnly = false;
      needMetaToRedraw = false;
    }

    const ev = await nextEvent();
    if (ev.type === 'resize') {
      needFullRedraw = true;
      continue;
    }

    if (confirmDeleteMode) {
      if (ev.type === 'key' && (ev.name === 'escape' || ev.name === 'ctrl+c')) {
        confirmDeleteMode = false;
        needContentOnly = true;
      } else if (ev.type === 'text') {
        const ch = ev.text.toLowerCase();
        if (ch === 'y' || ch === 'p') {
          confirmDeleteMode = false;
          const res = await deleteMailCore(mail.messageId, ch === 'p');
          await waitMessageScreen(t.detailHeader, [
            res.ok
              ? `${c.green}${c.bold}✔ ${res.message}!${c.reset}`
              : `${c.red}${c.bold}✖ ${res.message}${c.reset}`,
          ]);
          if (res.ok) return { deleted: true };
          needFullRedraw = true;
        } else {
          confirmDeleteMode = false;
          needContentOnly = true;
        }
      }
      continue;
    }

    if (ev.type === 'mouse') {
      if (ev.action === 'wheelup' && scrollOffset > 0) {
        scrollOffset = Math.max(0, scrollOffset - 3);
        needContentOnly = true;
      } else if (ev.action === 'wheeldown' && scrollOffset < maxScroll) {
        scrollOffset = Math.min(maxScroll, scrollOffset + 3);
        needContentOnly = true;
      }
      continue;
    }

    if (ev.type === 'key') {
      if (ev.name === 'ctrl+c') exitApp(0);
      if (ev.name === 'up' && scrollOffset > 0) {
        scrollOffset--;
        needContentOnly = true;
      } else if (ev.name === 'down' && scrollOffset < maxScroll) {
        scrollOffset++;
        needContentOnly = true;
      } else if (ev.name === 'pageup') {
        const next = Math.max(0, scrollOffset - viewportHeight);
        if (next !== scrollOffset) {
          scrollOffset = next;
          needContentOnly = true;
        }
      } else if (ev.name === 'pagedown') {
        const next = Math.min(maxScroll, scrollOffset + viewportHeight);
        if (next !== scrollOffset) {
          scrollOffset = next;
          needContentOnly = true;
        }
      } else if (ev.name === 'escape') {
        return { deleted: false };
      }
    } else if (ev.type === 'text') {
      const ch = ev.text.toLowerCase();
      if (ch === 'm') {
        showRecipients = !showRecipients;
        scrollOffset = 0;
        needMetaToRedraw = true;
        needContentOnly = true;
      } else if (ch === 'q') {
        return { deleted: false };
      } else if (ch === 'd') {
        confirmDeleteMode = true;
        needContentOnly = true;
      }
    }
  }
}

// ================= 4. DANH SÁCH MAIL ĐÃ GỬI (CHỈ RENDER VÙNG LIST) =================
async function promptSentLimitScreen() {
  let input = '';
  let cursor = 0;
  let needClear = true;

  hideCursor();
  while (true) {
    const { cols, rows } = getTermSize();
    if (cols < MIN_COLS || rows < MIN_ROWS) {
      renderTooSmallScreen(cols, rows);
      const ev = await nextEvent();
      if (ev.type === 'key' && ev.name === 'ctrl+c') return null;
      needClear = true;
      continue;
    }

    const header = buildHeaderLines(t.loadHeader, cols);
    const boxWidth = Math.min(50, cols - 6);
    const footerSep = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
    const footerBar = buildFooterBar(`${c.cyan}${t.loadFooterHint}${c.reset}`, '', cols);

    let buf = syncStart + (needClear ? '\x1b[2J' : '');
    needClear = false;
    header.forEach((line, i) => {
      buf += rowCmd(i + 1, line);
    });

    let r = header.length + 1;
    buf += rowCmd(r++, '');
    buf += rowCmd(r++, ` ${c.cyan}${t.loadPromptLabel}${c.reset}`);
    const inner = padEndWidth(
      `${c.inputFocusBg}${renderTextInputWithCursor(input, cursor, boxWidth, true, '15')}${c.reset}`,
      boxWidth
    );
    buf += rowCmd(r++, ` ${c.cyan}│${c.reset} ${c.inputFocusBg}${inner}${c.reset} ${c.cyan}│${c.reset}`);
    while (r <= rows - 2) buf += rowCmd(r++, '');
    buf += rowCmd(rows - 1, footerSep);
    buf += rowCmd(rows, footerBar);
    buf += syncEnd;
    process.stdout.write(buf);

    const ev = await nextEvent();
    if (ev.type === 'resize') {
      needClear = true;
      continue;
    }
    if (ev.type === 'key') {
      if (ev.name === 'ctrl+c' || ev.name === 'escape') return null;
      if (ev.name === 'enter') return input.trim().toLowerCase();
      const chars = Array.from(input);
      if (ev.name === 'backspace' && cursor > 0) {
        chars.splice(cursor - 1, 1);
        input = chars.join('');
        cursor--;
      } else if (ev.name === 'left' && cursor > 0) cursor--;
      else if (ev.name === 'right' && cursor < chars.length) cursor++;
    } else if (ev.type === 'text') {
      const chars = Array.from(input);
      const ins = Array.from(ev.text);
      chars.splice(cursor, 0, ...ins);
      input = chars.join('');
      cursor += ins.length;
    }
  }
}

function formatMailListRow(mail, isSelected, cols) {
  const prefixWidth = 27;
  const previewMax = Math.max(10, cols - prefixWidth - 1);
  const preview = fitWidth(mail.previewFull, previewMax);

  if (isSelected) {
    const plain = fitWidth(` ❯ [${mail.timeStr}] - ${preview}`, cols);
    return `${c.bgCyan}${c.black}${c.bold}${padEndWidth(plain, cols)}${c.reset}`;
  }
  return `   ${c.gray}[${mail.timeStr}]${c.reset} - ${c.white}${preview}${c.reset}`;
}

async function handleReadSent() {
  const limitInput = await promptSentLimitScreen();
  if (limitInput === null) return;

  const loadResult = await withAsciiSpinner(t.titleLoadingSent, async () => {
    const client = createImapClient();
    const mails = [];

    try {
      await client.connect();
      const { sentPath } = await getSpecialBoxes(client);
      const lock = await client.getMailboxLock(sentPath);

      try {
        const total = client.mailbox.exists;
        if (total > 0) {
          let range = '1:*';
          if (limitInput !== 'all') {
            const limit = parseInt(limitInput, 10) || 15;
            const start = Math.max(1, total - limit + 1);
            range = `${start}:*`;
          }

          for await (const msg of client.fetch(range, { envelope: true, source: true })) {
            const parsed = await simpleParser(msg.source);
            const body = extractBody(parsed);
            const previewFull = body.replace(/\s+/g, ' ').trim();

            const toList =
              msg.envelope.to && msg.envelope.to.length > 0
                ? msg.envelope.to.map((r) => r.address).filter(Boolean)
                : (parsed.to?.value || []).map((r) => r.address).filter(Boolean);

            const fromAddr =
              msg.envelope.from?.map((f) => f.address).filter(Boolean).join(', ') || GMAIL_USER;

            const attachments = (parsed.attachments || []).map((a) => a.filename || 'unnamed');

            mails.push({
              seq: msg.seq,
              timeStr: formatTimestamp(msg.envelope.date),
              messageId: msg.envelope.messageId || t.noValue,
              from: fromAddr,
              toList,
              subject: sanitizeText(parsed.subject || t.noSubject),
              attachments,
              previewFull,
              body,
            });
          }

          mails.reverse();
        }

        const summaryLog = [
          '[ACTION] BROWSE SENT LIST',
          `Loaded: ${mails.length}/${total}`,
        ].join('\n');
        await writeLog(summaryLog, { sendDiscord: false });
      } finally {
        lock.release();
      }

      await client.logout();
      return { ok: true, mails };
    } catch (err) {
      const errLog = `[ACTION] BROWSE SENT LIST - ERROR\nDetail: ${err.message}`;
      await writeLog(errLog, { sendDiscord: false });
      return { ok: false, error: err.message };
    }
  });

  if (!loadResult.ok) {
    await waitMessageScreen(t.loadHeader, [
      `${c.red}✖ ${t.loadError}${c.reset} ${loadResult.error}`,
    ]);
    return;
  }

  const mails = loadResult.mails;
  if (mails.length === 0) {
    await waitMessageScreen(t.loadHeader, [`${c.yellow}${t.sentEmpty}${c.reset}`]);
    return;
  }

  let selectedIdx = 0;
  let windowStart = 0;
  let prevSelectedIdx = -1;
  let prevWindowStart = -1;
  let needFullRedraw = true;

  hideCursor();
  while (true) {
    if (mails.length === 0) {
      await waitMessageScreen(t.listHeader(0), [`${c.yellow}${t.listEmpty}${c.reset}`], t.pressBackMenu);
      return;
    }

    const { cols, rows } = getTermSize();
    if (cols < MIN_COLS || rows < MIN_ROWS) {
      renderTooSmallScreen(cols, rows);
      const ev = await nextEvent();
      if (ev.type === 'key' && ev.name === 'ctrl+c') exitApp(0);
      if (ev.type === 'text' && ev.text.toLowerCase() === 'q') exitApp(0);
      needFullRedraw = true;
      continue;
    }

    const header = buildHeaderLines(t.listHeader(mails.length), cols);
    const listStartRow = header.length + 1;
    const listEndRow = rows - 2;
    const pageSize = Math.max(1, listEndRow - listStartRow + 1);

    selectedIdx = Math.max(0, Math.min(selectedIdx, mails.length - 1));

    if (selectedIdx < windowStart) windowStart = selectedIdx;
    else if (selectedIdx >= windowStart + pageSize) windowStart = selectedIdx - pageSize + 1;
    windowStart = Math.max(0, Math.min(windowStart, Math.max(0, mails.length - pageSize)));

    const footerSep = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
    const footerBar = buildFooterBar(
      `${c.cyan}${t.hintList}${c.reset}`,
      `${c.gray}${t.itemCounter(selectedIdx + 1, mails.length)}${c.reset}`,
      cols
    );

    if (needFullRedraw) {
      let buf = syncStart + '\x1b[2J';
      header.forEach((line, i) => {
        buf += rowCmd(i + 1, line);
      });
      for (let i = 0; i < pageSize; i++) {
        const idx = windowStart + i;
        const rowStr = idx < mails.length ? formatMailListRow(mails[idx], idx === selectedIdx, cols) : '';
        buf += rowCmd(listStartRow + i, rowStr);
      }
      buf += rowCmd(rows - 1, footerSep);
      buf += rowCmd(rows, footerBar);
      buf += syncEnd;
      process.stdout.write(buf);

      needFullRedraw = false;
      prevWindowStart = windowStart;
      prevSelectedIdx = selectedIdx;
    } else if (windowStart !== prevWindowStart) {
      let buf = syncStart;
      for (let i = 0; i < pageSize; i++) {
        const idx = windowStart + i;
        const rowStr = idx < mails.length ? formatMailListRow(mails[idx], idx === selectedIdx, cols) : '';
        buf += rowCmd(listStartRow + i, rowStr);
      }
      buf += rowCmd(rows, footerBar);
      buf += syncEnd;
      process.stdout.write(buf);

      prevWindowStart = windowStart;
      prevSelectedIdx = selectedIdx;
    } else if (selectedIdx !== prevSelectedIdx) {
      let buf = syncStart;
      if (prevSelectedIdx >= windowStart && prevSelectedIdx < windowStart + pageSize) {
        const oldRow = listStartRow + (prevSelectedIdx - windowStart);
        buf += rowCmd(oldRow, formatMailListRow(mails[prevSelectedIdx], false, cols));
      }
      const newRow = listStartRow + (selectedIdx - windowStart);
      buf += rowCmd(newRow, formatMailListRow(mails[selectedIdx], true, cols));
      buf += rowCmd(rows, footerBar);
      buf += syncEnd;
      process.stdout.write(buf);

      prevSelectedIdx = selectedIdx;
    }

    const ev = await nextEvent();
    if (ev.type === 'resize') {
      needFullRedraw = true;
      continue;
    }

    if (ev.type === 'mouse') {
      if (ev.action === 'wheelup') {
        selectedIdx = Math.max(0, selectedIdx - 1);
      } else if (ev.action === 'wheeldown') {
        selectedIdx = Math.min(mails.length - 1, selectedIdx + 1);
      } else if (ev.action === 'click' && ev.y >= listStartRow && ev.y <= listEndRow) {
        const clickedIdx = windowStart + (ev.y - listStartRow);
        if (clickedIdx >= 0 && clickedIdx < mails.length) {
          if (clickedIdx === selectedIdx) {
            const res = await showMailDetail(mails[selectedIdx]);
            if (res && res.deleted) mails.splice(selectedIdx, 1);
            hideCursor();
            needFullRedraw = true;
          } else {
            selectedIdx = clickedIdx;
          }
        }
      }
      continue;
    }

    if (ev.type === 'key') {
      if (ev.name === 'ctrl+c') exitApp(0);
      if (ev.name === 'up') {
        selectedIdx = selectedIdx > 0 ? selectedIdx - 1 : mails.length - 1;
      } else if (ev.name === 'down') {
        selectedIdx = selectedIdx < mails.length - 1 ? selectedIdx + 1 : 0;
      } else if (ev.name === 'pageup') {
        selectedIdx = Math.max(0, selectedIdx - pageSize);
      } else if (ev.name === 'pagedown') {
        selectedIdx = Math.min(mails.length - 1, selectedIdx + pageSize);
      } else if (ev.name === 'enter') {
        const res = await showMailDetail(mails[selectedIdx]);
        if (res && res.deleted) mails.splice(selectedIdx, 1);
        hideCursor();
        needFullRedraw = true;
      } else if (ev.name === 'escape') {
        return;
      }
    } else if (ev.type === 'text' && ev.text.toLowerCase() === 'q') {
      return;
    }
  }
}

// ================= BIỂU TƯỢNG ASCII HEX CHO 4 Ô MENU CHÍNH =================
function buildMenuTiles() {
  const sky = hexFg('#38BDF8');
  const lightSky = hexFg('#E0F2FE');
  const deepBlue = hexFg('#0284C7');
  const slate = hexFg('#64748B');
  const silver = hexFg('#CBD5E1');

  const gBlue = hexFg('#4285F4');
  const gDarkRed = hexFg('#C5221F');
  const gRed = hexFg('#EA4335');
  const gYellow = hexFg('#FBBC04');
  const gGreen = hexFg('#34A853');
  const eyeWhite = hexFg('#F8FAFC');

  const binRed = hexFg('#EF4444');
  const binGray = hexFg('#94A3B8');
  const amber = hexFg('#F59E0B');
  const warmYel = hexFg('#FDE047');

  return [
    {
      label: t.menuSend,
      accentHex: '#38BDF8',
      action: handleSendMail,
      // Máy bay giấy (Paper Plane)
      artFull: [
        `                   ${lightSky}__..--/${sky}|${c.reset}`,
        `             ${lightSky}__..-'    ${deepBlue}.'${sky}/|${c.reset}`,
        `      ${sky}__..--'        ${deepBlue}.' ${sky}/ |${c.reset}`,
        `${slate}~ ~ ${sky}<_______      ${deepBlue}..'  ${sky}/  |${c.reset}`,
        `  ${slate}~         ${deepBlue}\\__..'  ${sky}\\____/${c.reset}`,
      ],
      artCompact: [
        `        ${lightSky}____..---'''/${sky}|${c.reset}`,
        `${slate}~ ~  ${sky}<____   ${deepBlue}..--'${sky}/ |${c.reset}`,
        `          ${deepBlue}\\_/   ${sky}\\/_/${c.reset}`,
      ],
    },
    {
      label: t.menuRead,
      accentHex: '#A78BFA',
      action: handleReadSent,
      // Con mắt nhìn vào biểu tượng Gmail
      artFull: [
        `    ${eyeWhite}.----.${c.reset}            ${gDarkRed}▄██${gRed}█    ${gRed}█${gYellow}██▄${c.reset}`,
        `  ${eyeWhite}.' ${sky}.--.${eyeWhite} '.${c.reset}     ${gYellow}.${c.reset}    ${gBlue}██${gRed}▀██▄▄██▀${gGreen}██${c.reset}`,
        ` ${eyeWhite}(  ${sky}( ${c.bold}${eyeWhite}()${c.reset}${sky} )${eyeWhite}  )${c.reset}  ${gYellow}--->${c.reset}   ${gBlue}██  ${gRed}▀██▀  ${gGreen}██${c.reset}`,
        `  ${eyeWhite}'. ${sky}'--'${eyeWhite} .'${c.reset}     ${gYellow}'${c.reset}    ${gBlue}██        ${gGreen}██${c.reset}`,
        `    ${eyeWhite}'----'${c.reset}            ${gBlue}▀▀        ${gGreen}▀▀${c.reset}`,
      ],
      artCompact: [
        `  ${eyeWhite}.-'''-.${c.reset}       ${gDarkRed}▄██${gRed}█    ${gRed}█${gYellow}██▄${c.reset}`,
        ` ${eyeWhite}( ${sky}( ${eyeWhite}()${sky} )${eyeWhite} )${c.reset} ${gYellow}-->${c.reset} ${gBlue}██${gRed}▀██▄▄██▀${gGreen}██${c.reset}`,
        `  ${eyeWhite}'-...-'${c.reset}       ${gBlue}██        ${gGreen}██${c.reset}`,
      ],
    },
    {
      label: t.menuDelete,
      accentHex: '#F87171',
      action: handleDeleteMailMenu,
      // Email rơi xuống thùng rác
      artFull: [
        `      ${eyeWhite}+---${gRed}MAIL${eyeWhite}---+${c.reset}  ${warmYel}|${c.reset}`,
        `      ${eyeWhite}|\\   ${gRed}\\/   ${eyeWhite}/|${c.reset}  ${warmYel}v${c.reset}`,
        `    ${binRed}__|__________|__${c.reset}`,
        `    ${binGray}\\  ${slate}|  |  |  |  ${binGray}/${c.reset}`,
        `     ${binGray}\\____________/${c.reset}`,
      ],
      artCompact: [
        `     ${eyeWhite}|\\  ${gRed}\\/  ${eyeWhite}/|${c.reset}  ${warmYel}v${c.reset}`,
        `    ${binRed}_|________|_${c.reset}`,
        `    ${binGray}\\__|__|__|_${binGray}/${c.reset}`,
      ],
    },
    {
      label: t.menuExit,
      accentHex: '#FBBF24',
      action: null,
      // Thoát (Cửa + mũi tên đi ra)
      artFull: [
        `     ${amber}╔════════╗${c.reset}     `,
        `     ${amber}║        ║${c.reset}   ${warmYel}\\${c.reset} `,
        `     ${amber}║     ${c.bold}${warmYel}════════>${c.reset}`,
        `     ${amber}║        ║${c.reset}   ${warmYel}/${c.reset} `,
        `     ${amber}╚════════╝${c.reset}     `,
      ],
      artCompact: [
        `     ${amber}╔══════╗${c.reset}  ${warmYel}\\${c.reset} `,
        `     ${amber}║   ${c.bold}${warmYel}═══════>${c.reset}`,
        `     ${amber}╚══════╝${c.reset}  ${warmYel}/${c.reset} `,
      ],
    },
  ];
}

function renderMenuTileBuffer(tile, idx, rect, isSelected) {
  const { x, y, w, h } = rect;
  const innerW = w - 2;
  const innerH = h - 2;

  const accentFg = hexFg(tile.accentHex);
  const borderFg = isSelected ? `${accentFg}${c.bold}` : hexFg('#475569');
  const bg = isSelected ? c.cardFocusBg : '';

  const tl = isSelected ? '╔' : '┌';
  const tr = isSelected ? '╗' : '┐';
  const bl = isSelected ? '╚' : '└';
  const br = isSelected ? '╝' : '┘';
  const hz = isSelected ? '═' : '─';
  const vt = isSelected ? '║' : '│';

  const art = innerH >= 6 ? tile.artFull : tile.artCompact;
  const labelPrefix = isSelected ? `❯ ${idx + 1}. ` : `  ${idx + 1}. `;
  const labelText = fitWidth(`${labelPrefix}${tile.label}`, innerW - 2);
  const labelStyled = isSelected
    ? `${accentFg}${c.bold}${labelText}${c.reset}`
    : `${c.white}${labelText}${c.reset}`;

  const gapBetween = innerH >= art.length + 2 ? 1 : 0;
  const contentLines = [...art, ...(gapBetween ? [''] : []), labelStyled];
  const topPad = Math.max(0, Math.floor((innerH - contentLines.length) / 2));

  let buf = '';
  // Cạnh trên
  buf += cellCmd(y, x, `${bg}${borderFg}${tl}${hz.repeat(innerW)}${tr}${c.reset}`);

  // Phần thân ô
  for (let i = 0; i < innerH; i++) {
    const contentIdx = i - topPad;
    const rawContent =
      contentIdx >= 0 && contentIdx < contentLines.length ? contentLines[contentIdx] : '';
    const centered = centerStyled(rawContent, innerW);
    const innerStyled = applyBg(centered, bg);
    buf += cellCmd(
      y + 1 + i,
      x,
      `${bg}${borderFg}${vt}${c.reset}${innerStyled}${bg}${borderFg}${vt}${c.reset}`
    );
  }

  // Cạnh dưới
  buf += cellCmd(y + h - 1, x, `${bg}${borderFg}${bl}${hz.repeat(innerW)}${br}${c.reset}`);
  return buf;
}

// ================= MENU CHÍNH (LƯỚI 4 Ô FULL-SCREEN) =================
async function main() {
  enterAltScreen();
  enableMouse();
  setTerminalTitle(APP_NAME);
  initInputManager();

  const tiles = buildMenuTiles();
  let selectedIdx = 0;
  let prevSelectedIdx = -1;
  let needFullRedraw = true;

  hideCursor();
  while (true) {
    const { cols, rows } = getTermSize();
    if (cols < MIN_COLS || rows < MIN_ROWS) {
      renderTooSmallScreen(cols, rows);
      const ev = await nextEvent();
      if (ev.type === 'key' && ev.name === 'ctrl+c') exitApp(0);
      if (ev.type === 'text' && ev.text.toLowerCase() === 'q') exitApp(0);
      needFullRedraw = true;
      continue;
    }

    const header = buildHeaderLines(t.menuTitle, cols);
    const bodyStart = header.length + 1;
    const bodyEnd = rows - 2;
    const availH = Math.max(12, bodyEnd - bodyStart + 1);

    const vGap = 1;
    const cardH = Math.max(6, Math.floor((availH - vGap) / 2));
    const offsetY = Math.max(0, Math.floor((availH - (cardH * 2 + vGap)) / 2));

    const hGap = 2;
    const marginX = 2;
    const cardW = Math.max(36, Math.floor((cols - marginX * 2 - hGap) / 2));
    const totalUsedW = cardW * 2 + hGap;
    const leftX = Math.max(1, Math.floor((cols - totalUsedW) / 2) + 1);
    const rightX = leftX + cardW + hGap;
    const topY = bodyStart + offsetY;
    const botY = topY + cardH + vGap;

    const rects = [
      { x: leftX, y: topY, w: cardW, h: cardH },  // 0: Send
      { x: rightX, y: topY, w: cardW, h: cardH }, // 1: View
      { x: leftX, y: botY, w: cardW, h: cardH },  // 2: Delete
      { x: rightX, y: botY, w: cardW, h: cardH }, // 3: Exit
    ];

    if (needFullRedraw) {
      const footerSep = `${c.gray}${'─'.repeat(cols)}${c.reset}`;
      const footerBar = buildFooterBar(
        `${c.cyan}${t.hintMenu}${c.reset}`,
        `${c.gray}${cols}x${rows}${c.reset}`,
        cols
      );

      let buf = syncStart + '\x1b[2J';
      header.forEach((line, i) => {
        buf += rowCmd(i + 1, line);
      });
      for (let i = 0; i < 4; i++) {
        buf += renderMenuTileBuffer(tiles[i], i, rects[i], i === selectedIdx);
      }
      buf += rowCmd(rows - 1, footerSep);
      buf += rowCmd(rows, footerBar);
      buf += syncEnd;
      process.stdout.write(buf);

      needFullRedraw = false;
      prevSelectedIdx = selectedIdx;
    } else if (selectedIdx !== prevSelectedIdx) {
      // Chỉ vẽ lại đúng 2 ô đổi trạng thái focus (0% giật)
      let buf = syncStart;
      if (prevSelectedIdx >= 0) {
        buf += renderMenuTileBuffer(tiles[prevSelectedIdx], prevSelectedIdx, rects[prevSelectedIdx], false);
      }
      buf += renderMenuTileBuffer(tiles[selectedIdx], selectedIdx, rects[selectedIdx], true);
      buf += syncEnd;
      process.stdout.write(buf);

      prevSelectedIdx = selectedIdx;
    }

    const ev = await nextEvent();
    if (ev.type === 'resize') {
      needFullRedraw = true;
      continue;
    }

    if (ev.type === 'mouse' && ev.action === 'click') {
      for (let i = 0; i < 4; i++) {
        const r = rects[i];
        if (ev.x >= r.x && ev.x < r.x + r.w && ev.y >= r.y && ev.y < r.y + r.h) {
          selectedIdx = i;
          const chosen = tiles[i];
          if (!chosen.action) exitApp(0);
          await chosen.action();
          hideCursor();
          needFullRedraw = true;
          break;
        }
      }
      continue;
    }

    if (ev.type === 'key') {
      if (ev.name === 'ctrl+c') exitApp(0);
      if (ev.name === 'left' || ev.name === 'right') {
        selectedIdx = selectedIdx ^ 1; // Đổi cột (0<->1, 2<->3)
      } else if (ev.name === 'up' || ev.name === 'down') {
        selectedIdx = selectedIdx ^ 2; // Đổi hàng (0<->2, 1<->3)
      } else if (ev.name === 'tab') {
        selectedIdx = (selectedIdx + 1) % 4;
      } else if (ev.name === 'shift+tab') {
        selectedIdx = (selectedIdx + 3) % 4;
      } else if (ev.name === 'enter') {
        const chosen = tiles[selectedIdx];
        if (!chosen.action) exitApp(0);
        await chosen.action();
        hideCursor();
        needFullRedraw = true;
      }
    } else if (ev.type === 'text') {
      const ch = ev.text.toLowerCase();
      if (ch === 'q') exitApp(0);
      else if (['1', '2', '3', '4'].includes(ch)) {
        selectedIdx = Number(ch) - 1;
      }
    }
  }
}

process.on('uncaughtException', (err) => {
  exitApp(1, { showGoodbye: false, errorMsg: `${c.red}${t.unexpectedError}${c.reset} ${err.stack || err.message}` });
});

main().catch((err) => {
  exitApp(1, { showGoodbye: false, errorMsg: `${c.red}${t.unexpectedError}${c.reset} ${err.stack || err.message}` });
});