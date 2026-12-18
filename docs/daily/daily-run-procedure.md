# 每日排程：把當天 arXiv 論文加進 eduscraper 網站

給每天 9:23（台北時間）的排程 session。這個資料夾就是完整說明，不需要讀 repo 以外的任何檔案。

- 本檔：整體流程、推送方式。
- `docs/daily/BRIEF.md`：每篇精讀頁怎麼寫、自我檢查。
- `docs/daily/template/2612.23360.html`、`.js`：精讀頁範本（與正式站 `frontend/content/read/2612.23360.*` 相同）。
- 樣式：`frontend/src/app/papers/[id]/paper-read.css`（只能用裡面已有的 class）。

Repo：Richie1129/eduscraper（public）。論文不進資料庫，只是 repo 裡的檔案；建置時讀進網站。
使用者已同意：每天的批次直接推 main 上線（「每天直接上線」）。這個同意只涵蓋每日論文批次，不包括改程式、改 workflow 或其他功能。

## 0. 選論文（每天 10 篇：技術 5、科技教育 5）
- 技術：大公司優先（Google／DeepMind、Meta、Microsoft、NVIDIA、Apple、OpenAI、Anthropic、Amazon、Salesforce、ServiceNow、IBM 等）。
  好用的入口：Hugging Face 每日論文頁 `https://huggingface.co/papers/date/<YYYY-MM-DD>`（WebFetch 讀得到，會標組織徽章），
  再到論文 HTML 或 PDF 第一頁確認作者單位；單位以論文首頁為準，徽章只是線索。
- 科技教育：`https://arxiv.org/list/cs.CY/new` 為主，再看 cs.HC、cs.CL 裡跟教學、學習分析、程式教育有關的。
- 只選最新一次公告的論文，避開 papers.json 已有的 id。
- 注意：有些 2612 開頭的論文 abs 頁顯示的 v1 日期在 10 月，照 abs 頁寫，頁面上標「還不確定」即可。

## 1. 要改哪些檔
- `frontend/content/papers.json`：論文清單（陣列，新的放最前面）。每篇一筆，必填：
  id（如 "2612.23360"，格式 `^\d{4}\.\d{4,5}$`）、cat（"技術" 或 "科技教育"）、pub（arXiv 首次提交日 YYYY-MM-DD）、
  day（收錄日，當天日期）、ver（如 "v1（2026-12-14）"）、arxiv_cat、rel（對使用者學習科學研究的相關度 "高"/"中"/"低"）、
  org（多個單位用「；」分隔）、title、gist（一句話重點，帶關鍵數字）、read（有精讀頁填 "yes"）。
  有精讀頁時再加：zh_title、short_title（30 字內，給 <title>）、authors[]、venue（沒有就省略）、read_desc（meta description）、read_updated。
- `frontend/content/read/<id>.html`：精讀頁內文（只有 body 片段，不含 html/head/body/script）。
- `frontend/content/read/<id>.js`：選用，頁面互動（只操作自己頁面的 id，不用 alert、localStorage、外部資源）。
- 首頁清單、/papers/<id>、sitemap 都由 papers.json 自動產生，不用改程式。

## 2. 讀全文的限制（實際踩過）
- WebFetch 對 arxiv.org 有全體共用額度，同時抓好幾篇幾乎一定 RATE_LIMIT_EXCEEDED。
- 在 shell 裡用 curl 連 arxiv.org、alphaxiv、huggingface 會被 session 代理擋（403），不要試。
- 可靠的做法：用遠端瀏覽器開 `https://arxiv.org/html/<id>v1`，browser_snapshot 用 offset 分段讀。
  多個子代理平行寫時共用同一個視窗，每次 snapshot 都要先核對 Page URL。一次 3～4 篇平行可行。
- 讀不到全文就不要寫那篇，換一篇。

## 3. 分支與 commit
```
cd <repo>            # session 已掛好的 Richie1129/eduscraper
git checkout main && git pull origin main
```
commit 訊息用繁體中文；作者 `Claude <noreply@anthropic.com>`，結尾加一行 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`。
不要把使用者的 email 放進 commit。不要動 `.github/workflows/`，尤其不要加 pull_request 觸發（public repo＋self-hosted runner）。

## 4. 推送方式（新 session 怎麼取得推送權限）
- 推送不靠任何 token 檔或 SSH 金鑰。排程 session 的頻道已掛上 Richie1129/eduscraper（頻道設定 repo_urls），
  session 啟動時會由 Claude Code 雲端環境自動 clone，並設定好 git 的 GitHub 代理憑證
  （來自使用者連結的 GitHub 帳號＋安裝在 repo 上的 Claude GitHub App）。
- 若 repo 沒有自動出現：用 `mcp__claude-code-remote__add_repo` 掛上 `Richie1129/eduscraper`，它會 clone 並設定同一套憑證。
- 推送就是一般指令：
  ```
  git push origin main
  ```
  網路錯誤最多重試 4 次（間隔 2、4、8、16 秒）。
- 不要把 token 寫進任何檔案、remote URL 或 commit；不要改 git credential 設定。
- 若出現 403／「No linked GitHub account」：停下，回報「需要使用者在 https://claude.ai/connect-github 連結 GitHub，
  並在 repo 安裝 Claude GitHub App」，不要找其他推送管道。
- `gh` 只能用 `gh api`（REST）；查部署用它，不能用 `gh pr` 等指令。

## 5. 建置與檢查（push 前）
```
cd frontend && npm ci && npx tsc --noEmit && npm run lint && npm run build
```
Node 22。建置不需要 DATABASE_URL。build 輸出應列出每個新的 /papers/<id>。
想看實際頁面：`npx next start -p 3457`，再 curl `/papers/<id>` 應為 200。

## 6. 部署與確認
- push 到 main 會跑 GitHub Actions「建構映像並部署到 VM」：雲端建 ghcr.io/richie1129/eduscraper-app:<sha> → VM 上的 self-hosted runner 拉映像、重啟、健康檢查。約數分鐘。
- 查狀態：`gh api "repos/Richie1129/eduscraper/actions/runs?head_sha=<sha>"`，再看 `.../actions/runs/<run_id>/jobs`。兩個 job 都 success 才算上線。
- 上線後用遠端瀏覽器開 `https://eduscraper.wuretedu.com/papers/<id>` 確認（curl 連這個網域會被代理擋）。
- 只改 *.md、.claude/、docs/ 不會觸發部署。
- 回滾：在 main revert 後再 push（或在 VM 上 `deploy/deploy-vm.sh --tag <舊 sha>`）。

## 7. 新 session 需要的權限（總結）
- 只需要對 Richie1129/eduscraper 的推送權限（見第 4 節）。
- 不需要資料庫、Cloudflare、VM、SSH 或任何 API 金鑰：部署用的 GITHUB_TOKEN 與 VM 端機密都在 GitHub Actions 與 VM 上。
