function init(){$("#C").innerHTML=codes().filter(c=>c.on).map(c=>`<div class="box rv">کد <b>${esc(c.code)}</b> = ${F(c.pct)}٪ تخفیف (در سبد خرید وارد کنید)</div>`).join("")||"<div class=box>فعلا کد فعالی نداریم.</div>";
const L=prods().filter(p=>p.off>0);$("#G").innerHTML=L.map(card).join("")||"<p>فعلا محصول تخفیف‌داری نداریم.</p>"}
