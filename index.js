function init(){const P=prods();
$("#FL").innerHTML=P.slice(0,4).map(p=>`<img src="${p.img}" alt="">`).join("");
$("#G").innerHTML=P.slice(0,6).map(card).join("");
$("#CH").innerHTML=[...new Set(P.map(p=>p.tag))].map(t=>`<a class="chip" href="products.html?cat=${encodeURIComponent(t)}">${esc(t)}</a>`).join("");
function tick(){const n=new Date(),e=new Date(n);e.setHours(23,59,59,999);let s=Math.floor((e-n)/1000);const v=[Math.floor(s/3600),Math.floor(s%3600/60),s%60];$$("#CD b").forEach((b,i)=>b.textContent=F(String(v[i]).padStart(2,"0")))}
tick();setInterval(tick,1000);
$("#NL").onclick=()=>{if(!$("#em").value.includes("@"))return toast("ایمیل معتبر وارد کنید");$("#em").value="";toast("عضویت شما ثبت شد")}}
