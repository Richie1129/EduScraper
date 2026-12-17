{
const M={pair:[["31B 最佳 micro F1","69.0"],["託管通用模型 micro F1","28.8"],["31B 三種變體","67.8–69.0"],"論文 §6 表 2，密封集 391 場、83,517 對、1,879 個正例。31B 三種變體的配對差距信賴區間都包含 0，作者判定打平。"],
msg:[["31B 誤擋乾淨訊息","1.2–1.9%"],["託管通用模型誤擋","34.0%"],["違規訊息攔截率（31B 對託管）","71–75% 對 72%"],"論文附錄 I 表 24，密封集 4,242 則乾淨、970 則違規訊息，固定門檻 0.5。倍數 17.9–28.3 是我用表算的，只有 mh 與 b-pc 超過 20 倍。"],
hidden:[["估計漏標的違規","約 914"],["31B F1 改算後","60.2–60.8"],["31B F1 原本（全基準）","67.9–68.3"],"論文 §4 與附錄 I 圖 8：600 則隨機訊息的抽樣推估，把這些違規全算成漏報。作者稱這是敏感度情境，不是修正後的金標準；骨幹排序不變。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}
}
