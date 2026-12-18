{
const M={a:[["每段去雜訊步數","4"],["單張 GB300、60 秒影片","16 fps"],["KV 記憶省下的峰值記憶體（30 秒）","72%"],"4 步是 N=256 個時間步分成 L=64 的區塊，256/64=4（附錄 D.4）。16 fps 是 14B 鏡頭控制模型加 KV 記憶、每段選一次歷史、用 Wan 解碼器的 60 秒影片（§5.2、表 13，實測 16.24）。72% 是 1 − 51.52/182.27 GiB（附錄 F.6）。"],
b:[["60 秒文字生影片平均名次","1.50"],["5 秒多樣性（1.3B）","24.34"],["60 秒動態程度名次","第 4"],"1.50 是表 2 六個指標在 7 個方法中的平均名次，我重算一致（名次 1、1、1、4、1、1）。24.34 是表 1 的 V-JEPA 2 多樣性，比第二名多 0.85。動態程度 46.56 輸給 Causal Forcing、LongLive-2.0 與 CausVid。"],
c:[["Isekai3D-Real 15 秒（加記憶）","0.744"],["領先第二名","+0.199"],["WBench 領先","+0.4"],"0.744 與第二名 Matrix-Game 3.5 的 0.545 都來自表 3。Isekai3D 同時是訓練回訪資料的來源；在第三方的 WBench 上只多 0.4 分（81.4 對 81.0）。"]};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}}
