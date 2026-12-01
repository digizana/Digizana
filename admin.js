const PW="admin1234",ok=()=>{try{return sessionStorage.getItem("dza")=="1"}catch(e){return false}};
const D=()=>ld("dz_draft",{products:TAGIR.products,codes:TAGIR.codes||[]}),SD=d=>sv("dz_draft",d);
function show(){$("#LG").hidden=ok();$("#AD").hidden=!ok();if(ok()){RS();RP();RC()}}
function RS(){const d=D();$("#ST").innerHTML=[["محصولات",d.products.length],["کد تخفیف",d.codes.length],["مجموع موجودی",d.products.reduce((a,p)=>a+p.stock,0)]].map(s=>`<div><b>${F(s[1])}</b>${s[0]}</div>`).join("")}
function RP(){$("#TB").innerHTML="<tr><th></th><th>نام</th><th>قیمت</th><th>تخفیف</th><th>موجودی</th><th></th></tr>"+D().products.map(p=>`<tr><td><img class="thumb" src="${p.img}" alt=""></td><td>${esc(p.n)}</td><td>${M(p.price)}</td><td>${F(p.off||0)}٪</td><td>${F(p.stock)}</td><td><button class="btn sm" data-e="${esc(p.id)}">ویرایش</button> <button class="btn sm red" data-x="${esc(p.id)}">حذف</button></td></tr>`).join("")}
function RC(){$("#CL").innerHTML=D().codes.map((c,i)=>`<div class="row" style="margin-top:.5rem"><b>${esc(c.code)}</b><span>${F(c.pct)}٪</span><span>${c.on?"فعال":"غیرفعال"}</span><button class="btn sm" data-t="${i}">فعال/غیرفعال</button><button class="btn sm red" data-c="${i}">حذف</button></div>`).join("")}
function cl(){["id","n","tg","pr","of","st","d","sp","im"].forEach(k=>$("#"+k).value="");$("#FT").textContent="افزودن محصول"}
function rz(f){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,600/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*s;c.height=i.height*s;c.getContext("2d").drawImage(i,0,0,c.width,c.height);r(c.toDataURL("image/jpeg",.85))};i.src=fr.result};fr.readAsDataURL(f)})}
function init(){
$("#lg").onclick=()=>{if($("#pw").value==PW){try{sessionStorage.setItem("dza","1")}catch(e){}show()}else toast("رمز اشتباه است")};
$("#lo").onclick=()=>{try{sessionStorage.removeItem("dza")}catch(e){}show()};$("#cl").onclick=cl;
$("#dl").onclick=()=>{const t="// فایل داده‌های سایت – ساخته‌شده از پنل مدیریت\nconst TAGIR="+JSON.stringify(D(),null,1)+";\n",a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/javascript"}));a.download="tagir.js";document.body.append(a);a.click();a.remove();toast("tagir.js دانلود شد؛ روی هاست جایگزین کنید")};
document.addEventListener("click",e=>{const g=a=>e.target.closest("["+a+"]");let b,d=D();
 if(b=g("data-e")){const p=d.products.find(x=>x.id==b.dataset.e);$("#id").value=p.id;$("#n").value=p.n;$("#tg").value=p.tag;$("#pr").value=p.price;$("#of").value=p.off||0;$("#st").value=p.stock;$("#d").value=p.d;$("#sp").value=p.s.map(r=>r[0]+": "+r[1]).join("\n");$("#FT").textContent="ویرایش محصول";scrollTo({top:$("#FT").offsetTop-90,behavior:"smooth"})}
 if(b=g("data-x")){if(confirm("این محصول حذف شود؟")){d.products=d.products.filter(x=>x.id!=b.dataset.x);SD(d);RP();RS();toast("حذف شد (برای همه: tagir.js را دانلود و جایگزین کنید)")}}
 if(b=g("data-t")){d.codes[b.dataset.t].on=!d.codes[b.dataset.t].on;SD(d);RC()}
 if(b=g("data-c")){d.codes.splice(b.dataset.c,1);SD(d);RC();RS()}});
$("#ac").onclick=()=>{const c=$("#cc1").value.trim().toUpperCase(),p=+$("#cp").value;if(!c||!(p>0&&p<=100))return toast("کد و درصد (۱ تا ۱۰۰) را وارد کنید");const d=D();d.codes=d.codes.filter(x=>x.code!=c);d.codes.push({code:c,pct:p,on:true});SD(d);$("#cc1").value=$("#cp").value="";RC();RS();toast("کد اضافه شد")};
$("#sv").onclick=async()=>{const n=$("#n").value.trim(),pr=+$("#pr").value;if(!n||!(pr>0))return toast("نام و قیمت را وارد کنید");const d=D(),old=d.products.find(x=>x.id==$("#id").value);
 let img=old?old.img:"data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#468bff"/><path d="M25 45Q50 80 75 45" stroke="#fff" stroke-width="8" fill="none"/></svg>');
 if($("#im").files[0])img=await rz($("#im").files[0]);
 const s=$("#sp").value.split("\n").filter(l=>l.includes(":")).map(l=>{const i=l.indexOf(":");return[l.slice(0,i).trim(),l.slice(i+1).trim()]});
 const o={id:old?old.id:String(Date.now()),n,tag:$("#tg").value.trim()||"عمومی",price:pr,off:Math.min(90,Math.max(0,+$("#of").value||0)),stock:Math.max(0,+$("#st").value||0),d:$("#d").value.trim(),s,img};
 if(old)d.products[d.products.indexOf(old)]=o;else d.products.push(o);if(SD(d)){cl();RP();RS();toast("ذخیره شد؛ حالا tagir.js را دانلود کنید")}};
$("#rs").onclick=()=>{if(confirm("پیش‌نویس به داده‌های فعلی سایت برگردد؟")){localStorage.removeItem("dz_draft");show()}};show()}
