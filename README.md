# 陳芊華｜諮商心理師 網站

這是一個不需要任何安裝或程式工具的靜態網站，可以直接放上 GitHub Pages。
所有檔案都可以用「記事本」或任何文字編輯器打開來改（建議用免費的 [VS Code](https://code.visualstudio.com/)，中文顯示比較穩定）。

---

## 一、檔案在哪裡

| 檔案 | 內容 |
|---|---|
| `index.html` | 首頁 |
| `about.html` | 關於心理師 |
| `articles.html` | 心理文章列表（搜尋、分類、分頁） |
| `articles/` | 10 篇文章，每篇一個檔案 |
| `assets/css/style.css` | 顏色、字體、版面 |
| `assets/js/main.js` | **文章資料清單**（標題、分類、摘要、日期）＋ 網站的小功能 |
| `assets/images/` | 放照片的地方 |
| `assets/favicon.svg` | 瀏覽器分頁上的小圖示 |
| `robots.txt`、`sitemap.xml` | 給搜尋引擎看的檔案 |
| `_old-site/` | 舊版網站的備份，不會出現在網站上，確定不需要後可以刪除 |

---

## 二、需要你自己填寫或換掉的地方（清單）

在檔案裡搜尋「**【請自行填寫】**」就能找到每一個位置。

1. **信箱**：全站的 `hello@example.com`（所有 `.html` 檔都有，在聯絡區的「寄信給我」按鈕）。
   用 VS Code 的「在檔案中取代」（`Ctrl + Shift + H`）一次把 `hello@example.com` 換成你的信箱。
2. **照片**：`index.html`、`about.html` 裡的 `assets/images/portrait-placeholder.svg`（見下方「換照片」）。
3. **主視覺背景圖（選擇性）**：`assets/css/style.css` 最上方的 `--hero-photo`。
4. **執業登記資訊**：每個 `.html` 檔頁尾的註解 `<!-- <p>執業登記：（請填寫）</p> -->`。
5. **關於頁的「專業訓練」與「工作取向」**：`about.html` 裡兩個虛線框的區塊。
6. **文章全文**：`articles/` 裡每篇文章中「請在此貼上全文」的位置。
7. **文章日期**：目前是假日期（2026 年 12 月 1 日起每週一篇）。
8. **分享縮圖（og:image）**：每頁 `<head>` 裡被註解掉的 `og:image`。
9. **網站網址**：`robots.txt` 與 `sitemap.xml` 裡的 `https://YOUR-ACCOUNT.github.io/YOUR-REPO`。

---

## 三、如何修改文字

1. 用編輯器打開要改的頁面（例如首頁是 `index.html`）。
2. 用 `Ctrl + F` 搜尋你想改的那句話。
3. 只改 `>` 和 `<` 中間的中文字，不要動到尖括號和英文標記。
4. 存檔後，用瀏覽器重新整理就能看到結果。

小提醒：導覽列、頁尾、聯絡區、溫柔提醒在每一頁都有一份，如果要改，記得用「在檔案中取代」一起改。

---

## 四、如何新增或修改文章

文章資料**只集中在一個地方**：`assets/js/main.js` 最上方的 `ARTICLES` 清單。首頁精選、文章列表、延伸閱讀、上一篇/下一篇都會自動讀這份清單。

### 修改日期
1. 打開 `assets/js/main.js`，找到那篇文章，改 `date: "2026-12-01"`（格式一定是 年-月-日）。
2. 打開 `articles/那篇的檔名.html`，找到 `<time datetime="2026-12-01">2026 年 12 月 1 日</time>`，兩個地方都改成新的日期。

### 貼上文章全文
1. 打開 `articles/` 裡的那篇文章。
2. 找到「請在此貼上全文」，把下面三個 `<p>…</p>` 段落換成你的內容。每一段都用 `<p>` 開頭、`</p>` 結尾；想加小標題就用 `<h2>小標題</h2>`。

### 新增一篇文章
1. 複製 `articles/` 裡任何一篇，改一個英文檔名，例如 `articles/my-new-post.html`。
2. 打開新檔案，修改：`<title>`、`description`、`og:title`、`og:description`、標題 `<h1>`、分類、日期、摘要、重點、全文，以及 `<body ... data-slug="my-new-post">`（要跟檔名一樣）。
3. 打開 `assets/js/main.js`，在 `ARTICLES` 清單裡複製一組 `{ ... },` 並填上新文章資料，`slug` 填 `my-new-post`。放在越上面，顯示越前面。
4. 想讓它出現在首頁，就把 slug 放進 `FEATURED` 清單。
5. 在 `sitemap.xml` 加一行網址（選擇性）。

分類只能用這六個：情緒與壓力、自我覺察、人際關係、心理教育、電影與戲劇中的心理、生活與陪伴。

---

## 五、如何換照片

### 個人照片
1. 準備一張直式照片（比例約 4:5，例如 800×1000 像素），檔名用英文，例如 `portrait.jpg`。
2. 放進 `assets/images/` 資料夾。
3. 打開 `index.html` 和 `about.html`，把 `assets/images/portrait-placeholder.svg` 改成 `assets/images/portrait.jpg`。
4. `alt="諮商心理師陳芊華的照片"` 是給看不到圖片的人（例如使用螢幕報讀的人）的文字描述，可以依照片內容調整。

### 首頁主視覺背景
1. 把照片放進 `assets/images/`，例如 `hero.jpg`。
2. 打開 `assets/css/style.css`，找到 `--hero-photo: none;`，改成 `--hero-photo: url("../images/hero.jpg");`。
3. 如果不想再要原本畫出來的葉影，刪除 `index.html` 裡 `<svg class="hero-leaves" ...>` 到 `</svg>` 那一整段。

### 文章卡片圖片（選擇性）
在 `main.js` 那篇文章的資料裡加一行 `image: "assets/images/檔名.jpg",`，卡片就會顯示該圖片（比例 3:2 最好看）。沒有加的話會顯示暖杏色的分類小圖示。

---

## 六、如何發布到 GitHub Pages

1. 到 [github.com](https://github.com) 登入，按右上角「+」→「New repository」，取一個英文名稱（例如 `counseling-site`），設為 Public，按「Create repository」。
2. 在新的 repository 頁面按「uploading an existing file」，把這個資料夾裡**所有檔案和資料夾**（`index.html`、`about.html`、`articles.html`、`articles`、`assets`、`robots.txt`、`sitemap.xml`、`README.md`）拖進去，按「Commit changes」。
   （如果你已經會用 git，也可以直接 `git push`。）
3. 進入 repository 的「Settings」→ 左側「Pages」。
4. 「Source」選「Deploy from a branch」，Branch 選 `main`、資料夾選 `/ (root)`，按「Save」。
5. 等 1–3 分鐘，重新整理那一頁，上方會出現網址，例如 `https://你的帳號.github.io/counseling-site/`。

發布後記得把 `robots.txt`、`sitemap.xml` 裡的 `https://YOUR-ACCOUNT.github.io/YOUR-REPO` 換成這個網址。
之後每次修改，只要再上傳改過的檔案，網站會在幾分鐘內自動更新。

---

## 七、在自己電腦上預覽

直接用瀏覽器打開 `index.html` 就能看。
（大部分功能都能正常運作；若某些瀏覽器有限制，也可以等發布到 GitHub Pages 後再確認。）
