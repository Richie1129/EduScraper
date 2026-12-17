{
const M={s1:[["當下改對 OR（前五題全錯）","1.15"],["下一題答對 OR（前五題全錯）","1.07"],["下一題答對率","40.8→42.5%"],"都是論文 §5.2 的數字，而且都是「前五題全錯」時的估計。我用表 3 的截距重算，基準 52.2% 和 40.8%、處理後 55.6% 和 42.5% 都對得上（見第二輪）。"],
s2:[["當下改對 OR","1.05"],["下一題答對 OR","1.00"],["八成檢定力可偵測的 OR","約 1.15"],"前兩個是論文 §6.2 表 6 的數字，都不顯著；第三個是我從表 6 的信賴區間反推的：比這小的差距，研究二很可能測不出來，所以「沒差」不等於「一樣好」。"],
s3:[["ZPD 內：處理 OR","1.14"],["失誤（ZAD）：處理 OR","0.92"],["超出 ZPD：處理 OR","1.04"],"都是前五題全錯時的效果。1.14 是論文 §7.3 的數字；0.92 = 1.14×0.81、1.04 = 1.14×0.91 是我用表 7 組出來的。前五題全對時三類都接近 1（0.99、1.03、1.00）。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
