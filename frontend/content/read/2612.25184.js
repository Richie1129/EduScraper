{
const M={def:[["LLM 防守方的突變分數（ByteVector）","78.5%"],["學生防守方（同一類別）","28.8%"],["LLM 防守方贏下的對局","2/12"],"78.5% 與 28.8% 來自論文表 4；2/12 來自 §5.1。分數高卻很少贏，是因為遊戲計分獎勵「活得夠久」的突變，不是 LLM 放水。"],
att:[["LLM 攻擊方一出生就被殺的突變","15.7%"],["學生攻擊方","4.9%"],["LLM 突變集中在單一方法","76.0%"],"15.7% 與 4.9% 來自論文表 7；76.0% 來自 §5.3（學生是 26.1%）。LLM 突變被殺的比例和學生接近，但一直重複改同幾個方法。"],
duel:[["LLM 防守方對學生提出的等價挑戰","51"],["學生用測試贏回的","3"],["整個研究的 LLM 花費","< $10"],"51 與 3 來自論文表 8；被挑戰的突變中至少 22 個其實殺得死（§5.2）。費用來自 §5.3，我用表 9 反推約 9.54 美元。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
