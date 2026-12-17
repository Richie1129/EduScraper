{
const M={fit:[["擬合 R²","0.9972"],["留出預算誤差","0.307%"],["外推到 1B–7B 誤差","0.251%"],"三個數字都是論文 §4.3、§4.4 與附錄 F 表 4 報告的平均相對誤差（MRE）。用 7 個算力預算擬合，留出 3×10²⁰ FLOPs 那一個預算來測。"],
alloc:[["N* 的指數","0.70"],["算力 ×10 時模型變","×5.0"],["算力 ×10 時資料變","×2.2"],"0.70 與 0.34 是論文 §4.3；×5.0 = 10^0.70、×2.2 = 10^0.34 是我算的。我用表 4 係數重新求最佳配置，得到 0.709 與 0.343。"],
gap:[["文字模型平均領先","17.7 pp"],["sTC 語音需多","約 83 倍"],["ARC-Easy 語音","26–27%"],"17.7 與 26–27% 是論文 §4.5；83 倍是表 6 指數算出的 10^(0.023/0.012)，我重算為 82.5。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
