{
const M={
img:[["QIB：NoLA vs 最強外部 FLUX.2","26.37 vs 25.27"],["文字渲染 Words：NoLA vs 次佳 VTP-L","65.8% vs 59.7%"],["ImageNet 重建 PSNR：NoLA vs FLUX.2","32.83 vs 32.61"],"三組數字都來自論文表 3。NoLA 用 160 通道，FLUX.2 用 128 通道；rFID 最好的是 FLUX.2（0.158），NoLA 是 0.233。"],
vid:[["VBench 總分：NoLA vs 次佳 AToken","78.7 vs 77.4"],["VideoPhy-2：NoLA vs 次佳 Wan2.2","11.7 vs 9.1"],["UCF-101 重建 PSNR：NoLA vs OmniVAE","36.06 vs 35.88"],"來自論文表 6。VBench 總分 = (4×品質 + 語意)/5，十列重算都對得上。rFVD 最好的是 Wan2.1（3.8），NoLA 是 5.2。"],
abl:[["QIB：只重建 → 最終 NoLA","20.24 → 26.37"],["兩大步（加噪對齊、均勻 t）","+2.54、+2.25"],["最後三步（σ、160 通道、SigLIP2）","−0.34、+0.31、+0.06"],"來自論文表 9。兩大步占總增幅 6.13 的 78%；最後換 SigLIP2 對 QIB 幾乎沒影響，但文字渲染從 35.9% 升到 65.8%（表 14）。每個設定都只訓練一次。"]
};
const bs=document.querySelectorAll("#machine button");
bs.forEach(b=>b.addEventListener("click",()=>{bs.forEach(x=>x.setAttribute("aria-pressed",x===b));const v=M[b.dataset.v];[1,2,3].forEach(i=>{document.getElementById("m"+i).textContent=v[i-1][1];document.getElementById("m"+i+"l").textContent=v[i-1][0]});document.getElementById("mnote").textContent=v[3]}));
const cp=document.getElementById("copy");cp&&cp.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(document.getElementById("code").textContent);cp.textContent="已複製"}catch(e){cp.textContent="請手動選取複製"}});
{const fix=()=>document.querySelectorAll("table.stack").forEach(t=>{const h=[...t.querySelectorAll("thead th")].map(x=>x.textContent);t.querySelectorAll("tbody tr").forEach(r=>[...r.children].forEach((c,i)=>{if(!c.dataset.l&&h[i])c.dataset.l=h[i]}))});fix();new MutationObserver(fix).observe(document.body,{childList:true,subtree:true});}
}
