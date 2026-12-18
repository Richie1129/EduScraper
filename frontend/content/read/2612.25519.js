{
const M={self:[["總分中位數（學期初 → 學期末）","1.92 → 4.21"],["顯著上升的構念","6/6"],["總分配對 Hedges' g","2.13"],"三個數字都是論文表 3。5 點量表：1 = 完全沒有能力，5 = 非常有信心。兩個時間點都是學生在最後一週同時填的。"],
norm:[["正規化增益最大：辨識","0.73"],["原始變化最大：創造","+2.67"],["兩種算法都最小：評估","0.61"],"正規化增益是論文表 3 的平均值；原始變化 = 後 − 前中位數，為本頁重算。用哪把尺，第一名就不同，只有「評估」兩邊都墊底。"],
evid:[["期末問卷回應率","18/23"],["客觀表現資料（成品評分、成績）","0 項"],["質性編碼者","1 人"],"所有量化成效都來自同一份回溯式自評問卷；沒有對照組，也沒有報告任何成績或成品評分（論文 Data、Limitations）。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
