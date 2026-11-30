function init(){function R(){const q=$("#q").value.trim().toUpperCase(),L=orders().filter(o=>!q||o.id.includes(q));
$("#L").innerHTML=L.map(o=>`<div class="box rv in"><b>${o.id}</b> – ${o.date} – ${M(o.total)} تومان<p>${o.items.map(i=>esc(i.n)+" ×"+F(i.q)).join("، ")}</p><div class="steps">${STATUS.map((s,i)=>`<div class="${i<=o.status?"d":""}">${s}</div>`).join("")}</div></div>`).join("")||'<div class="box">سفارشی پیدا نشد.</div>'}
$("#q").oninput=R;R()}
