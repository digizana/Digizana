const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const F=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]),M=n=>F(Number(n).toLocaleString("en"));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function ld(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v||d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){alert("حافظه پر شد؛ تصویر کوچک‌تری انتخاب کنید");return false}}
const STATUS=["در انتظار پردازش","در حال آماده‌سازی","ارسال شد","تحویل داده شد"];
const prods=()=>{const so=ld("dz_so",{});return TAGIR.products.map(p=>({...p,stock:Math.max(0,p.stock-(so[p.id]||0))}))},codes=()=>TAGIR.codes||[],cart=()=>ld("dz_cart",{}),wish=()=>ld("dz_w",[]),cmp=()=>ld("dz_cmp",[]),orders=()=>ld("dz_o",[]),revs=()=>ld("dz_r",{});
const fin=p=>Math.round(p.price*(100-(p.off||0))/100);
const stars=n=>"★".repeat(Math.round(n))+"☆".repeat(5-Math.round(n));
const avg=id=>{const r=revs()[id]||[];return r.length?r.reduce((a,b)=>a+b.s,0)/r.length:0};
const NAV=[["index","خانه"],["products","محصولات"],["offers","تخفیف‌ها"],["blog","وبلاگ"],["about","درباره ما"],["faq","سوالات"],["contact","تماس"],["orders","سفارش‌ها"]];
function shell(){
 const pg=document.body.dataset.page;
 $("#hdr").innerHTML=`<a class="logo" href="index.html"><img src="logo.jpg" alt="">دیجی‌زانا</a><nav>${NAV.map(a=>`<a href="${a[0]}.html"${a[0]==pg?' class="on"':""}>${a[1]}</a>`).join("")}<a href="wishlist.html" title="علاقه‌مندی‌ها">♥ <span class="badge" id="wc">۰</span></a><a href="compare.html" title="مقایسه">⚖ <span class="badge" id="kc">۰</span></a><button id="th" title="حالت تیره/روشن">◐</button><a href="cart.html">سبد <span class="badge" id="cc">۰</span></a></nav>`;
 $("#ftr").innerHTML="© دیجی‌زانا – فروشگاه قطعات الکترونیک و رباتیک";
 document.body.insertAdjacentHTML("beforeend",'<div class="toast" id="toast"></div><button class="bt" id="bt" title="بالا">↑</button>');
 const t=ld("dz_theme",null);if(t)document.documentElement.dataset.theme=t;
 $("#th").onclick=()=>{const d=document.documentElement,n=(d.dataset.theme||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"))=="dark"?"light":"dark";d.dataset.theme=n;sv("dz_theme",n)};
 $("#bt").onclick=()=>scrollTo({top:0,behavior:"smooth"});
 addEventListener("scroll",()=>$("#bt").classList.toggle("show",scrollY>400));
 upb()}
function upb(){$("#cc").textContent=F(Object.values(cart()).reduce((a,b)=>a+b,0));$("#wc").textContent=F(wish().length);$("#kc").textContent=F(cmp().length)}
function toast(t){const e=$("#toast");e.textContent=t;e.classList.add("show");clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove("show"),2200)}
function card(p){const w=wish().includes(p.id),c=cmp().includes(p.id),r=avg(p.id);
 return `<div class="card tilt rv"><button class="hb${w?" on":""}" data-w="${esc(p.id)}" title="علاقه‌مندی">♥</button>${p.stock<1?'<span class="so">ناموجود</span>':""}<a href="product.html?id=${esc(p.id)}"><img src="${p.img}" alt=""><div class="in2"><span class="tag">${esc(p.tag)}</span><h3>${esc(p.n)}</h3>${r?`<span class="stars">${stars(r)}</span>`:""}<p class="price">${M(fin(p))} تومان ${p.off?`<span class="old">${M(p.price)}</span>`:""}</p></div></a><div class="cb"><button class="btn sm${c?"":" ghost"}" data-c="${esc(p.id)}">${c?"✓ در مقایسه":"مقایسه"}</button></div></div>`}
function addCart(id,btn,q=1){const c=cart(),p=prods().find(x=>x.id==id),b=$("#cc");if(!p)return;
 if((c[id]||0)+q>p.stock)return toast("موجودی کافی نیست");c[id]=(c[id]||0)+q;sv("dz_cart",c);
 if(btn&&b){const f=document.createElement("img");f.src=p.img;f.className="fly";const r=btn.getBoundingClientRect(),t=b.getBoundingClientRect();document.body.append(f);
  f.animate([{left:r.left+"px",top:r.top+"px",transform:"scale(1)"},{left:t.left+"px",top:t.top+"px",transform:"scale(.2) rotate(360deg)"}],{duration:800,easing:"ease-in"}).onfinish=()=>{f.remove();b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),500)}}
 upb();toast("به سبد اضافه شد")}
function fx(){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
 $$(".rv:not(.in)").forEach((e,i)=>{e.style.transitionDelay=(i%6)*70+"ms";io.observe(e)});
 $$(".tilt").forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transition="box-shadow .3s";c.style.transform=`perspective(700px) rotateY(${x*12}deg) rotateX(${-y*12}deg) translateY(-6px)`};c.onmouseleave=()=>{c.style.transition=".5s";c.style.transform=""}});
 $$(".count").forEach(e=>{const t=+e.dataset.n;let i=0;const s=setInterval(()=>{i+=Math.ceil(t/40);if(i>=t){i=t;clearInterval(s)}e.textContent=F(i)},35)})}
document.addEventListener("click",e=>{
 let b=e.target.closest(".btn");if(b){const r=document.createElement("span"),z=Math.max(b.offsetWidth,b.offsetHeight),q=b.getBoundingClientRect();r.className="rip";r.style.cssText=`width:${z}px;height:${z}px;left:${e.clientX-q.left-z/2}px;top:${e.clientY-q.top-z/2}px`;b.append(r);setTimeout(()=>r.remove(),600)}
 if(b=e.target.closest("[data-w]")){let w=wish();const i=w.indexOf(b.dataset.w);i<0?w.push(b.dataset.w):w.splice(i,1);sv("dz_w",w);b.classList.toggle("on",i<0);upb();toast(i<0?"به علاقه‌مندی‌ها اضافه شد":"از علاقه‌مندی‌ها حذف شد");if(document.body.dataset.page=="wishlist"&&window.RW)RW()}
 if(b=e.target.closest("[data-c]")){let c=cmp();const i=c.indexOf(b.dataset.c);if(i<0){if(c.length>=3)return toast("حداکثر ۳ محصول قابل مقایسه است");c.push(b.dataset.c);b.textContent="✓ در مقایسه";b.classList.remove("ghost")}else{c.splice(i,1);b.textContent="مقایسه";b.classList.add("ghost")}sv("dz_cmp",c);upb();if(document.body.dataset.page=="compare"&&window.RK)RK()}});
document.addEventListener("DOMContentLoaded",()=>{shell();if($("#send"))$("#send").onclick=()=>toast("پیام شما ثبت شد");window.init&&init();fx()});
