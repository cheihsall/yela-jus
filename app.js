{
// Catalogue : modifiez ici les noms, prix et textes. h = existe en étiquette 250 ml ; c = fond, i = texte, j = couleur du jus
const KK='#2b150a',WW='#fdf6e6',TEL='221777839359';
const S=[
{id:'bissap-rouge',n:'Bissap Rouge',p:2000,c:'#c4233f',i:WW,j:'#8d0f26',h:1,d:'La fleur d’hibiscus, franche et acidulée. Le classique de toutes les tables.'},
{id:'bouye-lait',n:'Bouye au Lait',p:2000,c:'#f3e3c6',i:KK,j:'#f1e4cc',d:'Le fruit du baobab adouci au lait. Onctueux, presque un dessert.'},
{id:'ditakh',n:'Ditakh',p:2500,c:'#b4d04a',i:KK,j:'#93b535',h:1,d:'Vert, parfumé, acidulé. Un fruit de brousse qui ne ressemble à aucun autre.'},
{id:'orange-passion',n:'Orange Passion',p:2500,c:'#a83c0c',i:WW,j:'#ef8a1c',h:1,d:'La rondeur de l’orange, relevée par le fruit de la passion.'},
{id:'bissap-blanc-ananas',n:'Bissap Blanc Ananas',p:2000,c:'#f6ca33',i:KK,j:'#edcf78',h:1,d:'L’hibiscus blanc, léger, avec le sucré de l’ananas.'},
{id:'bouye-fraise',n:'Bouye Fraise',p:2500,c:'#f0776b',i:KK,j:'#eeb09c',h:1,d:'La douceur du bouye, la fraise en plus. La préférée des goûters.'},
{id:'tamarin',n:'Tamarin',p:2000,c:'#4d2410',i:WW,j:'#6b3513',d:'Brun, vif, bien acide. À servir très frais.'},
{id:'bouye-corossol',n:'Bouye Corossol',p:2500,c:'#2c5a33',i:WW,j:'#efe2c4',h:1,d:'Deux pulpes blanches en une bouteille : crémeux et parfumé.'},
{id:'bouye-passion',n:'Bouye Passion',p:2500,c:'#5b1d42',i:WW,j:'#e6b85c',h:1,d:'Le velouté du bouye, réveillé par le fruit de la passion.'},
{id:'orange-melon',n:'Cocktail Orange Melon',p:2500,c:'#ffc58a',i:KK,j:'#f79a35',h:1,d:'Solaire et désaltérant, l’orange avec la chair du melon.'},
{id:'bissap-fraise',n:'Bissap Fraise',p:2500,c:'#f7aab0',i:KK,j:'#b3152f',h:1,d:'Rouge sur rouge : l’hibiscus acidulé et la fraise mûre.'}];
S.find(s=>s.id=='bouye-fraise').d='La douceur du bouye avec la fraise. Tout en rondeur.';
const P=[25,30,50].map(q=>({id:'pack-'+q,n:`Pack ${q} jus`,q,p:q*500}));
const A=[...S,...P],H=S.filter(s=>s.h),$=i=>document.getElementById(i),F=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0F';
// Quantité par article : entier de 0 à 999, quelle que soit la valeur lue
const borne=v=>Math.min(999,Math.max(0,Math.trunc(Number(v))||0));
let cart={},mix=[],when='',cur='bissap-rouge';
try{const c=JSON.parse(localStorage.getItem('yela-panier')||'{}');A.forEach(a=>{const q=borne(c[a.id]);if(q)cart[a.id]=q})}catch(e){}

const step=(a,l)=>`<div class="step"><button type="button" data-x="${a.id}" data-v="-1" aria-label="Retirer ${a.n}">−</button><output>${cart[a.id]}</output><button type="button" data-x="${a.id}" data-v="1" aria-label="Ajouter ${a.n}">+</button></div>`;
const ctl=a=>cart[a.id]?step(a):`<button class="btn" type="button" data-x="${a.id}" data-v="1" aria-label="Ajouter ${a.n}">${a.q?`Ajouter le pack de ${a.q}`:'Ajouter'}</button>`;

$('pick').innerHTML=H.map(s=>`<button type="button" data-h="${s.id}"><i><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48"/></svg><img src="img/${s.id}-s.webp" alt="" draggable="false"></i><span>${s.n}</span></button>`).join('');
$('grid').innerHTML=S.map((s,k)=>`<article class="t ${s.i==KK?'dk':''} ${k?'':'xl'}" style="--c:${s.c};--i:${s.i}"><div class="vis"><img class="b" src="img/b/${s.id}.webp" width="402" height="1042" alt="Bouteille d’un litre ${s.n}" loading="lazy"><img class="v" src="img/${s.id}.webp" alt="" loading="lazy"></div><h3>${s.n}</h3><p>${s.d}</p><div class="r"><b>${F(s.p)}</b><div data-c="${s.id}"></div></div></article>`).join('');
$('opt').innerHTML=P.map(p=>`<button type="button" data-p="${p.q}"><span><b>${p.q} jus</b><small data-n="${p.id}"></small></span><span>${F(p.p)}</span></button>`).join('');
function pack(q,anim){
  document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p==q));
  $('pgo').dataset.c='pack-'+q;const i=$('pimg');i.src=`img/pack-${q}.webp`;i.alt=`${q} bouteilles Yela Jus de 250 ml, saveurs mélangées`;
  if(anim){i.classList.remove('pop');void i.offsetWidth;i.classList.add('pop')}
}
$('mixc').innerHTML=H.map(s=>`<label><input type="checkbox" id="m-${s.id}" value="${s.id}"><span>${s.n}</span></label>`).join('');

