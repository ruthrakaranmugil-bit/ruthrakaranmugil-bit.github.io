const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const w=findPackage(new URLSearchParams(location.search).get("pkg"));
let pickup="";
if(!w){
  $("payMain").innerHTML='<div class="pay-card" style="grid-column:1/-1;max-width:520px;margin:50px auto;text-align:center"><h2>Package not found</h2><p>Please choose a package from the wonders section.</p><br><a class="primary-btn" href="index.html#world-wonders">Back to wonders</a></div>';
}else{
  if(w.photo){$("tripImg").dataset.photo=w.photo;WV_PHOTO.hydrate();}else $("tripImg").style.backgroundImage=`url('${imgUrl(w.img,500)}')`;
  $("pkgTitle").textContent=`${w.emoji} ${w.tag}`;
  $("pkgSub").textContent=`${w.name} · ${w.country}`;
  $("pkgChips").innerHTML=[`${w.days} Days / ${w.days-1} Nights`,w.stay,w.food.split(":")[0],w.season].map(t=>`<span>${esc(t)}</span>`).join("");
  $("pdate").min=new Date().toISOString().slice(0,10);
  const totals=()=>{const n=Math.max(1,+$("people").value||1),sub=w.price*n,gst=Math.round(sub*.05);return{n,sub,gst,total:sub+gst};};
  function paint(){const t=totals();$("sumLine").textContent=`₹${fmt(w.price)} × ${t.n} traveller${t.n>1?"s":""}`;$("sub").textContent="₹"+fmt(t.sub);$("gst").textContent="₹"+fmt(t.gst);$("total").textContent="₹"+fmt(t.total);$("payBtn").textContent=`Pay ₹${fmt(t.total)} (demo) ↗`;}
  function setMap(){
    const q=encodeURIComponent(w.map),p=encodeURIComponent(pickup);
    $("mapFrame").src=pickup?`https://maps.google.com/maps?saddr=${p}&daddr=${q}&output=embed`:`https://maps.google.com/maps?q=${q}&z=10&output=embed`;
    $("openMaps").href=pickup?`https://www.google.com/maps/dir/?api=1&origin=${p}&destination=${q}`:`https://www.google.com/maps/search/?api=1&query=${q}`;
    $("routeLine").innerHTML=pickup?`${esc(pickup)}<i>→</i>${esc(w.place)}`:`📍 ${esc(w.place)}`;
  }
  $("people").oninput=paint;
  $("pickup").onchange=()=>{pickup=$("pickup").value.trim();setMap();};
  document.querySelectorAll("input[name=m]").forEach(r=>r.onchange=()=>{const card=r.value==="card"&&r.checked;$("mCard").classList.toggle("hidden",!card);$("mUpi").classList.toggle("hidden",card);});
  $("payForm").onsubmit=e=>{
    e.preventDefault();pickup=$("pickup").value.trim();setMap();
    const t=totals(),id="WV-"+Math.random().toString(36).slice(2,8).toUpperCase();   // card/UPI fields are never read or stored
    $("payPanel").innerHTML=`<div class="success"><div class="tick-big">✓</div><div class="eyebrow">DEMO BOOKING CONFIRMED</div><h2>Thank you, ${esc($("pname").value)}!</h2><p>No money was charged. This is a front-end demonstration.</p>
    <div class="detail-list"><div><b>Booking ID</b>${id}</div><div><b>Package</b>${esc(w.tag)}</div><div><b>Travel date</b>${esc($("pdate").value)}</div><div><b>Travellers</b>${t.n}</div><div><b>From</b>${esc(pickup)}</div><div><b>Going to</b>${esc(w.place)}</div><div><b>Duration</b>${w.days} Days / ${w.days-1} Nights</div><div><b>Demo total</b>₹${fmt(t.total)}</div></div>
    <a class="primary-btn" href="index.html">Back to home</a></div>`;
    window.scrollTo({top:0,behavior:"smooth"});
  };
  setMap();paint();
}
