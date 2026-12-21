const NAMA="Natasya", DARI="Raden", HARI=120;
const LAGU="music/the most beautiful thing.mp3";
const MSG=[
 "Kamu yang ga pernah nyerah walau capek.",
 "Kamu yang selalu bawa hal baik disekitar kamu.",
 "Kamu yang selalu senyum apapun keadaan-nya",
 "Kamu yang sekarang bisa berjalan dengan bangga dan tegak",
 "Aku bangga banget sama kamu, "+NAMA+". Kemana pun langkah kamu berikut nya, aku disini."];

const $=id=>document.getElementById(id);
for(let i=0;i<26;i++){const s=document.createElement("div");s.className="star";s.style.cssText=`left:${Math.random()*100}vw;top:${Math.random()*65}vh;animation-delay:-${Math.random()*3}s`;document.body.appendChild(s)}
for(let i=0;i<10;i++){const f=document.createElement("div");f.className="fl";const w=9+Math.random()*9;f.style.cssText=`left:${Math.random()*100}vw;width:${w}px;height:${w*1.3}px;--sx:${Math.random()*100-50}px;animation-duration:${16+Math.random()*12}s;animation-delay:-${Math.random()*20}s`;document.body.appendChild(f)}

const pg=$("petals");
for(let i=0;i<5;i++){pg.insertAdjacentHTML("beforeend",`<g transform="rotate(${i*72})"><ellipse class="pe" cx="0" cy="-38" rx="20" ry="38" tabindex="0" role="button" aria-label="Kelopak ${i+1}"/></g>`)}
let idx=0,tm=[],iv=[];
function drop(el){const r=el.getBoundingClientRect(),f=document.createElement("div");f.className="fp";f.style.left=r.left+r.width/2+"px";f.style.top=r.top+r.height/2+"px";f.style.setProperty("--sx",Math.random()*80-40+"px");document.body.appendChild(f);setTimeout(()=>f.remove(),4200)}
function say(t,extra){const c=$("card"),h0=c.offsetHeight;c.style.height="";c.innerHTML=`<p>${t}</p>`+(extra||"");const h1=c.offsetHeight;if(h0&&h1!==h0){c.style.height=h0+"px";c.getBoundingClientRect();c.style.height=h1+"px"}}
$("card").addEventListener("transitionend",e=>{if(e.propertyName==="height")e.target.style.height=""});
function pick(p){if(p.classList.contains("out"))return;p.classList.add("out");drop(p);const last=idx===4;say(MSG[idx++],last?`<small>-${DARI}</small>`:"");
 if(last){
  for(let i=0;i<28;i++)setTimeout(()=>{const f=document.createElement("div");f.className="fp";f.style.left=Math.random()*100+"vw";f.style.top="-30px";f.style.setProperty("--sx",Math.random()*120-60+"px");f.style.animationDuration=4+Math.random()*3+"s";document.body.appendChild(f);setTimeout(()=>f.remove(),7500)},i*180);
  }}
document.querySelectorAll(".pe").forEach(p=>{p.onclick=()=>pick(p);p.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(p)}}});

function reset(){tm.forEach(clearTimeout);iv.forEach(clearInterval);tm=[];iv=[]}
function awal(){reset();const sc=$("sc");sc.classList.remove("go");sc.getBoundingClientRect();sc.classList.add("go");
 $("nx").classList.remove("show");
 $("judul").innerHTML="";"Empat bulan, tumbuh.".split(" ").forEach((w,wi)=>{const wd=document.createElement("span");wd.style.cssText="display:inline-block;margin:0 .14em;white-space:nowrap";[...w].forEach((ch,i)=>{const s=document.createElement("span");s.textContent=ch;s.style.animationDelay=(wi*.5+i*.05)+"s";wd.appendChild(s)});$("judul").appendChild(wd)});
 $("sub").innerHTML="Selamat, "+NAMA+". <b id=\"num\">0</b> hari kamu belajar dan tumbuh.";
 let n=0;iv.push(setInterval(()=>{n++;const e=$("num");if(e)e.textContent=Math.min(n,HARI);if(n>=HARI)iv.forEach(clearInterval)},50));
 tm.push(setTimeout(()=>$("nx").classList.add("show"),7800))}
function mekar(){reset();idx=0;document.querySelectorAll(".pe").forEach(p=>p.classList.remove("out"));$("card").style.height="";$("card").innerHTML='<p class="hint">Petik kelopaknya satu per satu</p>'}

