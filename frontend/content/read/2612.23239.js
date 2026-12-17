{
const M={
two:[["RTX 上對 AR 的平均加速","1.31–3.07×"],["每次驗證接受的 token（非 MoE）","6.0–8.3"],["Qwen3.8 草稿參數（含 LiteTree）","101M"],"加速是 Qual、16K、32K、128K 四個主資料集的幾何平均（論文表 4）。對照：DFlash2／DFlash 每次只接受 2.8–4.6 個 token，DFlash2 的草稿器有 1.9B 參數。"],
one:[["DGX Spark Gemma-4-31B 一趟式平均","3.73×"],["一趟式比兩趟式最多快","43%"],["有一趟式 adapter 的目標","2 / 7"],"摘要的「最高 3.7 倍」來自這一格：DGX Spark、一趟式 adapter、16K／32K／128K 加寫程式 Qual 四集平均（論文表 6）。同一格在表 1 拿掉 LiteTree 是 3.66；RTX 上同一 adapter 只有 2.98×。一趟式 adapter 目前只有 Gemma-4-31B 與 Qwen3.8。"],
rival:[["RTX 上比最快現成草稿器","1.15–1.37×"],["GB300 Qwen3.8 兩趟式對 DFlash2","0.85×"],["AR 基準每集只量","2–30 題"],"接受的 token 多快一倍，速度卻只多 15% 到 37%，因為 SoloSpec 的區塊成本也較高（從表 4 反推）。GB300 上 Qwen3.8 兩趟式輸給 DFlash2，要換一趟式才領先。"]
};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];if(!v)return;[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}
}
