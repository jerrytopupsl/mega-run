let st=document.createElement('style');
st.textContent=`button{animation:pulse 1.6s infinite}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
#hud{animation:drop .7s ease}
@keyframes drop{from{transform:translateY(-60px);opacity:0}}
.skin{border:2px solid #f59e0b;transition:.2s}
.skin:active{transform:scale(.95);background:#78350f}
#lvl{position:fixed;top:10px;left:10px;z-index:5;background:rgba(0,0,0,.55);
padding:8px 12px;border-radius:16px;font-weight:bold;font-size:15px}
#lvlbar{width:90px;height:8px;background:#444;border-radius:8px;margin-top:5px}
#lvlfill{height:100%;background:linear-gradient(90deg,#22c55e,#facc15);border-radius:8px}
#trail{position:fixed;bottom:110px;left:50%;transform:translateX(-50%);
font-size:30px;z-index:2;pointer-events:none;animation:wig .4s infinite alternate}
@keyframes wig{from{margin-left:-8px}to{margin-left:8px}}
#toast{position:fixed;top:35%;left:0;right:0;text-align:center;font-size:42px;
font-weight:bold;z-index:20;text-shadow:0 4px 10px #000;display:none}`;
document.head.appendChild(st);
let lvl=document.createElement('div');lvl.id='lvl';document.body.appendChild(lvl);
let trail=document.createElement('div');trail.id='trail';document.body.appendChild(trail);
let toast=document.createElement('div');toast.id='toast';document.body.appendChild(toast);
let items=[['🌈 Rainbow Trail',300,'🌈✨🌈'],['🔥 Fire Trail',500,'🔥🔥🔥'],
['⭐ Star Trail',800,'⭐✨⭐'],['💎 Diamond Trail',1500,'💎✨💎']];
let myTrail=localStorage.mrTrail||'';
function xp(){return (+localStorage.mrBest||0)+(+localStorage.mrCoins||0)*2}
function level(){return Math.floor(Math.sqrt(xp()/200))+1}
let lastLevel=level();
setInterval(()=>{let l=level(),cur=xp()-(l-1)*(l-1)*200,need=l*l*200-(l-1)*(l-1)*200;
 lvl.innerHTML='⭐ Level '+l+'<div id="lvlbar"><div id="lvlfill" style="width:'+
 Math.min(100,cur/need*100)+'%"></div></div>';
 trail.textContent=myTrail;
 if(l>lastLevel){lastLevel=l;toast.textContent='🎉 LEVEL '+l+' UP! 🎉';
  toast.style.display='block';setTimeout(()=>toast.style.display='none',2500)}
 let shop=document.getElementById('shop'),skins=document.getElementById('skins');
 if(shop.style.display=='block'&&!document.getElementById('extraItems')){
  let box=document.createElement('div');box.id='extraItems';
  box.innerHTML='<h3>✨ Trails</h3>';
  items.forEach(it=>{let d=document.createElement('div');d.className='skin';
   d.textContent=it[0]+(myTrail==it[2]?' ✅':' 🪙'+it[1]);
   d.onclick=()=>{let c=+localStorage.mrCoins||0;
    if(myTrail==it[2])return;
    if(localStorage['mrOwn'+it[0]]||c>=it[1]){
     if(!localStorage['mrOwn'+it[0]]){localStorage.mrCoins=c-it[1];
      localStorage['mrOwn'+it[0]]=1}
     myTrail=it[2];localStorage.mrTrail=myTrail;d.textContent=it[0]+' ✅';
     document.getElementById('sc').textContent='🪙 Coins: '+localStorage.mrCoins;
    }else d.textContent=it[0]+' ❌ coins මදි'};
   box.appendChild(d)});
  skins.appendChild(box)}
 if(shop.style.display!='block'){let b=document.getElementById('extraItems');
  if(b)b.remove()}
},500);
