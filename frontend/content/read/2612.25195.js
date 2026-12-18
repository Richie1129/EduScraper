{
const M={scale:[["修課學生","115"],["專題第 1、2 階段的組數","30"],["交了建模實驗報告","64"],"三個數字都來自論文 §IV。每組 3 到 5 人，115/30 平均約 3.8 人一組；64/115 約 56% 的學生交了建模實驗報告，其餘 51 人的去向論文沒有說明（這兩個比例是我算的）。"],
lab:[["明確寫到「還能做事」","59%"],["提到代理讓建模變快","48%"],["提到責任仍在人身上","53%"],"百分比來自論文 §IV-C，分母 64 份報告。反推人數是 38、31、34 人，「還能做事」的 Wilson 95% CI 約 47% 到 71%。代碼在 LLM 協助下套用，論文沒有報告信度。"],
oral:[["每人口試次數","2"],["每次大約","5 分鐘"],["已報告的口試結果","0"],"口試設計來自論文 §IV-B：期中、期末各一次，取代筆試。第一輪口試和截稿撞期，結果要等正式版。115 人 × 2 次 × 5 分鐘約 1,150 分鐘，是我算的最低工作量。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
