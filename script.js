const tripTypes=[
 ["Fun Trip","🎡","Play more, worry less","#ff9c6a"],["Family","👨‍👩‍👧","Make memories together","#e9bd69"],["Couples","💞","A little time for two","#e77da9"],["Trekker","🥾","Find your wild side","#74c99d"],["Honeymoon","💍","Your forever starts here","#c69bff"],["Adventure","🪂","Chase the adrenaline","#f28b62"],["Solo Travel","🎒","Take the scenic route","#68c7d4"],["Luxury","🥂","Escape in style","#d5b77c"],["Spiritual","🪷","Travel inward and beyond","#a99bea"],["Beach & Chill","🏝️","Slow days, blue water","#64d7cb"]
];
const countryGroups={
 "Asia":["Afghanistan","Armenia","Azerbaijan","Bahrain","Bangladesh","Bhutan","Brunei","Cambodia","China","Cyprus","Georgia","India","Indonesia","Iran","Iraq","Israel","Japan","Jordan","Kazakhstan","Kuwait","Kyrgyzstan","Laos","Lebanon","Malaysia","Maldives","Mongolia","Myanmar","Nepal","North Korea","Oman","Pakistan","Palestine","Philippines","Qatar","Saudi Arabia","Singapore","South Korea","Sri Lanka","Syria","Taiwan","Tajikistan","Thailand","Timor-Leste","Turkey","Turkmenistan","United Arab Emirates","Uzbekistan","Vietnam","Yemen"],
 "Europe":["Albania","Andorra","Austria","Belarus","Belgium","Bosnia and Herzegovina","Bulgaria","Croatia","Czechia","Denmark","Estonia","Finland","France","Germany","Greece","Hungary","Iceland","Ireland","Italy","Kosovo","Latvia","Liechtenstein","Lithuania","Luxembourg","Malta","Moldova","Monaco","Montenegro","Netherlands","North Macedonia","Norway","Poland","Portugal","Romania","Russia","San Marino","Serbia","Slovakia","Slovenia","Spain","Sweden","Switzerland","Ukraine","United Kingdom","Vatican City"],
 "Africa":["Algeria","Angola","Benin","Botswana","Burkina Faso","Burundi","Cabo Verde","Cameroon","Central African Republic","Chad","Comoros","Congo","Democratic Republic of the Congo","Djibouti","Egypt","Equatorial Guinea","Eritrea","Eswatini","Ethiopia","Gabon","Gambia","Ghana","Guinea","Guinea-Bissau","Ivory Coast","Kenya","Lesotho","Liberia","Libya","Madagascar","Malawi","Mali","Mauritania","Mauritius","Morocco","Mozambique","Namibia","Niger","Nigeria","Rwanda","Sao Tome and Principe","Senegal","Seychelles","Sierra Leone","Somalia","South Africa","South Sudan","Sudan","Tanzania","Togo","Tunisia","Uganda","Zambia","Zimbabwe"],
 "North America":["Antigua and Barbuda","Bahamas","Barbados","Belize","Canada","Costa Rica","Cuba","Dominica","Dominican Republic","El Salvador","Grenada","Guatemala","Haiti","Honduras","Jamaica","Mexico","Nicaragua","Panama","Saint Kitts and Nevis","Saint Lucia","Saint Vincent and the Grenadines","Trinidad and Tobago","United States"],
 "South America":["Argentina","Bolivia","Brazil","Chile","Colombia","Ecuador","Guyana","Paraguay","Peru","Suriname","Uruguay","Venezuela"],
 "Oceania":["Australia","Fiji","Kiribati","Marshall Islands","Micronesia","Nauru","New Zealand","Palau","Papua New Guinea","Samoa","Solomon Islands","Tonga","Tuvalu","Vanuatu"]
};
const indiaStates={"India":["Andaman and Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"],
"United States":["Alabama","Alaska","Arizona","California","Colorado","Florida","Georgia","Hawaii","Illinois","Massachusetts","Nevada","New York","Texas","Washington"],"Australia":["New South Wales","Queensland","South Australia","Tasmania","Victoria","Western Australia"],"Canada":["Alberta","British Columbia","Manitoba","New Brunswick","Nova Scotia","Ontario","Quebec","Saskatchewan"],"United Kingdom":["England","Northern Ireland","Scotland","Wales"],"France":["Auvergne-Rhône-Alpes","Brittany","Île-de-France","Normandy","Occitanie","Provence-Alpes-Côte d'Azur"],"Japan":["Hokkaido","Kyoto","Osaka","Tokyo"],"Germany":["Bavaria","Berlin","Hamburg","Hesse","North Rhine-Westphalia"],"United Arab Emirates":["Abu Dhabi","Ajman","Dubai","Fujairah","Ras Al Khaimah","Sharjah","Umm Al Quwain"]};
const districtMap={"Tamil Nadu":["Chennai","Coimbatore","Dindigul","Erode","Kanchipuram","Kanniyakumari","Madurai","Nilgiris","Salem","Thanjavur","Theni","Tiruchirappalli","Tirunelveli","Tiruppur"],"Kerala":["Alappuzha","Ernakulam","Idukki","Kannur","Kochi","Kollam","Kottayam","Kozhikode","Thiruvananthapuram","Wayanad"],"Himachal Pradesh":["Kangra","Kullu","Shimla","Solan","Manali (Kullu district)"],"Karnataka":["Bengaluru Urban","Chikkamagaluru","Coorg (Kodagu)","Mysuru","Udupi"],"Maharashtra":["Mumbai","Pune","Nashik","Nagpur","Aurangabad"],"Rajasthan":["Jaipur","Jaisalmer","Jodhpur","Udaipur"],"Uttarakhand":["Dehradun","Haridwar","Nainital","Rishikesh"],"Goa":["North Goa","South Goa"]};
const spotsByDistrict={"Nilgiris":["Ooty Lake","Doddabetta Peak","Botanical Garden","Pykara Falls","Coonoor Tea Gardens"],"Chennai":["Marina Beach","Kapaleeshwarar Temple","Fort St. George","Guindy National Park"],"Coimbatore":["Marudhamalai Temple","Adiyogi","Siruvani Waterfalls","VOC Park"],"Madurai":["Meenakshi Amman Temple","Thirumalai Nayakkar Palace","Alagar Kovil"],"Manali (Kullu district)":["Solang Valley","Hadimba Temple","Old Manali","Atal Tunnel","Jogini Falls"],"Kangra":["Dharamshala","McLeod Ganj","Kangra Fort"],"Kullu":["Great Himalayan National Park","Kasol","Tirthan Valley"],"Ernakulam":["Fort Kochi","Marine Drive","Mattancherry Palace"],"Idukki":["Munnar","Eravikulam National Park","Mattupetty Dam"],"Kochi":["Fort Kochi","Chinese Fishing Nets","Marine Drive"],"Jaipur":["Amber Fort","Hawa Mahal","City Palace","Jal Mahal"],"Udaipur":["Lake Pichola","City Palace","Fateh Sagar Lake"],"North Goa":["Baga Beach","Fort Aguada","Anjuna Beach"],"South Goa":["Palolem Beach","Colva Beach","Cabo de Rama Fort"]};
const state= {trip:"Fun Trip",region:"",country:"",placeState:"",district:""};
const $=id=>document.getElementById(id);
function renderTrips(){ $("tripGrid").innerHTML=tripTypes.map(t=>`<article class="trip-card" style="--glow:${t[3]}" data-trip="${t[0]}" tabindex="0" role="button" aria-label="${t[0]} packages"><div class="tc-img" data-photo="${TRIP_PHOTO[t[0]]}" style="--art:linear-gradient(135deg,${t[3]}99,#2f4a3a)"></div><div class="tc-shade"></div><span class="trip-arrow">↗</span><div class="tc-text"><h3>${t[0]}</h3><p>${t[2]}</p></div></article>`).join("");document.querySelectorAll(".trip-card").forEach(c=>{const go=()=>{state.trip=c.dataset.trip;c.classList.remove("shake");void c.offsetWidth;c.classList.add("shake");renderJourney("region");openTrip(c.dataset.trip);};c.onclick=go;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}};});WV_PHOTO.hydrate();}
function renderPackages(all=false){const shown=all?packages:packages.slice(0,12);$("packageGrid").innerHTML=shown.map((p,i)=>`<article class="package-card" data-package="${i}" tabindex="0" role="button" aria-label="${p[0]} package"><div class="package-art" data-photo="${PKG_PHOTO[i]}" style="--art:${p[5]}"></div><div class="package-info"><h3>${p[0]}</h3><p>${p[2]}</p><div class="package-meta"><span>${p[3]}</span><b>${p[4]}</b></div><div class="more-label">Explore package ↗</div></div></article>`).join("");document.querySelectorAll(".package-card").forEach(c=>{const go=()=>openPackage(Number(c.dataset.package));c.onclick=go;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}};});$("showAllPackages").textContent=all?"Show featured packages ↑":"View all 50 packages →";WV_PHOTO.hydrate();}
$("showAllPackages").onclick=e=>{e.preventDefault();const all=$("packageGrid").children.length===12;renderPackages(all);};
function setProgress(step){const steps=[...document.querySelectorAll(".progress-step")];steps.forEach((s,i)=>s.classList.toggle("active",i<=step));}
function choiceButtons(items,kind){return `<div class="choice-grid">${items.map((v,i)=>`<button class="choice" data-value="${v}">${v}<span>${kind==="region"?"Explore region":kind==="country"?"Browse destinations":kind==="state"?"Explore state":"See tourist spots"}</span></button>`).join("")}</div>`;}
function renderJourney(step,back=false){let html="",items=[];if(step==="region"){setProgress(0);html=`<div class="journey-intro"><span class="step-tag">STEP 01 · ${state.trip.toUpperCase()}</span><h3>Where would you like to begin?</h3><p>Choose a region to discover countries and destinations.</p></div>`;items=Object.keys(countryGroups);}
if(step==="country"){setProgress(1);html=`<button class="back-btn" data-back="region">← Back to regions</button><div class="journey-intro"><span class="step-tag">STEP 02 · ${state.region.toUpperCase()}</span><h3>Choose a country</h3><p>There are ${countryGroups[state.region].length} destinations in this region list.</p></div>`;items=countryGroups[state.region];}
if(step==="state"){setProgress(2);const states=indiaStates[state.country]||["Central Region","Northern Region","Southern Region","Eastern Region","Western Region","Capital District","Other / Enter manually"];html=`<button class="back-btn" data-back="country">← Back to countries</button><div class="journey-intro"><span class="step-tag">STEP 03 · ${state.country.toUpperCase()}</span><h3>Select a state or province</h3><p>Choose the area you'd like to explore.</p></div>`;items=states;}
if(step==="district"){setProgress(3);const districts=districtMap[state.placeState]||["Capital / Main City","Northern District","Southern District","Coastal District","Mountain District","Other District"];html=`<button class="back-btn" data-back="state">← Back to states</button><div class="journey-intro"><span class="step-tag">STEP 04 · ${state.placeState.toUpperCase()}</span><h3>Choose a district or city</h3><p>Next, we'll show popular sights and local experiences.</p></div>`;items=districts;}
if(step==="spots"){setProgress(4);const spots=spotsByDistrict[state.district]||[`${state.district} Heritage Centre`,`${state.district} Scenic Viewpoint`,`${state.district} Nature Park`,`${state.district} Local Market`,`${state.district} Cultural Museum`];html=`<button class="back-btn" data-back="district">← Back to districts</button><div class="journey-intro"><span class="step-tag">STEP 05 · ${state.district.toUpperCase()}</span><h3>Explore places to visit</h3><p>Showing a mix of attractions, nature, culture and experiences — not only ${state.trip.toLowerCase()} spots.</p></div><div class="notice">Choose a tourist spot to continue to trip details and the demo booking checkout.</div>`;items=spots;}
$("journeyContent").innerHTML=html+choiceButtons(items,step);
$("journeyContent").querySelectorAll(".choice").forEach(b=>b.onclick=()=>{const v=b.dataset.value;if(step==="region"){state.region=v;renderJourney("country");}else if(step==="country"){state.country=v;renderJourney("state");}else if(step==="state"){state.placeState=v;renderJourney("district");}else if(step==="district"){state.district=v;renderJourney("spots");}else openSpot(v);});
const backBtn=$("journeyContent").querySelector("[data-back]");if(backBtn)backBtn.onclick=()=>renderJourney(backBtn.dataset.back);
}
function showModal(content){$("modalContent").innerHTML=content;$("modalBackdrop").classList.add("open");}
function closeModal(){$("modalBackdrop").classList.remove("open");}
$("modalClose").onclick=closeModal;$("modalBackdrop").onclick=e=>{if(e.target===$("modalBackdrop"))closeModal();};
function openSpot(spot){const dest=`${spot}, ${state.district}, ${state.placeState}, ${state.country}`;showModal(`<div class="eyebrow">YOUR SELECTED DESTINATION</div><h2>${spot}</h2><p>${dest}</p><div class="detail-banner">📍</div><div class="detail-list"><div><b>Travel style</b>${state.trip}</div><div><b>Destination</b>${state.country}</div><div><b>Experience</b>Tourism, culture & sightseeing</div><div><b>Booking status</b>Ready to plan</div></div><p>Continue to add your travel date, number of travellers and pickup location.</p><button class="primary-btn modal-action" id="continueSpot">Continue to booking ↗</button>`);$("continueSpot").onclick=()=>bookingForm(spot,dest);}

