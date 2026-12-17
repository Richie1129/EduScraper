{
const M={eng:[["最大邊際 Δ（EngageNet）","+28.8"],["同一設定的 AUROC","91.2"],["顯著高過底線","16/16"],"兩個投入度資料集、8 種設定全部高過底線，Holm 校正後 p≤0.004（論文 Results 第 1 段、表 2）。"],
mw:[["24 組中高過底線","1/24"],["主要設定 AUROC 範圍","43.7–59.9"],["顯著高過底線","0/24"],"唯一的正邊際是 Korea 聯邦設定的 +0.02，不顯著；另加 81 個設定也沒有一個顯著（論文 Results、表 2）。範圍與計數我用表 2 重算過。"],
human:[["評分者 AUROC","54.0 / 50.4"],["兩位評分者彼此 ρ","0.32"],["與標籤的 ρ","0.07 / 0.01"],"兩位看不到標籤的評分者、300 段影片（論文 Results 的 Human ceiling 一段）。我估算 95% 區間半寬約 6.5 分，排除不了 AUROC 60 左右的弱訊號。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