$("lanjut").onclick=()=>go("mekar");
function route(){const p=location.hash==="#mekar";$("awal").classList.toggle("on",!p);$("mekar").classList.toggle("on",p);p?mekar():awal()}
function go(id){const v=$("veil");v.classList.add("on");setTimeout(()=>{location.hash=id;setTimeout(()=>v.classList.remove("on"),80)},600)}
const k=$("kaset"),menu=$("menu"),pp=$("pp"),vr=$("vol");
let sf="";for(let i=0;i<12;i++)sf+=`<ellipse transform="rotate(${i*30+15})" cy="-33" rx="8" ry="15" fill="#efd078"/>`;
for(let i=0;i<12;i++)sf+=`<ellipse transform="rotate(${i*30})" cy="-31" rx="8" ry="16" fill="#f6e2a2" stroke="#e3c26b" stroke-width="1.2"/>`;
sf+=`<circle r="20" fill="#8b6f5a"/><rect x="-13" y="-7" width="26" height="14" rx="7" fill="#f6efe2"/><circle cx="-6.5" r="4" fill="#8b6f5a"/><circle cx="6.5" r="4" fill="#8b6f5a"/><circle cx="-6.5" r="1.4" fill="#f6efe2"/><circle cx="6.5" r="1.4" fill="#f6efe2"/>`;
$("sf").innerHTML=sf;

let vol=.6,playing=false,synth=false,ac,gain,seq,side="right",moved=false,dragging=false,sx,sy,ox,oy;
const audio=new Audio(LAGU);audio.loop=true;audio.volume=vol;
function setPlay(b){playing=b;k.classList.toggle("on",b);pp.textContent=b?"Jeda":"Putar"}
function note(f,t,d,v){const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(gain);o.start(t);o.stop(t+d)}
function synthOn(){ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(!gain){gain=ac.createGain();gain.connect(ac.destination)}gain.gain.value=vol*.8;ac.resume();let i=0;const M=[523.25,659.25,783.99,659.25,587.33,523.25,392,440],B=[130.81,98,110,87.31];clearInterval(seq);seq=setInterval(()=>{const t=ac.currentTime;note(M[i%8],t,1.6,.35);if(i%2===0)note(B[(i/2|0)%4],t,2.4,.3);i++},520)}
async function play(){if(!synth){try{await audio.play()}catch(e){synth=true}}if(synth)synthOn();setPlay(true)}
function pause(){audio.pause();clearInterval(seq);setPlay(false)}
pp.onclick=()=>playing?pause():play();
vr.oninput=()=>{vol=vr.value/100;audio.volume=vol;if(gain)gain.gain.value=vol*.8};

function place(s,y){side=s;const w=k.offsetWidth;k.style.left=(s==="left"?-w*.42:innerWidth-w*.58)+"px";k.style.top=Math.min(Math.max(y,8),innerHeight-w-8)+"px"}
function snap(){const r=k.getBoundingClientRect();place(r.left+r.width/2<innerWidth/2?"left":"right",r.top)}
function placeMenu(){const r=k.getBoundingClientRect(),w=menu.offsetWidth,h=menu.offsetHeight,onL=r.left+r.width/2<innerWidth/2;let l=onL?r.right+10:r.left-w-10;l=Math.min(Math.max(l,8),innerWidth-w-8);menu.style.left=l+"px";menu.style.top=Math.min(Math.max(r.top+r.height/2-h/2,8),innerHeight-h-8)+"px";menu.style.transformOrigin=(onL?"left":"right")+" center"}
function openMenu(){placeMenu();menu.classList.add("open")}
function closeMenu(){menu.classList.remove("open")}
k.addEventListener("pointerdown",e=>{dragging=true;moved=false;sx=e.clientX;sy=e.clientY;const r=k.getBoundingClientRect();ox=r.left;oy=r.top;k.setPointerCapture(e.pointerId)});
k.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(!moved&&Math.hypot(dx,dy)<7)return;if(!moved){moved=true;k.classList.add("drag");closeMenu()}k.style.left=ox+dx+"px";k.style.top=oy+dy+"px"});
function endDrag(){if(!dragging)return;dragging=false;if(moved){k.classList.remove("drag");snap()}}
k.addEventListener("pointerup",endDrag);k.addEventListener("pointercancel",endDrag);
k.addEventListener("click",()=>{if(moved){moved=false;return}menu.classList.contains("open")?closeMenu():openMenu()});
document.addEventListener("pointerdown",e=>{if(!menu.contains(e.target)&&!k.contains(e.target))closeMenu()});
addEventListener("keydown",e=>{if(e.key==="Escape")closeMenu()});
addEventListener("resize",()=>{place(side,parseFloat(k.style.top)||0);if(menu.classList.contains("open"))placeMenu()});
place("right",innerHeight*.6);

if(location.hash)history.replaceState(null,"",location.pathname+location.search);
let started=false;
addEventListener("hashchange",()=>{if(started)route()});
$("wt").textContent="Halo, "+NAMA+".";
$("mulai").onclick=()=>{started=true;$("welcome").classList.add("off");play();route()};
$("mulai").focus();
