const packages=[
 ["Manali","🏔️","Himachal Pradesh","5 Days / 4 Nights","₹18,999","linear-gradient(135deg,#285b73,#182b48)"],
 ["Goa","🌴","India","4 Days / 3 Nights","₹14,499","linear-gradient(135deg,#277d79,#153d50)"],
 ["Bali","🌺","Indonesia","6 Days / 5 Nights","₹42,999","linear-gradient(135deg,#a45e72,#3e315d)"],
 ["Paris","🗼","France","5 Days / 4 Nights","₹89,999","linear-gradient(135deg,#8e668a,#3b385c)"],
 ["Ooty","🚂","Tamil Nadu, India","3 Days / 2 Nights","₹8,999","linear-gradient(135deg,#4c826f,#213d4b)"],
 ["Dubai","🌆","United Arab Emirates","5 Days / 4 Nights","₹55,999","linear-gradient(135deg,#a46d48,#3b3557)"],
 ["Kashmir","❄️","India","6 Days / 5 Nights","₹29,999","linear-gradient(135deg,#578ba0,#283d64)"],
 ["Thailand","🐘","Thailand","5 Days / 4 Nights","₹32,999","linear-gradient(135deg,#a56b50,#4c3b57)"],
 ["Munnar","🍃","Kerala, India","3 Days / 2 Nights","₹9,999","linear-gradient(135deg,#3f8b76,#183c43)"],
 ["Singapore","🎡","Singapore","4 Days / 3 Nights","₹49,999","linear-gradient(135deg,#3e6f9d,#272c5c)"],
 ["Ladakh","🏍️","India","7 Days / 6 Nights","₹38,999","linear-gradient(135deg,#b47d56,#4a4b64)"],
 ["Maldives","🐠","Maldives","5 Days / 4 Nights","₹74,999","linear-gradient(135deg,#278f9b,#193d62)"],
 ["Jaipur","🏰","Rajasthan, India","3 Days / 2 Nights","₹12,999","linear-gradient(135deg,#a86c52,#51394b)"],
 ["London","🎡","United Kingdom","6 Days / 5 Nights","₹1,09,999","linear-gradient(135deg,#687d9b,#303a5c)"],
 ["Swiss Alps","🚞","Switzerland","7 Days / 6 Nights","₹1,39,999","linear-gradient(135deg,#6492a6,#344d70)"],
 ["Coorg","☕","Karnataka, India","3 Days / 2 Nights","₹10,499","linear-gradient(135deg,#4b8167,#253f46)"],
 ["Andaman","⛵","India","5 Days / 4 Nights","₹26,999","linear-gradient(135deg,#368d9d,#1a4260)"],
 ["Agra","🕌","Uttar Pradesh, India","2 Days / 1 Night","₹7,999","linear-gradient(135deg,#aa815e,#564252)"],
 ["Tokyo","⛩️","Japan","6 Days / 5 Nights","₹96,999","linear-gradient(135deg,#a95e75,#4a315b)"],
 ["New York","🗽","United States","6 Days / 5 Nights","₹1,24,999","linear-gradient(135deg,#587a9b,#2c355a)"],
 ["Rishikesh","🛶","Uttarakhand, India","3 Days / 2 Nights","₹11,999","linear-gradient(135deg,#398b80,#193e50)"],
 ["Kodaikanal","🌲","Tamil Nadu, India","3 Days / 2 Nights","₹9,499","linear-gradient(135deg,#528a79,#1d3e49)"],
 ["Amritsar","🪯","Punjab, India","2 Days / 1 Night","₹8,499","linear-gradient(135deg,#a67b50,#4b3b42)"],
 ["Istanbul","🕌","Turkey","5 Days / 4 Nights","₹59,999","linear-gradient(135deg,#a56a60,#493b58)"],
 ["Cairo","🐫","Egypt","5 Days / 4 Nights","₹64,999","linear-gradient(135deg,#ad8a5c,#4b3c4b)"],
 ["New Zealand","🛶","New Zealand","8 Days / 7 Nights","₹1,49,999","linear-gradient(135deg,#518c7d,#203e56)"],
 ["Vietnam","🛵","Vietnam","6 Days / 5 Nights","₹39,999","linear-gradient(135deg,#598e75,#28475a)"],
 ["Prague","🏛️","Czechia","4 Days / 3 Nights","₹69,999","linear-gradient(135deg,#8d718d,#3c3c61)"],
 ["Santorini","🌅","Greece","5 Days / 4 Nights","₹99,999","linear-gradient(135deg,#528fa2,#3c4a72)"],
 ["Kerala Backwaters","🛶","Kerala, India","4 Days / 3 Nights","₹16,999","linear-gradient(135deg,#398b7a,#1c4651)"],
 ["Meghalaya","🌧️","India","6 Days / 5 Nights","₹25,999","linear-gradient(135deg,#488d82,#1d4652)"],
 ["Hampi","🪨","Karnataka, India","3 Days / 2 Nights","₹12,499","linear-gradient(135deg,#a77b5b,#51404a)"],
 ["Seoul","🌸","South Korea","5 Days / 4 Nights","₹82,999","linear-gradient(135deg,#9c6c9a,#393a61)"],
 ["Rome","🏛️","Italy","5 Days / 4 Nights","₹92,999","linear-gradient(135deg,#a47761,#4c3d54)"],
 ["Barcelona","⛱️","Spain","5 Days / 4 Nights","₹89,999","linear-gradient(135deg,#b27c55,#4d3e57)"],
 ["Nepal","🏔️","Nepal","6 Days / 5 Nights","₹34,999","linear-gradient(135deg,#548a9b,#273e60)"],
 ["Bhutan","🏯","Bhutan","5 Days / 4 Nights","₹49,999","linear-gradient(135deg,#7a8b69,#3a4854)"],
 ["Lakshadweep","🐬","India","5 Days / 4 Nights","₹35,999","linear-gradient(135deg,#298d9a,#1a4661)"],
 ["Pondicherry","🚲","India","2 Days / 1 Night","₹7,499","linear-gradient(135deg,#bd8c70,#554258)"],
 ["Wayanad","🌿","Kerala, India","3 Days / 2 Nights","₹10,999","linear-gradient(135deg,#4d886b,#23454b)"],
 ["Mysuru","🦚","Karnataka, India","2 Days / 1 Night","₹8,999","linear-gradient(135deg,#a47a57,#4b3d51)"],
 ["Jaisalmer","🐪","Rajasthan, India","4 Days / 3 Nights","₹19,999","linear-gradient(135deg,#b38a59,#54414a)"],
 ["Darjeeling","🚞","West Bengal, India","4 Days / 3 Nights","₹17,999","linear-gradient(135deg,#568c83,#283f58)"],
 ["Udaipur","🛶","Rajasthan, India","3 Days / 2 Nights","₹15,999","linear-gradient(135deg,#548e91,#2b405a)"],
 ["Athens","🏺","Greece","4 Days / 3 Nights","₹78,999","linear-gradient(135deg,#b28a68,#53465b)"],
 ["Hong Kong","🌃","China","5 Days / 4 Nights","₹79,999","linear-gradient(135deg,#547e9b,#303658)"],
 ["Cape Town","🦒","South Africa","6 Days / 5 Nights","₹99,999","linear-gradient(135deg,#6e9479,#35445b)"],
 ["Iceland","🌌","Iceland","6 Days / 5 Nights","₹1,29,999","linear-gradient(135deg,#668da0,#2d3c62)"],
 ["Almaty","⛷️","Kazakhstan","5 Days / 4 Nights","₹44,999","linear-gradient(135deg,#568e99,#30415f)"],
 ["Rann of Kutch","🌕","Gujarat, India","3 Days / 2 Nights","₹13,999","linear-gradient(135deg,#b89b6a,#594b56)"]
];

