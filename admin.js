const PW="admin1234",ok=()=>{try{return sessionStorage.getItem("dza")=="1"}catch(e){return false}};
function show(){$("#LG").hidden=ok();$("#AD").hidden=!ok();if(ok()){RS();RP();RO();RC()}}
function RS(){const O=orders();$("#ST").innerHTML=[["محصولات",prods().length],["سفارش‌ها",O.length],["فروش (تومان)",M(O.reduce((a,o)=>a+o.total,0))],["کد تخفیف",codes().length]].map(s=>`<div><b>${typeof s[1]=="number"?F(s[1]):s[1]}</b>${s[0]}</div>`).join("")}
function RP(){$("#TB").innerHTML="<tr><th></th><th>نام</th><th>قیمت</th><th>تخفیف</th><th>موجودی</th><th></th></tr>"+prods().map(p=>`<tr><td><img class="thumb" src="${p.img}" alt=""></td><td>${esc(p.n)}</td><td>${M(p.price)}</td><td>${F(p.off||0)}٪</td><td>${F(p.stock)}</td><td><button class="btn sm" data-e="${esc(p.id)}">ویرایش</button> <button class="btn sm red" data-x="${esc(p.id)}">حذف</button></td></tr>`).join("")}
function RO(){$("#OL").innerHTML=orders().map((o,i)=>`<tr><td>${o.id}</td><td>${esc(o.name)}<br><small>${esc(o.phone)}</small></td><td>${M(o.total)}</td><td><select data-s="${i}">${STATUS.map((s,j)=>`<option value="${j}"${j==o.status?" selected":""}>${s}</option>`).join("")}</select></td><td><button class="btn sm red" data-o="${i}">حذف</button></td></tr>`).join("")||"<tr><td>سفارشی نیست</td></tr>"}
function RC(){$("#CL").innerHTML=codes().map((c,i)=>`<div class="row" style="margin-top:.5rem"><b>${esc(c.code)}</b><span>${F(c.pct)}٪</span><span>${c.on?"فعال":"غیرفعال"}</span><button class="btn sm" data-t="${i}">فعال/غیرفعال</button><button class="btn sm red" data-c="${i}">حذف</button></div>`).join("")}
function cl(){["id","n","tg","pr","of","st","d","sp","im"].forEach(k=>$("#"+k).value="");$("#FT").textContent="افزودن محصول"}
function rz(f){return new Promise(r=>{const fr=new FileReader();fr.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,500/Math.max(i.width,i.height)),c=document.createElement("canvas");c.width=i.width*s;c.height=i.height*s;c.getContext("2d").drawImage(i,0,0,c.width,c.height);r(c.toDataURL("image/jpeg",.8))};i.src=fr.result};fr.readAsDataURL(f)})}
function init(){
$("#lg").onclick=()=>{if($("#pw").value==PW){try{sessionStorage.setItem("dza","1")}catch(e){}show()}else toast("رمز اشتباه است")};
$("#lo").onclick=()=>{try{sessionStorage.removeItem("dza")}catch(e){}show()};$("#cl").onclick=cl;
document.addEventListener("click",e=>{const g=a=>e.target.closest("["+a+"]");let b,P=prods(),C=codes(),O=orders();
 if(b=g("data-e")){const p=P.find(x=>x.id==b.dataset.e);$("#id").value=p.id;$("#n").value=p.n;$("#tg").value=p.tag;$("#pr").value=p.price;$("#of").value=p.off||0;$("#st").value=p.stock;$("#d").value=p.d;$("#sp").value=p.s.map(r=>r[0]+": "+r[1]).join("\n");$("#FT").textContent="ویرایش محصول";scrollTo({top:$("#FT").offsetTop-90,behavior:"smooth"})}
 if(b=g("data-x")){if(confirm("این محصول حذف شود؟")){sv("dz_p",P.filter(x=>x.id!=b.dataset.x));RP();RS();toast("حذف شد")}}
 if(b=g("data-t")){C[b.dataset.t].on=!C[b.dataset.t].on;sv("dz_c",C);RC()}
 if(b=g("data-c")){C.splice(b.dataset.c,1);sv("dz_c",C);RC();RS()}
 if(b=g("data-o")){if(confirm("سفارش حذف شود؟")){O.splice(b.dataset.o,1);sv("dz_o",O);RO();RS()}}});
document.addEventListener("change",e=>{const s=e.target.closest("[data-s]");if(s){const O=orders();O[s.dataset.s].status=+s.value;sv("dz_o",O);toast("وضعیت سفارش تغییر کرد")}});
$("#ac").onclick=()=>{const c=$("#cc1").value.trim().toUpperCase(),p=+$("#cp").value;if(!c||!(p>0&&p<=100))return toast("کد و درصد (۱ تا ۱۰۰) را وارد کنید");const C=codes().filter(x=>x.code!=c);C.push({code:c,pct:p,on:true});sv("dz_c",C);$("#cc1").value=$("#cp").value="";RC();RS();toast("کد اضافه شد")};
$("#sv").onclick=async()=>{const n=$("#n").value.trim(),pr=+$("#pr").value;if(!n||!(pr>0))return toast("نام و قیمت را وارد کنید");const P=prods(),old=P.find(x=>x.id==$("#id").value);
 let img=old?old.img:"data:image/svg+xml;utf8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#468bff"/><path d="M25 45Q50 80 75 45" stroke="#fff" stroke-width="8" fill="none"/></svg>');
 if($("#im").files[0])img=await rz($("#im").files[0]);
 const s=$("#sp").value.split("\n").filter(l=>l.includes(":")).map(l=>{const i=l.indexOf(":");return[l.slice(0,i).trim(),l.slice(i+1).trim()]});
 const o={id:old?old.id:String(Date.now()),n,tag:$("#tg").value.trim()||"عمومی",price:pr,off:Math.min(90,Math.max(0,+$("#of").value||0)),stock:Math.max(0,+$("#st").value||0),d:$("#d").value.trim(),s,img};
 if(old)P[P.indexOf(old)]=o;else P.push(o);if(sv("dz_p",P)){cl();RP();RS();toast("محصول ذخیره شد")}};
$("#rs").onclick=()=>{if(confirm("همه محصولات و کدها به حالت اولیه برگردد؟")){["dz_p","dz_c"].forEach(k=>localStorage.removeItem(k));show()}};show()}
