function init(){const c=cart(),P=prods(),ks=Object.keys(c).filter(k=>P.find(p=>p.id==k));
if(!ks.length){$("#S").innerHTML='<div class="box">سبد خالی است. <a href="products.html" style="color:var(--blue)">دیدن محصولات</a></div>';$("#FM").hidden=true;return}
const pc=codes().find(x=>x.on&&x.code==ld("dz_pc",null));let t=0;const items=ks.map(k=>{const p=P.find(x=>x.id==k);t+=fin(p)*c[k];return{id:k,n:p.n,price:fin(p),q:c[k]}});const off=pc?Math.round(t*pc.pct/100):0;
$("#S").innerHTML=items.map(i=>`<div class="box">${esc(i.n)} × ${F(i.q)} — ${M(i.price*i.q)}</div>`).join("")+`<div class="box"><b>قابل پرداخت: ${M(t-off)} تومان</b>${pc?` (کد ${esc(pc.code)})`:""}</div>`;
$("#go").onclick=()=>{const n=$("#nm").value.trim(),ph=$("#ph").value.trim(),ad=$("#ad").value.trim();if(!n||!/^\d{10,11}$/.test(ph.replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d))))return toast("نام و شماره تلفن معتبر وارد کنید");if(!ad)return toast("آدرس را بنویسید");
const P2=prods();items.forEach(i=>{const p=P2.find(x=>x.id==i.id);p.stock=Math.max(0,p.stock-i.q)});sv("dz_p",P2);
const id="DZ"+String(Date.now()).slice(-6),O=orders();O.unshift({id,date:new Date().toLocaleDateString("fa-IR"),items,total:t-off,off,code:pc?pc.code:"",name:n,phone:ph,addr:ad,status:0});sv("dz_o",O);sv("dz_cart",{});sv("dz_pc",null);
$("#FM").hidden=true;$("#S").innerHTML=`<div class="box"><h2 style="margin-top:0">سفارش شما ثبت شد 🎉</h2><p>کد پیگیری: <b>${id}</b></p><a class="btn" href="orders.html">پیگیری سفارش</a></div>`;upb()}}