// Real-photo search titles (Wikipedia/Wikimedia lead photos), same order as packages[]
const PKG_PHOTO=["Manali, Himachal Pradesh","Fort Aguada","Tanah Lot","Eiffel Tower","Ooty","Burj Khalifa","Dal Lake","Phi Phi Islands","Munnar","Marina Bay Sands","Pangong Tso","Overwater bungalow","Hawa Mahal","Tower Bridge","Matterhorn","Abbey Falls","Radhanagar Beach","Taj Mahal","Shibuya Crossing","Manhattan","Laxman Jhula","Kodaikanal Lake","Golden Temple","Hagia Sophia","Giza pyramid complex","Milford Sound","Ha Long Bay","Charles Bridge","Oia, Greece","Kerala backwaters","Living root bridge","Virupaksha Temple, Hampi","Gyeongbokgung","Colosseum","Sagrada Família","Annapurna Massif","Paro Taktsang","Agatti","Puducherry","Edakkal Caves","Mysore Palace","Jaisalmer Fort","Darjeeling Himalayan Railway","City Palace, Udaipur","Parthenon","Victoria Harbour","Table Mountain","Skógafoss","Big Almaty Lake","Great Rann of Kutch"];
const TRIP_PHOTO={"Fun Trip":"Universal Studios Singapore","Family":"Gardens by the Bay","Couples":"Oia, Greece","Trekker":"Annapurna Massif","Honeymoon":"Overwater bungalow","Adventure":"Solang Valley","Solo Travel":"Pangong Tso","Luxury":"Burj Al Arab","Spiritual":"Varanasi","Beach & Chill":"Palolem Beach"};
const TRIP_PACKAGES={"Fun Trip":["Goa","Bali","Singapore","Dubai","Thailand","Hong Kong","Tokyo","Vietnam"],"Family":["Ooty","Singapore","Dubai","Kodaikanal","Mysuru","Coorg","Jaipur","Agra","Munnar","Pondicherry","Paris","London"],"Couples":["Paris","Santorini","Udaipur","Munnar","Bali","Kerala Backwaters","Darjeeling","Prague","Barcelona","Kashmir"],"Trekker":["Manali","Nepal","Bhutan","Ladakh","Meghalaya","Swiss Alps","Iceland","New Zealand","Kashmir","Wayanad"],"Honeymoon":["Maldives","Bali","Santorini","Kashmir","Kerala Backwaters","Paris","Andaman","Swiss Alps","Udaipur","Lakshadweep"],"Adventure":["Ladakh","Rishikesh","Manali","New Zealand","Iceland","Cape Town","Meghalaya","Almaty","Andaman","Rann of Kutch"],"Solo Travel":["Rishikesh","Hampi","Pondicherry","Amritsar","Seoul","Prague","Vietnam","Athens","Meghalaya","Goa"],"Luxury":["Dubai","Maldives","Paris","London","Swiss Alps","Santorini","New York","Tokyo","Udaipur","Singapore"],"Spiritual":["Rishikesh","Amritsar","Bhutan","Nepal","Hampi","Mysuru","Istanbul","Rome"],"Beach & Chill":["Goa","Maldives","Bali","Andaman","Lakshadweep","Thailand","Barcelona","Santorini","Pondicherry"]};
const MANALI_PLAN=["Arrive in Manali, hotel check-in and Mall Road evening","Hadimba Temple, Old Manali and local cafés","Solang Valley adventures and mountain views","Atal Tunnel and Sissu excursion (weather permitting)","Breakfast, checkout and departure"];
const MID_DAYS=["Guided sightseeing of the signature sights","Local food, culture and free time","Nature, viewpoints and photo stops","Optional experiences, shopping and leisure","Day trip to a nearby highlight"];
const INDIA_RE=/India|Pradesh|Tamil Nadu|Kerala|Karnataka|Rajasthan|Punjab|Uttarakhand|Gujarat|West Bengal/;
// Build a full detail object for packages[i] (shape matches WONDERS entries)
function pkgDetail(i){
  const p=packages[i],days=+p[3].match(/(\d+) Days?/)[1],dom=INDIA_RE.test(p[2]);
  let plan=[`Arrive in ${p[0]}, transfer to hotel and evening orientation`];
  for(let d=1;d<days-1;d++)plan.push(MID_DAYS[(d-1)%MID_DAYS.length]);
  plan.push("Breakfast, checkout and departure");
  if(p[0]==="Manali")plan=MANALI_PLAN;
  return {id:"p"+i,name:p[0],country:p[2],place:`${p[0]}, ${p[2]}`,map:`${p[0]}, ${p[2]}`,emoji:"",tag:`${p[0]} Escape`,days,price:+p[4].replace(/[^\d]/g,""),group:"2–15 travellers",season:"Check local weather before travel",
    stay:dom?"3★–4★ hotel or resort":"4★ hotel in a central location",food:dom?"Daily breakfast + 1 dinner; local specialities":"Daily breakfast; local food recommendations",
    move:dom?"Private cab for sightseeing and transfers":"Airport transfers + private car / coach for sightseeing",photo:PKG_PHOTO[i],plan,
    exc:dom?["Train / flight to the starting city","Lunches & optional activities","Travel insurance","Personal expenses & tips"]:EXCLUDED};
}
function findPackage(id){const m=/^p(\d+)$/.exec(id||"");return m&&packages[+m[1]]?pkgDetail(+m[1]):WONDERS.find(x=>x.id===id);}
