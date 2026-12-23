// Explore Kosovo: funksionet kryesore të aplikacionit.
const STORAGE_KEY = "exploreKosovoDestinations";
const starterData = [
 {id:1,name:"Kalaja e Prizrenit",region:"Prizren",type:"Kulturë",description:"Monument historik me pamje panoramike mbi qytetin e Prizrenit.",image:"https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=900&q=80",favorite:true},
 {id:2,name:"Gryka e Rugovës",region:"Pejë",type:"Natyrë",description:"Peizazh malor i njohur për bukurinë natyrore dhe shtigjet për ecje.",image:"https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80",favorite:false},
 {id:3,name:"Liqeni i Batllavës",region:"Prishtinë",type:"Natyrë",description:"Liqen piktoresk ku vizitorët mund të shijojnë qetësinë dhe natyrën.",image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80",favorite:false},
 {id:4,name:"Ujëvarat e Mirushës",region:"Gjakovë",type:"Natyrë",description:"Park natyror me ujëvara dhe liqene të vegjël në një ambient të veçantë.",image:"https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=900&q=80",favorite:true},
 {id:5,name:"Biblioteka Kombëtare",region:"Prishtinë",type:"Kulturë",description:"Ndërtesë karakteristike dhe një nga pikat më të njohura të kryeqytetit.",image:"https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=900&q=80",favorite:false},
 {id:6,name:"Qendra e Gjakovës",region:"Gjakovë",type:"Qytet",description:"Qytet me çarshi të vjetër, arkitekturë tradicionale dhe atmosferë mikpritëse.",image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=900&q=80",favorite:false},
 {id:7,name:"Ulpiana",region:"Prishtinë",type:"Kulturë",description:"Park arkeologjik me mbetje të rëndësishme nga periudha romake dhe bizantine.",image:"https://images.unsplash.com/photo-1603565816030-6b389eeb23cb?auto=format&fit=crop&w=900&q=80",favorite:false}
];
let destinations = loadData();

function loadData(){
  try { const saved = localStorage.getItem(STORAGE_KEY); return saved ? JSON.parse(saved) : starterData; }
  catch(error){ console.warn("Të dhënat lokale nuk mund të lexohen.", error); return starterData; }
}
function saveData(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(destinations)); }
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function render(){
  const query = document.getElementById("search").value.trim().toLocaleLowerCase("sq");
  const region = document.getElementById("region").value;
  const type = document.getElementById("type").value;
  const favoritesOnly = document.getElementById("only-favorites").checked;
  const filtered = destinations.filter(place => {
    const matchesQuery = (place.name + " " + place.description).toLocaleLowerCase("sq").includes(query);
    return matchesQuery && (!region || place.region === region) && (!type || place.type === type) && (!favoritesOnly || place.favorite);
  });
  document.getElementById("destination-list").innerHTML = filtered.map(place => `
    <article class="card">
      <div class="card-image" style="background-image:url('${escapeHTML(place.image || fallbackImage())}')"><span class="tag">${escapeHTML(place.type)}</span></div>
      <div class="card-body"><p class="location">${escapeHTML(place.region)}</p><h3>${escapeHTML(place.name)}</h3>
      <p class="card-desc">${escapeHTML(place.description)}</p>
      <div class="card-actions">
        <button class="small-btn fav ${place.favorite ? "active" : ""}" data-action="favorite" data-id="${place.id}" aria-label="Ndrysho të preferuarat">${place.favorite ? "♥ E preferuar" : "♡ Prefero"}</button>
        <button class="small-btn" data-action="edit" data-id="${place.id}">Ndrysho</button>
        <button class="small-btn delete" data-action="delete" data-id="${place.id}">Fshij</button>
      </div></div>
    </article>`).join("");
  document.getElementById("empty").hidden = filtered.length !== 0;
  document.getElementById("result-count").textContent = `Po shfaqen ${filtered.length} nga ${destinations.length} destinacione.`;
  document.getElementById("total-count").textContent = destinations.length;
  document.getElementById("region-count").textContent = new Set(destinations.map(p => p.region)).size;
  document.getElementById("favorite-count").textContent = destinations.filter(p => p.favorite).length;
}
function fallbackImage(){ return "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"; }
function resetForm(){
  document.getElementById("destination-form").reset();
  document.getElementById("edit-id").value = "";
  document.getElementById("save-button").textContent = "Ruaj destinacionin";
  document.getElementById("cancel").hidden = true;
}
document.getElementById("destination-form").addEventListener("submit", event => {
  event.preventDefault();
  const id = document.getElementById("edit-id").value;
  const place = {
    name: document.getElementById("name").value.trim(),
    region: document.getElementById("place-region").value,
    type: document.getElementById("place-type").value,
    description: document.getElementById("description").value.trim(),
    image: document.getElementById("image").value.trim() || fallbackImage()
  };
  if(place.name.length < 2 || place.description.length < 10){ showMessage("Kontrollo fushat: emri dhe përshkrimi janë shumë të shkurtër."); return; }
  if(place.image && !/^https:\/\//i.test(place.image)){ showMessage("Lidhja e fotografisë duhet të fillojë me https://."); return; }
  if(id){
    const index = destinations.findIndex(item => item.id === Number(id));
    if(index !== -1) destinations[index] = {...destinations[index], ...place};
    showMessage("Destinacioni u ndryshua me sukses.");
  } else {
    destinations.push({id:Date.now(), ...place, favorite:false});
    showMessage("Destinacioni u shtua me sukses.");
  }
  saveData(); resetForm(); render();
});
function showMessage(message){ document.getElementById("form-message").textContent = message; }
document.getElementById("cancel").addEventListener("click", resetForm);
document.getElementById("destination-list").addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if(!button) return;
  const id = Number(button.dataset.id);
  const place = destinations.find(item => item.id === id);
  if(!place) return;
  if(button.dataset.action === "favorite"){ place.favorite = !place.favorite; }
  if(button.dataset.action === "delete"){
    if(!confirm(`A dëshiron ta fshish "${place.name}"?`)) return;
    destinations = destinations.filter(item => item.id !== id);
  }
  if(button.dataset.action === "edit"){
    document.getElementById("edit-id").value = place.id;
    document.getElementById("name").value = place.name;
    document.getElementById("place-region").value = place.region;
    document.getElementById("place-type").value = place.type;
    document.getElementById("description").value = place.description;
    document.getElementById("image").value = place.image || "";
    document.getElementById("save-button").textContent = "Ruaj ndryshimet";
    document.getElementById("cancel").hidden = false;
    document.getElementById("shto").scrollIntoView({behavior:"smooth"});
    return;
  }
  saveData(); render();
});
["search","region","type","only-favorites"].forEach(id => document.getElementById(id).addEventListener("input", render));
render();
