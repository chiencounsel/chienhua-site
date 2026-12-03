# 陳芊華｜個人專業網站

純 HTML + CSS 的單頁網站，不需要任何建置工具。

## 檔案
- `index.html`：網站內容
- `style.css`：樣式，修改 `:root` 裡的 `--accent` 就能換主題色
- `editor.js`：編輯模式（只在自己電腦上出現，上線後訪客看不到）
- `photo.jpg`：個人照片（在編輯模式上傳後才會產生）

## 怎麼修改內容（不用寫程式）
1. 用 **Edge 或 Chrome** 開啟 `index.html`
2. 按右下角「✎ 編輯網站」
3. 直接點文字修改；每一塊右上角可以 ↑↓ 移動、✕ 刪除，下方「＋ 新增」可加新的一塊
4. 點頭像可以換個人照片
5. 各區右上角可以「隱藏此區／顯示此區」
6. 按「儲存」（或 Ctrl+S）。第一次會請你選擇 `my-website` 資料夾並允許修改

小提醒：段落裡按 Enter 會換行；標題裡不能換行。

## 免費上線
- GitHub Pages：推到 GitHub 後，在 Settings → Pages 選擇 `main` 分支
- Netlify / Cloudflare Pages：把整個資料夾拖進去即可
