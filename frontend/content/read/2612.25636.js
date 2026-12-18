{
const M={base:[["AutomationBench（%）","13.50→38.83"],["τ3-Banking（%）","15.12→40.55"],["StarShell（%）","33.33→79.49"],"三項都是論文表 9 的三次平均。對基底的進步是全篇最穩的結果：八個基準全部進步，最小的 DSBench 也多了 19.96 分（從表算的）。"],
field:[["StarShell 名次","第 1/11"],["AutomationBench 名次","第 3/11（與 Beam 並列）"],["DSBench 名次","第 8/11"],"名次是我從表 9 算的。四個第三方基準平均，Apriel 63.03 排第 5，落後 DeepSeek V4.1 Flash、Qwen 4、Qwen 3.8 與 Beam；唯一的第一名 StarShell 是 ServiceNow 自家的基準。"],
cost:[["報告的 GPU 小時","12,522"],["控制基準下降","17/25"],["最大跌幅","−3.60（MathVista）"],"GPU 小時是表 8 的 SFT 9,942.2 加兩位 RL 老師 2,580，不含資料生成、驗證與開發實驗（論文 §7）。控制基準下降幅度都小，中位數 −0.80，但沒有標準差。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const ls=document.querySelectorAll("#full button"),full=document.getElementById("full");
ls.forEach(b=>b.addEventListener("click",()=>{ls.forEach(x=>x.setAttribute("aria-pressed",x===b));full.classList.remove("zh","en");if(b.dataset.l!=="both")full.classList.add(b.dataset.l)}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