function bookingForm(title,destination,price="Custom quote"){showModal(`<div class="eyebrow">LET'S MAKE IT HAPPEN</div><h2>Plan your ${title} trip.</h2><p>Enter your details to preview the booking and map directions.</p><form id="bookingForm"><div class="form-row"><div class="form-field"><label>Your name</label><input required name="name" placeholder="Full name"></div><div class="form-field"><label>Phone number</label><input required name="phone" type="tel" placeholder="+91"></div></div><div class="form-row"><div class="form-field"><label>Travel date</label><input required name="date" type="date"></div><div class="form-field"><label>Travellers</label><input required name="people" type="number" min="1" value="2"></div></div><div class="form-field"><label>Your pickup / starting location</label><input required name="pickup" placeholder="Enter your city, hotel or address"></div><div class="form-field"><label>Destination</label><input readonly value="${destination}"></div><div class="notice">Demo checkout only — this website does not collect or process real payments.</div><button class="primary-btn modal-action" type="submit">Continue to payment preview ↗</button></form>`);$("bookingForm").onsubmit=e=>{e.preventDefault();const d=new FormData(e.target);const pickup=d.get("pickup");const maps=`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(pickup)}&destination=${encodeURIComponent(destination)}&travelmode=driving`;showModal(`<div class="eyebrow">BOOKING SUMMARY</div><h2>You're almost there, ${d.get("name")}.</h2><p>Review your trip before proceeding.</p><div class="detail-list"><div><b>Destination</b>${destination}</div><div><b>Travel date</b>${d.get("date")}</div><div><b>Travellers</b>${d.get("people")}</div><div><b>Package / estimate</b>${price}</div><div><b>Pickup point</b>${pickup}</div><div><b>Contact</b>${d.get("phone")}</div></div><a class="map-link" href="${maps}" target="_blank" rel="noopener">↗ Open directions in Google Maps</a><div class="notice">Payment gateway is not connected. This is a front-end demonstration; do not enter card or bank details.</div><button class="primary-btn modal-action" id="demoPay">Simulate booking confirmation</button>`);$("demoPay").onclick=()=>{closeModal();toast("Demo booking complete — no payment was taken.");};};}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2800);}
document.addEventListener("click",e=>{
  if(e.target.closest("a,button,.trip-card,.package-card,.wonder-card,.mini-card,.choice,input,select")){
    document.body.classList.remove("page-shake");void document.body.offsetWidth;document.body.classList.add("page-shake");
    const el=e.target.closest("button,.trip-card,.package-card,.wonder-card,.choice");
    if(el){el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake");}
  }
});
renderTrips();renderPackages();renderJourney("region");


// Cinematic destination reel: Everest + the New Seven Wonders.
(function(){
  const slides=[...document.querySelectorAll(".hero-slide")];
  const destinations=[
    ["THE ROOF OF THE WORLD","Find your<br><em>wild wonder.</em>","Breathe in the mountain air. Wander through places that make the world feel beautifully wide.","Mount Everest · Nepal / Tibet"],
    ["A MASTERPIECE ACROSS MOUNTAINS","Follow the<br><em>ancient path.</em>","Walk beside centuries of history, winding through mountains and landscapes that seem to go on forever.","Great Wall · China"],
    ["A CITY CARVED IN ROSE STONE","Step into<br><em>another time.</em>","Discover hidden facades, rose-coloured cliffs and the quiet magic of an ancient desert city.","Petra · Jordan"],
    ["A SYMBOL ABOVE THE CITY","Let your spirit<br><em>rise higher.</em>","Look out across Rio, where green mountains, ocean air and a remarkable landmark meet.","Christ the Redeemer · Brazil"],
    ["THE LOST CITY IN THE CLOUDS","Find the<br><em>mystery above.</em>","Follow the clouds into the Andes and discover a place where stone paths meet the sky.","Machu Picchu · Peru"],
    ["ANCIENT MAYAN GRANDEUR","Travel through<br><em>living history.</em>","Explore the remarkable geometry and stories of a civilisation written into the Yucatán landscape.","Chichén Itzá · Mexico"],
    ["THE HEART OF AN EMPIRE","Feel the<br><em>echo of history.</em>","Stand before the timeless arches of Rome and let the stories of an ancient world surround you.","Colosseum · Italy"],
    ["A POEM IN WHITE MARBLE","Wander into<br><em>timeless love.</em>","See the marble glow in the soft light and discover the gardens and symmetry of India's beloved monument.","Taj Mahal · India"]
  ];
  if(!slides.length)return;
  let current=0;
  const byId=id=>document.getElementById(id);
  function show(index){
    current=index;
    slides.forEach((slide,i)=>slide.classList.toggle("active",i===index));
    const d=destinations[index];
    byId("heroKicker").textContent=d[0];
    byId("heroTitle").innerHTML=d[1];
    byId("heroDescription").textContent=d[2];
    byId("heroLocation").textContent=d[3];
    byId("heroCounter").textContent=String(index+1).padStart(2,"0")+" / 08";
  }
  window.setInterval(()=>show((current+1)%slides.length),6500);
})();


// ---- 8 Wonders: clickable packages -> details popup -> demo payment page ----
document.querySelectorAll(".wonder-card").forEach((card,i)=>{
  const w=WONDERS[i];if(!w)return;
  card.tabIndex=0;card.setAttribute("role","button");card.setAttribute("aria-label",`View ${w.name} package`);
  card.insertAdjacentHTML("beforeend",`<span class="wonder-chip">${w.days} Days · ₹${fmt(w.price)} ↗</span>`);
  card.onclick=()=>openWonder(i);
  card.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openWonder(i);}};
});

