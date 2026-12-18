{
const M={stance:[["不認領（none）","55/66"],["部分認領（partial）","4/66"],["完全認領（full）","7/66"],"三個數字都來自論文表 1。百分比 83%、6%、11% 的分母是有表態的 66 人，不是樣本 68 人；另外 2 人沒有表態（§4.1）。我重算 55/66=83.3%，Wilson 95% CI 72.6–90.4%。"],
why:[["不認領者說「程式不是我寫的」","39/55"],["不認領者說「我看不懂」","19/55"],["每位不認領者平均理由數","1.42"],"39 與 19 來自表 1；71% 和 35% 是我用 55 人當分母算的。1.42 是表 1 不認領欄的理由總數 78 除以 55，論文沒有直接報告。"],
rel:[["立場一致度 Cohen's κ","0.79"],["理由編碼 κ 平均","0.63"],["學習編碼 κ 平均","0.44"],"都來自 §3.2：立場 63/68 人一致；理由 κ 範圍 .26–.87（原始一致 81–99%）；學習 κ 範圍 .22–.66（62–94%）。表 2 的學習次數建立在一致度只有中等的編碼上。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
