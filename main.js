/* main.js - migrated app
   Server-side actions required: implement /api/auth for real auth and remove demo client-side hashes.
*/
const SEED = {"profiles": [{"id": "demo", "username": "demo", "firstName": "Demo", "lastName": "User", "passwordHash": "h-demo"}], "cars": [], "services": [], "reminders": [], "settings": {"theme": "dark", "language": "fa", "unit": "km"}};

const K = { PROFILES: 'sj_user_profiles', CARS: 'sj_cars', SERVICES: 'sj_services', REMINDERS: 'sj_reminders', SETTINGS: 'sj_settings', CURRENT: 'sj_current_user' };

function saveJSON(k,v){localStorage.setItem(k,JSON.stringify(v))}
function loadJSON(k,def){try{const s=localStorage.getItem(k);return s?JSON.parse(s):def}catch(e){return def}}

function seedIfEmpty(){ 
  if (!localStorage.getItem(K.PROFILES)) saveJSON(K.PROFILES, SEED.profiles);
  if (!localStorage.getItem(K.CARS)) saveJSON(K.CARS, SEED.cars);
  if (!localStorage.getItem(K.SERVICES)) saveJSON(K.SERVICES, SEED.services);
  if (!localStorage.getItem(K.REMINDERS)) saveJSON(K.REMINDERS, SEED.reminders);
  if (!localStorage.getItem(K.SETTINGS)) saveJSON(K.SETTINGS, SEED.settings);
}

document.addEventListener('DOMContentLoaded', () => {
  seedIfEmpty();
  const app = document.getElementById('app');
  const p = document.createElement('div'); p.className='card';
  p.innerText = 'اپ مهاجرت شد — داده‌ها بارگذاری شدند. این بسته حاوی داده‌های استخراج‌شده (در صورت پیدا شدن) و seed پیش‌فرض است.';
  const dumpBtn = document.createElement('button'); dumpBtn.className='btn'; dumpBtn.textContent='Export JSON'; dumpBtn.addEventListener('click', ()=>{
    const data = {profiles: loadJSON(K.PROFILES,[]), cars: loadJSON(K.CARS,[]), services: loadJSON(K.SERVICES,[]), reminders: loadJSON(K.REMINDERS,[]), settings: loadJSON(K.SETTINGS,{})};
    const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href=url; a.download='sj-service-export.json'; a.click();
    URL.revokeObjectURL(url);
  });
  app.appendChild(p); app.appendChild(dumpBtn);

  // Register service worker
  if ('serviceWorker' in navigator) { navigator.serviceWorker.register('/sw.js').then(r=>console.log('SW registered',r.scope)).catch(e=>console.warn('SW failed',e)); }

});
