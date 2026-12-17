{
const M={claim:[["多模態 vs 人評","κ 0.78"],["最好的單一模態（對話）","κ 0.57"],["兩位人類評分者之間","κ 0.86"],"三個數字都是論文 §5.1、§5.2 寫的。論文沒有給信賴區間，也沒說 κ 是否加權。"],
rating:[["只看投入評分","κ 0.72"],["四項 κ 的平均","κ 0.78"],["其中對話轉錄","κ 0.93"],"四項是臉部與視線 .71、情緒 .75、轉錄 .93、投入評分 .72（論文 §5.1）；平均 0.7775 是我算的，正好等於論文報的 0.78。"],
self:[["情緒 r（圖 3）","0.648"],["認知 r（圖 3）","0.626"],["行為 r（圖 3）","0.589"],"圖 3 標示的數字，n=26。正文把情緒、認知寫成 0.66、0.64，和圖不一致（論文 §5.4）。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
