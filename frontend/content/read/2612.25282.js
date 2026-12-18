{
const M={noisy:[["ServeLearnBench 雜訊回饋分數","92.70"],["RCA 雜訊回饋分數","64.25"],["保住乾淨回饋提升（SLB）","89.5%"],"分數來自論文表 1；89.5% 是 (92.70 − 49.44) / (97.75 − 49.44)，我重算和論文一致。"],
abl:[["SLB 雜訊，拿掉事前驗證","−6.74"],["SLB 雜訊，拿掉事後監控","−1.69"],["RCA 乾淨，兩道都拿掉","+3.73"],"論文表 2。換成題數：拿掉事前驗證少 12 題、拿掉監控少 3 題（共 178 題）；乾淨回饋下兩道檢查都沒有幫助。"],
merge:[["通過初篩的候選","30"],["最後合併","14"],["來源回饋含錯者被合併","4/14"],"論文 §4.4（ServeLearnBench 雜訊）。來源回饋全對的 16 個合併了 10 個；我補做的 Fisher 檢定 p ≈ 0.08，方向一致但樣本小。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
