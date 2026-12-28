/* Κοινή αποθήκευση site + διαχειριστικού (IndexedDB στον browser) */
(function(){
const DB='kz-demo',V=1;let dbp;
function db(){return dbp||(dbp=new Promise((res,rej)=>{const r=indexedDB.open(DB,V);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('kv');d.createObjectStore('img')};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}))}
async function tx(store,mode,fn){const d=await db();return new Promise((res,rej)=>{const t=d.transaction(store,mode),s=t.objectStore(store);const r=fn(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)})}
const clone=o=>JSON.parse(JSON.stringify(o));
const urls={};
window.KZ={
  async load(){try{const s=await tx('kv','readonly',s=>s.get('state'));return s||clone(window.KZ_DEFAULT)}catch(e){return clone(window.KZ_DEFAULT)}},
  async save(st){return tx('kv','readwrite',s=>s.put(st,'state'))},
  async reset(){await tx('kv','readwrite',s=>s.clear());await tx('img','readwrite',s=>s.clear())},
  async putImg(id,blob){return tx('img','readwrite',s=>s.put(blob,id))},
  async getImg(id){return tx('img','readonly',s=>s.get(id))},
  async messages(){return (await tx('kv','readonly',s=>s.get('msgs')))||[]},
  async addMessage(m){const a=await this.messages();a.unshift(m);return tx('kv','readwrite',s=>s.put(a,'msgs'))},
  async setMessages(a){return tx('kv','readwrite',s=>s.put(a,'msgs'))},
  /* src: "g133/1" -> αρχεία, "u:<id>" -> ανεβασμένη φωτογραφία */
  async resolve(st){const ids=new Set();const walk=p=>{if(p&&p[0]&&p[0].startsWith('u:'))ids.add(p[0].slice(2))};st.hero.forEach(walk);st.galleries.forEach(g=>g.photos.forEach(walk));
    for(const id of ids){if(!urls[id]){const b=await this.getImg(id);if(b)urls[id]=URL.createObjectURL(b)}}},
  url(p,size){if(!p)return'';const s=p[0];if(s.startsWith('u:'))return urls[s.slice(2)]||'';return (size==='t'?'t/':'p/')+s+'.webp'},
  async shrink(file,max=1800){const bmp=await createImageBitmap(file);const k=Math.min(1,max/Math.max(bmp.width,bmp.height));const w=Math.round(bmp.width*k),h=Math.round(bmp.height*k);const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bmp,0,0,w,h);const blob=await new Promise(r=>c.toBlob(r,'image/webp',.85));const id=Date.now().toString(36)+Math.random().toString(36).slice(2,7);await this.putImg(id,blob);urls[id]=URL.createObjectURL(blob);return['u:'+id,w,h]}
};
})();
