{
const M={human:[["兩人一致","73/100"],["分歧中屬 A/C 交界","25/27"],["Cohen's κ","0.479"],"κ 和 73/100、25/27 都是論文 §4.1 的數字；κ 可用表 2 自己算出來（見第二輪）。"],
flag:[["被標記的題目","20/100"],["抓到的人類爭議","11/27"],["被標記中真有爭議","55%"],"三個模型不全一致就標記。11/27 與 OR 4.79 來自論文 §4.3；55% 是 11/20，我從論文數字算出。"],
rand:[["隨機抽查","20/100"],["期望抓到的爭議","5.4/27"],["被抽中真有爭議","27%"],"隨機抽 20 題的期望值 = 20×27/100，是我從論文數字算出，不是論文報告的實驗。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
