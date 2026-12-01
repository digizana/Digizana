function init(){const id=new URLSearchParams(location.search).get("id");let P=prods(),p=P.find(x=>x.id==id);
if(!p){$("#P").innerHTML="<h1>محصول پیدا نشد (ممکن است حذف شده باشد)</h1>";return}
const rec=ld("dz_rv",[]).filter(x=>x!=id);sv("dz_rv",[id,...rec].slice(0,8));document.title=p.n+" | دیجی‌زانا";
function draw(){const rs=revs()[id]||[],a=avg(id),w=wish().includes(id);
$("#P").innerHTML=`<div class="pd"><img src="${p.img}" alt=""><div><span class="tag">${esc(p.tag)}</span><h1 style="font-size:2rem">${esc(p.n)}</h1>${rs.length?`<span class="stars">${stars(a)}</span> ${F(a.toFixed(1))} (${F(rs.length)} نظر)`:"<small>هنوز نظری ثبت نشده</small>"}<p>${esc(p.d)}</p>
<h2>مشخصات فنی</h2><table>${p.s.map(r=>`<tr class="rv"><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join("")}</table>
<p class="price" style="font-size:1.5rem">${M(fin(p))} تومان ${p.off?`<span class="old">${M(p.price)}</span> <span class="badge">${F(p.off)}٪ تخفیف</span>`:""}</p>
<p>${p.stock>0?(p.stock<6?`فقط ${F(p.stock)} عدد باقی مانده!`:"موجود در انبار"):"ناموجود"}</p>
<div class="row"><button class="btn" id="ad" ${p.stock<1?"disabled":""}>افزودن به سبد</button><button class="btn ghost" data-w="${esc(id)}">${w?"♥ حذف از علاقه‌مندی":"♡ علاقه‌مندی"}</button><button class="btn ghost" data-c="${esc(id)}">مقایسه</button><button class="btn ghost" id="sh">اشتراک لینک</button></div></div></div>
<h2>نظرات کاربران</h2><div class="box"><div class="row"><input id="rn" placeholder="نام شما"><select id="rs"><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select></div><textarea id="rt" rows="2" placeholder="نظر شما"></textarea><button class="btn" id="rb">ثبت نظر</button></div>
${rs.map(r=>`<div class="box"><b>${esc(r.n)}</b> <span class="stars">${stars(r.s)}</span><p>${esc(r.t)}</p></div>`).join("")}
<h2>مشابه و اخیرا دیده‌شده</h2><div class="grid" id="RL"></div>`;
$("#ad").onclick=e=>addCart(id,e.currentTarget);
$("#sh").onclick=()=>{navigator.clipboard&&navigator.clipboard.writeText(location.href).then(()=>toast("لینک کپی شد"),()=>toast(location.href))};
$("#rb").onclick=()=>{const n=$("#rn").value.trim(),t=$("#rt").value.trim();if(!n||!t)return toast("نام و نظر را بنویسید");const r=revs();(r[id]=r[id]||[]).unshift({n,t,s:+$("#rs").value});sv("dz_r",r);draw();toast("نظر شما ثبت شد")};
const other=prods().filter(x=>x.id!=id&&(x.tag==p.tag||rec.includes(x.id)));$("#RL").innerHTML=other.map(card).join("")||"<p>فعلا موردی نیست.</p>";fx()}
draw();
const w=window.RW;window.RW=()=>draw()}
