function RW(){const L=prods().filter(p=>wish().includes(p.id));$("#G").innerHTML=L.map(card).join("")||'<div class="box">فهرست علاقه‌مندی‌ها خالی است. روی ♥ هر محصول بزنید.</div>';fx()}
function init(){RW()}