$('quick').innerHTML=S.map(s=>`<button type="button" data-x="${s.id}" data-v="1" style="--c:${s.c}" aria-label="Ajouter 1 litre de ${s.n}"><i><img src="img/${s.id}-s.webp" alt=""></i>${s.n}<em></em></button>`).join('');
$('mixc').querySelectorAll('label').forEach((l,i)=>{l.style.setProperty('--c',H[i].c);l.style.setProperty('--i',H[i].i)});

// Dates de fête, à l'heure de Dakar (UTC). Passé le 31 décembre 2026 au soir, la bande et les raccourcis disparaissent.
const FETES=[['2026-12-24','24'],['2026-12-31','31']];
let vues='';
function dates(){
  const t=new Date().toISOString().slice(0,10),L=FETES.filter(f=>f[0]>=t),k=t+L.length;
  if(k==vues)return;vues=k;
  $('fete').hidden=!L.length;
  if(L.length)$('feteT').textContent=L.length>1?'Commandez pour le 24 et le 31 décembre':`Commandez pour le ${L[0][1]} décembre`;
  $('boules').innerHTML=L.map(f=>`<a href="/commande" data-w="${f[1]} décembre" class="${f[1]=='31'?'or':''}" aria-label="Commander pour le ${f[1]} décembre"><i></i><span><b>${f[1]}</b>décembre</span></a>`).join('');
  $('feteP').textContent='Bouye, bissap et ditakh à la table du réveillon. '+(L.length>1?'Touchez une boule pour choisir votre date.':'Touchez la boule pour réserver cette date.');
  $('d').min=t;$('when').hidden=!L.length;
  if(when&&when!='Autre date'&&!L.some(f=>f[1]+' décembre'==when))when='';
  if(!L.length)when='Autre date';
  $('when').innerHTML=L.map((f,i)=>`<label><input type="radio" name="w" id="w${f[1]}" value="${f[1]} décembre"><span><b>${f[1]}</b>décembre</span></label>`).join('')+'<label><input type="radio" name="w" id="wx" value="Autre date"><span class="o"><b>Autre date</b>à choisir</span></label>';
  document.querySelectorAll('[name=w]').forEach(r=>r.checked=r.value==when);
}
dates();setInterval(()=>{dates();msg()},60000);

/* ---------- Le spot du home ----------
   Une seule horloge (T, en secondes depuis le choix de la saveur) pilote la vague, la bouteille, les fruits et le jus. */
const FR={'bissap-rouge':['bissap','feuille'],'ditakh':['ditakh','feuille'],'orange-passion':['orange','passion'],'bissap-blanc-ananas':['ananas','ananas'],'bouye-fraise':['fraise','bouye2'],'bouye-corossol':['corossol','bouye2'],'bouye-passion':['passion','bouye2'],'orange-melon':['melon','orange'],'bissap-fraise':['fraise','bissap']};
// x, y (part de la scène), taille (part de la hauteur), profondeur, fruit 0/1, flou
const SL=[[.13,.2,.2,1,0],[.42,.1,.13,.7,1],[.985,.3,.15,1.2,0],[.54,.4,.1,.5,1],[1.02,.66,.17,1.4,1],[.3,.32,.085,.4,0],[1.1,.84,.4,2.6,0,1],[.02,-.07,.24,2,1,1]];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),eo=x=>1-(1-cl(x))**3,eio=x=>(x=cl(x),x<.5?4*x**3:1-(-2*x+2)**3/2);
const back=x=>(x=cl(x),1+2.3*(x-1)**3+1.3*(x-1)**2);
SL.forEach(s=>{const i=new Image();i.className='pc';i.alt='';$(s[5]?'pcf':'pcs').append(i);s.el=i});
const nowE=$('now'),G=$('stage'),bot=document.querySelector('.bot'),fru=$('fru'),lab=$('lab'),HERO=$('hero');
let T0=0,next=null,shown=null,run=false,raf=0,auton=!calm,timer=0,left=7500,vis=true,mx=0,my=0,px=0,py=0,W=0,Hh=0,drops=[],first=true;

const VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FS=`precision highp float;uniform vec2 R;uniform vec3 C;uniform vec4 B[90];uniform int N;
void main(){vec2 q=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float f=0.;vec2 g=vec2(0.);
for(int i=0;i<90;i++){if(i>=N)break;vec2 d=q-B[i].xy;float r=B[i].z,k=dot(d,d)/(r*r);if(k<5.){float w=exp(-1.35*k);f+=w;g+=w*d/r;}}
float iso=.27;if(f<iso*.8){gl_FragColor=vec4(0.);return;}
float t=smoothstep(iso,iso+.72,f);vec2 o=normalize(g+1e-5)*(1.-t);vec3 n=normalize(vec3(o,sqrt(max(.02,1.-dot(o,o)))));
vec3 c=C*(.62+.5*n.z);c=mix(c,C*1.25+.12,pow(max(dot(n,normalize(vec3(.55,.75,.35))),0.),2.5)*.75);
float s=pow(max(dot(n,normalize(vec3(-.42,-.58,.7))),0.),46.);float s2=pow(max(dot(n,normalize(vec3(.5,-.35,.7))),0.),90.);
c+=vec3(1.)*(s*.95+s2*.45)+(1.-n.z)*.1;
float a=smoothstep(iso*.86,iso*1.12,f)*.96;gl_FragColor=vec4(min(c,1.)*a,a);}`;
function gl(id){
  const c=$(id),x=c.getContext('webgl',{premultipliedAlpha:true,alpha:true,antialias:false});if(!x)return null;
  const pr=x.createProgram();for(const[t,s]of[[x.VERTEX_SHADER,VS],[x.FRAGMENT_SHADER,FS]]){const h=x.createShader(t);x.shaderSource(h,s);x.compileShader(h);if(!x.getShaderParameter(h,x.COMPILE_STATUS))return null;x.attachShader(pr,h)}
  x.linkProgram(pr);if(!x.getProgramParameter(pr,x.LINK_STATUS))return null;x.useProgram(pr);x.bindBuffer(x.ARRAY_BUFFER,x.createBuffer());x.bufferData(x.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),x.STATIC_DRAW);x.enableVertexAttribArray(0);x.bindAttribLocation(pr,0,'p');
  const l=x.getAttribLocation(pr,'p');x.enableVertexAttribArray(l);x.vertexAttribPointer(l,2,x.FLOAT,false,0,0);
  const u=n=>x.getUniformLocation(pr,n),uR=u('R'),uC=u('C'),uB=u('B'),uN=u('N'),buf=new Float32Array(360);let clean=false;
  return{draw(b,col,k){
    if(!b.length){if(!clean){x.clear(x.COLOR_BUFFER_BIT);clean=true}return}clean=false;
    b.slice(0,90).forEach((q,i)=>buf.set([(q[0]+W*.14)*k,(q[1]+Hh*.14)*k,Math.max(.5,q[2]*k),0],i*4));
    x.viewport(0,0,c.width,c.height);x.uniform2f(uR,c.width,c.height);x.uniform3fv(uC,col);x.uniform4fv(uB,buf);x.uniform1i(uN,Math.min(90,b.length));x.drawArrays(x.TRIANGLES,0,3)},c}
}
let GB=null,GF=null,K=1;
if(!calm)try{GB=gl('lb');GF=gl('lf')}catch(e){}
function size(){
  W=G.clientWidth;Hh=G.clientHeight;K=Math.min(devicePixelRatio||1,1.5);
  for(const g of[GB,GF])if(g){g.c.width=W*1.32*K;g.c.height=Hh*1.24*K}
  SL.forEach(s=>s.el.style.width=s[2]*Hh*(s[5]?1.25:1)+'px');
}
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
let col=[.5,0,.1];

