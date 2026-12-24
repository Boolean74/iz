/* İz: Söğüt'te bir yıl. Mevsimler, obada serbest dolaşma, yeni işler ve akşam kararları. sogut.js'den sonra yüklenir. */

Object.assign(PAL,{
 bahar:{amp:.62,seed:3,sky:['#5a9ab4','#f3e6c0'],far:'#8fb0a8',mid:'#6f9a72',near:'#548049',gr:['#8fa84c','#476a34'],sun:['#fff3cc',.3,.44]},
 guz:{amp:.62,seed:3,sky:['#6a7f94','#f2c48c'],far:'#9a9a9c',mid:'#a07d58',near:'#8a5a38',gr:['#b08a48','#6b4528'],sun:['#ffdca0',.7,.5]},
 kis:{amp:.62,seed:3,sky:['#7d93a8','#dfe4e6'],far:'#b4c2cc',mid:'#94a7b4',near:'#74899a',gr:['#e6ecee','#a9bac6'],snow:['#ffffff','#cfdbe4']},
 kisgece:{amp:.62,seed:3,sky:['#121a36','#46547a'],far:'#5a6a8c',mid:'#46557a',near:'#37456a',gr:['#8b9cbc','#46557a'],stars:1}
});
const MEV=[{ad:'Bahar',pal:'bahar'},{ad:'Yaz',pal:'ogle'},{ad:'Güz',pal:'guz'},{ad:'Kış',pal:'kis'},{ad:'Bahar',pal:'bahar'}];
const KISLIK=7; // kışı eksiksiz geçirmeye yeten erzak
const yilPal=()=>MEV[min(4,S.mev||0)].pal;
Object.assign(CAG.sogut,{yazi:'1300, Osman Bey\'in obası.\nBurada bir yıl yaşa.',basla:'Yıla başla'});

/* ---------- Kayıt ---------- */
const KAYIT={ad:'iz-sogut',
 yaz(sahne){try{localStorage.setItem(this.ad,JSON.stringify({sahne,S}))}catch{}},
 oku(){try{const k=JSON.parse(localStorage.getItem(this.ad));return k&&SC[k.sahne]&&k.S&&Array.isArray(k.S.damga)?k:null}catch{return null}},
 sil(){try{localStorage.removeItem(this.ad)}catch{}}};
CAG.sogut.devam=()=>{const k=KAYIT.oku();return k&&(()=>{S={...yeniSogut(),...k.S};go(k.sahne)})};

/* ---------- Yılın akışı ---------- */
const isBitti=()=>{S.hak--;go(S.hak>0?'oba':S.mev<2?'aksam':'gecis_')};
function mevsimGec(){S.mev++;S.hak=2;if(S.mev===4){S.eksik=max(0,KISLIK-S.erzak);S.erzak=max(0,S.erzak-KISLIK);S.koyun=max(1,S.koyun-S.eksik)}}
const durum=()=>{$('cnt').textContent=`Koyun ${S.koyun} · Erzak ${S.erzak} · Gümüş ${S.gumus}`};
const etiket=(yazi,x,y,parlak=1)=>{g.font=`500 ${17*u}px Grenze,Georgia,serif`;const w=g.measureText(yazi).width/2+11*u;x=clamp(x,w+6*u,W-w-6*u);g.globalAlpha=parlak;g.fillStyle='#2a1418d9';g.beginPath();g.moveTo(x-w+8*u,y-14*u);g.lineTo(x+w-8*u,y-14*u);g.quadraticCurveTo(x+w,y-14*u,x+w,y);g.quadraticCurveTo(x+w,y+14*u,x+w-8*u,y+14*u);g.lineTo(x-w+8*u,y+14*u);g.quadraticCurveTo(x-w,y+14*u,x-w,y);g.quadraticCurveTo(x-w,y-14*u,x-w+8*u,y-14*u);g.fill();g.fillStyle='#fff6e6';g.textAlign='center';g.textBaseline='middle';g.fillText(yazi,x,y+1);g.textBaseline='alphabetic';g.globalAlpha=1};

/* ---------- Kilim ---------- */
const RENK=['#a5321e','#22405e','#e0ac48','#f1e4c8','#3f7358'],KS=9,KR=10;
const bosKilim=()=>Array(5*5).fill(0);
function kilimCiz(c,x,y,w,k){const a=w/KS,b=a*.82,h=b*KR;c.save();c.translate(x,y);
 for(let i=0;i<KS*2;i++)for(const [q,s] of [[0,-1],[h,1]])cizgi(c,'#efe0bd',max(.6,a*.07),(i+.5)*a/2,q,(i+.5)*a/2,q+s*a*.32);
 for(let r=0;r<KR;r++)for(let i=0;i<KS;i++){const z=k[min(r,KR-1-r)*5+min(i,KS-1-i)];c.fillStyle=RENK[z];c.fillRect(i*a-.3,r*b-.3,a+.6,b+.6)}
 // basamaklı dokuma dokusu
 c.strokeStyle='#0000001c';c.lineWidth=max(.5,b*.05);c.beginPath();for(let r=0;r<KR*4;r++){c.moveTo(0,r*b/4);c.lineTo(w,r*b/4)}c.stroke();
 c.strokeStyle='#2a1418';c.lineWidth=max(.8,a*.08);c.strokeRect(0,0,w,h);c.restore();return h}

