function RK(){const L=prods().filter(p=>cmp().includes(p.id));if(!L.length){$("#T").innerHTML='<div class="box">محصولی برای مقایسه انتخاب نشده. دکمه «مقایسه» را روی کارت محصولات بزنید.</div>';return}
const keys=[...new Set(L.flatMap(p=>p.s.map(r=>r[0])))];
$("#T").innerHTML=`<div class="ov"><table><tr><th></th>${L.map(p=>`<th><img class="thumb" src="${p.img}" alt=""><br>${esc(p.n)}<br><button class="btn sm red" data-c="${esc(p.id)}">حذف</button></th>`).join("")}</tr><tr><td>قیمت</td>${L.map(p=>`<td><b>${M(fin(p))}</b></td>`).join("")}</tr><tr><td>موجودی</td>${L.map(p=>`<td>${F(p.stock)}</td>`).join("")}</tr>${keys.map(k=>`<tr><td>${esc(k)}</td>${L.map(p=>{const r=p.s.find(x=>x[0]==k);return`<td>${r?esc(r[1]):"—"}</td>`}).join("")}</tr>`).join("")}</table></div>`}
function init(){RK()}