// ---- Shared package detail popup (wonders, travel picks and trip-type packages) ----
function renderPackageModal(w,back){
  const li=a=>a.map(x=>`<li>${x}</li>`).join("");
  const banner=w.photo?`data-photo="${w.photo}" style="--art:linear-gradient(135deg,#6f8a70,#2f4a3a)"`:`style="background-image:url('${imgUrl(w.img,900)}')"`;
  showModal(`${back?`<button class="back-btn" id="pkgBack">← ${back.label}</button>`:""}<div class="eyebrow">${w.eyebrow||"CURATED MUGI HOLIDAYS PACKAGE"}</div><h2>${w.emoji||""} ${w.tag}</h2><p>${w.name} · ${w.country}</p>
  <div class="detail-banner wonder-banner" ${banner}></div>
  <div class="detail-list"><div><b>Duration</b>${w.days} Days / ${w.days-1} Nights</div><div><b>Price</b>₹${fmt(w.price)} / person</div><div><b>Stay</b>${w.stay}</div><div><b>Food</b>${w.food}</div><div><b>Transport</b>${w.move}</div><div><b>Best season</b>${w.season}</div><div><b>Group size</b>${w.group}</div><div><b>Location</b>${w.place}</div></div>
  <h3>Day-by-day itinerary</h3><ol class="plan">${w.plan.map((d,n)=>`<li><b>Day ${n+1}</b> ${d}</li>`).join("")}</ol>
  <div class="cols"><div><h3>Included</h3><ul class="tick">${li(w.inc||INCLUDED)}</ul></div><div><h3>Not included</h3><ul class="cross">${li(w.exc||EXCLUDED)}</ul></div></div>
  <div class="notice">Sample demo package. Prices and inclusions are illustrative; verify before any real sale.</div>
  <a class="primary-btn modal-action" href="payment.html?pkg=${w.id}">Proceed to demo payment ↗</a>`);
  if(back)$("pkgBack").onclick=back.fn;
  WV_PHOTO.hydrate($("modalContent"));
}
function openWonder(i){renderPackageModal({eyebrow:"WORLD WONDERS PACKAGE",...WONDERS[i]});}
function openPackage(i,back=null){renderPackageModal(pkgDetail(i),back);}
function openTrip(name){
  const t=tripTypes.find(x=>x[0]===name),list=(TRIP_PACKAGES[name]||[]).map(n=>packages.findIndex(p=>p[0]===n)).filter(i=>i>=0);
  showModal(`<div class="eyebrow">${name.toUpperCase()} TRIPS</div><h2>${name} packages</h2><p>${t[2]} — ${list.length} hand-picked packages. Choose one to see the days, stay, food and full itinerary.</p><div class="mini-grid">${list.map(i=>{const p=packages[i];return `<div class="mini-card" data-i="${i}" tabindex="0" role="button" aria-label="${p[0]} package"><div class="mi" data-photo="${PKG_PHOTO[i]}" style="--art:${p[5]}"></div><div class="mt"><em>${p[4]}</em><b>${p[0]}</b><span>${p[3]}</span></div></div>`;}).join("")}</div>`);
  $("modalContent").querySelectorAll(".mini-card").forEach(c=>{const go=()=>openPackage(+c.dataset.i,{label:`Back to ${name} packages`,fn:()=>openTrip(name)});c.onclick=go;c.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();go();}};});
  WV_PHOTO.hydrate($("modalContent"));
}
WV_PHOTO.resolve(PKG_PHOTO);   // warm the photo cache so "View all 50" is instant