function kurt(c,x,y,s,o={}){const {t=0,dir=1,kac=0}=o;c.save();c.translate(x,y);c.scale(s*dir,s);c.lineCap=c.lineJoin='round';const col='#3c4254',ac='#6a7288';
 for(const [lx,p] of [[-20,0],[-14,2],[14,1.4],[20,3.4]]){const k=sin(t*(kac?17:9)+p)*9;cizgi(c,col,5,lx,-22,lx+k*.5,-10,lx+k,0)}
 cizgi(c,col,8,-26,-30,-42,-24,-50,-14);
 c.fillStyle=col;c.beginPath();c.moveTo(-28,-32);c.bezierCurveTo(-16,-42,10,-40,22,-40);c.lineTo(36,-46);c.lineTo(37,-55);c.lineTo(43,-47);c.lineTo(60,-37);c.lineTo(56,-32);c.lineTo(38,-29);c.bezierCurveTo(26,-16,-10,-18,-24,-19);c.quadraticCurveTo(-32,-24,-28,-32);c.fill();
 c.fillStyle=ac;c.beginPath();c.moveTo(-24,-34);c.bezierCurveTo(-10,-42,12,-39,24,-39);c.quadraticCurveTo(4,-33,-24,-34);c.fill();c.restore()}
function mesale(c,x,y,s){cizgi(c,'#6b4430',6*s,x,y+4*s,x-6*s,y+44*s);flame(c,x,y+8*s,.5*s,T*1.3+x)}
function pol(c,x,y,s){cizgi(c,'#6b4632',5*s,x,y,x,y-104*s);yuvar(c,'#c98a2c',x,y-110*s,10*s);yuvar(c,'#c98a2c',x,y-121*s,6*s)}
function cit(c,x,y,w,s,kapi=0){for(let i=0;i<=5;i++)if(!(kapi&&i>1&&i<4))cizgi(c,'#6b4a32',4*s,x+w*i/5,y,x+w*i/5,y-26*s);for(const q of [-9,-19]){if(kapi){cizgi(c,'#8a6444',3*s,x,y+q*s,x+w*.2,y+q*s);cizgi(c,'#8a6444',3*s,x+w*.8,y+q*s,x+w,y+q*s)}else cizgi(c,'#8a6444',3*s,x,y+q*s,x+w,y+q*s)}}
function tezgahKilim(c,x,y,s,k){c.save();c.translate(x,y);c.scale(s,s);cizgi(c,'#6b4430',6,-34,0,-34,-86);cizgi(c,'#6b4430',6,34,0,34,-86);cizgi(c,'#8a5a3c',7,-40,-80,40,-80);cizgi(c,'#8a5a3c',6,-38,-12,38,-12);for(let i=0;i<13;i++)cizgi(c,'#efe0bd',1,-27+i*4.5,-78,-27+i*4.5,-14);kilimCiz(c,-27,-62,54,k||KUPE);c.restore()}
const KUPE=[0,0,1,0,0, 0,1,2,1,0, 1,2,0,2,1, 0,1,2,4,2, 3,0,1,2,3];

/* ---------- Akşam kararları ---------- */
const AKSAM={
 0:{giris:'Komşu obanın çadırını sel aldı.\nBir baba, çocuğuyla kapına geldi.',evet:'Erzağını paylaş',hayir:'Bizde de az, de',k:'komsu',erzak:2,
  e:'Çocuk ateşin başında uyuyakaldı.\nBabası “bunu unutmayız” dedi.',h:'Başlarını eğip gittiler.\nAteş o gece az ısıttı.',kisi:[{kaftan:'#7a6a35',ic:'#e8d3a0'},{kaftan:'#9c5a3a',ic:'#efe0bd',s:.62,sakal:0}]},
 1:{giris:'Kapında yaşlı bir derviş var.\nAteşi çıkmış, yürüyemiyor.',evet:'Misafir et',hayir:'Yoluna gönder',k:'dervis',erzak:1,
  e:'Üç gün yattı, iyileşti.\nGiderken adını sordu,\nküçük defterine bir şey yazdı.',h:'Asasına dayanıp gitti.\nArkasından uzun uzun baktın.',kisi:[{kaftan:'#8a8272',ic:'#d8cfb8',bork:'#a58a5c',kusak:'#4a3a30',sakal:'#e6e0d4'}]},
 3:{giris:'Kurtlardan kaçan biri ağıla sığındı:\npazardaki Germiyanlı adam.',evet:'İçeri al',hayir:'Kapıyı kapat',k:'germ',erzak:1,
  e:'Sabaha kadar tek söz etmedi.\nGiderken eşiğe üç gümüş bıraktı.',h:'Ayak izleri kapına kadar gelmiş,\nsonra karanlığa dönmüştü.',kisi:[{kaftan:'#4b2f3c',ic:'#a98a5a',kusak:'#7a7a3a',bork:'#3a2a3a'}]}
};

