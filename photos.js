// Real photographs for cards: looks up each place's lead photo on Wikipedia/Wikimedia (needs internet), caches it in localStorage.
const WV_PHOTO=(function(){
  const KEY="mh_photos_v1",bad=/\.svg|flag_of|locator|_map|map_of|logo|seal|coat_of/i;
  let cache={};try{cache=JSON.parse(localStorage.getItem(KEY)||"{}");}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(cache));}catch(e){}};
  const api=p=>"https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*&redirects=1&prop=pageimages&piprop=thumbnail&pithumbsize=800&"+p;
  async function batch(titles){
    try{
      const q=(await (await fetch(api("pilimit=50&titles="+encodeURIComponent(titles.join("|"))))).json()).query||{},alias={},byTitle={};
      (q.normalized||[]).concat(q.redirects||[]).forEach(r=>alias[r.from]=r.to);
      Object.values(q.pages||{}).forEach(p=>{if(p.thumbnail&&!bad.test(p.thumbnail.source))byTitle[p.title]=p.thumbnail.source;});
      titles.forEach(t=>{let k=t;for(let i=0;i<3&&alias[k];i++)k=alias[k];if(byTitle[k])cache[t]=byTitle[k];});
    }catch(e){}
  }
  async function single(t){
    try{
      const pg=Object.values(((await (await fetch(api("generator=search&gsrlimit=5&gsrsearch="+encodeURIComponent(t)))).json()).query||{}).pages||{}).filter(p=>p.thumbnail&&!bad.test(p.thumbnail.source)).sort((a,b)=>a.index-b.index);
      if(pg[0])cache[t]=pg[0].thumbnail.source;
    }catch(e){}
  }
  async function resolve(titles){
    const todo=[...new Set(titles)].filter(t=>t&&!cache[t]);
    for(let i=0;i<todo.length;i+=40)await batch(todo.slice(i,i+40));
    await Promise.all(todo.filter(t=>!cache[t]).map(single));
    if(todo.length)save();
  }
  async function hydrate(root=document){
    const els=[...root.querySelectorAll("[data-photo]:not(.photo-on)")];
    await resolve(els.map(e=>e.dataset.photo));
    els.forEach(e=>{const u=cache[e.dataset.photo];if(!u)return;const im=new Image();im.onload=()=>{e.style.backgroundImage=`url("${u}")`;e.classList.add("photo-on");};im.src=u;});
  }
  return{resolve,hydrate};
})();
