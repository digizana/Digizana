function init(){const u=new URLSearchParams(location.search);let cat=u.get("cat")||"";
function R(){const P=prods(),q=$("#q").value.trim(),s=$("#so").value;
$("#CH").innerHTML=['<button class="chip'+(cat?"":" on")+'" data-t="">همه</button>'].concat([...new Set(P.map(p=>p.tag))].map(t=>`<button class="chip${t==cat?" on":""}" data-t="${esc(t)}">${esc(t)}</button>`)).join("");
let L=P.filter(p=>(!cat||p.tag==cat)&&(p.n.includes(q)||p.tag.includes(q)||p.d.includes(q)));
if(s=="lo")L.sort((a,b)=>fin(a)-fin(b));if(s=="hi")L.sort((a,b)=>fin(b)-fin(a));if(s=="rt")L.sort((a,b)=>avg(b.id)-avg(a.id));
$("#G").innerHTML=L.map(card).join("")||"<p>محصولی پیدا نشد.</p>";$("#N").textContent=F(L.length)+" محصول";fx()}
$("#q").oninput=R;$("#so").onchange=R;$("#CH").onclick=e=>{const b=e.target.closest("[data-t]");if(b){cat=b.dataset.t;R()}};R()}
