/*
 * 網站編輯模式
 * 只在你自己的電腦上（直接開啟檔案或 localhost）才會出現「編輯」按鈕，
 * 網站上線後訪客看不到，也無法修改。
 */
(() => {
  const isLocal =
    location.protocol === 'file:' ||
    ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (!isLocal) return;

  const EDITABLE =
    'header .brand, header .nav-links a, main h1, main h2, main h3, main p, ' +
    'main .eyebrow, main .tag, main .when, main .btn';
  const MULTILINE = 'h1, p';

  let editing = false;
  let dirty = false;
  let photoBlob = null;
  let dirHandle = null;

  /* ---------- 小工具 ---------- */
  function ui(tag, cls, text, onClick) {
    const el = document.createElement(tag);
    el.setAttribute('data-editor-ui', '');
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    if (tag === 'button') el.type = 'button';
    if (onClick) {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick(e);
      });
    }
    return el;
  }

  function markDirty() {
    dirty = true;
    setStatus('有尚未儲存的修改');
    saveBtn.hidden = false;
  }

  function setStatus(msg) {
    status.textContent = msg;
  }

  /* ---------- 樣式（只在編輯時使用，不會存進網站） ---------- */
  const style = ui('style');
  style.textContent = `
    .ed-bar{position:fixed;right:16px;bottom:16px;z-index:1000;display:flex;gap:8px;align-items:center;
      background:var(--surface);border:1px solid var(--line);border-radius:999px;padding:6px;
      box-shadow:0 8px 28px rgba(0,0,0,.18);font-size:14px;max-width:calc(100vw - 32px)}
    .ed-btn{font-family:inherit;font-size:14px;border:1px solid var(--line);background:var(--surface);
      color:var(--text);border-radius:999px;padding:7px 16px;cursor:pointer;white-space:nowrap}
    .ed-btn:hover{border-color:var(--accent)}
    .ed-btn.ed-primary{background:var(--accent);color:var(--bg);border-color:var(--accent)}
    .ed-status{color:var(--muted);padding:0 8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    body.ed-on [contenteditable="true"]{outline:1px dashed color-mix(in srgb,var(--accent) 50%,transparent);
      outline-offset:3px;border-radius:4px;cursor:text}
    body.ed-on [contenteditable="true"]:focus{outline:2px solid var(--accent);background:var(--accent-soft)}
    body.ed-on [contenteditable="true"]:empty::before{content:"（空白，點此輸入）";color:var(--muted)}
    .ed-item{position:relative}
    .ed-tools{position:absolute;top:-16px;right:8px;display:flex;gap:4px;z-index:5;user-select:none}
    .ed-tools button{font-family:inherit;font-size:12px;line-height:1;padding:5px 8px;border-radius:6px;
      border:1px solid var(--line);background:var(--surface);color:var(--text);cursor:pointer}
    .ed-tools button:hover{border-color:var(--accent);color:var(--accent)}
    .ed-tools .ed-del:hover{border-color:#c0392b;color:#c0392b}
    .ed-add{display:block;width:100%;margin-top:16px;padding:10px;font-family:inherit;font-size:14px;
      color:var(--accent);background:transparent;border:1.5px dashed var(--accent);border-radius:var(--radius);cursor:pointer}
    .ed-add:hover{background:var(--accent-soft)}
    body.ed-on main > section{position:relative}
    body.ed-on main > section[hidden]{display:block;opacity:.45}
    .ed-section-toggle{position:absolute;top:66px;right:20px;font-size:13px;padding:5px 12px}
    body.ed-on .avatar{cursor:pointer;outline:2px dashed var(--accent);outline-offset:6px}
    .ed-avatar-hint{position:absolute;left:50%;bottom:-34px;transform:translateX(-50%);
      font-family:"Noto Sans TC",sans-serif;font-size:12px;color:var(--accent);white-space:nowrap}
  `;
  document.head.appendChild(style);

  /* ---------- 底部工具列 ---------- */
  const bar = ui('div', 'ed-bar');
  const toggleBtn = ui('button', 'ed-btn ed-primary', '✎ 編輯網站', () =>
    editing ? exitEdit() : enterEdit()
  );
  const saveBtn = ui('button', 'ed-btn', '儲存', save);
  saveBtn.hidden = true;
  const status = ui('span', 'ed-status', '');
  bar.append(status, saveBtn, toggleBtn);
  document.body.appendChild(bar);

  const fileInput = ui('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.hidden = true;
  fileInput.addEventListener('change', () => {
    if (fileInput.files[0]) usePhoto(fileInput.files[0]);
    fileInput.value = '';
  });
  document.body.appendChild(fileInput);

  /* ---------- 進入／離開編輯 ---------- */
  function enterEdit() {
    editing = true;
    document.body.classList.add('ed-on');
    toggleBtn.textContent = '完成編輯';
    saveBtn.hidden = false;
    if (!dirty) setStatus('點文字即可修改');

    // 摺疊的問答在編輯時全部展開，存檔時會恢復成摺疊
    document.querySelectorAll('details:not([open])').forEach((d) => {
      d.setAttribute('data-ed-closed', '');
      d.open = true;
    });

    document.querySelectorAll(EDITABLE).forEach(makeEditable);
    document.querySelectorAll('[data-repeat]').forEach((list) => {
      [...list.children].forEach(addTools);
      const add = ui('button', 'ed-add', '＋ 新增' + list.dataset.repeat, () => addItem(list));
      list.after(add);
    });
    document.querySelectorAll('main > section[id]').forEach(addSectionToggle);

    const avatar = document.querySelector('.avatar');
    if (avatar) avatar.appendChild(ui('span', 'ed-avatar-hint', '點擊更換照片'));
  }

  function exitEdit() {
    editing = false;
    document.activeElement && document.activeElement.blur();
    document.body.classList.remove('ed-on');
    toggleBtn.textContent = '✎ 編輯網站';
    document
      .querySelectorAll('.ed-tools, .ed-add, .ed-section-toggle, .ed-avatar-hint')
      .forEach((n) => n.remove());
    document.querySelectorAll('[contenteditable]').forEach((n) => {
      n.removeAttribute('contenteditable');
      n.removeAttribute('spellcheck');
    });
    document.querySelectorAll('.ed-item').forEach((n) => n.classList.remove('ed-item'));
    document.querySelectorAll('details').forEach((d) => {
      d.open = false;
      d.removeAttribute('data-ed-closed');
    });
    saveBtn.hidden = !dirty;
    setStatus(dirty ? '有尚未儲存的修改' : '');
  }

  function makeEditable(el) {
    el.setAttribute('contenteditable', 'true');
    el.setAttribute('spellcheck', 'false');
  }

  /* ---------- 區塊：新增、刪除、移動 ---------- */
  function addTools(item) {
    item.classList.add('ed-item');
    const tools = ui('span', 'ed-tools');
    tools.setAttribute('contenteditable', 'false');
    tools.append(
      ui('button', '', '↑', () => moveItem(item, -1)),
      ui('button', '', '↓', () => moveItem(item, 1))
    );
    if (item.matches('a')) tools.append(ui('button', '', '🔗 連結', () => editLink(item)));
    tools.append(ui('button', 'ed-del', '✕ 刪除', () => removeItem(item)));
    tools.querySelectorAll('button').forEach((b) => (b.title = b.textContent));
    item.appendChild(tools);
  }

  function moveItem(item, dir) {
    const sib = dir < 0 ? item.previousElementSibling : item.nextElementSibling;
    if (!sib) return;
    dir < 0 ? sib.before(item) : sib.after(item);
    markDirty();
  }

  function removeItem(item) {
    const list = item.parentElement;
    if (list.children.length <= 1) {
      alert('至少要保留一塊。如果整區都不需要，可以按該區右上角的「隱藏此區」。');
      return;
    }
    if (!confirm('確定要刪除這一塊嗎？')) return;
    const prev = item.previousSibling;
    if (prev && prev.nodeType === 3 && !prev.textContent.trim()) prev.remove();
    item.remove();
    markDirty();
  }

  function placeholderFor(el, list) {
    if (list.closest('.faq')) return el.matches('h3') ? '新的問題' : '在這裡輸入回答';
    if (el.matches('.btn')) return '新按鈕';
    if (el.matches('h3')) return '新項目標題';
    if (el.matches('.when')) return '年份';
    if (el.matches('.tag')) return '類型';
    if (el.matches('p')) return '在這裡輸入內容';
    return '請輸入文字';
  }

  function addItem(list) {
    const last = list.lastElementChild;
    const clone = last.cloneNode(true);
    clone.querySelectorAll('[data-editor-ui]').forEach((n) => n.remove());
    const fields = clone.matches('[contenteditable="true"]')
      ? [clone]
      : [...clone.querySelectorAll('[contenteditable="true"]')];
    fields.forEach((f) => (f.textContent = placeholderFor(f, list)));
    if (clone.matches('a')) clone.setAttribute('href', '#');
    const ws = last.previousSibling && last.previousSibling.nodeType === 3
      ? last.previousSibling.textContent
      : '\n';
    last.after(ws, clone);
    addTools(clone);
    markDirty();
    const first = fields[0];
    if (first) {
      first.focus();
      const range = document.createRange();
      range.selectNodeContents(first.firstChild || first);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }

  function editLink(a) {
    let v = prompt(
      '輸入這個按鈕／卡片要連到的網址。\n例如 https://www.instagram.com/你的帳號，或直接輸入 Email。',
      a.getAttribute('href') || ''
    );
    if (v === null) return;
    v = v.trim();
    if (v && v.includes('@') && !v.includes(':') && !v.includes('/')) v = 'mailto:' + v;
    a.setAttribute('href', v || '#');
    if (/^https?:\/\//.test(v)) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    } else {
      a.removeAttribute('target');
      a.removeAttribute('rel');
    }
    markDirty();
  }

  function addSectionToggle(sec) {
    const btn = ui('button', 'ed-btn ed-section-toggle', sec.hidden ? '顯示此區' : '隱藏此區', () => {
      sec.hidden = !sec.hidden;
      document
        .querySelectorAll(`[data-section="${sec.id}"]`)
        .forEach((li) => (li.hidden = sec.hidden));
      btn.textContent = sec.hidden ? '顯示此區' : '隱藏此區';
      markDirty();
    });
    sec.prepend(btn);
  }

  /* ---------- 照片 ---------- */
  document.addEventListener('click', (e) => {
    if (editing && e.target.closest('.avatar') && !e.target.closest('.ed-tools')) fileInput.click();
  });

  async function usePhoto(file) {
    try {
      setStatus('正在處理照片…');
      const bmp = await createImageBitmap(file);
      const side = Math.min(bmp.width, bmp.height);
      const size = Math.min(600, side);
      const canvas = document.createElement('canvas');
      canvas.width = canvas.height = size;
      canvas
        .getContext('2d')
        .drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, size, size);
      photoBlob = await new Promise((r) => canvas.toBlob(r, 'image/jpeg', 0.88));
      setAvatarImage(URL.createObjectURL(photoBlob));
      markDirty();
    } catch (err) {
      alert('無法讀取這張照片，請換一張 JPG 或 PNG 試試。');
      setStatus('');
    }
  }

  function setAvatarImage(src) {
    const avatar = document.querySelector('.avatar');
    let img = avatar.querySelector('img');
    if (!img) {
      [...avatar.childNodes]
        .filter((n) => !(n.nodeType === 1 && n.hasAttribute('data-editor-ui')))
        .forEach((n) => n.remove());
      img = document.createElement('img');
      avatar.prepend(img);
      avatar.removeAttribute('aria-hidden');
    }
    const name = document.querySelector('.brand');
    img.alt = name ? name.textContent.trim() : '個人照片';
    img.src = src;
  }

  /* ---------- 輸入行為 ---------- */
  document.addEventListener('input', (e) => {
    if (editing && e.target.closest('[contenteditable="true"]')) markDirty();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's' && (editing || dirty)) {
      e.preventDefault();
      save();
      return;
    }
    if (!editing) return;
    const el = e.target.closest('[contenteditable="true"]');
    if (!el) return;
    // 問題標題在 <summary> 裡，避免空白鍵把問答收起來
    if (e.key === ' ' && el.closest('summary')) {
      e.preventDefault();
      document.execCommand('insertText', false, ' ');
      return;
    }
    if (e.key !== 'Enter') return;
    e.preventDefault();
    if (el.matches(MULTILINE) || e.shiftKey) document.execCommand('insertLineBreak');
  });

  document.addEventListener('paste', (e) => {
    if (!editing || !e.target.closest('[contenteditable="true"]')) return;
    e.preventDefault();
    const text = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, text);
  });

  document.addEventListener(
    'click',
    (e) => {
      if (!editing || e.target.closest('[data-editor-ui]')) return;
      if (e.target.closest('a, summary')) e.preventDefault();
    },
    true
  );

  window.addEventListener('beforeunload', (e) => {
    if (dirty) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  /* ---------- 存檔 ---------- */
  function serialize(photoSrc) {
    const root = document.documentElement.cloneNode(true);
    root.querySelectorAll('[data-editor-ui]').forEach((n) => n.remove());
    root.querySelectorAll('[contenteditable]').forEach((n) => {
      n.removeAttribute('contenteditable');
      n.removeAttribute('spellcheck');
    });
    root.querySelectorAll('.ed-item').forEach((n) => n.classList.remove('ed-item'));
    root.querySelector('body').classList.remove('ed-on');
    root.querySelectorAll('details').forEach((d) => {
      d.removeAttribute('open');
      d.removeAttribute('data-ed-closed');
    });
    root.querySelectorAll('[class=""]').forEach((n) => n.removeAttribute('class'));
    if (photoSrc) {
      const img = root.querySelector('.avatar img');
      if (img) img.setAttribute('src', photoSrc);
    }
    return '<!doctype html>\n' + root.outerHTML + '\n';
  }

  async function writeFile(dir, name, data) {
    const fh = await dir.getFileHandle(name, { create: true });
    const w = await fh.createWritable();
    await w.write(data);
    await w.close();
  }

  async function hasIndex(dir) {
    try {
      await dir.getFileHandle('index.html');
      return true;
    } catch {
      return false;
    }
  }

  async function getFolder() {
    if (!dirHandle) dirHandle = await idbGet('dir');
    if (dirHandle) {
      try {
        let p = await dirHandle.queryPermission({ mode: 'readwrite' });
        if (p !== 'granted') p = await dirHandle.requestPermission({ mode: 'readwrite' });
        if (p === 'granted' && (await hasIndex(dirHandle))) return dirHandle;
      } catch {}
    }
    setStatus('請選擇網站所在的 my-website 資料夾');
    const picked = await window.showDirectoryPicker({ id: 'my-website', mode: 'readwrite' });
    if (!(await hasIndex(picked))) {
      alert('這個資料夾裡沒有 index.html，請選擇網站所在的 my-website 資料夾。');
      return null;
    }
    dirHandle = picked;
    idbSet('dir', picked);
    return picked;
  }

  async function save() {
    if (!window.showDirectoryPicker) return saveByDownload();
    try {
      const dir = await getFolder();
      if (!dir) return setStatus('尚未儲存');
      setStatus('儲存中…');
      let photoSrc = null;
      if (photoBlob) {
        await writeFile(dir, 'photo.jpg', photoBlob);
        photoSrc = 'photo.jpg?v=' + Date.now();
      }
      await writeFile(dir, 'index.html', serialize(photoSrc));
      if (photoSrc) setAvatarImage(photoSrc);
      photoBlob = null;
      dirty = false;
      saveBtn.hidden = !editing;
      setStatus('已儲存 ✓ ' + new Date().toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit' }));
    } catch (err) {
      if (err && err.name === 'AbortError') return setStatus('尚未儲存');
      console.error(err);
      alert('儲存失敗：' + (err && err.message ? err.message : err));
      setStatus('儲存失敗');
    }
  }

  async function saveByDownload() {
    let photoSrc = null;
    if (photoBlob) {
      photoSrc = await new Promise((r) => {
        const fr = new FileReader();
        fr.onload = () => r(fr.result);
        fr.readAsDataURL(photoBlob);
      });
    }
    const blob = new Blob([serialize(photoSrc)], { type: 'text/html' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'index.html';
    a.click();
    alert('這個瀏覽器不支援直接存檔，已改為下載 index.html。\n請用它取代 my-website 資料夾裡的 index.html。\n（建議改用 Edge 或 Chrome 開啟，就能直接儲存。）');
    dirty = false;
    setStatus('已下載');
  }

  /* ---------- 記住資料夾（下次不用再選） ---------- */
  function openDb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('site-editor', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function idbGet(key) {
    try {
      const db = await openDb();
      return await new Promise((res) => {
        const q = db.transaction('kv').objectStore('kv').get(key);
        q.onsuccess = () => res(q.result || null);
        q.onerror = () => res(null);
      });
    } catch {
      return null;
    }
  }
  async function idbSet(key, value) {
    try {
      const db = await openDb();
      db.transaction('kv', 'readwrite').objectStore('kv').put(value, key);
    } catch {}
  }

  // 方便測試用
  window.__siteEditor = { serialize, enterEdit, exitEdit };
})();