Object.assign(SC,{
/* Mevsim geçişi */
gecis_:{in(){mevsimGec();go('gecis')},draw(){g.fillStyle='#170b10';g.fillRect(0,0,W,H)}},
gecis:{in(){this.no=(this.no||0)+1;KAYIT.yaz('gecis');const m=S.mev;$('year').hidden=false;$('year').textContent=MEV[m].ad;hint('');acts();A.mix(m===3?.17:.08,0);durum();
  say(m===1?'Kuzular büyüdü, otlar sarardı.':m===2?'Yapraklar döndü.\nBugün büyük pazar kuruluyor.':m===3?`Kar geldi. Ambarda ${S.erzak} erzak var,\nkış en az ${KISLIK} ister.`:S.eksik>2?`Kış çok çetin geçti.\nErzak yetmedi, ${S.eksik} koyun kestiniz.`:S.eksik?`Erzak ucu ucuna yetmedi.\n${S.eksik} koyun kestiniz.`:'Kışı tok geçirdiniz.\nKar eridi, dereler coştu.');
  saz([[294,349,392],[330,392,440],[392,349,294],[262,294,262],[294,392,494]][m],260);
  sonra(this,2600,()=>acts(...(m===2?[['Pazara in',()=>go('pazar'),'go']]:m===3?[['Geceye hazırlan',()=>go('kurtlar'),'go']]:m===4?[['Dışarı çık',()=>go('fidan'),'go']]:[['Obaya çık',()=>go('oba'),'go']])))},
 out(){$('year').hidden=true;$('cnt').textContent=''},
 draw(dt){const p=yilPal();g.drawImage(getLand(p),0,0,W,H);cadir(g,W*.8,H*.66,.7*u);cadir(g,W*.3,H*.7,1.15*u,{damgali:1});for(let i=0;i<min(S.koyun,10);i++)koyun(g,W*(.12+(i*.27)%.8),H*(.755+(i%3)*.022),.62*u,i%2?1:-1,T+i);
  if(S.mev===3)drawSnow(dt,110);else for(let i=0;i<16;i++){const k=(T*.07*(1+zar(i))+zar(i+.5))%1;yuvar(g,S.mev===2?(i%2?'#d08a34':'#b0522c'):S.mev===1?'#fff2c088':(i%2?'#fbe3ea':'#fff6e6'),W*(zar(i+.2)+sin(T+i)*.03+k*.15),H*k*.8,(S.mev===2?5:3)*u,3*u,T+i)}}},

/* Oba: gününü kendin seç */
oba:{in(){this.no=(this.no||0)+1;KAYIT.yaz('oba');this.x=W*.5;this.y=H*.72;this.hed=null;this.dir=1;this.tik=P.n;durum();A.mix(.06,.03);S.is=S.is||{};
  say(`${MEV[S.mev].ad}. ${S.hak>1?'Önce hangi işe koşacaksın?':'Gün batmadan bir işe daha vaktin var.'}`);hint(S.mev===2?'':'Gideceğin yere dokun');this.dugme()},
 yer:[{k:'suru',ad:'Sürüyü topla',x:.2,y:.645},{k:'kabak',ad:'Ok at',x:.83,y:.63},{k:'dokuma',ad:'Kilim doku',x:.21,y:.78},{k:'gures',ad:'Güreş tut',x:.79,y:.77}],
 dugme(){if(S.mev===2)acts([`10 gümüşe buğday al (+3 erzak)`,()=>{S.gumus-=10;S.erzak+=3;durum();A.hit(700,.08,.6);say('Tüccar çuvalı eşiğe bıraktı.');this.dugme()},'',S.gumus<10]);else acts()},
 draw(dt){g.drawImage(getLand(yilPal()),0,0,W,H);
  cadir(g,W*.5,H*.645,.95*u,{damgali:1});for(let i=0;i<6;i++){const k=(T*.12+i/6)%1;g.globalAlpha=(1-k)*.3;yuvar(g,'#fff4e0',W*.5+sin(k*5+i)*8*u+k*22*u,H*.645-(84+k*90)*u,(4+k*11)*u)}g.globalAlpha=1;
  // ağıl
  cit(g,W*.04,H*.61,W*.3,u);for(let i=0;i<min(S.koyun,9);i++)koyun(g,W*(.08+(i*.071)%.24),H*(.625+(i%3)*.011),.5*u,i%2?1:-1,T+i*2);cit(g,W*.04,H*.66,W*.3,u,1);
  pol(g,W*.92,H*.65,.95*u);at(g,W*.8,H*.66,.6*u,{t:T,ot:1,dir:-1});
  tezgahKilim(g,W*.2,H*.795,.95*u,S.kilim);er(g,W*.34,H*.8,.92*u,{kadin:1,dir:-1,kaftan:'#5a6a9a',ic:'#d9e0ea',bork:'#f3ead8',t:T});
  yuvar(g,'#0002',W*.79,H*.79,58*u,15*u);const e=sin(T*2)*3*u;er(g,W*.72,H*.795,.92*u,{kaftan:'#8c3a2a',ic:'#e8d3a0',t:T,el:[W*.79+e,H*.795-54*u]});er(g,W*.86,H*.795,.92*u,{kaftan:'#7a6a35',ic:'#e8d3a0',dir:-1,t:T+1,el:[W*.79+e,H*.795-54*u]});
  if(P.n!==this.tik){this.tik=P.n;let en=null,m=78*u;for(const q of this.yer){const d=hypot(P.x-q.x*W,(P.y-q.y*H+20*u));if(d<m){m=d;en=q}}if(en&&!this.hed){this.hed=en;A.tone(392,.4,.07,'triangle')}else if(!this.hed)this.git={x:P.x,y:clamp(P.y,H*.67,H*.86)}}
  const h=this.hed?{x:this.hed.x*W+(this.hed.x<.5?54:-54)*u,y:this.hed.y*H+18*u}:this.git;let mv=0;if(h){const dx=h.x-this.x,dy=h.y-this.y,d=hypot(dx,dy),v=210*u*dt;if(d>v+2){mv=1;this.x+=dx/d*v;this.y+=dy/d*v;if(abs(dx)>4)this.dir=dx>0?1:-1}else if(this.hed&&!this.gidiyor){this.gidiyor=1;go(this.hed.k)}}
  golge(this.x,this.y,20*u);er(g,this.x,this.y,1.08*u,{t:T,move:mv,dir:this.dir});
  for(const q of this.yer)etiket(q.ad,q.x*W,q.y*H+(q.y<.7?27:40)*u,this.hed&&this.hed!==q?.4:1);
  if(S.mev===2)for(let i=0;i<10;i++){const k=(T*.08*(1+zar(i))+zar(i+.5))%1;yuvar(g,i%2?'#d08a34':'#b0522c',W*(zar(i+.2)+k*.2),H*k*.85,4*u,2.5*u,T+i)}},
 out(){this.hed=this.git=null;this.gidiyor=0;$('cnt').textContent=''}},

/* Sürü: koyunlar senden kaçar, onları ağıla sür */
suru:{in(){this.no=(this.no||0)+1;this.t=32;this.x=W*.2;this.y=H*.84;this.dir=1;this.son=0;const n=clamp(S.koyun,4,10);this.k=[];for(let i=0;i<n;i++)this.k.push({x:W*(.12+zar(i+S.mev)*.72),y:H*(.75+zar(i+.5+S.mev)*.12),vx:0,vy:0,dir:1,f:zar(i)*6,ic:0});
  say('Koyunlar dağılmış.\nArkalarına geç, ağıla doğru sür.');hint('Parmağını sürükle, koyunlar senden kaçar');acts();A.mix(.08,0)},
 agil(){return{x:W*.5,y:H*.645,r:36*u}},
 bitir(){this.son=1;P.on=false;const n=this.k.length,ic=this.k.filter(q=>q.ic).length,hepsi=ic===n;let e=ic>=n?3:ic>=n*.6?2:1,ek='';if(hepsi){S.koyun++;ek='Üstelik bir de kuzun oldu.'}else if(ic<n*.5&&S.koyun>3){S.koyun--;ek='Biri gece dağda kayboldu.'}S.erzak+=e;S.is.suru=(S.is.suru||0)+1;hint('');A.tone(392,1,.08);
  say(`${hepsi?'Hepsi ağılda!':`${n} koyundan ${ic} tanesi ağılda.`} ${e} erzaklık\npeynir ve yoğurt çıktı.${ek?`\n${ek}`:''}`);if(hepsi)saz([392,440,494,587],150);sonra(this,2400,()=>acts(['Obaya dön',isBitti,'go']))},
 draw(dt){g.drawImage(getLand(yilPal()),0,0,W,H);const a=this.agil();
  g.fillStyle='#6b4a3244';g.beginPath();g.ellipse(a.x,a.y+4*u,104*u,30*u,0,0,TAU);g.fill();cit(g,a.x-100*u,a.y-10*u,200*u,u);
  if(!this.son){this.t-=dt;if(P.on){const dx=P.x-this.x,dy=clamp(P.y,H*.66,H*.92)-this.y,d=hypot(dx,dy);if(d>6){const v=min(d,235*u*dt);this.x+=dx/d*v;this.y+=dy/d*v;if(abs(dx)>4)this.dir=dx>0?1:-1;this.mv=1}else this.mv=0}else this.mv=0;
   for(const q of this.k){if(q.ic){q.x=lerp(q.x,q.hx,dt*3);q.y=lerp(q.y,q.hy,dt*3);continue}
    let ax=sin(T*.7+q.f)*14*u,ay=cos(T*.9+q.f*2)*9*u;const dx=q.x-this.x,dy=(q.y-this.y)*1.25,d=hypot(dx,dy)||1;if(d<105*u){const k=(1-d/(105*u))*560*u;ax+=dx/d*k;ay+=dy/d*k*.85;q.panik=1}
    for(const r of this.k)if(r!==q&&!r.ic){const mx=q.x-r.x,my=q.y-r.y,m=hypot(mx,my)||1;if(m<34*u){ax+=mx/m*90*u;ay+=my/m*70*u}else if(m<120*u&&d<140*u){ax-=mx/m*20*u;ay-=my/m*20*u}}
    const gx=a.x-q.x,gy=a.y+18*u-q.y,m=hypot(gx,gy)||1;if(m<62*u){ax+=gx/m*170*u;ay+=gy/m*170*u}
    q.vx=lerp(q.vx,ax,dt*4);q.vy=lerp(q.vy,ay,dt*4);q.x=clamp(q.x+q.vx*dt,W*.05,W*.95);q.y=clamp(q.y+q.vy*dt,H*.655,H*.9);if(abs(q.vx)>8*u)q.dir=q.vx>0?1:-1;
    if(q.x<W*.07||q.x>W*.93)q.vy+=(q.y>H*.75?-60:0)*u*dt*6;
    if(m<a.r){q.ic=1;const i=this.k.filter(z=>z.ic).length;q.hx=a.x+((i%5)-2)*34*u;q.hy=a.y+(i>5?9:-2)*u;A.tone(330+i*36,.5,.08,'triangle');A.hit(420,.14,.3,'bandpass',5)}}
   $('cnt').textContent=`Ağılda: ${this.k.filter(q=>q.ic).length} / ${this.k.length} · Süre: ${Math.ceil(max(0,this.t))}`;
   if(this.t<=0||this.k.every(q=>q.ic))this.bitir()}
  const all=[...this.k.map(q=>({y:q.y,f(){golge(q.x,q.y,16*u);koyun(g,q.x,q.y,.86*u,q.dir,T+q.f)}})),{y:this.y,f:()=>{golge(this.x,this.y,22*u);er(g,this.x,this.y,1.1*u,{t:T,move:this.son?0:this.mv,dir:this.dir});cizgi(g,'#8a5a3c',3*u,this.x+14*u*this.dir,this.y,this.x+14*u*this.dir,this.y-84*u)}}].sort((p,q)=>p.y-q.y);
  const on=all.filter(q=>q.y<a.y+20*u);on.forEach(q=>q.f());cit(g,a.x-100*u,a.y+20*u,200*u,u,1);all.filter(q=>q.y>=a.y+20*u).forEach(q=>q.f());
  const k=clamp(1-this.t/32);g.fillStyle=`rgba(70,30,40,${k*.3})`;g.fillRect(0,0,W,H)},
 out(){$('cnt').textContent=''}},

/* Kilim: bir çeyreği boyarsın, tezgâh aynasını dokur */
dokuma:{in(){this.no=(this.no||0)+1;this.d=bosKilim();this.renk=2;this.say=0;this.son=0;this.l=-1;say('Tezgâh boş, desen senin.\nBir ilmek atınca karşısı da dokunur.');hint('Rengini seç, kilime dokun');A.mix(.05,.06);this.ui()},
 kare(){const w=min(W*.8,H*.42/(KR*.82)*KS);return{w,x:W/2-w/2,y:H*.24,a:w/KS,b:w/KS*.82}},
 ui(){const b=RENK.map((r,i)=>['',()=>{this.renk=i;A.tone(300+i*40,.3,.06,'triangle');this.ui()},'boya'+(this.renk===i?' on':'')]);acts(...b,['Sök',()=>{this.d=bosKilim();this.say=0;this.ui()},'',!this.say],['Tezgâhtan kes',()=>this.bitir(),'go',this.say<6]);
  [...$('acts').children].slice(0,5).forEach((e,i)=>{e.style.background=RENK[i];e.setAttribute('aria-label',['Kızıl','Lacivert','Sarı','Krem','Yeşil'][i])})},
 bitir(){this.son=1;S.kilim=this.d.slice();S.kilimN=(S.kilimN||0)+1;S.is.kilim=1;S.renk=new Set(this.d).size;acts();hint('');saz([392,440,494,440,587],170);say(S.renk>3?'Kadınlar başına toplandı.\n“Bunu pazarda kapışırlar.”':'Sade ve temiz bir kilim.\nPazarda alıcısı çıkar.');sonra(this,2600,()=>acts(['Obaya dön',isBitti,'go']))},
 draw(dt){const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#4a2c2a');q.addColorStop(1,'#26141a');g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffffff05':'#0000000d';g.fillRect(W*i/8,0,W/8,H)}
  const k=this.kare(),h=k.b*KR,p=26*u;cizgi(g,'#6b4430',13*u,k.x-p*.7,k.y-p*1.4,k.x-p*.7,k.y+h+p*1.5);cizgi(g,'#6b4430',13*u,k.x+k.w+p*.7,k.y-p*1.4,k.x+k.w+p*.7,k.y+h+p*1.5);
  for(let i=0;i<KS*3;i++)cizgi(g,'#efe0bd99',1.4,k.x+(i+.5)*k.a/3,k.y-p,k.x+(i+.5)*k.a/3,k.y+h+p);
  cizgi(g,'#96633f',15*u,k.x-p,k.y-p,k.x+k.w+p,k.y-p);cizgi(g,'#96633f',15*u,k.x-p,k.y+h+p,k.x+k.w+p,k.y+h+p);kilimCiz(g,k.x,k.y,k.w,this.d);
  if(P.on&&!this.son){const i=Math.floor((P.x-k.x)/k.a),r=Math.floor((P.y-k.y)/k.b);if(i>=0&&i<KS&&r>=0&&r<KR){const z=min(r,KR-1-r)*5+min(i,KS-1-i);if(this.d[z]!==this.renk){this.d[z]=this.renk;this.say++;hint('');A.hit(900,.06,.35,'bandpass',4);A.tone(260+z*9,.25,.05,'triangle');for(const [X,Y] of [[i,r],[KS-1-i,r],[i,KR-1-r],[KS-1-i,KR-1-r]])for(let n=0;n<3;n++)spark(k.x+(X+.5)*k.a,k.y+(Y+.5)*k.b,rnd(-40,40),rnd(-60,0),.4,RENK[this.renk],2,150);if(this.say===1||this.say===6)this.ui()}}}
  drawParts(dt)}},

/* Güreş: işaret ortadaki kuşağa gelince yüklen */
gures:{in(){this.no=(this.no||0)+1;this.p=0;this.t=0;this.itme=0;this.gor=0;this.son=0;this.tik=P.n;this.sars=0;this.bek=.8;this.gen=.15;say('Obanın pehlivanı seni bekliyor.\nBelinden kavra, zamanı kolla.');hint('İşaret sarı yere gelince dokun');acts();A.mix(.05,0)},
 bitir(k){this.son=k?1:-1;hint('');S.itibar=(S.itibar||0)+(k?2:1);S.is.gures=max(S.is.gures||0,k?2:1);A.hit(90,.5,.9,'lowpass');if(k)saz([392,494,587,784],130);say(k?'Sırtı yere geldi!\nOba bir ağızdan adını bağırdı.':'Sırtın yere geldi.\nPehlivan elini uzattı, kaldırdı seni.');sonra(this,2600,()=>acts(['Obaya dön',isBitti,'go']))},
 draw(dt){g.drawImage(getLand(yilPal()),0,0,W,H);cadir(g,W*.12,H*.655,.7*u);cadir(g,W*.9,H*.65,.62*u);
  for(let i=0;i<8;i++){const c=this.son>0||this.sars>0;er(g,W*(.04+i*.132),H*(.695+(i%2)*.012),.8*u,{t:T+i,dir:i<4?1:-1,kaftan:['#8c3a2a','#4a5a86','#7a6a35','#5a7a4a'][i%4],ic:'#e8d3a0',kadin:i%3===1,el:c?[W*(.04+i*.132)+6*u,H*.695-(72+abs(sin(T*8+i))*10)*u]:null})}
  const y=H*.84;yuvar(g,'#7a5c3a66',W*.5,y,150*u,26*u);
  this.itme2=lerp(this.itme2||0,this.itme,1-Math.exp(-dt*8));this.sars=max(0,this.sars-dt*2.5);const mx=W*.5+this.itme2*26*u+sin(T*22)*this.sars*5*u;
  if(!this.son){this.t+=dt;this.bek=max(0,this.bek-dt);const hiz=1.5+abs(this.itme)*.35+this.t*.02;this.p=sin(this.t*hiz*1.6);
   if(P.n!==this.tik){this.tik=P.n;if(!this.bek){this.bek=.55;const ok=abs(this.p)<this.gen+.05;this.itme+=ok?1:-1;this.sars=1;A.hit(ok?160:240,.22,.8,'lowpass');if(ok)A.tone(440+this.itme*50,.5,.08,'triangle');say(ok?['Dengesi bozuldu!','Bir hamle daha!','Yüklen!'][clamp(this.itme,0,2)]:['Kaçırdın, o yüklendi.','Dayan!'][this.itme<-1?1:0]);if(this.itme>=3)this.bitir(true);else if(this.itme<=-3)this.bitir(false);for(let i=0;i<8;i++)spark(mx+rnd(-40,40)*u,y,rnd(-60,60)*u,rnd(-60,-10)*u,.5,'#d8c48c88',rnd(3,6),30)}}
   const bw=W*.72,bx=W/2-bw/2,by=H*.44;g.lineCap='round';cizgi(g,'#170b1099',20*u,bx,by,bx+bw,by);cizgi(g,'#ffcf5a',14*u,W/2-this.gen*bw/2,by,W/2+this.gen*bw/2,by);yuvar(g,'#fff6e6',W/2+this.p*bw/2,by,11*u,15*u);
   for(let i=0;i<3;i++){yuvar(g,this.itme>i?'#ffcf5a':'#170b1066',W/2+(26+i*22)*u,by+32*u,6*u);yuvar(g,this.itme<-i?'#d1401e':'#170b1066',W/2-(26+i*22)*u,by+32*u,6*u)}}
  const s=1.7*u,dus=k=>this.son===k;for(const [d,kim] of [[1,SEN],[-1,{kaftan:'#8c3a2a',ic:'#e8d3a0',kusak:'#2f6468',bork:'#d9b26a'}]]){const yen=dus(-d);g.save();g.translate(yen?W/2-d*6*u:this.son?W/2-d*78*u:mx-d*58*u,y);if(yen){this.yk=min(1,(this.yk||0)+dt*2.4);g.rotate(-d*1.45*this.yk);g.translate(0,-8*u*this.yk)}else g.rotate(this.son?0:d*(.2+this.sars*.06));er(g,0,0,s,{...kim,dir:d,t:T,el:yen?null:this.son?[d*20*u,-150*u]:[d*70*u,-100*u],el2:yen||this.son?null:[d*66*u,-70*u]});g.restore()}
  drawParts(dt)},
 out(){this.yk=this.itme2=0}},

/* Kış gecesi: meşaleyle kurtları uzak tut */
kurtlar:{in(){this.no=(this.no||0)+1;KAYIT.yaz('kurtlar');this.t=0;this.k=[];this.sonra=1.6;this.x=W*.5;this.y=H*.8;this.son=0;this.giden=0;this.bas=S.koyun;say(S.komsu?'Kurtlar indi. Komşu obadan\nyardıma koştular.':'Gece kurtlar indi.\nMeşaleni al, sürüyü koru.');hint('Meşaleyi parmağınla kurtlara götür');acts();A.mix(.2,.12)},
 sure:36,
 bitir(){this.son=1;P.on=false;hint('');S.kurt=this.giden;A.tone(294,2,.08);say(this.giden?`Gün ağardı. ${this.giden} koyun eksik.\nGerisi seninle birlikte sağ çıktı.`:'Gün ağardı. Tek koyun eksik değil.\nOba bu geceyi yıllarca anlatır.');if(!this.giden){S.itibar=(S.itibar||0)+1;saz([294,392,440,587],200)}sonra(this,3000,()=>acts(['Ateşin başına dön',()=>go('aksam'),'go']))},
 draw(dt){g.drawImage(getLand('kisgece'),0,0,W,H);const cx=W*.5,cy=H*.69;this.gun=lerp(this.gun||0,this.son,dt*.8);
  if(P.on&&!this.son){this.x=lerp(this.x,P.x,1-Math.exp(-dt*11));this.y=lerp(this.y,clamp(P.y,H*.45,H*.9),1-Math.exp(-dt*11))}
  const isik=[[this.x,this.y,118*u]];if(S.komsu){const a=T*.75;isik.push([cx+cos(a)*W*.36,cy+sin(a)*H*.12,84*u])}
  if(!this.son){this.t+=dt;this.sonra-=dt;$('cnt').textContent=`Koyun ${S.koyun} · Sabaha: ${Math.ceil(max(0,this.sure-this.t))}`;
   if(this.sonra<0&&this.t<this.sure-4){this.sonra=lerp(3.1,1.35,this.t/this.sure)*(S.komsu?1.05:1.15);const a=random()*TAU;const yan=random();this.k.push(yan<.4?{x:-30*u,y:rnd(H*.55,H*.85)}:yan<.8?{x:W+30*u,y:rnd(H*.55,H*.85)}:{x:rnd(W*.1,W*.9),y:H*.96});if(random()<.35){A.tone(392,1.6,.05);setTimeout(()=>A.tone(523,1.9,.05),260)}}
   for(const q of this.k){const dx=cx-q.x,dy=cy-q.y,d=hypot(dx,dy)||1;let l=isik.find(l=>hypot(q.x-l[0],q.y-l[1])<l[2]*.66);if(l&&!q.kac){q.kac=1;q.kx=q.x-l[0];q.ky=q.y-l[1];A.hit(300,.18,.4,'bandpass',3)}
    if(q.kac){const m=hypot(q.kx,q.ky)||1;q.x+=q.kx/m*260*u*dt+(q.x<cx?-60:60)*u*dt;q.y+=q.ky/m*120*u*dt;q.dir=q.kx>0?1:-1}else{const v=(46+this.t*.75)*u*dt;q.x+=dx/d*v;q.y+=dy/d*v;q.dir=dx>0?1:-1;if(hypot(dx/108,dy/56)<u){q.kac=1;q.kx=-dx;q.ky=-dy+20;if(S.koyun<2||this.giden>3)continue;q.al=1;S.koyun--;this.giden++;A.hit(500,.3,.6,'bandpass',2);say('Kurt bir koyun kaptı!')}}}
   this.k=this.k.filter(q=>q.x>-80*u&&q.x<W+80*u&&q.y>H*.35&&q.y<H*1.1);if(this.t>=this.sure)this.bitir()}
  cit(g,cx-86*u,cy-26*u,172*u,u);for(let i=0;i<min(S.koyun,10);i++)koyun(g,cx+((i%5)-2)*30*u,cy-8*u+(i>4?17:0)*u,.76*u,i%2?1:-1,T*2+i);cit(g,cx-86*u,cy+26*u,172*u,u);
  if(!this.son)for(const q of this.k){kurt(g,q.x,q.y,.95*u,{t:T,dir:q.dir,kac:q.kac});if(q.al)koyun(g,q.x+46*u*q.dir,q.y-14*u,.5*u,q.dir,T)}
  if(S.komsu){const l=isik[1];er(g,l[0]-10*u,l[1]+56*u,1.02*u,{kaftan:'#7a6a35',ic:'#e8d3a0',t:T,move:this.son?0:1,dir:cos(T*.75+PI/2)>0?1:-1,el:[l[0],l[1]+12*u]})}
  er(g,this.x-16*u,this.y+62*u,1.12*u,{t:T,move:P.on&&!this.son?.7:0,el:[this.x,this.y+16*u]});
  const kr=.8*(1-this.gun);if(kr>.02)dark(kr,[[cx,cy,96*u,.3],...isik.map(l=>[l[0],l[1],l[2]*1.45*flick()])]);for(const l of isik)mesale(g,l[0],l[1],u);
  if(!this.son)for(const q of this.k)if(!q.kac){const X=q.x+44*u*q.dir,Y=q.y-39*u;yuvar(g,'#ffe07a',X,Y,2.4*u);yuvar(g,'#ffe07a',X+5*u*q.dir,Y+.5*u,2.1*u)}
  if(this.gun>.02){g.fillStyle=`rgba(255,190,130,${this.gun*.22})`;g.fillRect(0,0,W,H)}drawSnow(dt,80)},
 out(){$('cnt').textContent='';this.gun=0}},

/* Akşam: kapına gelenler */
aksam:{in(){this.no=(this.no||0)+1;KAYIT.yaz('aksam');const o=this.o=AKSAM[S.mev]||AKSAM[0];this.sec=null;this.g=0;durum();say(o.giris);hint('');acts();A.mix(S.mev===3?.18:.05,.4);
  sonra(this,2800,()=>this.sec==null&&acts([`${o.evet} (${o.erzak} erzak)`,()=>this.karar(true),'go',S.erzak<o.erzak],[o.hayir,()=>this.karar(false)]))},
 karar(b){const o=this.o;this.sec=b;S[o.k]=b;if(b){S.erzak-=o.erzak;S.itibar=(S.itibar||0)+1;if(o.k==='germ')S.gumus+=3;A.tone(392,1.6,.07);A.tone(494,2,.06)}durum();acts();say(b?o.e:o.h);sonra(this,3600,()=>acts(['Uyu',()=>go('gecis_'),'go']))},
 draw(dt){this.g=min(1,this.g+dt*.5);const kis=S.mev===3;g.drawImage(getLand(kis?'kisgece':'ay'),0,0,W,H);cadir(g,W*.17,H*.69,1.15*u,{isik:.8,damgali:1});cadir(g,W*.88,H*.65,.7*u,{isik:.5});
  const fx=W*.5,fy=H*.79;hearth(g,fx,fy,.8*u,true);flame(g,fx,fy,.8*u,T);er(g,W*.24,H*.815,1.35*u,{pose:'otur',t:T});
  const v=this.sec===false?1-(this.c=min(1,(this.c||0)+dt*.5)):(this.c=0,this.g),X=lerp(W*1.15,W*.76,v);this.o.kisi.forEach((k,i)=>{const s=(k.s||1)*1.35*u,otur=this.sec===true;er(g,X+i*44*u,H*.815+(i?6*u:0),s,{...k,t:T+i,dir:this.sec===false?1:-1,pose:otur?'otur':'dur',move:v<1&&v>0&&!otur?1:0})});
  if(kis)drawSnow(dt,80);dark(kis?.5:.55,[[fx,fy-24*u,H*.42*flick()],[W*.17,H*.66,110*u,.5]],'#ff9a4a')},
 out(){$('cnt').textContent=''}}
});