function setText(s){
  HERO.style.setProperty('--i',s.i);HERO.style.setProperty('--ci',s.i=="#2b150a"?"#fdf6e6":s.c);
  $('nN').textContent=s.n;$('nD').textContent=s.d;$('nP').textContent=F(s.p);
  $('nA').textContent=cart[s.id]?`Ajouter 1 litre (${cart[s.id]} dans la liste)`:'Ajouter 1 litre';
}
function setPic(s){
  fru.src=`img/${s.id}.webp`;fru.alt=s.n;lab.setAttribute('href',`img/litre-${s.id}.webp`);$('jus').setAttribute('fill',s.j);col=rgb(s.j);
  SL.forEach(l=>l.el.src=`img/f/${FR[s.id][l[4]]}${l[5]?'-b':''}.webp`);shown=s;
}
// Les saveurs tournent sur un arc : la saveur active vient toujours au sommet
let pos={};
function mark(id){
  const k=H.findIndex(s=>s.id==id),n=H.length,h=n>>1;
  document.querySelectorAll('[data-h]').forEach((b,i)=>{
    const o=((i-k+h)%n+n)%n-h,was=pos[i];pos[i]=o;
    const saut=was!==undefined&&Math.abs(o-was)>h;
    b.classList.toggle('saut',saut);b.style.setProperty('--o',o);b.style.setProperty('--a',Math.abs(o));b.dataset.a=Math.abs(o);b.setAttribute('aria-pressed',o==0);
    if(saut){void b.offsetWidth;b.classList.remove('saut')}
  });
}
const voisin=d=>{const n=H.length,i=H.findIndex(s=>s.id==cur);hero(H[(i+d+n)%n].id,1);draw()};
// On fait defiler l'arc au doigt : les pastilles suivent la main, puis se calent sur le cran le plus proche
{const q=$('pick');let pid=null,x0=0,y0=0,dep=0,vc=0,axe=0,bouge=0,PAS=118;
const idx=v=>{const n=H.length;return((v%n)+n)%n};
const mesure=()=>{const v=parseFloat(getComputedStyle(q).getPropertyValue('--st'));
  if(v>24){PAS=v;return}                     // secours si @property n'est pas gere
  const a=q.querySelector('[data-a="0"]'),b=q.querySelector('[data-a="1"]');
  if(a&&b){const d=Math.abs(b.getBoundingClientRect().left-a.getBoundingClientRect().left);if(d>24)PAS=d}};
q.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();voisin(d);q.querySelector(`[data-h=${cur}]`).focus({preventScroll:true})}});
q.addEventListener('pointerdown',e=>{
  if(pid!==null||(e.pointerType=='mouse'&&e.button))return;
  pid=e.pointerId;x0=e.clientX;y0=e.clientY;axe=0;bouge=0;dep=H.findIndex(s=>s.id==cur);vc=dep;mesure();
});
q.addEventListener('pointermove',e=>{
  if(e.pointerId!==pid)return;
  const dx=e.clientX-x0,dy=e.clientY-y0;
  if(!axe){                                  // on attend de savoir si le doigt part de cote ou vers le bas
    if(Math.abs(dx)<7&&Math.abs(dy)<7)return;
    axe=Math.abs(dx)>Math.abs(dy)?1:-1;
    if(axe<0)return;                         // vers le bas : on laisse la page defiler
    q.classList.add('drag');hold=true;HERO.classList.add('hold');
    try{q.setPointerCapture(pid)}catch(_){}
  }
  if(axe<0)return;
  bouge=Math.abs(dx);
  const pos=dep-dx/PAS,v=Math.round(pos);
  if(v!==vc){vc=v;mark(H[idx(v)].id)}        // la saveur qui arrive au sommet s'allume en direct
  q.style.setProperty('--d',(vc-pos).toFixed(4));
});
const fin=e=>{
  if(e.pointerId!==pid)return;
  const a=axe;pid=null;axe=0;
  q.classList.remove('drag');q.style.setProperty('--d',0);
  hold=false;HERO.classList.remove('hold');
  if(a>0){const s=H[idx(vc)];if(s.id!=cur){hero(s.id,1);draw()}else mark(cur)}
};
q.addEventListener('pointerup',fin);q.addEventListener('pointercancel',fin);
q.addEventListener('click',e=>{if(bouge>9){e.stopPropagation();e.preventDefault();bouge=0}},true);}
const load=u=>new Promise(o=>{const i=new Image();i.onload=i.onerror=o;i.src=u});
const ready=s=>Promise.race([Promise.all([`img/${s.id}.webp`,`img/litre-${s.id}.webp`,...FR[s.id].map(f=>`img/f/${f}.webp`)].map(load)),new Promise(o=>setTimeout(o,1500))]);
let tour=0;
function hero(id,anim){
  const s=S.find(x=>x.id==id);cur=id;mark(id);
  if(!anim||calm){next=null;setText(s);setPic(s);HERO.style.setProperty('--c',s.c);nowE.style.opacity=1;nowE.style.transform='';$('f1').style.clipPath=$('f2').style.clipPath='circle(0px)';rest();return}
  const my=++tour;relance();
  ready(s).then(()=>{if(my!=tour)return;if(next&&!next.done&&performance.now()-T0>1300)HERO.style.setProperty('--c',next.c);next=s;s.txt=s.pic=s.hit=s.done=false;drops=[];$('f1').style.background=s.j;$('f2').style.background=s.c;$('f1').style.clipPath=$('f2').style.clipPath='circle(0px)';origin();T0=performance.now();go()});
}
function rest(){size();pose(99,99)}
function intro(){
  if(calm)return;
  $('play').hidden=false;HERO.classList.toggle('auto',auton);first=true;G.style.visibility='hidden';hero(cur,1);
}
function impact(){
  const cx=W*.72,by=Hh*.93,u=Hh;
  for(let i=0;i<46;i++){const a=-Math.PI/2+(i/45-.5)*2.7+Math.sin(i*7.1)*.16,v=u*(1.05+.75*Math.abs(Math.sin(i*12.9)));
    drops.push({x:cx+Math.cos(a)*W*.1,y:by,vx:Math.cos(a)*v*.95,vy:Math.sin(a)*v,r:u*(.011+.021*Math.abs(Math.sin(i*4.7))**2),b:i%2==0})}
}
let lt=0;
function pose(T,now){
  const h=Hh,cx=W*.72;
  // bouteille : sortie par le haut, chute, impact, rebond
  let y=0,sq=0,rot=4,op=1;
  if(T<.32&&!first){y=-1.35*h*eio(T/.32)**1.2;rot=4+10*T}
  else if(T<.86){const k=cl((T-.42)/.44);y=-1.35*h*(1-k*k);rot=-13+9*k}
  else if(T<9){const k=T-.86;sq=.085*Math.exp(-6*k)*Math.cos(19*k);rot=4-8*Math.exp(-4*k)*Math.cos(9*k);y=-Math.abs(Math.sin(k*8.5))*h*.045*Math.exp(-5*k)}
  rot+=px*1.2;
  bot.style.transform=`translate(-50%,${y}px) translate(${px*-10}px,${py*-5}px) rotate(${rot}deg) scale(${1+sq*.7},${1-sq})`;
  let sp=T<2.4?(1-eo((T-.42)/1.7))*1120:0;sp=((sp+280)%560+560)%560-280;lab.setAttribute('x',10+sp);
  // bouquet de fruits
  let fs=1,fr=0;
  if(T<.3&&!first)fs=1-eio(T/.3);else if(T<.84)fs=0;else if(T<1.6){fs=.25+.75*back((T-.84)/.62);fr=-12*(1-eo((T-.84)/.7))}
  fru.style.transform=`translate(${px*16}px,${py*8}px) rotate(${fr}deg) scale(${Math.max(fs,.001)})`;
  // fruits volants
  SL.forEach((s,i)=>{const d=s[3],e=.84+i*.035;let k=T<.3&&!first?1-eio(T/.3):T<e?0:eo((T-e)/.95),sz=s[2]*h*(s[5]?1.25:1);
    const bx=cx+(s[0]*W-cx)*k,byy=h*.55+(s[1]*h-h*.55)*k-Math.sin(k*Math.PI)*h*.22,q=Math.max(0,T-1.95-i*.05),out=q*q*h*2.1;
    s.el.style.opacity=k>.02&&byy+out<h*1.75&&!(i==7&&W<520)?1:0;
    s.el.style.transform=`translate(${bx-sz/2+px*d*16+q*(s[0]-.6)*W*.35}px,${byy-sz/2+py*d*12+out}px) rotate(${(i*47%70)-35+(1-k)*(i%2?-420:360)+(i%2?-1:1)*q*130}deg) scale(${.25+.75*k})`});
  document.querySelector('.sol').style.opacity=T<.86?cl(1+y/h)*.5:1;
}
function liquid(T,dt,now){
  if(!GB||!GF)return;
  const B=[],Fb=[],h=Hh,cx=W*.72,g=h*2.9;
  for(const d of drops){d.vy+=g*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.r*=1-.28*dt;if(d.y<h*1.15){const st=cl(Math.hypot(d.vx,d.vy)/h*.022,0,.05);(d.b?B:Fb).push([d.x,d.y,d.r]);if(st>.012){(d.b?B:Fb).push([d.x-d.vx*st*.5,d.y-d.vy*st*.5,d.r*.8]);(d.b?B:Fb).push([d.x-d.vx*st,d.y-d.vy*st,d.r*.55])}}}
  // ruban de jus qui s'enroule autour de la bouteille
  if(T>.95&&T<3.1){const hd=eio((T-.95)/1.5)*1.75,n=40;
    for(let i=0;i<n;i++){const q=i/(n-1),u=hd-q*.62;if(u<0||u>1.12)continue;
      const th=u*Math.PI*3.1+.6,R=W*(.2-.05*u)*(1+.1*Math.sin(now*5+u*9)),z=Math.cos(th),yy=h*(.97-.88*u)+z*h*.035;
      const r=h*.034*Math.sin(Math.PI*cl(.06+q*.94))**.6*(1+.22*Math.sin(u*23+now*7))*(z<0?.85:1),b=[cx+Math.sin(th)*R+(u>.9?(u-.9)*W*.5:0),yy,r];
      if(z>-.22)Fb.push(b);if(z<.22)B.push(b)}}
  GB.draw(B,col,K);GF.draw(Fb,col,K);
}
// La couleur part du point d'impact de la bouteille et gagne tout l'écran : un filet de jus devant, le fond derrière
let ox=0,oy=0,far=1,nx=0;
function origin(){
  const a=HERO.getBoundingClientRect(),b=G.getBoundingClientRect();
  ox=b.left-a.left+b.width*.72;oy=b.top-a.top+b.height*.93;
  far=Math.hypot(Math.max(ox,a.width-ox),Math.max(oy,a.height-oy))*1.08;
  nx=Math.max(...[nowE,HERO.querySelector('h1')].map(e=>{const n=e.getBoundingClientRect();return Math.hypot(ox-(n.left-a.left+n.width*.4),oy-(n.top-a.top+n.height*.5))}));
}
const front=(T,d)=>far*eio((T-.8-d)/1.05);
function onde(el,R,T){
  if(R<=1){el.style.clipPath='circle(0px)';return}
  const n=96,am=.052*(1-R/far)**1.3+.006;let s='';
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,q=R*(1+am*(Math.sin(a*5+T*3)*.55+Math.sin(a*8-T*4.2)*.3+Math.sin(a*13+T*2)*.15));s+=(i?',':'')+(ox+Math.cos(a)*q).toFixed(1)+'px '+(oy+Math.sin(a)*q).toFixed(1)+'px'}
  el.style.clipPath=`polygon(${s})`;
}
function flood(T){
  const s=next;if(s.done)return;
  if(T<2.05){onde($('f1'),front(T,0),T);onde($('f2'),front(T,.1),T+1)}
  else{HERO.style.setProperty('--c',s.c);$('f1').style.clipPath=$('f2').style.clipPath='circle(0px)';s.done=true}
}
function frame(t){
  raf=0;if(!run)return;
  const T=(t-T0)/1000,dt=Math.min(.034,(t-lt)/1000||.016);lt=t;px+=(mx-px)*.06;py+=(my-py)*.06;
  if(next){const s=next;
        if(!s.pic&&(T>=.33||first)){setPic(s);s.pic=true;if(first)G.style.visibility=''}
    if(!s.txt&&(first||front(T,.1)>=nx)){setText(s);s.txt=T}
    const o=first?1:s.txt?eo((T-s.txt)/.45):1-cl((T-.55)/.3);nowE.style.opacity=o;nowE.style.transform=`translateY(${s.txt?(1-o)*16:0}px)`;
    if(!s.hit&&T>=.86){impact();s.hit=true}
    flood(T);pose(T,t/1000);liquid(T,dt,t/1000);
    if(T>1.6)first=false;
  }
  if(auton&&vis&&!hold&&T>.1){left-=dt*1000;if(left<=0){const i=H.findIndex(s=>s.id==cur);left=7500;hero(H[(i+1)%H.length].id,1)}}
  if(!auton&&!libre&&T>3.6)return;   // en pause : l'image se fige
  raf=requestAnimationFrame(frame);
}
let hold=false,libre=true;
function relance(){left=7500;HERO.classList.remove('auto');void HERO.offsetWidth;HERO.classList.toggle('auto',auton)}
function go(){run=vis&&!document.hidden;if(run&&!raf){lt=performance.now();raf=requestAnimationFrame(frame)}}
function auto(on,fige){
  auton=on&&!calm;libre=!fige;HERO.classList.toggle('auto',auton);left=7500;
  const b=$('play');b.setAttribute('aria-pressed',!auton);b.setAttribute('aria-label',auton?'Mettre l’animation en pause':'Lancer l’animation');go();
}
$('play').onclick=()=>auto(!auton,auton);
for(const[e,v]of[['pointerenter',1],['pointerleave',0],['focusin',1],['focusout',0]])nowE.addEventListener(e,x=>{if(x.pointerType=='touch'||(e=='focusin'&&!x.target.matches(':focus-visible')))return;hold=!!v;HERO.classList.toggle('hold',hold)});
HERO.addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1});
const visO=new IntersectionObserver(r=>{vis=r[0].isIntersecting;go()},{threshold:.05});visO.observe(HERO);
document.addEventListener('visibilitychange',go);
const sizO=new ResizeObserver(()=>{size();if(!raf&&!first)pose(99,99)});sizO.observe(G);
let der='';
function msg(){
  const L=A.filter(a=>cart[a.id]),tot=L.reduce((t,a)=>t+a.p*cart[a.id],0),v=i=>$(i).value.trim();
  let m='Bonjour Yela Jus, je souhaite commander :\n';
  m+=L.length?L.map(a=>`• ${cart[a.id]} × ${a.n}${a.q?' (250 ml)':' 1 L'} : ${F(a.p*cart[a.id])}`).join('\n'):'…';
  if(L.some(a=>a.q)&&mix.length)m+='\nSaveurs du pack : '+mix.map(i=>S.find(s=>s.id==i).n).join(', ');
  if(L.length)m+='\nTotal hors livraison : '+F(tot);
  const w=when=='Autre date'?($('d').value?$('d').value.split('-').reverse().join('/'):''):when;
  if(w)m+='\n\nPour le '+w;if(v('lieu'))m+='\nLivraison : '+v('lieu');if(v('nom'))m+='\nNom : '+v('nom');if(v('note'))m+='\nPrécisions : '+v('note');
  $('tot').textContent=F(tot);
  if(m!=der){$('msg').textContent=m;if(der){const b=$('msg');b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')}der=m}
  $('waT').textContent=L.length?'Envoyer ma commande':'Écrire à Yela Jus';
  $('wa').href=`https://wa.me/${TEL}`+(L.length?'?text='+encodeURIComponent(m.replace(/\u00a0/g,' ')):'');
  $('dt').hidden=when!='Autre date';
  return[L,tot];
}
let seen=false;
function draw(){
  document.querySelectorAll('[data-c]').forEach(e=>e.innerHTML=ctl(A.find(a=>a.id==e.dataset.c)));
  P.forEach(a=>document.querySelector(`[data-n=${a.id}]`).textContent=cart[a.id]?cart[a.id]+' dans la liste':'');
  document.querySelectorAll('#quick button').forEach(b=>b.querySelector('em').textContent=cart[b.dataset.x]||'');
  const[L,tot]=msg(),n=L.reduce((t,a)=>t+cart[a.id],0);
  $('lines').innerHTML=L.length?L.map(a=>`<div class="ln" style="--c:${a.c||'#f6ca33'}"><i><img src="img/${a.q?'pack-'+a.q:a.id+'-s'}.webp" alt=""></i><b>${a.n}<small>${a.q?'Bouteilles de 250 ml':'Bouteille de 1 litre'}</small></b>${step(a)}<span>${F(a.p*cart[a.id])}</span></div>`).join(''):'<p class="empty">Touchez un fruit pour ajouter une bouteille d’un litre, ou choisissez un <a href="#packs">pack de 250 ml</a>.</p>';
  $('mix').hidden=!L.some(a=>a.q);
  $('nA').textContent=cart[cur]?`Ajouter 1 litre (${cart[cur]} dans la liste)`:'Ajouter 1 litre';
  $('bar').hidden=!n||seen;$('bar').innerHTML=`<span>${n} article${n>1?'s':''}</span><b>${F(tot)}</b><span>Voir la commande</span>`;
  try{localStorage.setItem('yela-panier',JSON.stringify(cart))}catch(e){}
}
const add=(id,v)=>{cart[id]=borne((cart[id]||0)+v);if(!cart[id])delete cart[id];draw()};
document.addEventListener('click',e=>{
  const commande=e.target.closest('a[href="/commande"]');
  if(commande){
    e.preventDefault();
    if(location.pathname!='/commande')history.pushState({},'','/commande');
    $('commande').scrollIntoView();
  }
  const b=e.target.closest('[data-x]'),h=e.target.closest('[data-h]'),q=e.target.closest('[data-p]');
  if(q){pack(q.dataset.p,1);draw()}
  if(b){const id=b.dataset.x,v=+b.dataset.v,box=b.closest('[data-c],#lines,#quick');add(id,v);
    (box.querySelector(`[data-x="${id}"][data-v="${v}"]`)||box.querySelector(`[data-x="${id}"]`))?.focus({preventScroll:true})}
  const wd=e.target.closest('[data-w]');if(wd){when=wd.dataset.w;document.querySelectorAll('[name=w]').forEach(r=>r.checked=r.value==when);msg()}
  if(h){hero(h.dataset.h,1);draw()}
});
$('nA').onclick=()=>{add(cur,1);relance()};
$('fo').addEventListener('submit',e=>e.preventDefault());
$('fo').addEventListener('input',e=>{
  if(e.target.name=='w')when=e.target.value;
  if(e.target.type=='checkbox')mix=H.map(s=>s.id).filter(i=>$('m-'+i).checked);
  msg();
});
const seeO=new IntersectionObserver(r=>{seen=r[0].isIntersecting;$('bar').hidden=seen||!Object.keys(cart).length});seeO.observe($('commande'));
// ---------- Bande de fin d'année : guirlande et feux d'artifice ----------
{
const C=['#ff5a6e','#ffd873','#9fe05a','#ff9d3c'],B=[[],[],[],[]];let d='',k=0;
for(let x=0;x<2400;x+=240){d+=`M${x} 8Q${x+120} 104 ${x+240} 8`;for(const t of[.1,.3,.5,.7,.9]){const X=x+240*t,Y=8*(1-t)**2+208*t*(1-t)+8*t*t;B[k%4].push(`<circle cx="${X}" cy="${Y+9}" r="24" fill="url(#h${k%4})"/><path fill="#3b2412" d="M${X-3.5} ${Y-1}h7v6h-7z"/><ellipse cx="${X}" cy="${Y+12}" rx="5.500" ry="8" fill="${C[k%4]}"/><ellipse cx="${X-1.6}" cy="${Y+9}" rx="1.500" ry="3" fill="#fff" opacity=".8"/>`);k++}}
$('guir').innerHTML='<defs>'+C.map((c,i)=>`<radialGradient id="h${i}"><stop stop-color="${c}" stop-opacity=".6"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')+`</defs><path d="${d}" fill="none" stroke="#120507" stroke-width="2.500"/>`+B.map(b=>`<g>${b.join('')}</g>`).join('');
const c=$('feu'),x=c.getContext('2d'),box=$('fete');let w=0,h=0,P=[],on=false,id=0,last=0,nx=0,n=0;
const OR=['#ffe39a','#ffc65c','#fff4d2','#ff8f7a'];
const size=()=>{const r=Math.min(devicePixelRatio||1,1.5);w=c.clientWidth;h=c.clientHeight;c.width=w*r;c.height=h*r;x.setTransform(r,0,0,r,0,0);if(calm)fixe()};
const tir=(px,py,s)=>{const N=54,co=OR[n++%4];for(let i=0;i<N;i++){const a=i/N*6.283+Math.sin(i*9)*.05,v=s*(i%3?1:.6)*(.9+.2*Math.abs(Math.sin(i*5.3)));P.push({x:px,y:py,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c:i%7?co:'#fff',t:.42+.25*Math.abs(Math.sin(i*3.1))})}};
const trait=(p,q)=>{x.globalAlpha=q;x.strokeStyle=p.c;x.lineWidth=2.2;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*.09,p.y-p.vy*.09);x.stroke()};
const ciel=t=>{x.fillStyle='#ffe3a6';for(let i=0;i<70;i++){x.globalAlpha=.12+.4*Math.abs(Math.sin(i*2.7+t*(.5+i%5*.2)));const r=i%9?1.1:2.2;x.beginPath();x.arc((i*197.3)%w,(i*83.7)%h,r,0,7);x.fill()}};
function fixe(){x.clearRect(0,0,w,h);ciel(1);P=[];tir(w*.5,h*.3,90);tir(w*.93,h*.34,120);P.forEach(p=>{p.x+=p.vx*.7;p.y+=p.vy*.7;trait(p,.55)});P=[]}
function pas(t){
  id=0;if(!on)return;const dt=Math.min(.034,(t-last)/1000);last=t;
  if(t>nx){const m=[[.93,.36],[.33,.4],[.72,.22],[.2,.5],[.6,.42]][n%5];tir(w*m[0],h*m[1],Math.min(330,170+w*.11));nx=t+1500}
  x.clearRect(0,0,w,h);ciel(t/1000);
  P=P.filter(p=>p.l>0);for(const p of P){const f=Math.exp(-1.7*dt);p.vx*=f;p.vy=p.vy*f+46*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt*p.t;trait(p,Math.max(0,p.l)**1.4*.85)}
  id=requestAnimationFrame(pas);
}
const va=()=>{if(on&&!id&&!calm){last=performance.now();id=requestAnimationFrame(pas)}};
const feuO=new IntersectionObserver(r=>{on=r[0].isIntersecting&&!document.hidden;va()});feuO.observe(box);
const feuR=new ResizeObserver(size);feuR.observe(c);
document.addEventListener('visibilitychange',()=>{on=!document.hidden&&box.getBoundingClientRect().top<innerHeight&&box.getBoundingClientRect().bottom>0;va()});
}
hero(cur);pack($('pgo').dataset.c.slice(5));draw();intro();
// Arrivée directe sur /commande : on se recale une fois la police et la page chargées, sauf si le visiteur a déjà bougé
if(location.pathname=='/commande'){
  let bouge=false;const va=()=>{if(!bouge)$('commande').scrollIntoView({behavior:'instant'})};
  for(const e of['wheel','touchstart','keydown','pointerdown'])addEventListener(e,()=>{bouge=true},{once:true,passive:true});
  requestAnimationFrame(va);
  Promise.all([document.fonts.ready,new Promise(o=>document.readyState=='complete'?o():addEventListener('load',o,{once:true}))]).then(()=>requestAnimationFrame(va));
}
}
