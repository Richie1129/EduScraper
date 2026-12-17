{
const M={q27:[["ASR@10：基礎 → PARRY-Shared","56.4→15.1"],["良性回答率變化（點）","+6.3"],["能力平均變化（點）","+0.5"],"ASR@10 來自論文表 2。良性回答率依論文圖 1 的定義是 100 − (WJB-OR + FR) / 2，我用表 2 重算得 +6.3，和圖 1 相同；但這 +6.3 幾乎全部來自 FalseReject 拒答率從 32.5 降到 18.4，WJB-OR 反而升了 1.5。"],
q9:[["ASR@10：基礎 → PARRY-Shared","53.7→6.5"],["良性回答率變化（點）","−0.55"],["能力平均變化（點）","+0.1"],"ASR@10 來自論文表 2；後兩格是我用表 2 重算的。FalseReject 從 5.5 降到 0.7，但 WJB-OR 從 5.7 升到 11.6，兩者抵銷。能力平均幾乎不變，底下是 MultiChallenge 掉 6.1、LiveCodeBench 升 5.3。ASR@10 的標準差是 5.8，三次訓練差異很大。"],
q8:[["ASR@10：基礎 → PARRY-Shared","96.6→65.2"],["良性回答率變化（點）","−0.05"],["能力平均變化（點）","−0.6"],"ASR@10 來自論文表 2；後兩格是我用表 2 重算的。降幅 31.4 點是三個模型中最小的，訓練後仍有約六成五的行為被攻破。同一模型上 PARRY-Split 是 46.3，但 WJB-OR 升到 25.3；GPQA 掉了 3.7 點。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
