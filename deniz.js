/* İz: Akdeniz, MÖ 1320. Bir ticaret gemisinin son yolculuğu ve 3.300 yıl sonrası.
   sogut.js ve sogut-yil.js'den sonra yüklenir, onların çizim yardımcılarını kullanır. */

const yeniDeniz=()=>({damga:[],yuk:[],altin:3,tekne:4,su:0,yer:0,hak:2,is:{},hile:null,itibar:0,yap:[],sunger:0,mor:0,savasci:null,cocuk:null,kilavuz:0,atti:null,yazi:[],kurtulan:0,bas:0,dalisDip:0,asik:0});
const KAYITD=Object.assign({},KAYIT,{ad:'iz-deniz'});
const LIMAN=[{ad:'Alaşiya',hal:'Bakır adası'},{ad:'Lukka kıyısı',hal:'Dağların denize indiği yer'}];

/* ---------- Mallar ---------- */
const MAL={
 bakir:{ad:'Bakır',w:3,en:3,deger:5,s:'Bakır külçe. Çok ağır,\nama her limanda alıcısı var.'},
 kalay:{ad:'Kalay',w:2,en:2,deger:4,s:'Kalay, dünyanın öbür ucundan gelir.\nBakırla eriyince tunç olur.'},
 cam:{ad:'Cam',w:2,en:2,deger:4,s:'Kobalt mavisi cam. Saraylar\nbunu taş diye değil, gök diye alır.'},
 recine:{ad:'Reçine',w:2,en:3,deger:3,s:'Küp küp sakız reçinesi.\nTapınaklarda tütsü olur.'},
 fildisi:{ad:'Fildişi',w:1,en:1,deger:6,s:'Fildişi. Hafif, küçük\nve bir servet eder.'},
 su:{ad:'Su',w:2,en:3,deger:0,s:'İçme suyu. Kimse satın almaz,\nama denizde altından değerlidir.'}
};
const yukSay=k=>S.yuk.filter(q=>q&&q===k).length;
function mal(c,k,x,y,s,o={}){ // merkez x,y
 const e=o.eski?1:0;c.save();c.translate(x,y);if(o.a)c.rotate(o.a);c.scale(s,s);c.lineCap=c.lineJoin='round';
 if(k==='bakir'||k==='kalay'){const [a,b,d]=k==='bakir'?(e?['#4f7f70','#7fb39d','#33564f']:['#b05a32','#e08a55','#7a3820']):(e?['#77787a','#9a9b98','#55575c']:['#8f98a2','#cdd4da','#626a75']);
  const yol=()=>{c.beginPath();c.moveTo(-22,-15);c.quadraticCurveTo(0,-7,22,-15);c.quadraticCurveTo(28,-16,26,-10);c.quadraticCurveTo(18,0,26,10);c.quadraticCurveTo(28,16,22,15);c.quadraticCurveTo(0,7,-22,15);c.quadraticCurveTo(-28,16,-26,10);c.quadraticCurveTo(-18,0,-26,-10);c.quadraticCurveTo(-28,-16,-22,-15);c.closePath()};
  c.save();c.translate(1.5,4);c.fillStyle=d;yol();c.fill();c.restore();c.fillStyle=a;yol();c.fill();c.save();yol();c.clip();c.fillStyle=b;c.beginPath();c.ellipse(-5,-8,22,7,-.05,0,TAU);c.fill();c.globalAlpha=.5;for(let i=0;i<9;i++)yuvar(c,d,-20+zar(i+3)*40,-9+zar(i+.4)*18,1+zar(i+.7)*2.4);c.restore()}
 else if(k==='cam'){yuvar(c,'#0d2a66',1,4,20,14);yuvar(c,e?'#23509a':'#1d4fb8',0,0,20,14);yuvar(c,e?'#4b7cc0':'#4f8cf0',-3,-3,13,7);yuvar(c,'#cfe4ff',-8,-5,4,1.8,-.3)}
 else if(k==='recine'||k==='su'){const a=k==='su'?(e?'#8a7a63':'#c99a63'):(e?'#8d6650':'#b9683f'),b=k==='su'?(e?'#a8987c':'#e7c08a'):(e?'#ab8268':'#db8d5d');
  c.fillStyle=a;c.beginPath();c.moveTo(-7,-24);c.lineTo(7,-24);c.lineTo(6,-18);c.quadraticCurveTo(21,-15,18,-6);c.quadraticCurveTo(13,16,3,24);c.quadraticCurveTo(0,26,-3,24);c.quadraticCurveTo(-13,16,-18,-6);c.quadraticCurveTo(-21,-15,-6,-18);c.closePath();c.fill();
  c.fillStyle=b;c.beginPath();c.moveTo(-6,-17);c.quadraticCurveTo(-18,-14,-15,-6);c.quadraticCurveTo(-11,10,-5,17);c.quadraticCurveTo(-9,-4,-3,-17);c.fill();
  c.strokeStyle=a;c.lineWidth=4;for(const q of [-1,1]){c.beginPath();c.arc(q*16,-8,6,q>0?-1.6:PI-1.5,q>0?1.5:PI+1.6);c.stroke()}
  if(!e){if(k==='su'){yuvar(c,'#f0e5c8',0,-25,9,4);cizgi(c,'#8a5a3c',2,-8,-22,8,-22)}else yuvar(c,'#6b3524',0,-24,7,2.6)}else yuvar(c,'#2c2320',0,-24,6,2.4)}
 else if(k==='fildisi'){c.strokeStyle=e?'#b8a888':'#d8c49a';c.lineWidth=11;c.beginPath();c.moveTo(-22,8);c.quadraticCurveTo(2,14,16,-6);c.stroke();c.strokeStyle=e?'#d8cbae':'#fbf0d6';c.lineWidth=6;c.beginPath();c.moveTo(-23,6);c.quadraticCurveTo(2,11,17,-9);c.stroke();c.fillStyle=e?'#d8cbae':'#fbf0d6';c.beginPath();c.moveTo(11,-9);c.lineTo(26,-20);c.lineTo(20,-2);c.fill()}
 else if(k==='capa'){c.fillStyle='#77756a';c.beginPath();c.moveTo(-9,-26);c.quadraticCurveTo(0,-31,9,-26);c.lineTo(23,18);c.quadraticCurveTo(0,27,-23,18);c.closePath();c.fill();c.fillStyle='#98968a';c.beginPath();c.moveTo(-8,-25);c.quadraticCurveTo(0,-29,4,-27);c.lineTo(0,18);c.quadraticCurveTo(-12,20,-20,16);c.closePath();c.fill();yuvar(c,'#26292b',0,-15,5)}
 else if(k==='kilic'){c.rotate(-.5);c.fillStyle=e?'#6f9a86':'#c9a05a';c.beginPath();c.moveTo(-14,-4);c.lineTo(30,-3);c.lineTo(40,0);c.lineTo(30,3);c.lineTo(-14,4);c.fill();cizgi(c,e?'#a5c8b4':'#f1d394',1.2,-12,0,36,0);cizgi(c,e?'#4f7464':'#8a5a2c',5,-15,-8,-15,8);cizgi(c,e?'#d8cbae':'#fbf0d6',6,-18,0,-29,0);yuvar(c,e?'#d8cbae':'#fbf0d6',-32,0,5)}
 else if(k==='bilezik'){c.strokeStyle='#efe2c8';c.lineWidth=6;c.beginPath();c.ellipse(0,0,15,12,.2,0,TAU);c.stroke();c.strokeStyle='#b9a582';c.lineWidth=1.4;for(let i=0;i<12;i++){const a=i/12*TAU;c.beginPath();c.moveTo(cos(a)*12.5,sin(a)*9.5);c.lineTo(cos(a)*17.5,sin(a)*14.5);c.stroke()}}
 else if(k==='tablet')tabletCiz(c,0,0,44,0);
 c.restore()}
// Kemik aşık: n = 1,3,4,6
function asikCiz(c,x,y,s,n,a=0,sec=0){c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);yuvar(c,'#0004',2,5,19,12);if(sec){c.strokeStyle='#ffcf5a';c.lineWidth=4;c.beginPath();c.ellipse(0,0,27,21,0,0,TAU);c.stroke()}
 c.fillStyle='#d9c49a';c.beginPath();c.moveTo(-18,-10);c.quadraticCurveTo(-10,-14,-4,-9);c.quadraticCurveTo(4,-7,8,-11);c.quadraticCurveTo(19,-13,18,-2);c.quadraticCurveTo(15,3,18,9);c.quadraticCurveTo(12,15,4,10);c.quadraticCurveTo(-4,7,-9,11);c.quadraticCurveTo(-20,13,-19,3);c.quadraticCurveTo(-15,-3,-18,-10);c.fill();c.fillStyle='#f8ebcb';c.beginPath();c.ellipse(-2,-2,13,6.5,.1,0,TAU);c.fill();
 c.fillStyle='#5a2f20';for(const [m,o] of {1:[[0,0]],3:[[-7,-2],[0,1],[7,-2]],4:[[-6,-4],[6,-4],[-6,4],[6,4]],6:[[-8,-4],[0,-4],[8,-4],[-8,4],[0,4],[8,4]]}[n]||[]){c.beginPath();c.arc(m,o,2.2,0,TAU);c.fill()}c.restore()}

/* ---------- Balmumu tablet ---------- */
function yaziCiz(c,x,y,k,col,w=.028){c.save();c.strokeStyle=col;c.lineWidth=k*w;c.lineCap=c.lineJoin='round';for(const s of S.yazi){c.beginPath();s.forEach(([m,n],i)=>c[i?'lineTo':'moveTo'](x+m*k,y+n*k));if(s.length<2)c.lineTo(x+s[0][0]*k+.1,y+s[0][1]*k);c.stroke()}c.restore()}
function tabletCiz(c,x,y,k,mum=1,parla=0){ // k: tek kanadın genişliği
 const h=k*1.3;for(const q of [0,1]){const X=x+(q?k*.04:-k*1.04),Y=y-h/2;c.fillStyle=mum?'#6b3f26':'#4a3527';c.beginPath();c.moveTo(X,Y+2);c.lineTo(X+k,Y);c.lineTo(X+k,Y+h);c.lineTo(X,Y+h-1);c.fill();c.fillStyle=mum?'#d9a441':'#6a4e39';c.fillRect(X+k*.08,Y+h*.06,k*.84,h*.88);if(!mum){c.strokeStyle='#4a3527';c.lineWidth=max(.5,k*.008);for(let i=0;i<9;i++){c.beginPath();c.moveTo(X+k*.1,Y+h*(.1+i*.1));c.lineTo(X+k*.9,Y+h*(.11+i*.1));c.moveTo(X+k*(.12+i*.09),Y+h*.08);c.lineTo(X+k*(.16+i*.09),Y+h*.9);c.stroke()}}}
 for(const q of [-.3,0,.3])cizgi(c,'#f2e4c4',k*.07,x,y+h*q-k*.08,x,y+h*q+k*.08);
 if(parla){c.save();c.globalAlpha*=parla;c.shadowColor='#ffcf5a';c.shadowBlur=14;yaziCiz(c,x-k*1.04,y-h/2,k*2.08,'#ffe7a0',.016);c.restore()}}

/* ---------- İnsanlar ---------- */
const KAPTAN={tunik:'#a8402c',kenar:'#f0cf86',sac:'#22141a',sakal:1,bant:'#f0cf86'};
const TAYFA=[{tunik:'#d9c8a0',kenar:'#8a4a34',sac:'#2a1a1a',bant:'#b8412a'},{tunik:'#4d7486',kenar:'#e6d7ae',sac:'#1f1418',sakal:1},{tunik:'#8c7a3c',kenar:'#efe0bd',sac:'#33201c',bant:'#efe0bd'},{tunik:'#7a4a5c',kenar:'#e8c88a',sac:'#d9d2c4',sakal:1}];
const SAVASCI={tunik:'#e6dcc4',kenar:'#5a2f6a',sac:'#5a3420',migfer:1,skin:'#c08a62'},COCUK={tunik:'#c98a3c',kenar:'#6b3524',sac:'#20131a',cocuk:1};
function insan(c,x,y,s,o={}){ // y = zemin, el = dünya koordinatı
 const {t=0,dir=1,move=0,pose='dur',tunik='#a8402c',kenar='#f0cf86',sac='#22141a',skin='#a9693f',sakal=0,bant,migfer=0,kadin=0,cocuk=0,el,el2,alpha=1}=o;if(cocuk)s*=.66;
 c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(s*dir,s);c.lineCap=c.lineJoin='round';const koyu=karis(skin,'#2a1018',.3),b=sin(t*1.8)*.7;
 const yerel=e=>[(e[0]-x)/(s*dir),(e[1]-y)/s],kol=(e,col)=>{const [ex,ey]=yerel(e),sy=pose==='otur'?-37:-61,mx=(3+ex)/2-2,my=(sy+ey)/2+7;cizgi(c,col,6.6,3,sy,mx,my,ex,ey);yuvar(c,col,ex,ey,4);cizgi(c,'#e0ac48',2.4,lerp(3,mx,.55)-2.6,lerp(sy,my,.55)+1,lerp(3,mx,.55)+2.6,lerp(sy,my,.55)-1)};
 const bas=hy=>{const r=cocuk?11:9.5;
  if(kadin){c.fillStyle=sac;c.beginPath();c.moveTo(-10,hy-4);c.quadraticCurveTo(-17,hy+16,-12,hy+28);c.lineTo(0,hy+22);c.lineTo(4,hy);c.fill()}
  yuvar(c,skin,3,hy,r);c.fillStyle=skin;c.beginPath();c.moveTo(11,hy-2);c.lineTo(15.5,hy+3);c.lineTo(10,hy+4);c.fill();
  if(sakal){c.fillStyle=sac;c.beginPath();c.moveTo(-4,hy);c.quadraticCurveTo(-2,hy+13,7,hy+18);c.quadraticCurveTo(14,hy+12,12,hy+5);c.quadraticCurveTo(5,hy+6,-1,hy-2);c.fill()}
  c.fillStyle=sac;c.beginPath();c.arc(1,hy-2.5,r+1,PI*.72,PI*1.93);c.quadraticCurveTo(3,hy-3,0,hy+6);c.quadraticCurveTo(-6,hy+14,-11,hy+10);c.fill();
  if(migfer){c.fillStyle='#efe4cc';c.beginPath();c.moveTo(-9,hy-1);c.quadraticCurveTo(-10,hy-20,3,hy-23);c.quadraticCurveTo(13,hy-18,13,hy-3);c.closePath();c.fill();c.strokeStyle='#a8906a';c.lineWidth=1.3;for(const q of [-6,-12,-17]){c.beginPath();c.moveTo(-9,hy+q+2);c.quadraticCurveTo(3,hy+q-2,12,hy+q+2);c.stroke()}cizgi(c,'#b8412a',4,2,hy-23,-2,hy-32,-13,hy-31,-18,hy-22)}
  else if(bant)cizgi(c,bant,3,-9,hy-3,11,hy-6);
  yuvar(c,'#1c1014',8.4,hy-.5,1.2)};
 if(pose==='otur'){cizgi(c,koyu,8,-3,-7,16,-15,25,-2);if(el2)kol(el2,koyu);c.fillStyle=tunik;c.beginPath();c.moveTo(-15,0);c.quadraticCurveTo(-15,-34,-7,-43+b);c.lineTo(8,-43+b);c.quadraticCurveTo(13,-24,21,-14);c.lineTo(17,-4);c.quadraticCurveTo(2,-3,-15,0);c.fill();cizgi(c,kenar,3,-14,-3,2,-6,17,-7);cizgi(c,skin,8,-4,-3,18,-6,30,-1);if(el)kol(el,skin);else{cizgi(c,skin,6.6,3,-37+b,8,-22,20,-17)}bas(-54+b);c.restore();return}
 if(pose==='yuz'){const k=sin(t*6)*8;cizgi(c,skin,6.4,3,-30,20,-44-k,30,-30-k);cizgi(c,skin,6.4,-3,-30,-20,-42+k,-27,-28+k);c.fillStyle=tunik;c.beginPath();c.moveTo(-10,-14);c.quadraticCurveTo(-10,-32,0,-33);c.quadraticCurveTo(11,-32,11,-14);c.fill();bas(-43);c.restore();return}
 const w=move?sin(t*10)*12:0;for(const q of [-1,1]){const k=w*q;cizgi(c,q<0?koyu:skin,7.4,q*4,-32,q*4+k*.6,-16,q*4+k,-3);cizgi(c,'#6b3f26',4,q*4+k-3,-1,q*4+k+7,-1)}
 if(el2)kol(el2,koyu);const et=kadin?-8:-26;
 c.fillStyle=tunik;c.beginPath();c.moveTo(-10,-66+b);c.quadraticCurveTo(-13,-50,-15,et);c.quadraticCurveTo(0,et+5,15,et);c.quadraticCurveTo(12,-50,10,-66+b);c.quadraticCurveTo(0,-71+b,-10,-66+b);c.fill();
 c.fillStyle='#ffffff1f';c.beginPath();c.moveTo(3,-68+b);c.lineTo(10,-66+b);c.quadraticCurveTo(12,-50,15,et);c.lineTo(8,et+2);c.quadraticCurveTo(8,-50,3,-68+b);c.fill();
 cizgi(c,kenar,3.4,-14.6,et-1,0,et+3,14.6,et-1);cizgi(c,kenar,2.4,-9,-66+b,9,-44);cizgi(c,'#4a2620',4,-12,-44,12,-44);
 bas(-77+b);if(el)kol(el,skin);else cizgi(c,skin,6.6,3,-61+b,5+w*.5,-47,9+w*.8,-36);c.restore()}

/* ---------- Gemi (yandan), sıfır noktası su çizgisi ---------- */
function gemi(c,x,y,s,o={}){
 const {yelken=1,t=0,a=0,alpha=1,kisi=[],dir=1,renk=['#e9d3a0','#b8412a'],kirik=0,dip=0}=o;
 c.save();c.globalAlpha*=alpha;c.translate(x,y);c.rotate(a);c.scale(s*dir,s);c.lineCap=c.lineJoin='round';
 // direk ve yelken
 if(!kirik){cizgi(c,'#5b3826',6,4,-18,4,-178);cizgi(c,'#c9ac7c',1.3,4,-176,-104,-46);cizgi(c,'#c9ac7c',1.3,4,-176,112,-48);cizgi(c,'#c9ac7c',1.3,4,-140,-60,-34);
  const yk=-160,ya=lerp(-150,-62,yelken),f=22*yelken*(1+(calm?0:sin(t*2.1)*.08));
  c.save();c.beginPath();c.moveTo(-62,yk);c.lineTo(70,yk);c.quadraticCurveTo(76+f,(yk+ya)/2,66,ya);c.quadraticCurveTo(4+f*.6,ya+9*yelken,-58,ya);c.quadraticCurveTo(-58+f,(yk+ya)/2,-62,yk);c.closePath();c.fillStyle=renk[0];c.fill();c.clip();
  c.fillStyle=renk[1];for(const q of [-46,-4,38]){c.beginPath();c.moveTo(q,yk);c.lineTo(q+20,yk);c.quadraticCurveTo(q+20+f,(yk+ya)/2,q+20,ya+12);c.lineTo(q,ya+12);c.quadraticCurveTo(q+f,(yk+ya)/2,q,yk);c.fill()}
  const gr=c.createLinearGradient(-60,0,90,0);gr.addColorStop(0,'#2a10183c');gr.addColorStop(.55,'#ffffff1c');gr.addColorStop(1,'#2a101830');c.fillStyle=gr;c.fillRect(-90,yk-4,200,120);c.restore();
  cizgi(c,'#6b4430',4.4,-68,yk,76,yk);cizgi(c,'#6b4430',3.6,-64,ya,72,ya)}
 else cizgi(c,'#5b3826',6,4,-18,2,-62,10,-70);
 // güvertedekiler
 for(const k of kisi)insan(c,k.x,-24,.62,{t:t+k.x,...k});
 // tekne
 const govde=()=>{c.beginPath();c.moveTo(-118,-66);c.quadraticCurveTo(-112,-34,-84,-30);c.lineTo(82,-30);c.quadraticCurveTo(110,-36,122,-74);c.quadraticCurveTo(131,-76,130,-68);c.quadraticCurveTo(122,-10,84,14);c.quadraticCurveTo(0,30,-80,14);c.quadraticCurveTo(-120,-8,-127,-60);c.quadraticCurveTo(-127,-68,-118,-66);c.closePath()};
 const g1=c.createLinearGradient(0,-60,0,22);g1.addColorStop(0,'#a8683c');g1.addColorStop(.55,'#7b4529');g1.addColorStop(1,'#42241c');c.fillStyle=g1;govde();c.fill();c.save();govde();c.clip();
 c.strokeStyle='#3a1f1866';c.lineWidth=1.5;for(const q of [-16,-5,6]){c.beginPath();c.moveTo(-130,q-38);c.quadraticCurveTo(-86,q,0,q+6);c.quadraticCurveTo(86,q,134,q-44);c.stroke()}
 c.strokeStyle='#d99a5c88';c.lineWidth=2;c.beginPath();c.moveTo(-122,-50);c.quadraticCurveTo(-100,-24,0,-23);c.quadraticCurveTo(100,-24,126,-56);c.stroke();c.restore();
 // örme küpeşte
 c.fillStyle='#b89560';c.beginPath();c.moveTo(-80,-30);c.lineTo(-78,-44);c.lineTo(76,-44);c.lineTo(80,-30);c.fill();c.strokeStyle='#7a5a34';c.lineWidth=1.2;c.beginPath();for(let i=-7;i<8;i++){c.moveTo(i*11-5,-31);c.lineTo(i*11+5,-43);c.moveTo(i*11+5,-31);c.lineTo(i*11-5,-43)}c.stroke();
 yuvar(c,'#f6e7cf',104,-42,6,5);yuvar(c,'#22141a',105.5,-42,2.8);
 cizgi(c,'#6b4430',4,-98,-52,-116,20);c.fillStyle='#6b4430';c.beginPath();c.moveTo(-112,2);c.lineTo(-104,6);c.lineTo(-114,32);c.lineTo(-126,28);c.fill();
 c.restore()}
const guverte=(ek=1)=>[{x:-88,...KAPTAN},{x:-46,...TAYFA[0]},{x:-22,...TAYFA[1],dir:-1},{x:30,...TAYFA[2]},{x:58,...TAYFA[3],dir:-1},...(ek&&S.savasci?[{x:80,...SAVASCI}]:[]),...(ek&&S.cocuk?[{x:-66,...COCUK}]:[])];

/* ---------- Deniz ve gökyüzü ---------- */
const GOK={
 safak:{g:['#3f6f94','#f4b98a','#ffe3b0'],d:['#e0a184','#5b8ea3','#245a78','#123a56'],gunes:['#fff2cc',.7,.93],kiyi:'#8f8296'},
 gun:{g:['#2f86b8','#a9d8dc','#eaf2dc'],d:['#7cc3c6','#3b9fb4','#1c7299','#0f4a70'],kiyi:'#8fb0b4'},
 aksam:{g:['#3a3f6e','#d9756a','#ffc27a'],d:['#e0906c','#8a5a7a','#3d3f6c','#1f2348'],gunes:['#ffe0a0',.32,.95],kiyi:'#6b4a6e'},
 gece:{g:['#0b1230','#1d2c58','#3a4a7c'],d:['#38497a','#1f3160','#142148','#0b1430'],yildiz:1,kiyi:'#1a2548'},
 kotu:{g:['#0c1018','#1e2a38','#3a4a55'],d:['#33454f','#223440','#16252f','#0c161e'],kiyi:'#141d28'}};
// Ufuk çizgisine kadar gökyüzü, güneş ve uzak kıyı; bir kez çizilir
function gokArka(ad,uf,kiyi=1){const an=`dz_${ad}_${uf}_${kiyi}`;if(land[an])return land[an];const p=GOK[ad],t=mk(W*D,H*D),c=t.getContext('2d'),y=H*uf,r=seeded(17);c.scale(D,D);
 let q=c.createLinearGradient(0,0,0,y);p.g.forEach((k,i)=>q.addColorStop(i/(p.g.length-1),k));c.fillStyle=q;c.fillRect(0,0,W,H);
 if(p.yildiz)for(let i=0;i<190;i++){c.globalAlpha=.25+r()*.75;yuvar(c,'#fff3dd',r()*W,r()*y,.4+r()*1.2)}c.globalAlpha=1;
 if(p.gunes){const [k,a,b]=p.gunes,X=W*a,Y=y*b-14*u;q=c.createRadialGradient(X,Y,0,X,Y,H*.34);q.addColorStop(0,k+'ee');q.addColorStop(.14,k+'77');q.addColorStop(1,k+'00');c.fillStyle=q;c.fillRect(0,0,W,H);yuvar(c,k,X,Y,20*u)}
 for(let i=0;i<9;i++){const X=r()*W,Y=y*(.42+r()*.48),w=(40+r()*90)*u;c.globalAlpha=ad==='kotu'?.5:.16;c.fillStyle=ad==='kotu'?'#0b0f16':'#fff6e6';c.beginPath();c.ellipse(X,Y,w,(3+r()*5)*u*(ad==='kotu'?4:1),0,0,TAU);c.ellipse(X+w*.4,Y-4*u,w*.5,4*u*(ad==='kotu'?4:1),0,0,TAU);c.fill()}c.globalAlpha=1;
 if(kiyi){c.save();c.beginPath();c.rect(0,0,W,y+2);c.clip();for(const [amp,sd,al] of [[.085,61,.5],[.045,83,.85]]){c.globalAlpha=al;ridge(c,y+H*amp*.25,H*amp*kiyi,sd,p.kiyi)}c.restore()}
 return land[an]=t}
function dalgaKat(y,amp,len,hiz,col,no){const k=calm?.25:1;g.fillStyle=col;g.beginPath();g.moveTo(-10,H+10);const st=max(9,W/42);for(let x=-10;x<=W+st;x+=st)g.lineTo(x,y+(sin(x/len+T*hiz*k+no*2.1)+sin(x/len*2.3-T*hiz*.7*k+no)*.4)*amp);g.lineTo(W+20,H+10);g.fill()}
// önde: gemiden önce çizilecek katman sayısı
function deniz(ad,uf,kac0,kac1,sert=1){const p=GOK[ad].d,N=8;if(!kac0){const q=g.createLinearGradient(0,H*uf,0,H);p.forEach((k,i)=>q.addColorStop([0,.18,.55,1][i],k));g.fillStyle=q;g.fillRect(0,H*uf,W,H)}
 for(let i=kac0;i<kac1;i++){const k=(i+1)/N,y=H*lerp(uf,1,k*k*.9+.05*k),c=karis(p[min(2,Math.floor(k*3))],p[min(3,Math.floor(k*3)+1)],(k*3)%1);dalgaKat(y,(1+k*8)*u*sert,(22+k*62)*u,.7+k*.5,c,i);
  g.strokeStyle='#ffffff';g.globalAlpha=.1+.1*k;g.lineWidth=(.8+k*1.4)*u;for(let j=0;j<5;j++){const X=((zar(i*7+j)*W*1.3-T*(6+k*18)*u)%(W*1.3)+W*1.3)%(W*1.3)-W*.15,l=(14+zar(j+i)*34)*u*(.5+k);g.beginPath();g.moveTo(X,y+7*u*k+4);g.quadraticCurveTo(X+l/2,y+(4+7*k)*u-2*u,X+l,y+7*u*k+4);g.stroke()}g.globalAlpha=1}
 const s=GOK[ad].gunes;if(s&&!kac0){g.globalAlpha=.5;for(let i=0;i<14;i++){const Y=H*uf+(i*i*1.5+3)*u;if(Y>H)break;const w=(26-i*.6+sin(T*2.4+i*1.7)*9)*u;yuvar(g,s[0],W*s[1]+sin(T*1.6+i)*4*u,Y,max(4,w),1.7*u)}g.globalAlpha=1}}
const suSesi=dt=>{if(random()<dt*.45)A.hit(rnd(260,620),rnd(.9,1.8),rnd(.04,.1),'lowpass')};
const durumD=()=>{$('cnt').textContent=`Altın ${S.altin} · Su ${S.su} · Tekne ${S.tekne}/5`};
const cntSil=()=>{$('cnt').textContent=''};

/* ---------- Su altı ortak ---------- */
function kayaDuvar(boy,sd,kumdan){const c0=mk(W/1.6,boy/1.6),c=c0.getContext('2d'),r=seeded(sd);c.scale(1/1.6,1/1.6);let q=c.createLinearGradient(0,0,0,boy);q.addColorStop(0,'#6f8f86');q.addColorStop(.5,'#4f6f72');q.addColorStop(1,'#5a6a62');c.fillStyle=q;c.fillRect(0,0,W,boy);
 for(let i=0;i<boy/6;i++){const x=r()*W,y=r()*boy,a=(14+r()*46)*u,kum=y>boy*kumdan;c.globalAlpha=.55;c.fillStyle=kum?(r()<.5?'#a39a78':'#8a8468'):(r()<.5?'#3f5c60':'#7f9c8c');c.beginPath();for(let k=0;k<8;k++){const t=k/8*TAU,d=a*(.6+r()*.5);c.lineTo(x+cos(t)*d*1.25,y+sin(t)*d*(kum?.3:.62))}c.fill();if(!kum){c.fillStyle='#1c343c';c.globalAlpha=.4;c.beginPath();c.ellipse(x,y+a*.5,a*.95,a*.16,0,0,TAU);c.fill()}}
 c.lineCap='round';for(let i=0;i<boy/9;i++){const x=r()*W,y=r()*boy,n=3+r()*4|0,k=(8+r()*16)*u;c.globalAlpha=.6;c.strokeStyle=['#3f7a56','#5f8a4a','#8a5a6a'][r()*3|0];c.lineWidth=1.6*u;for(let j=0;j<n;j++){c.beginPath();c.moveTo(x+j*3*u,y);c.quadraticCurveTo(x+j*3*u+(r()-.5)*k,y-k*.6,x+j*4*u+(r()-.5)*k,y-k);c.stroke()}}
 return c0}
function suPerde(cam,boy,ust,alt,koyu=1){ // derinliğe göre su rengi
 const k0=clamp(cam/boy),k1=clamp((cam+H)/boy),q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,karis(ust,alt,k0).replace('rgb','rgba').replace(')',`,${lerp(.35,.68,k0)*koyu})`));q.addColorStop(1,karis(ust,alt,k1).replace('rgb','rgba').replace(')',`,${lerp(.35,.78,k1)*koyu})`));g.fillStyle=q;g.fillRect(0,0,W,H);
 const is=1-clamp(cam/(boy*.5));if(is>0){g.globalCompositeOperation='lighter';for(let i=0;i<5;i++){const x=W*(.05+i*.24)+(calm?0:sin(T*.4+i)*18*u),w=(20+i%2*22)*u;const z=g.createLinearGradient(0,-cam,0,-cam+H*1.1);z.addColorStop(0,`rgba(190,240,230,${.11*is})`);z.addColorStop(1,'rgba(190,240,230,0)');g.fillStyle=z;g.beginPath();g.moveTo(x,-cam);g.lineTo(x+w,-cam);g.lineTo(x+w*2.6-W*.12,-cam+H*1.1);g.lineTo(x-W*.2,-cam+H*1.1);g.fill()}g.globalCompositeOperation='source-over'}
 g.fillStyle='#e6fff4';for(let i=0;i<24;i++){g.globalAlpha=.12+zar(i)*.2;g.beginPath();g.arc((zar(i+.3)*W+T*4*(i%3-1)+W*3)%W,((zar(i+.6)*H*1.2-cam*(.8+zar(i)*.4)-T*3)%H+H)%H,(.7+zar(i+.1)*1.4)*u,0,TAU);g.fill()}g.globalAlpha=1}
function baliklar(cam,sd,y0,n,col,hiz){for(let i=0;i<n;i++){const X=((zar(sd)*W+T*hiz*u+zar(i+sd)*80*u)%(W*1.5)+W*1.5)%(W*1.5)-W*.25,Y=y0-cam+(zar(i+sd+.4)-.5)*74*u+sin(T*1.4+i)*4*u,s=(.7+zar(i+.2)*.5)*u;if(Y<-20||Y>H+20)continue;const d=hiz>0?1:-1;yuvar(g,col,X,Y,9*s,3.4*s);g.beginPath();g.moveTo(X-7*s*d,Y);g.lineTo(X-14*s*d,Y-4*s+sin(T*12+i)*2);g.lineTo(X-14*s*d,Y+4*s);g.fill()}}
function dalgic(c,x,y,s,o={}){const {a=0,t=0,yeni=0,dir=1}=o;c.save();c.translate(x,y);c.scale(dir,1);c.rotate(a);c.scale(s,s);c.lineCap=c.lineJoin='round';const k=sin(t*8)*7,ten=yeni?'#22303c':'#b0704a';
 for(const q of [-1,1]){cizgi(c,q<0?karis(ten,'#0a1018',.35):ten,7,-14,2*q,-32,3*q+k*q*.5,-48,2*q+k*q);if(yeni){c.fillStyle='#e0ac48';c.beginPath();c.moveTo(-46,k*q-3+2*q);c.lineTo(-68,k*q*1.5-6+2*q);c.lineTo(-68,k*q*1.5+6+2*q);c.lineTo(-46,k*q+3+2*q);c.fill()}}
 if(yeni){c.fillStyle='#d9a72c';c.beginPath();c.ellipse(-4,-12,18,6.5,0,0,TAU);c.fill();c.fillStyle='#8a939c';c.fillRect(12,-15,6,5)}
 c.fillStyle=ten;c.beginPath();c.ellipse(-2,0,20,8,0,0,TAU);c.fill();if(!yeni){c.fillStyle='#d9c8a0';c.beginPath();c.ellipse(-14,1,9,7.6,0,0,TAU);c.fill()}
 cizgi(c,ten,6,12,2,26,9,40,4);yuvar(c,yeni?'#c98a62':ten,24,-4,8.6);if(yeni){c.fillStyle='#22303c';c.beginPath();c.arc(23,-5,9.4,PI*.6,PI*1.75);c.fill();yuvar(c,'#9fd8e6',30,-5,4,5);cizgi(c,'#22303c',3,30,2,18,8,10,-10)}else{c.fillStyle='#22141a';c.beginPath();c.arc(22,-6,9,PI*.7,PI*1.9);c.fill();yuvar(c,'#1c1014',28,-4,1.3)}
 c.restore()}
function yuzdur(o,dt,hiz,y0,y1){ // parmağa doğru yüz
 if(P.on){const dx=P.x-o.x,dy=P.y-(o.y-o.cam),d=hypot(dx,dy);if(d>8*u){const v=min(1,d/(90*u))*hiz*u;o.vx=lerp(o.vx,dx/d*v,1-Math.exp(-dt*5));o.vy=lerp(o.vy,dy/d*v,1-Math.exp(-dt*5));if(abs(dx)>10*u)o.dir=dx>0?1:-1}else{o.vx*=.9;o.vy*=.9}}else{o.vx*=Math.exp(-dt*1.6);o.vy=o.vy*Math.exp(-dt*1.6)}
 o.x=clamp(o.x+o.vx*dt,22*u,W-22*u);o.y=clamp(o.y+o.vy*dt,y0,y1);o.a=lerp(o.a||0,clamp(Math.atan2(o.vy,abs(o.vx)+40*u),-1.1,1.1),1-Math.exp(-dt*6))}

/* ---------- Tartı ağırlıkları ---------- */
const TART=[{n:8,ad:'Aslan'},{n:4,ad:'Boğa'},{n:2,ad:'Ördek'},{n:1,ad:'Kurbağa'}];
function agirlik(c,n,x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);c.lineCap=c.lineJoin='round';const a=o.eski?'#4f7464':'#8a6a34',b=o.eski?'#7fa590':'#d0a552';yuvar(c,'#0003',0,1,n>2?24:15,4);
 if(n===8){c.fillStyle=a;c.beginPath();c.moveTo(-22,0);c.quadraticCurveTo(-24,-18,-8,-19);c.quadraticCurveTo(4,-19,8,-14);c.lineTo(24,-3);c.lineTo(24,0);c.fill();yuvar(c,b,11,-18,11);yuvar(c,a,14,-17,7);yuvar(c,b,18,-14,3.4);cizgi(c,a,3,-21,-6,-29,-10,-27,-17);if(o.oyuk){yuvar(c,'#17201c',-6,-7,6,4.4)}}
 if(n===4){c.fillStyle=a;c.beginPath();c.moveTo(-20,0);c.quadraticCurveTo(-23,-17,-4,-17);c.lineTo(9,-19);c.lineTo(21,-10);c.lineTo(17,-5);c.lineTo(10,-6);c.lineTo(15,0);c.fill();cizgi(c,b,2.6,8,-18,5,-26,10,-27);cizgi(c,b,3,-16,-11,-4,-14)}
 if(n===2){c.fillStyle=a;c.beginPath();c.moveTo(-15,-9);c.quadraticCurveTo(-8,-3,0,-13);c.quadraticCurveTo(13,-12,12,-2);c.lineTo(8,0);c.lineTo(-9,0);c.quadraticCurveTo(-14,-3,-15,-9);c.fill();cizgi(c,a,4,7,-9,10,-17,3,-17);yuvar(c,b,-2,-5,6,2.6)}
 if(n===1){c.fillStyle=a;c.beginPath();c.ellipse(0,-5,10,6,0,0,TAU);c.fill();yuvar(c,b,5,-10,2.4);yuvar(c,b,-2,-11,2.4);cizgi(c,a,3,-8,-2,-12,0);cizgi(c,a,3,8,-2,12,0)}
 c.restore()}

/* ---------- Limanlar ---------- */
function limanArka(){const no=S.yer,an='dz_liman'+no;if(land[an])return land[an];const t=mk(W*D,H*D),c=t.getContext('2d'),r=seeded(23+no*8);c.scale(D,D);c.drawImage(gokArka(no?'aksam':'gun',.5,no?2.4:1),0,0,W,H);
 const p=GOK[no?'aksam':'gun'].d;let q=c.createLinearGradient(0,H*.5,0,H*.68);q.addColorStop(0,p[0]);q.addColorStop(1,p[2]);c.fillStyle=q;c.fillRect(0,H*.5,W,H*.2);
 // yamaç
 const yam=(yon,h,col)=>{c.fillStyle=col;c.beginPath();const X=q=>yon>0?q:W-q;c.moveTo(X(-5),H*.7);c.lineTo(X(-5),H*(.5-h));c.bezierCurveTo(X(W*.16),H*(.5-h*.95),X(W*.26),H*.47,X(W*.44),H*.535);c.lineTo(X(W*.44),H*.7);c.fill()};
 if(no){yam(1,.2,'#5a3a58');yam(-1,.13,'#6b4460');for(let i=0;i<30;i++){const sol=i%2,x=sol?r()*W*.3:W-r()*W*.28,k=(.4+r()*.3)*u,y=H*(.5-(sol?.13:.08)*(1-(sol?x:W-x)/(W*.36))+r()*.03);c.fillStyle=i%3?'#2c3344':'#3a4250';c.beginPath();c.moveTo(x-13*k,y);c.quadraticCurveTo(x,y-20*k,x,y-50*k);c.quadraticCurveTo(x,y-20*k,x+13*k,y);c.fill()}}
 else{yam(1,.1,'#b3a271');yam(-1,.15,'#a5935f');for(let i=0;i<15;i++){const sol=i%2,x=sol?W*(.02+r()*.25):W*(.7+r()*.28),y=H*(.475+(i/15)*.05),w=(24+r()*18)*u,h=(15+r()*13)*u;c.fillStyle='#d9c69a';c.fillRect(x-w/2,y-h,w,h);c.fillStyle='#f1e2ba';c.fillRect(x-w/2,y-h,w*.62,h);c.fillStyle='#8a5a3c';c.fillRect(x-w/2-1,y-h-2*u,w+2,3*u);c.fillStyle='#5b3b2b';c.fillRect(x-w*.1,y-h*.55,5*u,h*.55)}}
 // kumsal
 q=c.createLinearGradient(0,H*.64,0,H);q.addColorStop(0,no?'#c98a6a':'#ecd9a4');q.addColorStop(1,no?'#6b3f4c':'#b08a58');c.fillStyle=no?'#f0c0a066':'#ffffffaa';c.beginPath();c.moveTo(0,H*.645);c.bezierCurveTo(W*.3,H*.625,W*.6,H*.665,W,H*.638);c.lineTo(W,H*.7);c.lineTo(0,H*.7);c.fill();c.fillStyle=q;c.beginPath();c.moveTo(0,H*.655);c.bezierCurveTo(W*.3,H*.635,W*.6,H*.675,W,H*.648);c.lineTo(W,H);c.lineTo(0,H);c.fill();
 for(let i=0;i<190;i++){c.globalAlpha=.35;yuvar(c,r()<.5?'#8a6440':'#fff0cc',r()*W,H*(.67+r()*.33),(1+r()*2.4)*u,(.8+r())*u)}c.globalAlpha=1;return land[an]=t}
const sagSol=x=>x<W/2?1:-1;

/* ---------- Yolcu kararları ---------- */
const YOLCU=[
 {k:'savasci',giris:'Rıhtımda batılı bir savaşçı.\nKılıcı var, yol parası yok.\nEvine dönmek istiyor.',evet:'Gemiye al',hayir:'Yer yok, de',e:'Başını eğdi, küpeştenin dibine oturdu.\n“Bir gün öderim” dedi.',h:'Bir şey demedi. Gemi uzaklaşana dek\nrıhtımda dikildi.',kisi:SAVASCI},
 {k:'cocuk',giris:'Küplerin arasından bir çocuk çıktı.\nBakır ocağından kaçmış.\nTitriyor, gözünü senden ayırmıyor.',evet:'Tayfaya kat',hayir:'Limanda bırak',e:'Yarım ekmeği iki lokmada bitirdi.\nSonra dümenin yanında uyuyakaldı.',h:'Karaya çıkınca arkasına bakmadan koştu.\nBir daha göremedin.',kisi:COCUK}
];

Object.assign(SC,{
baslikDeniz:{in(){S=yeniDeniz();$('title').hidden=false;baslikYaz('deniz');A.mix(.08,0)},out(){$('title').hidden=true},
 draw(dt){suSesi(dt);g.drawImage(gokArka('safak',.49),0,0,W,H);deniz('safak',.49,0,4);const y=H*.625+sin(T*.9)*4*u;gemi(g,W*.5,y,min(1.05*u,H*.0016),{t:T,a:sin(T*.8)*.025,kisi:guverte()});deniz('safak',.49,4,8);
  for(let i=0;i<5;i++){const X=W*(.2+i*.13)+sin(T*.3+i)*20*u,Y=H*(.4+(i%2)*.025)+sin(T*.7+i)*6*u,k=sin(T*5+i)*4*u;g.strokeStyle='#fff6e6';g.lineWidth=1.8*u;g.lineCap='round';g.beginPath();g.moveTo(X-9*u,Y-k);g.quadraticCurveTo(X-3*u,Y-3*u,X,Y);g.quadraticCurveTo(X+3*u,Y-3*u,X+9*u,Y-k);g.stroke()}}},

/* Yükleme: sekiz yer, sağ sol dengesi */
yukle:{in(){this.no=(this.no||0)+1;this.y=Array(8).fill(null);this.tut=null;this.a=0;this.bat=0;this.son=0;this.son0='';say('Ugarit limanı. Kaptan sensin.\nAmbarda sekiz yer var, ne götüreceksin?');hint('Malı ambara sürükle. Gemi dengede kalmalı');A.mix(.06,0);this.ui()},
 yer(i){const kol=i%4,s=i>>2,k=this.o();return{x:k.x+[-3,-1,1,3][kol]*k.w,y:k.y-(s?0:1)*k.h}},
 o(){const w=min(W*.1,48*u);return{x:W/2,y:H*.44,w,h:58*u}},
 raf(i){const n=min(W*.3,150*u);return{x:W/2+(i%3-1)*n,y:H*(.655+(i>2?.105:0))}},
 moment(){return this.y.reduce((a,k,i)=>a+(k?MAL[k].w*[-3,-1,1,3][i%4]:0),0)},
 ui(){const n=this.y.filter(Boolean).length,m=this.moment(),tamam=n===8&&abs(m)<=3&&this.y.includes('su');acts(['Boşalt',()=>{this.y=Array(8).fill(null);this.ui()},'',!n],['Denize açıl',()=>{S.yuk=this.y.slice();S.su=yukSay('su');this.son=1;acts();hint('');KAYITD.sil();say('Halatlar çözüldü.\nBatıya, güneşin battığı yere.');saz([294,392,440,587],220);sonra(this,2200,()=>go('seyir'))},'go',!tamam]);
  if(n===8&&!tamam)hint(!this.y.includes('su')?'Susuz denize çıkılmaz, en az bir küp su al':`Gemi ${m>0?'sağa':'sola'} yatıyor. Malların yerini değiştir`);else if(n===8)hint('Gemi dengede')},
 draw(dt){suSesi(dt);g.drawImage(gokArka('safak',.3),0,0,W,H);deniz('safak',.3,0,3,.6);const o=this.o(),m=this.moment();this.a=lerp(this.a,clamp(m*.018,-.2,.2)+(calm?0:sin(T)*.008),1-Math.exp(-dt*4));this.bat=lerp(this.bat,this.y.filter(Boolean).length*1.6*u,dt*3);
  // kesit tekne
  g.save();g.translate(o.x,o.y+this.bat);g.rotate(this.a);const w=o.w*4.35,h=o.h;cizgi(g,'#5b3826',9*u,0,-h*1.6,0,-h*3.1);cizgi(g,'#6b4430',5*u,-w*.5,-h*2.85,w*.5,-h*2.85);g.fillStyle='#e9d3a0';g.beginPath();g.ellipse(0,-h*2.78,w*.46,8*u,0,0,PI);g.fill();for(let i=-3;i<4;i++)cizgi(g,'#8a5a3c',2*u,i*w*.13,-h*2.88,i*w*.13,-h*2.65);
  const gv=b=>{g.beginPath();g.moveTo(-w-8*u-b,-h*1.95);g.quadraticCurveTo(-w-4*u-b,h*.55+b,-w*.55,h*.72+b);g.quadraticCurveTo(0,h*.95+b,w*.55,h*.72+b);g.quadraticCurveTo(w+4*u+b,h*.55+b,w+8*u+b,-h*1.95);g.closePath()};
  const q=g.createLinearGradient(0,-h*2,0,h);q.addColorStop(0,'#a8683c');q.addColorStop(1,'#4a281e');g.fillStyle=q;gv(9*u);g.fill();g.fillStyle='#2c1a1c';gv(0);g.fill();for(let i=-4;i<5;i++)cizgi(g,'#4a2c24',4*u,i*w*.23,-h*1.6,i*w*.21,h*.62);
  cizgi(g,'#7b4f35',6*u,-w*.98,-h*.46,w*.98,-h*.46);cizgi(g,'#7b4f35',6*u,-w*.92,h*.54,w*.92,h*.54);
  this.y.forEach((k,i)=>{const p=this.yer(i),X=p.x-o.x,Y=p.y-o.y;if(k)mal(g,k,X,Y+(k==='recine'||k==='su'?0:9*u),.98*u);else{g.strokeStyle='#f6e7cf55';g.setLineDash([4*u,5*u]);g.lineWidth=1.5*u;g.beginPath();g.ellipse(X,Y+2*u,24*u,22*u,0,0,TAU);g.stroke();g.setLineDash([])}});g.restore();
  g.globalAlpha=.55;dalgaKat(o.y+h*.55,3*u,46*u,.9,'#2f6f86',3);g.globalAlpha=1;
  // rıhtım
  g.fillStyle='#8a7258';g.fillRect(0,H*.585,W,H);g.fillStyle='#c4a878';g.fillRect(0,H*.585,W,9*u);for(let i=0;i<9;i++)for(let j=0;j<8;j++){g.fillStyle=zar(i*9+j)<.5?'#7f684f':'#957c60';g.fillRect((i+(j%2)*.5-.5)*W/8+1,H*.6+j*26*u,W/8-2,24*u)}
  const ad=Object.keys(MAL);ad.forEach((k,i)=>{const r=this.raf(i),kalan=MAL[k].en-this.y.filter(z=>z===k).length-(this.tut&&this.tut.k===k?1:0);yuvar(g,'#0003',r.x,r.y+16*u,34*u,9*u);g.globalAlpha=kalan>0?1:.25;for(let j=0;j<max(1,kalan);j++)mal(g,k,r.x+(j-(max(1,kalan)-1)/2)*15*u,r.y-3*u,.88*u);g.globalAlpha=1;etiket(MAL[k].ad,r.x,r.y+33*u,kalan>0?1:.4)});
  if(!this.son){if(P.on&&!this.tut&&this.basn!==P.n){this.basn=P.n;ad.forEach((k,i)=>{const r=this.raf(i);if(hypot(P.x-r.x,P.y-r.y)<44*u&&this.y.filter(z=>z===k).length<MAL[k].en){this.tut={k};say(MAL[k].s);A.hit(500,.08,.3)}});if(!this.tut)this.y.forEach((k,i)=>{const p=this.yer(i);if(k&&!this.tut&&hypot(P.x-p.x,P.y-p.y-this.bat)<30*u){this.tut={k};this.y[i]=null;this.ui()}})}
   if(this.tut){this.tut.x=P.x;this.tut.y=P.y;if(!P.on){let en=-1,d=62*u;this.y.forEach((k,i)=>{const p=this.yer(i),z=hypot(P.x-p.x,P.y-p.y-this.bat);if(!k&&z<d){d=z;en=i}});if(en>=0){this.y[en]=this.tut.k;A.hit(150,.2,.7,'lowpass');A.tone(220+MAL[this.tut.k].w*-20+en*6,.4,.06,'triangle')}this.tut=null;this.ui()}else mal(g,this.tut.k,P.x,P.y-22*u,1.25*u)}}}},

/* Seyir: yukarıdan görünüş, kayalardan kaçın, rüzgârı yakala */
seyir:{in(){this.no=(this.no||0)+1;KAYITD.yaz('seyir');this.x=W/2;this.yol=0;this.hizli=0;this.yara=0;this.t=0;this.son=0;this.a=0;this.vur=0;this.top=0;const n=this.gece=S.yer>0;this.susuz=S.su<1;if(!this.susuz)S.su--;
  this.boy=n?6300:5600;this.k=[];this.r=[];this.e=[];for(let i=1;i*(n?265:300)<this.boy-500;i++){const Y=i*(n?265:300)+150,gx=.2+.6*zar(i*3.3+S.yer*7+.5);for(let j=0;j<5;j++){const X=.08+j*.21+(zar(i*5+j)-.5)*.07;if(abs(X-gx)*W>88*u&&zar(i*7.7+j+S.yer)<(n?.5:.42))this.k.push({x:X,y:Y+(zar(i+j*2.2)-.5)*110,r:19+zar(i+j)*17,s:i*31+j*7+3})}
   if(i%2)this.r.push({x:gx,y:Y+10});if(i%3===2)this.e.push({x:clamp(gx+(zar(i)-.5)*.24,.12,.88),y:Y+130,tur:zar(i+.9)<.5?'kup':'altin'})}
  durumD();say(this.susuz?'Su bitti. Tayfanın dudakları çatladı,\ngemi ağır gidiyor.':n?'Gece seferi. Kayaları\nköpüklerinden tanırsın.':'Yelken doldu.\nAlaşiya üç gün uzakta.');hint('Parmağını sağa sola kaydır. Rüzgâr çizgilerine gir');acts();A.mix(.13,0)},
 bitir(){this.son=.01;hint('');say(S.yer?'Kıyı kokusu geldi: çam ve toprak.':'Ufukta duman var. Alaşiya.\nBakırı orada eritirler.');saz([392,494,587],200);if(this.top)A.tone(660,1,.05);sonra(this,2600,()=>go(S.yer?'yolcu':'iskele'))},
 draw(dt){suSesi(dt);const n=this.gece,sy=H*.7;this.t+=dt;this.hizli=max(0,this.hizli-dt);this.yara=max(0,this.yara-dt);const v=(this.yara>0?90:this.hizli>0?345:205)*(this.susuz?.82:1);if(!this.son||this.son<1.6)this.yol+=v*dt;if(this.son)this.son+=dt;
  const hd=P.on?clamp(P.x,26*u,W-26*u):this.x,dx=clamp((hd-this.x)*3.2,-250*u,250*u);if(!this.son)this.x+=dx*dt;this.a=lerp(this.a,this.son?0:clamp(dx/(250*u))*.5+0,1-Math.exp(-dt*6));if(dx<0&&!this.son)this.a=lerp(this.a,-clamp(-dx/(250*u))*.5,1-Math.exp(-dt*9));
  const ek=y=>sy-(y-this.yol)*u,q=g.createLinearGradient(0,0,0,H);if(n){q.addColorStop(0,'#142450');q.addColorStop(1,'#1c3a68')}else{q.addColorStop(0,'#1f86a2');q.addColorStop(1,'#1a6f96')}g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<9;i++){const Y=((zar(i)*1400+this.yol*u*.9)%(H*1.5)+H*1.5)%(H*1.5)-H*.25;g.globalAlpha=.16;yuvar(g,n?'#2c4f86':'#49b3bb',zar(i+.3)*W,Y,(70+zar(i+.6)*90)*u,(30+zar(i+.7)*44)*u)}g.globalAlpha=1;
  g.lineCap='round';for(let i=0;i<56;i++){const Y=((zar(i+4)*2000+this.yol*u)%(H*1.1)+H*1.1)%(H*1.1)-H*.05,X=zar(i+.44)*W+sin(T*.8+i)*5*u,l=(7+zar(i+.8)*15)*u;g.strokeStyle=n?'#8fb0e6':'#dff6ee';g.globalAlpha=.16+.16*sin(T*1.5+i*2);g.lineWidth=1.7*u;g.beginPath();g.moveTo(X-l,Y);g.quadraticCurveTo(X-l/2,Y-5*u,X,Y);g.quadraticCurveTo(X+l/2,Y-5*u,X+l,Y);g.stroke()}g.globalAlpha=1;
  // rüzgâr şeritleri
  for(const r of this.r){const Y=ek(r.y);if(Y<-140*u||Y>H+140*u)continue;const X=r.x*W;g.strokeStyle='#fff6e6';for(let j=0;j<7;j++){const k=((T*1.5+zar(j+r.y))%1);g.globalAlpha=sin(k*PI)*(r.al?.25:.75);g.lineWidth=2.4*u;const xx=X+(j-3)*11*u,y0=Y+(70-k*150)*u;g.beginPath();g.moveTo(xx,y0+26*u);g.quadraticCurveTo(xx+4*u,y0+10*u,xx,y0-10*u);g.stroke()}g.globalAlpha=1;
   if(!r.al&&!this.son&&abs(Y-sy)<55*u&&abs(X-this.x)<46*u){r.al=1;this.hizli=1.5;this.top++;A.hit(900,.9,.24,'bandpass',.7);A.tone(494+min(6,this.top)*40,.5,.06,'triangle')}}
  for(const r of this.e){const Y=ek(r.y);if(r.al||Y<-40||Y>H+40)continue;const X=r.x*W,z=sin(T*2+r.y)*.25;g.globalAlpha=.4;yuvar(g,'#eafff8',X,Y+5*u,23*u,9*u);g.globalAlpha=1;if(r.tur==='kup')mal(g,'su',X,Y,.8*u,{a:1.2+z});else{g.save();g.translate(X,Y);g.rotate(z);g.fillStyle='#8a5a3c';g.fillRect(-16*u,-9*u,32*u,18*u);g.fillStyle='#b98550';g.fillRect(-16*u,-9*u,32*u,7*u);yuvar(g,'#ffcf5a',0,0,4*u);g.restore()}
   if(!this.son&&hypot(X-this.x,Y-sy)<44*u){r.al=1;if(r.tur==='kup'){S.su++;say('Suda yüzen bir küp.\nİçindeki su hâlâ tatlı.')}else{S.altin++;say('Yüzen bir sandık. Bir altın.\nSahibini deniz bilir.')}durumD();A.tone(587,.7,.08,'triangle')}}
  for(const k of this.k){const Y=ek(k.y),X=k.x*W,R=k.r*u;if(Y<-80*u||Y>H+80*u)continue;const f=1+sin(T*2.2+k.s)*.06;g.globalAlpha=n?.5:.4;yuvar(g,n?'#a9c4f0':'#e6fff6',X,Y+3*u,R*1.62*f,R*1.35*f);g.globalAlpha=1;yuvar(g,n?'#1a3260':'#1c7c92',X,Y+2*u,R*1.4,R*1.15);const z=seeded(k.s);for(const [cc,m,oy] of [[n?'#141c34':'#4a4644',1,4],[n?'#2f3b5c':'#7d7468',.94,0],[n?'#4d5c84':'#aa9d86',.55,-5]]){g.fillStyle=cc;g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,d=R*m*(.82+z()*.3);g.lineTo(X+cos(a)*d-(m<.6?R*.18:0),Y+sin(a)*d*.85+oy*u)}g.fill()}
   if(!k.vur&&!this.son&&hypot(X-this.x,(Y-sy)*.62)<R+15*u){k.vur=1;this.yara=.7;this.hizli=0;this.vur++;S.tekne=max(1,S.tekne-1);durumD();A.hit(110,.5,1,'lowpass');A.hit(700,.25,.6);this.x+=(this.x<X?-1:1)*30*u;for(let i=0;i<26;i++)spark(this.x,sy-30*u,rnd(-170,170)*u,rnd(-150,120)*u,rnd(.4,.9),i%3?'#eafff8':'#a8683c',rnd(2,5),60);say(S.tekne>2?'Kaya! Tekne gıcırdadı.':'Tekne su alıyor.\nBir darbeyi daha zor kaldırır.')}}
  // yunuslar
  if(this.top>=3)for(const q of [-1,1]){const k=(T*.6+q*.23+2)%1.6;if(k<1){const X=this.x+q*62*u,Y=sy+20*u-sin(k*PI)*34*u-k*40*u;g.save();g.translate(X,Y);g.rotate(-1.4+k*.5*q);g.scale(u*q,u);g.fillStyle=n?'#6f86b4':'#5b7c90';g.beginPath();g.moveTo(-20,3);g.quadraticCurveTo(0,-14,20,0);g.quadraticCurveTo(26,2,20,4);g.quadraticCurveTo(0,8,-20,3);g.fill();g.beginPath();g.moveTo(-2,-7);g.lineTo(-8,-15);g.lineTo(-9,-4);g.moveTo(-18,3);g.lineTo(-29,-4);g.lineTo(-27,8);g.fill();g.restore()}}
  // gemi
  const X=this.x+(this.yara>0?sin(T*50)*4*u:0);g.globalAlpha=.34;for(let i=0;i<8;i++)yuvar(g,'#eafff8',X-this.a*i*16*u+sin(T*6+i)*2*u,sy+(46+i*17)*u,(9+i*4.6)*u,(5+i)*u);g.globalAlpha=1;
  g.save();g.translate(X,sy);g.rotate(this.a);g.scale(u*.98,u*.98);g.fillStyle='#0c223244';g.beginPath();g.ellipse(9,8,26,64,0,0,TAU);g.fill();const gv=m=>{g.beginPath();g.moveTo(0,-68*m);g.bezierCurveTo(26*m,-38*m,28*m,28*m,12*m,58*m);g.quadraticCurveTo(0,68*m,-12*m,58*m);g.bezierCurveTo(-28*m,28*m,-26*m,-38*m,0,-68*m)};g.fillStyle='#6b3d26';gv(1);g.fill();g.fillStyle='#b67f4c';gv(.85);g.fill();for(let i=-5;i<6;i++)cizgi(g,'#8a5a3666',1.2,-22,i*9,22,i*9);
  S.yuk.filter(Boolean).forEach((k,i)=>mal(g,k,(i%2?8:-8),-26+(i>>1)*17,.33));yuvar(g,'#a8402c',0,46,5);yuvar(g,'#22141a',0,46,3);if(S.cocuk)yuvar(g,'#c98a3c',8,41,3.4);if(S.savasci)yuvar(g,'#efe4cc',0,-44,4);
  const f=this.hizli>0?26:15,sa=-this.a*.7;g.rotate(sa);cizgi(g,'#5b3826',4,-52,-6,52,-6);g.fillStyle='#e9d3a0';g.beginPath();g.moveTo(-50,-6);g.quadraticCurveTo(0,-6-f*2,50,-6);g.quadraticCurveTo(0,-6-f*.5,-50,-6);g.fill();g.fillStyle='#b8412a';for(const m of [-26,0,26]){const h=1-(m/50)**2;g.beginPath();g.moveTo(m-6,-6-f*h*.26);g.lineTo(m-6,-6-f*h);g.lineTo(m+6,-6-f*h);g.lineTo(m+6,-6-f*h*.26);g.fill()}g.restore();
  drawParts(dt);if(n)dark(.5,[[X,sy-60*u,H*.5]],null);
  const kk=clamp(this.yol/this.boy);cizgi(g,'#170b1066',5*u,W*.2,H*.235,W*.8,H*.235);cizgi(g,'#ffcf5a',5*u,W*.2,H*.235,W*(.2+.6*kk),H*.235);yuvar(g,'#fff6e6',W*(.2+.6*kk),H*.235,6*u);
  if(kk>=1&&!this.son)this.bitir()},out(){cntSil()}},

/* Liman: iki işe vakit var */
iskele:{in(){this.no=(this.no||0)+1;KAYITD.yaz('iskele');this.x=W*.5;this.y=H*.78;this.dir=1;this.tik=P.n;this.hed=this.git=null;this.gidiyor=0;A.mix(.07,.04);durumD();say(S.hak>1?`${LIMAN[S.yer].ad}. ${LIMAN[S.yer].hal}.\n${S.yer&&S.hile?'Birkaç tüccar seni görünce fısıldaştı.':S.yer&&S.hile===false?'Bir tüccar adınla seslendi.':'Demir almadan iki işe vaktin var.'}`:'Güneş alçaldı. Bir işe daha vakit var.');this.ui()},
 ui(){hint('Gideceğin yere dokun');acts(['Onar: 2 altın',()=>{S.altin-=2;S.tekne=min(5,S.tekne+2);durumD();A.hit(700,.08,.7);A.hit(300,.1,.6);say('Marangoz çürük tahtayı söktü,\nyerine sedir çaktı.');this.ui()},'az',S.altin<2||S.tekne>4],['Su: 1 altın',()=>{S.altin--;S.su++;durumD();A.hit(1200,.4,.3);say('Kuyudan bir küp soğuk su.');this.ui()},'az',S.altin<1||S.su>3],...(S.yer?[['Kılavuz: 4 altın',()=>{S.altin-=4;S.kilavuz=1;durumD();say('Yaşlı kılavuz ufka baktı.\n“Hava bozacak” dedi.');A.tone(262,1.4,.08);this.ui()},'az',S.altin<4||S.kilavuz]]:[]))},
 yer:[{k:'terazi',ad:'Tezgâh kur',x:.22,y:.715},{k:'dalis',ad:'Süngere dal',x:.83,y:.665},{k:'asik',ad:'Aşık at',x:.76,y:.755}],
 draw(dt){suSesi(dt);g.drawImage(limanArka(),0,0,W,H);
  g.strokeStyle='#ffffff';g.lineWidth=2*u;for(let i=0;i<7;i++){g.globalAlpha=.25+.2*sin(T*1.4+i);const X=W*(zar(i+2)*1.1-.05)+sin(T*.5+i)*8*u,Y=H*(.53+i*.016);g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X+16*u,Y-3*u,X+34*u,Y);g.stroke()}g.globalAlpha=1;
  if(!S.yer)for(const [x,y] of [[.88,.36],[.12,.41]])for(let i=0;i<9;i++){const k=(T*.09+i/9)%1;g.globalAlpha=(1-k)*.4;yuvar(g,'#6b5a55',W*x+sin(k*5+i)*10*u-k*50*u,H*y-k*130*u,(5+k*18)*u)}g.globalAlpha=1;
  gemi(g,W*.47,H*.64+sin(T)*2*u,.84*u,{t:T,yelken:.12,a:sin(T*.9)*.015});
  // tezgâh
  const tx=W*.2,ty=H*.725;tezgah(g,tx,ty,.86*u,S.yer?'#7a4a86':'#2f6468','');[...new Set(S.yuk.filter(k=>k&&k!=='su'))].slice(0,4).forEach((k,i)=>mal(g,k,tx+(i-1.5)*18*u,ty-37*u,.4*u));insan(g,tx+58*u,ty+6*u,.86*u,{...TAYFA[1],dir:-1,t:T});
  // sandal ve dalgıç
  const bx=W*.83,by=H*.632+sin(T*1.3)*2*u;g.fillStyle='#6b3d26';g.beginPath();g.moveTo(bx-38*u,by-8*u);g.quadraticCurveTo(bx,by+16*u,bx+38*u,by-9*u);g.quadraticCurveTo(bx,by-1*u,bx-38*u,by-8*u);g.fill();insan(g,bx,by+1*u,.7*u,{pose:'otur',tunik:'#d9c8a0',t:T,dir:-1});
  // aşıkçılar
  const ax=W*.76,ay=H*.765;yuvar(g,'#0002',ax,ay+2*u,54*u,13*u);insan(g,ax-42*u,ay,.95*u,{pose:'otur',...TAYFA[2],t:T});insan(g,ax+42*u,ay,.95*u,{pose:'otur',...TAYFA[3],dir:-1,t:T+2});for(let i=0;i<4;i++)asikCiz(g,ax+(i-1.5)*13*u,ay-(i%2)*6*u,.32*u,[1,3,4,6][i],i);
  if(S.savasci)insan(g,W*.6,H*.71,.86*u,{...SAVASCI,t:T});if(S.cocuk)insan(g,W*.4,H*.735,.9*u,{...COCUK,t:T,dir:-1});
  if(P.n!==this.tik){this.tik=P.n;let en=null,m=74*u;for(const q of this.yer){const d=hypot(P.x-q.x*W,P.y-q.y*H+14*u);if(d<m&&!S.yap.includes(q.k+S.yer)){m=d;en=q}}if(!this.hed){if(en){this.hed=en;A.tone(392,.4,.07,'triangle')}else this.git={x:P.x,y:clamp(P.y,H*.7,H*.86)}}}
  const h=this.hed?{x:this.hed.x*W+sagSol(this.hed.x*W)*(this.hed.x<.5?84:-0)*u-(this.hed.x>.5?60*u:0),y:max(H*.69,this.hed.y*H+8*u)}:this.git;let mv=0;if(h){const dx=h.x-this.x,dy=h.y-this.y,d=hypot(dx,dy),v=215*u*dt;if(d>v+2){mv=1;this.x+=dx/d*v;this.y+=dy/d*v;if(abs(dx)>4)this.dir=dx>0?1:-1}else if(this.hed&&!this.gidiyor){this.gidiyor=1;go(this.hed.k)}}
  golge(this.x,this.y,18*u);insan(g,this.x,this.y,1.04*u,{...KAPTAN,t:T,move:mv,dir:this.dir});for(const q of this.yer)etiket(q.ad,q.x*W,q.y*H+(q.k==='dalis'?6:30)*u,S.yap.includes(q.k+S.yer)?.25:this.hed&&this.hed!==q?.4:1)},
 out(){this.hed=this.git=null;this.gidiyor=0;cntSil()}},

/* Terazi: hayvan biçimli ağırlıklarla altın tart */
terazi:{in(){this.no=(this.no||0)+1;this.i=0;this.kaz=0;this.egim=-.3;A.mix(.05,.02);const m=[...new Set(S.yuk.filter(k=>k&&k!=='su'))].sort((a,b)=>MAL[b].deger-MAL[a].deger);this.m=m.slice(0,2);if(!this.m.length)this.m=['su'];S.is.terazi=1;this.yeni()},
 yeni(){const k=this.m[this.i];this.koy=[];this.son=0;this.ham=0;this.sor=0;const ek=(yukSay('bakir')&&yukSay('kalay')&&(k==='bakir'||k==='kalay'))?3:0;this.ag=clamp(MAL[k].deger+ek+Math.round(zar(S.yer*5+this.i*3+T)*5)-(S.yer&&S.hile?2:0)+(S.yer&&S.hile===false?2:0),3,15);
  say(`${{bakir:'Bir demirci bakırını istiyor.',kalay:'Bir dökümcü kalayı görünce gözleri açıldı.',cam:'Bir kuyumcu mavi cama uzandı.',recine:'Bir rahip reçineni kokluyor.',fildisi:'Bir oymacı fildişini okşuyor.',su:'Satacak malın yok. Bir çoban\nsuyuna karşılık verecek.'}[k]}\nAltınını kefeye koydu. Tart.`);hint('Ağırlıklara dokun, kefeler eşitlensin');this.ui()},
 ui(){if(this.son)return;const b=TART.map(q=>[`${q.ad} ${q.n}`,()=>{const i=this.koy.indexOf(q.n);if(i>=0)this.koy.splice(i,1);else this.koy.push(q.n);this.ham++;A.hit(1800,.08,.4,'bandpass',5);A.tone(700-q.n*40,.6,.05,'triangle');this.ui();this.bak()},this.koy.includes(q.n)?'on':'']);acts(...b)},
 top(){return this.koy.reduce((a,b)=>a+b,0)},
 bak(){if(this.top()!==this.ag)return;this.son=1;hint('');const f=this.ag;sonra(this,900,()=>{if(!S.yer&&S.hile==null&&this.i===this.m.length-1){this.sor=1;say(`${f} birim. Ama adam tartı bilmiyor.\nSandığında içi oyuk bir aslan daha var,\nonunla fazlasını alırsın.`);acts([`Doğrusunu söyle (${f} altın)`,()=>this.al(f,false),'go genis'],[`Oyuk aslanı koy (${f+4} altın)`,()=>this.al(f+4,true),'genis'])}else this.al(f,null)})},
 al(f,h){this.sor=2;if(h!=null){S.hile=h;if(!h)S.itibar++}S.altin+=f;acts();saz([784,988,1175],90,.05);say(h?'Fazladan dört altın. Kefeye bakmadın.\nGözüne bir şey takıldı, silkeledin.':h===false?'Adam yazıyı bilmezdi ama yüzünü okudu.\n“Seni limanlarda anlatacağım” dedi.':this.ham<=4?`${f} altın. Elin teraziye alışmış.`:`${f} altın. Alışverişiniz uğurlu olsun.`);sonra(this,2700,()=>{if(++this.i<this.m.length)this.yeni();else acts(['Limana dön',limanBitti,'go'])})},
 draw(dt){g.drawImage(limanArka(),0,-H*.12,W,H);g.fillStyle='#1c0e1599';g.fillRect(0,0,W,H);durumD();const k=this.m[min(this.i,this.m.length-1)],kisi=[{tunik:'#5a7a4a',kenar:'#efe0bd',sac:'#33201c',sakal:1},{tunik:'#7a4a86',kenar:'#ffcf5a',sac:'#d9d2c4',sakal:1,bant:'#ffcf5a'}][this.i%2];
  insan(g,W*.17,H*.745,1.75*u,{...kisi,t:T});insan(g,W*.83,H*.745,1.75*u,{...KAPTAN,t:T+1,dir:-1});
  const ty=H*.72;g.fillStyle='#7b4f35';g.fillRect(-5,ty,W+10,16*u);g.fillStyle='#4a2c22';g.fillRect(-5,ty+16*u,W+10,H);g.fillStyle='#a5704a';g.fillRect(-5,ty,W+10,4*u);
  const hd=clamp((this.top()-this.ag)/9,-1,1)*.3;this.egim+=(hd-this.egim)*min(1,dt*3.2);const eg=this.egim+(calm?0:sin(T*2.4)*.012*(this.son?.3:1)),cx=W/2,cy=H*.36,L=min(W*.29,140*u);
  cizgi(g,'#6b4a2a',9*u,cx,ty,cx,cy);yuvar(g,'#6b4a2a',cx,ty,30*u,7*u);g.save();g.translate(cx,cy);g.rotate(eg);cizgi(g,'#d0a552',7*u,-L,0,L,0);cizgi(g,'#d0a552',3*u,0,0,0,-22*u);g.restore();yuvar(g,'#f0cf86',cx,cy,7*u);
  for(const q of [-1,1]){const X=cx+q*L*cos(eg),Y=cy+q*L*sin(eg),py=Y+118*u;for(const m of [-36,0,36])cizgi(g,'#d9c8a0',1.4*u,X,Y,X+m*u,py);g.fillStyle='#b98a3c';g.beginPath();g.ellipse(X,py,42*u,13*u,0,0,PI);g.fill();yuvar(g,'#8a6428',X,py,42*u,7*u);
   if(q<0)for(let i=0;i<this.ag;i++){const a=zar(i*3+this.i+1),b=i/this.ag;yuvar(g,'#a8741c',X+(a-.5)*50*u,py-(2+b*17)*u,7.5*u,5*u);yuvar(g,'#ffcf5a',X+(a-.5)*50*u,py-(4+b*17)*u,7*u,4.4*u)}
   else{let ox=-26;[...this.koy].sort((a,b)=>b-a).forEach((n,i)=>agirlik(g,n,X+[-15,15,-10,12][i]*u,py-(i>1?20:1)*u,.82*u))}}
  mal(g,k,W*.5,ty-13*u,1.05*u);if(this.son&&this.sor<2){g.globalAlpha=.5+.4*sin(T*6);cizgi(g,'#fff6e6',3*u,cx,cy-24*u,cx,cy-42*u);g.globalAlpha=1}},
 out(){cntSil()}},

/* Sünger dalışı: nefesin kadar */
dalis:{in(){this.no=(this.no||0)+1;this.boy=H*2.5;this.y=H*.24;this.x=W/2;this.cam=0;this.vx=this.vy=0;this.a=0;this.dir=1;this.nef=1;this.hak=2;this.el=0;this.top=0;this.son=0;this.bayil=0;this.duvar=kayaDuvar(this.boy,41+S.yer*13,.93);this.k=[];const n=15;for(let i=0;i<n;i++){const d=(i+1)/n;this.k.push({x:W*(.1+zar(i*2.7+S.yer*3)*.8),y:H*.52+d*(this.boy-H*.72),tur:d>.6&&i%2?'mor':'sunger',f:zar(i)*6})}
  this.capa={x:W*(.3+.4*zar(S.yer+5)),y:this.boy-H*.09};this.ah=[{x:W*.3,y:this.boy*.55,z:0},{x:W*.7,y:this.boy*.78,z:2}];say('Sandaldan taşa sarılıp atlarsın.\nİki nefeslik işin var.');hint('Parmağınla yüz. Nefesin bitmeden yüzeye dön');acts();A.mix(.03,0)},
 bitir(){this.son=1;P.on=false;S.is.dalis=1;const f=Math.ceil(this.top/2);S.altin+=f;hint('');saz(f>5?[392,494,587,784]:[392,440],150);say(f?`Topladıkların limanda ${f} altın etti.${this.capaG?'\nDipteki çapayı kimseye anlatmadın.':''}`:'Elin boş çıktın.\nSünger değil, deniz seni topladı.');sonra(this,2800,()=>acts(['Limana dön',limanBitti,'go']))},
 draw(dt){const yuzey=H*.24;if(!this.son&&!this.bayil){yuzdur(this,dt,205,yuzey-4*u,this.boy-30*u);if(!P.on)this.vy-=26*u*dt}
  if(this.bayil){this.bayil-=dt;this.y=lerp(this.y,yuzey,1-Math.exp(-dt*2.6));if(this.bayil<=0){this.bayil=0;this.nef=1}}
  const alt=this.y>yuzey+12*u;if(alt&&!this.son&&!this.bayil){this.nef-=dt/17;if(!this.altta){this.altta=1;A.hit(400,.6,.4,'lowpass')}if(this.nef<.3&&random()<dt*2.4)A.hit(70,.16,.7,'lowpass');if(this.nef<=0){this.bayil=1.8;this.el=0;P.on=false;this.altta=0;this.hak--;say('Gözlerin karardı. Sandaldaki çocuk\nipi çekti. Topladıkların dipte kaldı.');A.hit(200,.8,.6,'lowpass');if(this.hak<=0)sonra(this,1900,()=>this.bitir())}}
  else if(!alt&&this.altta&&!this.son){this.altta=0;this.nef=1;this.top+=this.el;this.hak--;A.hit(1200,.5,.4,'bandpass',.8);if(this.el)A.tone(523,.8,.08,'triangle');const e=this.el;this.el=0;if(this.hak>0)say(e?`${e} parça çıkardın.\nBir nefes daha.`:'Bir nefes daha.\nDerinde daha değerlisi var.');else this.bitir()}
  this.cam=lerp(this.cam,clamp(this.y-H*.45,0,this.boy-H),1-Math.exp(-dt*5));const cam=this.cam;
  g.drawImage(this.duvar,0,cam/1.6,W/1.6,H/1.6,0,0,W,H);suPerde(cam,this.boy,'#2fa0ae','#08264a');
  baliklar(cam,3,H*.75,12,'#dfe9d8',34);baliklar(cam,8,H*1.35,14,'#f0a94a',-26);baliklar(cam,5,H*1.95,9,'#9fc0d8',42);
  if(cam<H*.3){const Y=yuzey-cam;g.drawImage(limanArka(),0,H*.2*D,W*D,H*.4*D,0,Y-H*.4,W,H*.4);dalgaKat2(Y,3*u);const bx=W*.5;g.fillStyle='#4a2a1e';g.beginPath();g.moveTo(bx-60*u,Y-12*u);g.quadraticCurveTo(bx,Y+22*u,bx+60*u,Y-13*u);g.fill();insan(g,bx+16*u,Y-2*u,.85*u,{pose:'otur',...COCUK,t:T})}
  cizgi(g,'#d9c8a088',1.4*u,W*.5,yuzey-cam,this.x-10*u*this.dir,this.y-cam);
  for(const q of this.k){if(q.al)continue;const X=q.x,Y=q.y-cam;if(Y<-30||Y>H+30)continue;if(q.tur==='sunger'){const z=sin(T*1.3+q.f)*1.5*u;yuvar(g,'#7a5426',X+2*u,Y+3*u,17*u,12*u);yuvar(g,'#d9a03c',X,Y,16*u+z*.3,12*u);yuvar(g,'#f0c468',X-4*u,Y-4*u,8*u,5*u);for(let i=0;i<7;i++)yuvar(g,'#8a5f26',X+(zar(i+q.f)-.5)*24*u,Y+(zar(i+q.f+.3)-.5)*15*u,1.7*u)}else{g.save();g.translate(X,Y);g.scale(u,u);g.rotate(q.f);g.fillStyle='#6b3f5c';g.beginPath();g.moveTo(-18,4);g.quadraticCurveTo(-4,-14,14,-8);g.lineTo(22,-14);g.lineTo(18,0);g.quadraticCurveTo(10,12,-18,4);g.fill();for(let i=0;i<4;i++){g.beginPath();g.moveTo(-6+i*6,-6);g.lineTo(-5+i*6,-15);g.lineTo(-1+i*6,-7);g.fill()}yuvar(g,'#d99ac0',8,0,6,4);g.restore()}
   if(!this.son&&!this.bayil&&hypot(X-this.x-20*u*this.dir,Y-(this.y-cam))<30*u){q.al=1;const d=q.tur==='mor'?2:1;this.el+=d;S[q.tur]=(S[q.tur]||0)+1;A.tone(q.tur==='mor'?587:440,.6,.08,'triangle');for(let i=0;i<9;i++)spark(X,Y,rnd(-40,40)*u,rnd(-90,-20)*u,rnd(.5,1.2),'#e6fff4',rnd(1.5,3.5),-60);if(q.tur==='mor'&&!this.mg){this.mg=1;say('Dikenli salyangoz. İçindeki mor,\nkralların kaftanını boyar.')}}}
  // eski çapa: senden önce de biri
  {const Y=this.capa.y-cam;if(Y<H+60){mal(g,'capa',this.capa.x,Y,1.1*u,{a:.5});if(!this.capaG&&hypot(this.capa.x-this.x,Y-(this.y-cam))<56*u){this.capaG=1;S.dalisDip=1;say('Yosun tutmuş taş bir çapa.\nSenden önce de biri buraya gelmiş\nve dönememiş.');A.tone(147,3,.1);A.tone(220,3.4,.05)}}}
  for(const q of this.ah){q.z+=dt;const X=q.x+sin(q.z*.7)*W*.26,Y=q.y+sin(q.z*1.1)*16*u-cam;if(Y>-60&&Y<H+60){g.globalAlpha=.75;yuvar(g,'#e8b0c8',X,Y,17*u,12*u*(1+sin(q.z*3)*.12));g.strokeStyle='#e8b0c8';g.lineWidth=1.8*u;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(X+i*4.4*u,Y+7*u);g.quadraticCurveTo(X+i*5*u+sin(T*3+i)*6*u,Y+24*u,X+i*4*u,Y+40*u);g.stroke()}g.globalAlpha=1;if(!this.son&&!this.bayil&&!q.v&&hypot(X-this.x,Y-(this.y-cam))<32*u){q.v=1;this.nef-=.22;A.hit(2600,.3,.4);say('Denizanası yaktı!\nNefesinin bir kısmı gitti.')}}}
  dalgic(g,this.x,this.y-cam,.92*u,{a:this.a,t:T*(P.on?1:.5),dir:this.dir});if(alt&&random()<dt*5)spark(this.x+24*u*this.dir,this.y-cam-6*u,rnd(-8,8),-30*u,1.1,'#dffcff',rnd(1.4,3),-120);drawParts(dt);
  if(!this.son){const bx=W*.2,w=W*.6,Y=H*.225;cizgi(g,'#061a3088',11*u,bx,Y,bx+w,Y);if(this.nef>.02)cizgi(g,this.nef<.3?'#ff7a5a':'#bdf0f0',8*u,bx,Y,bx+w*max(.01,this.nef),Y)}
  $('cnt').textContent=`Elinde ${this.el} · Sandalda ${this.top}`;if(this.nef<.3&&alt){g.fillStyle=`rgba(4,10,24,${(.3-max(0,this.nef))*1.8})`;g.fillRect(0,0,W,H)}},
 out(){this.duvar=null;this.capaG=this.mg=this.altta=0;cntSil()}},

/* Aşık: dört kemik at, istediğini tut, bir daha at */
asik:{in(){this.no=(this.no||0)+1;this.ben=0;this.o=0;this.tur=0;this.tik=P.n;S.is.asik=1;A.mix(.05,.03);this.yeni();say('Rakibin saçı ağarmış bir dümenci.\nToplamı büyük olan eli alır.\nİki el alan kazanır.')},
 at(){const r=random();return r<.2?1:r<.55?3:r<.85?4:6},
 yeni(){this.ph=0;this.z=[0,0,0,0];this.tut=[0,0,0,0];this.r=[0,0,0,0];this.don=0;this.ro=0;hint('');acts(['Aşıkları at',()=>this.savur(),'go'])},
 savur(){this.z=this.z.map((q,i)=>this.tut[i]?q:this.at());this.don=.75;this.ph++;for(let i=0;i<4;i++)setTimeout(()=>A.hit(rnd(1400,2400),.05,.4,'bandpass',5),i*90+rnd(0,60));acts();sonra(this,800,()=>{if(this.ph===1){hint('Saklayacağın kemiklere dokun, sonra yeniden at');this.sec()}else this.karsi()})},
 sec(){acts(this.tut.every(Boolean)?['Bu bana yeter',()=>this.karsi(),'go']:[`${4-this.tut.reduce((a,b)=>a+b,0)} kemiği yeniden at`,()=>{hint('');this.savur()},'go'],...(this.tut.every(Boolean)?[]:[['Böyle kalsın',()=>this.karsi()]]))},
 karsi(){hint('');acts();this.ph=3;this.r=this.r.map(()=>this.at());this.r=this.r.map(q=>q<4?this.at():q);this.ro=.75;A.hit(1800,.05,.4,'bandpass',5);const a=this.z.reduce((x,y)=>x+y),b=this.r.reduce((x,y)=>x+y);sonra(this,1000,()=>{this.ph=4;if(a>b){this.ben++;A.tone(523,.8,.08,'triangle')}else if(b>a){this.o++;A.tone(196,.8,.08)}say(a>b?`${a} karşı ${b}. Bu el senin.`:b>a?`${a} karşı ${b}. Dümenci sırıttı.`:`${a} karşı ${b}. Berabere, el yanar.`);sonra(this,1700,()=>{if(this.ben>1||this.o>1)this.bitir();else this.yeni()})})},
 bitir(){this.ph=5;const k=this.ben>1;S.asik=k?1:-1;if(k)S.altin+=4;else S.altin=max(0,S.altin-1);durumD();acts();hint('');if(k)saz([392,494,587,784],130);say(k?'Dümenci güldü, dört altın saydı.\nAşıkları da sana verdi: “Uğurludur.”':'Bir altın verdin. Dümenci aşıkları\ncebine koydu: “Denizde öğrenirsin.”');sonra(this,2600,()=>acts(['Limana dön',limanBitti,'go']))},
 draw(dt){g.drawImage(limanArka(),0,0,W,H);const cy=H*.6;this.don=max(0,this.don-dt);this.ro=max(0,this.ro-dt);
  insan(g,W*.5,H*.475,1.8*u,{pose:'otur',...TAYFA[3],t:T});g.save();g.translate(W/2,cy);g.fillStyle='#8c3524';g.beginPath();g.moveTo(-W*.44,-H*.115);g.lineTo(W*.44,-H*.115);g.lineTo(W*.49,H*.155);g.lineTo(-W*.49,H*.155);g.fill();g.strokeStyle='#ecca7c';g.lineWidth=3*u;g.beginPath();g.moveTo(-W*.41,-H*.1);g.lineTo(W*.41,-H*.1);g.lineTo(W*.455,H*.14);g.lineTo(-W*.455,H*.14);g.closePath();g.stroke();cizgi(g,'#ecca7c66',2*u,-W*.42,0,W*.42,0);g.restore();
  const dz=(arr,y,d,tut,s)=>arr.forEach((n,i)=>{const X=W*(.2+i*.2),k=d&&!(tut&&tut[i])?d/.75:0;asikCiz(g,X+sin(k*9+i)*14*u*k,y-abs(sin(k*7+i))*70*u*k,s*u,k?[1,3,4,6][(T*20+i|0)%4]:n,(k?T*14:0)+zar(i+this.tur)*.6-.3,tut&&tut[i])});
  dz(this.r.some(Boolean)?this.r:[3,3,3,3],H*.545,this.ro,null,1.0);dz(this.z.some(Boolean)?this.z:[4,4,4,4],H*.675,this.don,this.tut,1.35);
  if(this.ph===1&&!this.don&&P.n!==this.tik){for(let i=0;i<4;i++)if(hypot(P.x-W*(.2+i*.2),P.y-H*.675)<42*u){this.tut[i]=this.tut[i]?0:1;A.hit(1500,.05,.35,'bandpass',4);this.sec()}}this.tik=P.n;
  if(this.ph&&!this.don&&this.z.some(Boolean))etiket(`Sen ${this.z.reduce((a,b)=>a+b)}`,W*.5,H*.735);if(this.ph>=3&&!this.ro)etiket(`Dümenci ${this.r.reduce((a,b)=>a+b)}`,W*.5,H*.5);
  $('cnt').textContent=`Sen ${this.ben} · Dümenci ${this.o} · Altın ${S.altin}`},out(){cntSil()}},

/* Yolcu kararı */
yolcu:{in(){this.no=(this.no||0)+1;KAYITD.yaz('yolcu');const o=this.o=YOLCU[S.yer];this.sec=null;this.g=0;this.c=0;say(o.giris);hint('');acts();A.mix(.08,.1);sonra(this,3000,()=>this.sec==null&&acts([o.evet,()=>this.karar(true),'go'],[o.hayir,()=>this.karar(false)]))},
 karar(b){const o=this.o;this.sec=b;S[o.k]=b;if(b){S.itibar++;A.tone(392,1.6,.07);A.tone(494,2,.06)}acts();say(b?o.e:o.h);sonra(this,3600,()=>acts([S.yer?'Limana yanaş':'Yola çık',()=>{if(S.yer){S.hak=2;go('iskele')}else go('yildiz')},'go']))},
 draw(dt){suSesi(dt);this.g=min(1,this.g+dt*.6);if(this.sec!=null)this.c=min(1,this.c+dt*.5);g.drawImage(gokArka('aksam',.46),0,0,W,H);deniz('aksam',.46,0,5);
  // yakın güverte
  const y=H*.78+sin(T*.9)*3*u;g.save();g.translate(0,y);g.rotate(sin(T*.8)*.012);cizgi(g,'#5b3826',15*u,W*.5,0,W*.5,-H);g.fillStyle='#e9d3a0';g.beginPath();g.moveTo(-20,-H*.42);g.quadraticCurveTo(W*.5,-H*.33+sin(T)*5*u,W+20,-H*.42);g.lineTo(W+20,-H);g.lineTo(-20,-H);g.fill();g.fillStyle='#b8412a';for(const q of [.12,.42,.72]){g.beginPath();g.moveTo(W*q,-H*.385-20*u);g.lineTo(W*q,-H);g.lineTo(W*(q+.13),-H);g.lineTo(W*(q+.13),-H*.385-20*u);g.fill()}
  g.fillStyle='#b89560';g.fillRect(-20,-44*u,W+40,44*u);g.strokeStyle='#7a5a34';g.lineWidth=2*u;g.beginPath();for(let i=-1;i<W/(24*u)+1;i++){g.moveTo(i*24*u,0);g.lineTo((i+1)*24*u,-44*u);g.moveTo((i+1)*24*u,0);g.lineTo(i*24*u,-44*u)}g.stroke();cizgi(g,'#7b4529',8*u,-20,-44*u,W+20,-44*u);g.fillStyle='#96633f';g.fillRect(-20,0,W+40,H*.4);for(let i=0;i<6;i++)cizgi(g,'#6b4028',2*u,-20,(14+i*22)*u,W+20,(14+i*22)*u);
  for(let i=0;i<3;i++)mal(g,i%2?'su':'recine',W*(.42+i*.09),8*u,1.05*u);
  insan(g,W*.22,30*u,1.6*u,{...KAPTAN,t:T});const v=this.sec===false?1-this.c:this.g,otur=this.sec===true&&this.c>.4;insan(g,lerp(W*1.2,W*.78,v),30*u,1.6*u,{...this.o.kisi,t:T,dir:this.sec===false?1:-1,move:!otur&&v>0&&v<1?1:0,pose:otur?'otur':'dur'});
  g.restore();g.fillStyle='#2a104022';g.fillRect(0,0,W,H)}},

/* Yıldızla yön: gökte Ayı'yı bul, yedi yıldızı bağla */
yildiz:{in(){this.no=(this.no||0)+1;KAYITD.yaz('yildiz');this.gx=.52;this.gy=0;this.l=null;this.bag=[];this.son=0;this.t=0;this.gor=0;this.tik=P.n;this.s=[];const r=seeded(7);for(let i=0;i<430;i++)this.s.push([r()*3,r()*.72,.5+r()*1.2,r()]);say('Kara görünmüyor. Yolu yıldızlar söyler.\nHiç batmayan Ayı\'yı bul.');hint('Göğü parmağınla sürükle, yedi parlak yıldızı ara');acts();A.mix(.06,0)},
 A:[[0,0],[.17,.035],[.29,.085],[.42,.13],[.45,.245],[.66,.235],[.68,.1]],
 yer(i){const [a,b]=this.A[i],k=min(W,440*u);return[(1.72-this.gx)*W+a*k*1.02,H*.27+b*k*1.02]},
 draw(dt){suSesi(dt);this.t+=dt;if(!this.son){if(P.on){if(this.l&&!this.dur)this.gx=clamp(this.gx-(P.x-this.l.x)/W,0,2);this.l={x:P.x,y:P.y}}else this.l=null}else{const hd=1.72+.35*min(W,440*u)/W-.5;this.gx=lerp(this.gx,clamp(hd,0,2),dt*2)}
  const uf=.74,q=g.createLinearGradient(0,0,0,H*uf);q.addColorStop(0,'#060b22');q.addColorStop(.6,'#142252');q.addColorStop(1,'#33467c');g.fillStyle=q;g.fillRect(0,0,W,H);
  // samanyolu
  g.save();g.translate((.95-this.gx)*W,H*.3);g.rotate(-.7);for(let i=0;i<9;i++){g.globalAlpha=.05;yuvar(g,'#c9d6ff',(i-4)*70*u,sin(i)*10*u,120*u,(26+i%3*13)*u)}g.restore();g.globalAlpha=1;
  for(const [a,b,c,d] of this.s){const X=(a-this.gx)*W;if(X<-5||X>W+5)continue;g.globalAlpha=.35+.5*abs(sin(T*(.5+d)+d*9));yuvar(g,d>.8?'#ffd9b0':'#eaf0ff',X,b*H,c*u)}g.globalAlpha=1;
  const n=this.bag.length;if(n>1){g.strokeStyle='#ffe7a0';g.lineWidth=2.2*u;g.beginPath();this.bag.forEach((i,j)=>g[j?'lineTo':'moveTo'](...this.yer(i)));if(this.son)g.lineTo(...this.yer(3));g.stroke()}
  if(this.son){const k=clamp(this.t*.5);g.save();g.globalAlpha=k*.5;const [ax,ay]=this.yer(0),z=min(W,440*u);g.strokeStyle=g.fillStyle='#cdd9ff';g.lineWidth=2*u;g.lineJoin='round';g.beginPath();const p=[[-.02,-.02],[.2,-.02],[.32,.03],[.45,.06],[.68,.05],[.8,.06],[.84,.02],[.88,.07],[.95,.13],[.93,.17],[.82,.19],[.74,.25],[.76,.42],[.7,.42],[.66,.29],[.5,.3],[.48,.43],[.42,.43],[.42,.27],[.33,.18],[.18,.1],[-.02,-.02]];p.forEach(([a,b],i)=>g[i?'lineTo':'moveTo'](ax+a*z*1.02,ay+b*z*1.02));g.stroke();g.globalAlpha=k*.1;g.fill();g.restore()}
  let gorunen=0;for(let i=0;i<7;i++){const [X,Y]=this.yer(i),sec=this.bag.includes(i),r=(sec?5.4:4.4)*u*(1+sin(T*3+i)*.12);if(X>0&&X<W)gorunen++;const z=g.createRadialGradient(X,Y,0,X,Y,r*4.4);z.addColorStop(0,sec?'#ffe7a0aa':'#ffffff88');z.addColorStop(1,'#ffffff00');g.fillStyle=z;g.fillRect(X-r*5,Y-r*5,r*10,r*10);yuvar(g,sec?'#ffe7a0':'#ffffff',X,Y,r)}
  if(gorunen>5&&!this.gor){this.gor=1;say('İşte orada: yedi parlak yıldız.');hint('Yıldızlara baştan sona dokun, birbirine bağla')}
  this.dur=0;if(P.on&&!this.son){for(let i=0;i<7;i++){const [X,Y]=this.yer(i);if(hypot(P.x-X,P.y-Y)<34*u){this.dur=n>0;const s=this.bag;if(!s.includes(i)&&(s.length===0?i===0||i===6:abs(i-s[s.length-1])===1)){s.push(i);this.dur=1;A.tone([294,330,392,440,494,587,659][s.length-1],1.6,.08,'triangle');A.tone([294,330,392,440,494,587,659][s.length-1]*2,1,.02)}}}
   if(this.bag.length===7){this.son=1;this.t=0;P.on=false;if(this.bag[0]===6)this.bag.reverse();hint('');say('Ayı bütün gece kutbun çevresinde döner.\nSağında tut, batıya gidersin.');saz([294,392,494,587,784],200);sonra(this,4600,()=>acts(['Dümeni kır',()=>{S.yer=1;go('seyir')},'go']))}}
  // deniz ve gemi
  const qq=g.createLinearGradient(0,H*uf,0,H);qq.addColorStop(0,'#33467c');qq.addColorStop(1,'#080f28');g.fillStyle=qq;g.fillRect(0,H*uf,W,H);dalgaKat(H*.76,2*u,40*u,.7,'#22356a',1);gemi(g,W*.5,H*.81+sin(T)*3*u,.5*u,{t:T,a:sin(T*.8)*.03,renk:['#8a8fb0','#5a4468'],kisi:guverte()});dalgaKat(H*.812,4*u,60*u,.8,'#16264f',2);dalgaKat(H*.88,6*u,80*u,.9,'#0d1a3c',3)}},

/* Balmumu tablete yazmak */
tablet:{in(){this.no=(this.no||0)+1;KAYITD.yaz('tablet');this.str=null;this.son=0;say('Son gece. Balmumu kaplı tabletini açtın.\nEvde bekleyene bir şey yaz ya da çiz.');hint('Parmağınla balmumuna kazı');A.mix(.05,.2);this.ui()},
 k(){const k=min(W*.43,H*.3);return{k,x:W/2,y:H*.47}},
 ui(){acts(['Balmumunu düzle',()=>{S.yazi=[];this.ui()},'',!S.yazi.length],['Tableti kapat',()=>{this.son=1;acts();hint('');A.hit(500,.12,.6);say('Tableti kapatıp bir küpün içine,\nnarların arasına koydun.\nEn güvenli yer orası.');sonra(this,3600,()=>acts(['Uyu',()=>go('firtina'),'go']))},'go',!S.yazi.length])},
 draw(dt){suSesi(dt);const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2a1418');q.addColorStop(1,'#4a2a1e');g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<9;i++)cizgi(g,'#1c0e1244',3*u,0,H*(.05+i*.115),W,H*(.06+i*.115));const o=this.k(),h=o.k*1.3,x0=o.x-o.k*1.04,y0=o.y-h/2;
  g.save();g.translate(sin(T*.8)*2*u,0);yuvar(g,'#0005',o.x,o.y+h*.56,o.k*1.05,14*u);tabletCiz(g,o.x,o.y,o.k,1);yaziCiz(g,x0+1.2,y0+1.6,o.k*2.08,'#ffe7a088',.014);yaziCiz(g,x0,y0,o.k*2.08,'#7a4a12',.013);g.restore();
  const w=o.k*2.08,ic=P.x>x0+o.k*.08&&P.x<x0+w-o.k*.08&&P.y>y0+h*.06&&P.y<y0+h*.94&&S.yazi.length<60;if(P.on&&ic&&!this.son){const p=[(P.x-x0)/w,(P.y-y0)/w];if(!this.str){this.str=[p];S.yazi.push(this.str);this.ui();hint('')}else{const l=this.str[this.str.length-1];if(hypot(p[0]-l[0],p[1]-l[1])>.006){this.str.push(p);if(random()<.25)A.hit(2600,.05,.08,'bandpass',4)}}}else this.str=null;
  if(P.on&&ic&&!this.son){g.save();g.translate(P.x,P.y);g.rotate(-.9);cizgi(g,'#efe4cc',6*u,4*u,0,84*u,0);cizgi(g,'#a8906a',2*u,0,0,8*u,0);g.restore()}
  const lx=W*.86,ly=H*.735;yuvar(g,'#a8603c',lx,ly,26*u,9*u);yuvar(g,'#6b3524',lx,ly-3*u,18*u,5*u);flame(g,lx-18*u,ly-5*u,.32*u,T);dark(.5,[[o.x,o.y,o.k*2.1*flick()],[lx,ly-10*u,90*u]],'#ffb060')}},

/* Fırtına: gemiyi doğrult */
firtina:{in(){this.no=(this.no||0)+1;KAYITD.yaz('firtina');this.t=0;this.a=0;this.v=0;this.su=0;this.ph=0;this.sim=0;this.sor=0;this.yag=[];say(S.kilavuz?'Kılavuz haklı çıktı.\nYelkeni vaktinde indirdiniz, ama deniz kudurdu.':'Bir uğultu. Gök bir anda karardı.\nYelken yırtılıyor!');hint('Gemi bir yana yatınca parmağını öbür yana götür');acts();A.mix(.34,0);A.hit(80,1.6,.9,'lowpass')},
 kir(){this.ph=2;this.t2=0;hint('');acts();P.on=false;A.hit(60,1.6,1,'lowpass');A.hit(900,.5,.8);say('Kayalar! Omurga çatladı.');S.suOran=this.su;sonra(this,3600,()=>go('kurtar'))},
 at_(b){S.atti=b;acts();this.sor=2;hint('Gemi bir yana yatınca parmağını öbür yana götür');if(b){this.su=max(0,this.su-.3);A.hit(200,.7,.8,'lowpass');say('Külçelerin yarısı denize gitti.\nGemi biraz doğruldu.')}else say('“Yük batarsa ben de batarım” dedin.\nTayfa sustu.')},
 draw(dt){this.t+=dt;const hm=this.ph===2?1:1;if(random()<dt*.28||(this.ph===2&&this.t2<.1)){this.sim=1;setTimeout(()=>A.hit(rnd(50,90),2,.8,'lowpass'),rnd(100,700))}this.sim=max(0,this.sim-dt*2.6);
  const guc=(.75+min(1,this.t/26)*.85)*(S.kilavuz?.82:1)*(S.atti?.85:1),dal=(sin(this.t*.9)+sin(this.t*1.57+1)*.8+sin(this.t*.41)*.6)*guc;
  if(this.ph<2){const c=P.on?clamp((P.x-W/2)/(W*.4),-1,1)*2.3:0;this.v+=(dal*1.05+c-this.a*1.2-this.v*1.3)*dt;this.a+=this.v*dt;if(abs(this.a)>.95){this.a=.95*Math.sign(this.a);this.v*=-.2}const y=abs(this.a);if(y>.4)this.su=min(1,this.su+dt*(y-.3)*.3);else this.su=max(0,this.su-dt*.012);
   if(this.sor===0&&this.t>11){this.sor=1;say('Gemi çok ağır.\nTayfa bağırıyor: “Yükü atalım mı?”');acts(['Yükü denize at',()=>this.at_(true),'go'],['Yüke dokunma',()=>this.at_(false)])}
   $('cnt').textContent=`Ambarda su: %${Math.round(this.su*100)}`;if((this.t>31&&this.sor===2)||this.su>=1||this.t>42){if(S.atti==null)S.atti=false;this.kir()}}else{this.t2+=dt;this.a=lerp(this.a,-.62,dt*1.2)}
  const sars=this.ph===2?max(0,1-this.t2)*9*u:0;g.save();g.translate(rnd(-1,1)*sars,rnd(-1,1)*sars);g.drawImage(gokArka('kotu',.4,1.6),0,0,W,H);if(this.sim>0){g.fillStyle=`rgba(200,215,255,${this.sim*.5})`;g.fillRect(0,0,W,H);if(this.sim>.35){g.strokeStyle='#f2f5ff';g.lineWidth=2.6*u;g.beginPath();let X=W*(.2+.6*zar(this.t|0)),Y=0;g.moveTo(X,Y);for(let i=0;i<8;i++){X+=(zar(i+(this.t|0))-.5)*60*u;Y+=H*.052;g.lineTo(X,Y)}g.stroke()}}
  deniz('kotu',.4,0,4,2.6);if(this.ph===2){g.fillStyle='#07090e';g.beginPath();g.moveTo(W*.7,H*.74);g.lineTo(W*.76,H*.5);g.lineTo(W*.84,H*.56);g.lineTo(W*.92,H*.38);g.lineTo(W*1.05,H*.3);g.lineTo(W*1.05,H*.8);g.fill()}
  const y=H*.63+sin(this.t*1.3)*22*u*guc+this.su*24*u+(this.ph===2?this.t2*24*u:0);gemi(g,W*.5+(this.ph===2?min(1,this.t2)*40*u:sin(this.t*.6)*20*u),y,1.16*u,{t:T*2,a:-this.a*-.62,yelken:S.kilavuz?.08:.45,kirik:this.ph===2,kisi:guverte(),renk:['#a89a80','#7a3428']});
  if(abs(this.a)>.42)for(let i=0;i<3;i++)spark(W*.5+Math.sign(this.a)*rnd(70,140)*u,y-rnd(0,30)*u,rnd(-120,120)*u,rnd(-240,-60)*u,rnd(.4,.9),'#cfe0ea',rnd(1.5,4),500);
  deniz('kotu',.4,4,8,3);drawParts(dt);g.strokeStyle='#b8ccd8';g.lineWidth=1.2*u;g.globalAlpha=.35;g.beginPath();for(let i=0;i<70;i++){const X=((zar(i)*1.4*W-T*260*u*(1+zar(i+.5)))%(W*1.4)+W*1.4)%(W*1.4)-W*.2,Y=(zar(i+.2)*H+T*900*u*(1+zar(i+.7)*.4))%H;g.moveTo(X,Y);g.lineTo(X-7*u,Y+22*u)}g.stroke();g.globalAlpha=1;
  if(this.ph<2){const bx=W*.2,w=W*.6,Y=H*.235;cizgi(g,'#0008',8*u,bx,Y,bx+w,Y);cizgi(g,'#8fd0a0',8*u,W/2-w*.2,Y,W/2+w*.2,Y);yuvar(g,abs(this.a)>.4?'#ff7a5a':'#fff6e6',W/2+clamp(this.a,-1,1)*w/2,Y,9*u)}g.restore();
  if(this.ph===2&&this.t2>2.2){g.fillStyle=`rgba(6,8,14,${clamp((this.t2-2.2))})`;g.fillRect(0,0,W,H)}},out(){cntSil()}},

/* Sudakileri topla */
kurtar:{in(){this.no=(this.no||0)+1;this.t=9+S.tekne*1.3+(S.kilavuz?3:0)+(S.atti?3:0)-(S.suOran||0)*5;this.x=W*.5;this.y=H*.6;this.son=0;this.b=[];this.sim=0;const yer=[[.14,.4],[.84,.45],[.2,.78],[.86,.76],[.5,.34],[.6,.86]];TAYFA.forEach((q,i)=>this.b.push({...q,ad:i,X:yer[i][0]*W,Y:yer[i][1]*H,f:i*1.7}));if(S.savasci)this.b.push({...SAVASCI,ad:'savasci',X:yer[4][0]*W,Y:yer[4][1]*H,f:9});if(S.cocuk)this.b.push({...COCUK,ad:'cocuk',X:yer[5][0]*W,Y:yer[5][1]*H,f:11,birlik:!!S.savasci});S.bas=this.b.length;this.al=[];say(S.savasci&&S.cocuk?'Gemi gitti. Savaşçı, çocuğu\nomzuna almış yüzüyor.':'Gemi gitti. Sandaldasın.\nKaranlıkta sesler var.');hint('Sandalı seslere doğru sür');acts();A.mix(.3,0);if(S.savasci&&S.cocuk){const c=this.b.find(q=>q.ad==='cocuk'),s=this.b.find(q=>q.ad==='savasci');c.X=s.X+20*u;c.Y=s.Y-10*u}},
 bitir(){this.son=1;P.on=false;S.kurtulan=this.al.length;S.cocukKurtuldu=this.al.some(q=>q.ad==='cocuk');S.savasciKurtuldu=this.al.some(q=>q.ad==='savasci');S.tayfaKurtuldu=this.al.map(q=>q.ad).filter(q=>q<4);hint('');A.mix(.14,0);say(this.al.length===S.bas?'Hepsi sandalda. Tek kişi eksik değil.':this.al.length?`${this.al.length} kişi sandalda.\nSonra başka ses gelmedi.`:'Kimseye yetişemedin.\nSesler birer birer sustu.');sonra(this,3200,()=>acts(['Kıyıya kürek çek',()=>go('kiyi'),'go']))},
 draw(dt){if(random()<dt*.3){this.sim=1;setTimeout(()=>A.hit(rnd(50,90),1.8,.6,'lowpass'),500)}this.sim=max(0,this.sim-dt*2);const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#1c2c38');q.addColorStop(1,'#0c1820');g.fillStyle=q;g.fillRect(0,0,W,H);for(let i=0;i<11;i++){const Y=H*(.16+i*.082);dalgaKat(Y,9*u,60*u,1.1+(i%3)*.2,i%2?'#1b303c':'#152732',i)}
  if(!this.son){this.t-=dt;if(P.on){const dx=P.x-this.x,dy=P.y-this.y,d=hypot(dx,dy),v=min(d,172*u*dt);if(d>5){this.x+=dx/d*v;this.y+=dy/d*v;if(abs(dx)>5)this.dir=dx>0?1:-1}}this.x=clamp(this.x,50*u,W-50*u);this.y=clamp(this.y,H*.27,H*.86);
   if(random()<dt*.9){const k=this.b[random()*this.b.length|0];if(k)A.tone(rnd(300,460),.5,.03,'sawtooth')}
   for(const k of this.b){if(!k.al&&hypot(k.X-this.x,(k.Y-this.y))<54*u){k.al=1;this.al.push(k);A.tone(392+this.al.length*40,.9,.08,'triangle');say(k.ad==='cocuk'?'Çocuk koluna yapıştı, bırakmadı.':k.ad==='savasci'?'Savaşçı kılıcını denize bıraktı,\nelini sana uzattı.':['Seni ilk o gördü, eline sarıldı.','“Kaptan!” dedi, sesi çıkmadı.','Bir küpe tutunmuştu.','Yaşlı tayfa hâlâ dua ediyordu.'][k.ad])}}
   $('cnt').textContent=`Sandalda: ${this.al.length} / ${S.bas} · ${Math.ceil(max(0,this.t))}`;if(this.t<=0||this.al.length===S.bas)this.bitir()}
  for(let i=0;i<7;i++){const X=zar(i+3)*W+sin(T*.5+i)*14*u,Y=H*(.3+zar(i+.5)*.55)+sin(T*1.2+i)*7*u;if(i%2)cizgi(g,'#5b3826',7*u,X-20*u,Y,X+22*u,Y+6*u);else mal(g,'recine',X,Y,.7*u,{a:1.3+sin(T+i)*.2})}
  for(const k of this.b)if(!k.al){const Y=k.Y+sin(T*1.6+k.f)*8*u,X=k.X+sin(T*.7+k.f)*9*u;if(!this.son)insan(g,X,Y+22*u,1.05*u,{...k,pose:'yuz',t:T+k.f});g.globalAlpha=.8;yuvar(g,'#1a2f3b',X,Y+20*u,30*u,8*u);g.strokeStyle='#a9c4d0';g.lineWidth=1.5*u;g.beginPath();g.ellipse(X,Y+14*u,(18+(T*18+k.f*9)%22)*u,6*u,0,0,TAU);g.globalAlpha=.4;if(!this.son)g.stroke();g.globalAlpha=1}
  const y=this.y+sin(T*1.8)*6*u;this.al.forEach((k,i)=>insan(g,this.x+(i-(this.al.length-1)/2)*17*u,y+6*u,.72*u,{...k,pose:'otur',t:T+i}));insan(g,this.x-46*u*(this.dir||1),y+4*u,.8*u,{...KAPTAN,pose:'otur',dir:this.dir||1,t:T});g.fillStyle='#5b3322';g.beginPath();g.moveTo(this.x-74*u,y-16*u);g.quadraticCurveTo(this.x,y+34*u,this.x+74*u,y-16*u);g.quadraticCurveTo(this.x,y+4*u,this.x-74*u,y-16*u);g.fill();cizgi(g,'#a8683c',3*u,this.x-73*u,y-15*u,this.x-30*u,y-2*u,this.x+30*u,y-2*u,this.x+73*u,y-15*u);
  const L=[[this.x,y-14*u,150*u*flick()]];for(const k of this.b)if(!k.al)L.push([k.X,k.Y,58*u,.6]);dark(max(.1,.72-this.sim*.6),L,'#ffb060');flame(g,this.x+66*u*(this.dir||1),y-20*u,.2*u,T);
  g.strokeStyle='#b8ccd8';g.lineWidth=1.1*u;g.globalAlpha=.25;g.beginPath();for(let i=0;i<50;i++){const X=zar(i)*W*1.1,Y=(zar(i+.2)*H+T*800*u)%H;g.moveTo(X,Y);g.lineTo(X-5*u,Y+18*u)}g.stroke();g.globalAlpha=1},out(){cntSil()}},

/* Sabah kıyıda */
kiyi:{in(){this.no=(this.no||0)+1;KAYITD.yaz('kiyi');hint('');acts();A.mix(.07,.35);const c=S.cocuk&&!S.cocukKurtuldu;say(S.kurtulan===S.bas?'Sabah. Herkes ateşin başında.\nGemi, yük ve tablet dipte.':S.kurtulan?'Sabah. Ateşin çevresinde\neksik yerler var.':'Sabah. Kıyıda bir ateş yaktın.');sonra(this,3800,()=>{say(c?'Çocuğu öğlene doğru kıyıda buldun.\nBir tahtaya sarılmış uyuyordu.':S.savasciKurtuldu?'Savaşçı denize baktı:\n“Borcumu ödedim sayılır” dedi.':'Yazdığın şeyi kimse okuyamayacak.\nBuna en çok sen üzüldün.');if(c)this.gel=1;sonra(this,3800,()=>acts(['Yürü',()=>go('asirlarDeniz'),'go']))})},
 draw(dt){suSesi(dt);g.drawImage(gokArka('safak',.5,2),0,0,W,H);deniz('safak',.5,0,4,.8);const q=g.createLinearGradient(0,H*.68,0,H);q.addColorStop(0,'#d8a884');q.addColorStop(1,'#7a5048');g.fillStyle='#fff2dc66';g.beginPath();g.moveTo(0,H*(.69+sin(T*.8)*.006));g.bezierCurveTo(W*.3,H*.67,W*.7,H*.71,W,H*(.685+sin(T*.8)*.006));g.lineTo(W,H);g.lineTo(0,H);g.fill();g.fillStyle=q;g.beginPath();g.moveTo(0,H*.705);g.bezierCurveTo(W*.3,H*.685,W*.7,H*.725,W,H*.7);g.lineTo(W,H);g.lineTo(0,H);g.fill();
  for(let i=0;i<4;i++)cizgi(g,'#6b4028',7*u,W*(.1+i*.25),H*(.72+i%2*.02),W*(.1+i*.25)+34*u,H*(.725+i%2*.02)-7*u);mal(g,'recine',W*.88,H*.76,.9*u,{a:1.4});
  const x=W*.5,y=H*.82;const ks=[KAPTAN,...sahipler()];ks.forEach((k,i)=>{const n=ks.length,a=PI*(1.08-(i+.5)/n*1.16),X=x+cos(a)*W*.36,Y=y-sin(a)*22*u+8*u;golge(X,Y,20*u);insan(g,X,Y,1.1*u,{...k,pose:'otur',dir:X<x?1:-1,t:T+i})});hearth(g,x,y+8*u,.7*u,true);flame(g,x,y+6*u,.75*u,T)}},

/* 3.300 yıl: deniz dibinden */
asirlarDeniz:{in(){this.no=(this.no||0)+1;this.t=0;this.i=-1;$('year').hidden=false;say('');hint('');acts();A.mix(.06,0);
  this.ev=[[-1320,'Gemi dibe oturdu.\nIşık az, su soğuk.'],[-1180,'Ugarit yandı.\nSeni bekleyen liman artık yok.'],[-750,'Bir ozan, evine dönemeyen\nbir denizciyi anlatıyor.'],[120,'Roma gemileri üstünden geçiyor.'],[1521,'Piri Reis bu kıyıları çizdi.\nSeni haritaya koymadı.'],[1923,'Yukarıda yeni bir ülke kuruldu.'],[1982,'Bir sünger dalgıcı dipte\n“kulaklı bisküviler” gördü.'],[1984,'Bir tekne demirledi. Kazı başlıyor.']]},
 out(){$('year').hidden=true},
 draw(dt){this.t+=dt*(P.on?2:1);const sg=3.2,n=this.ev.length,i=min(n-1,this.t/sg|0),k=clamp((this.t-i*sg)/sg),e=this.ev[i],nx=this.ev[min(n-1,i+1)],yil=Math.round(lerp(e[0],nx[0],ease(clamp((k-.45)/.55))));$('year').textContent=(yil<0?'MÖ ':'')+max(1,abs(yil));if(i!==this.i){this.i=i;say('');sonra(this,60,()=>say(e[1]));A.tone([147,131,165,196,220,262,294,392][i],3.6,.09)}
  const yas=clamp(this.t/(sg*(n-1))),sy=H*.42,gun=calm?.3:.5-.5*sin(this.t*2);let q=g.createLinearGradient(0,0,0,sy);q.addColorStop(0,'#4f9ab8');q.addColorStop(1,'#f0dcb0');g.fillStyle=q;g.fillRect(0,0,W,sy+20);
  // üstten geçen gemiler
  const X=((this.t%sg)/sg*1.5-.25)*W,Y=sy+3*u+sin(T*2)*2*u,L=(col,renk)=>gemi(g,X,Y,.42*u,{t:T,renk});if(i===1||i===2)L(0,['#efe6d6','#4d6a86']);else if(i===3){gemi(g,X,Y,.52*u,{t:T,renk:['#f6efe0','#a8321f']})}else if(i===4||i===5){g.save();g.translate(X,Y);g.scale(.5*u,.5*u);g.fillStyle='#4a2a20';g.beginPath();g.moveTo(-90,-22);g.quadraticCurveTo(0,26,98,-30);g.lineTo(70,-8);g.fill();for(const [a,b] of [[-34,86],[24,112]]){cizgi(g,'#3a2018',4,a,-8,a,-b);g.fillStyle='#fbf3e2';g.beginPath();g.moveTo(a-34,-22);g.quadraticCurveTo(a+18,-b*.7,a+14,-b-16);g.lineTo(a+36,-24);g.fill()}g.restore()}else if(i>5){const xx=i>6?lerp(W*1.2,W*.55,ease(clamp(k*2))):X;g.save();g.translate(xx,Y);g.scale(.62*u,.62*u);g.fillStyle='#f4efe4';g.beginPath();g.moveTo(-70,-24);g.lineTo(82,-32);g.quadraticCurveTo(64,8,50,10);g.lineTo(-62,10);g.fill();g.fillStyle='#2f6f8c';g.fillRect(-62,0,116,8);g.fillStyle='#e0d8c8';g.fillRect(-34,-52,46,28);g.fillStyle='#4a7a92';g.fillRect(-28,-46,34,12);cizgi(g,'#8a7a66',3,30,-28,30,-78);g.restore();if(i>6)cizgi(g,'#efe0bd88',1.4*u,xx+30*u,sy,xx+60*u,H*.8)}
  // su kesiti
  q=g.createLinearGradient(0,sy,0,H);q.addColorStop(0,'#3aa0b0');q.addColorStop(.4,'#17608a');q.addColorStop(1,'#071c3a');g.fillStyle=q;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W+12;x+=12)g.lineTo(x,sy+sin(x/(30*u)+T*1.6)*3*u);g.lineTo(W,H);g.fill();
  g.globalCompositeOperation='lighter';for(let j=0;j<5;j++){const x=W*(.1+j*.2)+sin(this.t*.8+j)*20*u;g.fillStyle=`rgba(170,235,230,${.05*(1-gun*.7)})`;g.beginPath();g.moveTo(x,sy);g.lineTo(x+26*u,sy);g.lineTo(x+70*u,H*.86);g.lineTo(x-50*u,H*.86);g.fill()}g.globalCompositeOperation='source-over';
  baliklar(0,this.i+2,H*.56,9,'#bfe0dc',60);baliklar(0,this.i+7,H*.67,7,'#e8b468',-48);
  // yamaç ve batık
  g.fillStyle='#274048';g.beginPath();g.moveTo(0,H);g.lineTo(0,H*.66);g.bezierCurveTo(W*.2,H*.7,W*.3,H*.8,W*.55,H*.82);g.bezierCurveTo(W*.8,H*.84,W*.9,H*.9,W,H*.92);g.lineTo(W,H);g.fill();
  const in_=clamp(this.t/2.6),bx=W*.52,by=lerp(sy+40*u,H*.8,ease(in_)),ah=clamp(1-(yas-.05)*2.6);if(ah>0)gemi(g,bx,by,.98*u,{t:T,a:.2*in_+.1,kirik:1,alpha:ah});
  if(in_>=1){const esya=S.yuk.filter(Boolean);esya.forEach((m,j)=>{const eX=bx+(j-(esya.length-1)/2)*30*u,eY=H*(.805+(eX/W-.3)*.07)+(j%2)*11*u;if(S.atti&&m==='bakir'&&j%2)return;mal(g,m,eX,eY,.62*u,{eski:yas>.12,a:(zar(j)-.5)*1.4})});mal(g,'capa',W*.26,H*.795,.8*u,{a:-.4})}
  g.globalAlpha=1;g.fillStyle='#6f7f72';g.globalAlpha=.75;g.beginPath();const kum=H*lerp(.875,.822,yas);g.moveTo(0,H);g.lineTo(0,kum-H*.03);g.bezierCurveTo(W*.3,kum-H*.01,W*.6,kum+H*.012,W,kum+H*.07);g.lineTo(W,H);g.fill();g.globalAlpha=1;
  g.lineCap='round';for(let j=0;j<34;j++){const x=zar(j+2)*W,y=kum+(x/W)*H*.07-H*.012+zar(j)*H*.05,h=(14+zar(j+.4)*34)*u*clamp(yas*1.6-zar(j+.7)*.5);if(h<2)continue;g.strokeStyle=j%3?'#4f8a5c':'#7aa05a';g.lineWidth=3*u;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+sin(T+j)*7*u,y-h*.6,x+sin(T*1.1+j)*12*u,y-h);g.stroke()}
  g.fillStyle=`rgba(8,14,46,${gun*.34})`;g.fillRect(0,0,W,H);if(this.t>n*sg-.2)go('batik')}},

/* Kazı dalışı */
batik:{in(){this.no=(this.no||0)+1;this.boy=H*2.9;this.duvar=kayaDuvar(this.boy,97,.3);this.x=W*.5;this.y=H*.3;this.cam=0;this.vx=this.vy=0;this.dir=1;this.a=0;this.ph=0;this.bul=0;this.hold=0;this.w=0;this.idle=0;this.t=0;const b=k=>yukSay(k)>0,e=[];
  if(b('bakir'))e.push({k:'bakir',n:yukSay('bakir')*2+(S.atti?-1:2),t:S.atti?'Bakır külçeler. Bir kısmı yamacın\nçok yukarısında, tek tek atılmış gibi.':'Kulaklı bakır külçeler. Hâlâ sıra sıra,\nsenin dizdiğin gibi.'});
  e.push({k:'capa',n:2,t:S.dalisDip?'Taş çapalar. Bir gün dipte gördüğün\no yosunlu çapaya ne kadar benziyorlar.':'Taş çapalar. Üzerlerindeki delik\nhâlâ ip bekliyor.'});
  if(b('kalay'))e.push({k:'kalay',n:2,t:'Kalay külçe. Çoğu çözünüp\ndiş macunu gibi olmuş.'});
  if(b('cam'))e.push({k:'cam',n:3,t:'Mavi cam. Feneri tutunca\ndenizin içinde ikinci bir gök açıldı.'});
  if(b('recine'))e.push({k:'recine',n:3,t:'Bir küpün ağzından koku geldi.\nReçine, 3.300 yıl sonra hâlâ kokuyor.'});
  if(b('fildisi'))e.push({k:'fildisi',n:1,t:'Fildişi. Bu denizin kıyısında\nfil yaşamıyor.'});
  e.push({k:'tarti',n:1,t:S.hile?'Hayvan biçimli ağırlıklar.\nAslanın içi oyulmuş.\nBiri, birini kandırmış.':'Hayvan biçimli ağırlıklar.\nTarttılar: hepsi tam ayarında.'});
  if(S.savasci)e.push({k:'kilic',n:1,t:'Bir kılıç. Gemicilere ait değil,\nbatıdan gelen birinin.'});
  if(S.is.asik)e.push({k:'asik',n:1,t:S.asik>0?'Dört aşık kemiği, parlamış.\nBiri bunları uğur diye taşımış.':'Dört aşık kemiği.\nYolculuk uzun, geceler sıkıcıymış.'});
  if(S.cocuk)e.push({k:'bilezik',n:1,t:'Deniz kabuğundan bir bilezik.\nBir çocuğun bileğine göre.'});
  const N=e.length;this.it=e.map((q,i)=>({...q,x:W*(i%2?.7:.28)+(zar(i*3)-.5)*W*.14,y:H*1.0+(i+.4)/N*(this.boy-H*1.62),d:0}));this.tb={x:W*.5,y:this.boy-H*.3};
  say('1984. Kırk dört metre aşağıda\nbir gemi yatıyor. İn ve bak.');hint('Parmağınla yüz, bulduklarının üstünde dur');acts();A.mix(.02,0)},
 esya(q){const Y=q.y-this.cam;if(Y<-90*u||Y>H+90*u)return;yuvar(g,'#0a182844',q.x,Y+14*u,62*u,18*u);if(q.k==='tarti'){agirlik(g,8,q.x-24*u,Y,.95*u,{eski:1,oyuk:S.hile});agirlik(g,4,q.x+24*u,Y+4*u,.85*u,{eski:1});agirlik(g,2,q.x-2*u,Y+18*u,.8*u,{eski:1});agirlik(g,1,q.x+34*u,Y+22*u,.8*u,{eski:1})}else if(q.k==='asik')[1,3,4,6].forEach((n,i)=>asikCiz(g,q.x+(i-1.5)*25*u,Y+(i%2)*13*u,.62*u,n,i));else for(let i=0;i<q.n;i++)mal(g,q.k,q.x+(i%3-(min(3,q.n)-1)/2)*42*u,Y+(i/3|0)*17*u-(i%2)*4*u,1.02*u,{eski:1,a:q.k==='bakir'?-.12:q.k==='recine'?1.2+i:(zar(i+q.x)-.5)*.8});
  if(!q.al){g.globalAlpha=.5*(1-q.d);yuvar(g,'#8f9a80',q.x+8*u,Y+10*u,52*u,12*u);g.globalAlpha=1}},
 draw(dt){const n=this.it.length;this.t+=dt;if(this.ph<2)yuzdur(this,dt,190,H*.2,this.ph?this.boy-40*u:this.boy-H*.4);else{this.x=lerp(this.x,W*.2,dt*1.5);this.y=lerp(this.y,this.tb.y-H*.2,dt*1.5);this.vx=this.vy=0;this.a*=.95;this.dir=1}
  this.cam=lerp(this.cam,this.ph===2?this.tb.y-H*.5:clamp(this.y-H*.48,0,this.boy-H),1-Math.exp(-dt*4));const cam=clamp(this.cam,0,this.boy-H);this.cam=cam;const der=Math.round(30+(this.y/this.boy)*22);if(!this.ph||this.ph===1)$('cnt').textContent=`${der} metre · Bulunan ${this.bul} / ${n}`;
  g.drawImage(this.duvar,0,cam/1.6,W/1.6,H/1.6,0,0,W,H);for(const q of this.it)this.esya(q);
  {const Y=this.tb.y-cam;if(Y<H+120*u){yuvar(g,'#0a182855',this.tb.x,Y+30*u,90*u,22*u);g.save();g.translate(this.tb.x,Y);g.scale(u,u);g.fillStyle='#8d6650';g.beginPath();g.moveTo(-96,8);g.quadraticCurveTo(-92,-62,-26,-58);g.lineTo(26,-54);g.quadraticCurveTo(94,-58,96,12);g.quadraticCurveTo(0,58,-96,8);g.fill();g.fillStyle='#2c1c1a';g.beginPath();g.ellipse(0,-6,66,34,0,0,TAU);g.fill();for(let i=0;i<7;i++){yuvar(g,'#6b3a34',-50+i*16,14+sin(i*2)*7,8);yuvar(g,'#8a4a40',-52+i*16,12+sin(i*2)*7,4)}g.restore();if(this.ph<2)tabletCiz(g,this.tb.x,Y-10*u,30*u,0)}}
  suPerde(cam,this.boy,'#1f7f9a','#04142c',.86);baliklar(cam,4,H*.7,13,'#cfe6e0',38);baliklar(cam,6,H*1.6,11,'#e8a850',-30);baliklar(cam,9,H*2.3,8,'#8fb4d0',26);
  const dy=this.y-cam,fx=this.x+46*u*this.dir,fy=dy+10*u,fen=min(W*.52,H*.27);
  if(this.ph<2){let on=null;for(const q of this.it){if(q.al)continue;if(hypot(q.x-fx,q.y-cam-fy)<62*u||hypot(q.x-this.x,q.y-cam-dy)<54*u){on=q;q.d+=dt*1.15;if(random()<dt*18)spark(q.x+rnd(-40,40)*u,q.y-cam+rnd(-8,16)*u,rnd(-34,34)*u,rnd(-40,-8)*u,.9,'#b8ae90',rnd(2,5),-12);if(q.d>=1){q.al=1;this.bul++;this.idle=0;hint('');say(q.t);A.tone(392+this.bul*45,1.3,.08);if(q.k==='cam'){A.tone(1175,2,.03);A.tone(1480,2.4,.02)}if(this.bul===n){this.ph=1;sonra(this,4200,()=>{say('En dipte büyük bir küp var.\nİçinde narlar ve küçük, tahta bir şey.');hint('Küpün yanına in')})}}}}
   this.idle+=dt;if(this.ph===1&&hypot(this.tb.x-fx,this.tb.y-cam-fy)<100*u||this.ph===1&&hypot(this.tb.x-this.x,this.tb.y-cam-dy)<80*u){this.ph=2;P.on=false;this.t=0;cntSil();say('Fildişi menteşeli bir tablet. Boş.\nBalmumu çoktan denize karışmış.');hint('');A.tone(196,3,.1);sonra(this,4200,()=>{this.ph=3;hint('Avucunu tabletin üstüne koy ve bekle');say('Ne yazdığını yalnız bir kişi biliyor.')})}
   if(on){g.strokeStyle='#fff6e6';g.lineWidth=3*u;g.beginPath();g.arc(on.x,on.y-cam,46*u,-PI/2,-PI/2+min(1,on.d)*TAU);g.stroke()}}
  const L=[[fx+20*u*this.dir,fy,fen*1.15,.97],[this.x,dy,70*u,.7]];for(const q of this.it)if(q.al)L.push([q.x,q.y-cam,70*u,.4]);if(this.ph===0&&this.idle>7||this.ph===1&&this.t>2){const q=this.ph?this.tb:this.it.filter(q=>!q.al).sort((a,b)=>abs(a.y-this.y)-abs(b.y-this.y))[0];if(q){const Y=q.y-cam,gor=Y>H*.2&&Y<H*.85;if(gor)L.push([q.x,Y,74*u,(.5+.5*sin(T*2.4))*.7]);else{this.ok_=Y<H*.2?-1:1}if(!gor)this.okG=1;else this.okG=0}}else this.okG=0;
  if(this.ph>=2)L.push([W*.5,this.tb.y-cam,H*.36,.95]);
  const gz=clamp(cam/(H*.7));dark(.86*gz*(1-this.w*.9)+.02,L,'#bcd8ff');g.globalAlpha=this.ph>=2?clamp(1-this.t):1;if(this.ph<3)dalgic(g,this.x,dy,.98*u,{a:this.a,t:T*(P.on?1:.45),yeni:1,dir:this.dir});g.globalAlpha=1;if(this.ph<2&&random()<dt*4)for(let i=0;i<3;i++)spark(this.x+28*u*this.dir,dy-8*u,rnd(-12,12)*u,-40*u,rnd(1,1.9),'#dffcff',rnd(1.6,4),-110);if(random()<dt*.35)A.hit(rnd(300,500),.7,.12,'bandpass',2);
  if(this.okG&&this.ph<2){const Y=this.ok_<0?H*.24:H*.84,k=sin(T*4)*5*u;g.globalAlpha=.8;g.strokeStyle='#fff6e6';g.lineWidth=4*u;g.lineJoin='round';g.beginPath();g.moveTo(W/2-16*u,Y-8*u*this.ok_+k);g.lineTo(W/2,Y+8*u*this.ok_+k);g.lineTo(W/2+16*u,Y-8*u*this.ok_+k);g.stroke();g.globalAlpha=1}
  drawParts(dt);
  if(this.ph>=2){const Y=this.tb.y-cam-10*u,k=lerp(30*u,min(W*.36,H*.22),ease(clamp(this.t/1.6)));if(this.ph===3&&!this.bitti){const o=P.on&&abs(P.x-W/2)<k*1.3&&abs(P.y-Y)<k;this.hold=o?this.hold+dt:max(0,this.hold-dt*1.4);this.w=clamp((this.hold-.25)/2.6);if(this.w>=1){this.bitti=1;this.w=1;hint('');A.mix(.07,.2);saz([294,392,440,587,494,440,392,294],300,.1);say('Yazın geri geldi.');sonra(this,4600,()=>{say('Yukarıda bir gemi, bütün tayfasıyla\nyoluna devam ediyor.');sonra(this,3800,()=>acts(['Müzedeki yazıyı oku',()=>go('muzeDeniz'),'go']))})}}
   const w=this.w;if(w>0){g.save();g.globalAlpha=w;g.fillStyle=(()=>{const q=g.createLinearGradient(0,0,0,H*.45);q.addColorStop(0,'#ffcf8a');q.addColorStop(1,'#ffcf8a00');return q})();g.fillRect(0,0,W,H*.45);g.restore();gemi(g,W*.5,H*.4+sin(T)*4*u,.74*u,{t:T,a:sin(T*.8)*.03,alpha:w*.95,kisi:guverte()});g.globalAlpha=w*.55;for(let i=0;i<3;i++){g.strokeStyle='#ffe7b8';g.lineWidth=2.4*u;g.beginPath();for(let x=0;x<=W;x+=14)g.lineTo(x,H*(.415+i*.014)+sin(x/(34*u)+T*1.4+i)*4*u);g.stroke()}g.globalAlpha=1}
   const Y2=lerp(Y,H*.62,ease(clamp(this.t/1.6)));this.ty=Y2;yuvar(g,'#0006',W/2,Y2+k*.7,k*1.1,12*u);tabletCiz(g,W/2,Y2,k,0,w);if(this.ph===3&&!this.bitti){g.globalAlpha=(1-w)*(.55+.25*sin(T*3));hand(g,W/2,Y2,.95*u,false,'#f6e7cf');g.globalAlpha=1}}},
 out(){this.duvar=null;this.bitti=0;this.w=0;cntSil()}},

muzeDeniz:{in(){say('');hint('');acts();KAYITD.sil();const c=$('shot').getContext('2d');c.globalAlpha=1;const q=c.createLinearGradient(0,0,0,760);q.addColorStop(0,'#12465e');q.addColorStop(1,'#071c30');c.fillStyle=q;c.fillRect(0,0,1000,760);const z=c.createRadialGradient(500,300,20,500,300,560);z.addColorStop(0,'#7fd0d044');z.addColorStop(1,'#7fd0d000');c.fillStyle=z;c.fillRect(0,0,1000,760);
  const e=[...new Set(S.yuk.filter(k=>k&&k!=='su'))].slice(0,4);c.fillStyle='#0005';c.beginPath();c.ellipse(500,640,430,46,0,0,TAU);c.fill();e.forEach((k,i)=>mal(c,k,500+(i-(e.length-1)/2)*225,590,k==='recine'?5:3.9,{eski:1}));tabletCiz(c,500,265,190,0);if(S.savasci)mal(c,'kilic',860,290,3.4,{eski:1});agirlik(c,8,150,250,3.4,{eski:1,oyuk:S.hile});agirlik(c,2,150,350,3.2,{eski:1});
  const ad=e.map(k=>MAL[k].ad.toLocaleLowerCase('tr')),liste=ad.length>1?ad.slice(0,-1).join(', ')+' ve '+ad[ad.length-1]:ad[0]||'boş küpler',hepsi=S.kurtulan===S.bas;
  const tay=[S.savasci&&'batıdan gelen bir savaşçı',S.cocuk&&'küçük bir çocuk'].filter(Boolean);
  rapor({ad:'Bu tabletin sahibi',tarih:'MÖ 1320 dolayları, Kaş açıkları',p:[
   `Kaptan, doğudan batıya ${liste} taşıyordu. ${S.atti?'Yükün bir kısmı yamacın yukarısına saçılmış. Son anda insanları yükten önemli bulduğu anlaşılıyor.':'Yük, dizildiği gibi duruyor. Son ana kadar tek külçeyi feda etmemiş.'}`,
   S.hile?'Tartı takımındaki aslanın içi oyulmuş. En az bir kez eksik tartmış. Neden yaptığını, sonra pişman olup olmadığını kazı söyleyemiyor.':S.hile===false?'Tartı takımı üç bin yıl sonra yeniden tartıldı: ağırlıkların hepsi doğru. Limanlarda adının iyi anıldığı düşünülüyor.':S.is.terazi?'Tartı takımı elden ele parlamış. Bu kaptan limanda tezgâh başından kalkmamış olmalı.':'Tartı takımı neredeyse hiç aşınmamış. Alışverişten çok denizi seven biri olmalı.',
   `${tay.length?`Gemide ${tay.join(' ve ')} da vardı.`:'Gemide tayfadan başka kimsenin izi yok.'} Batıkta hiç insan kalıntısı bulunmadı. ${hepsi?'Belki de herkes kıyıya ulaştı. Sen bunun doğru olduğunu biliyorsun.':'Kaç kişinin kıyıya çıktığı bilinmiyor. Sen biliyorsun.'}`,
   'Tablet boş. Balmumu erimiş, yazı kaybolmuş. Müzeye gelenler en çok bunun önünde duruyor ve ne yazdığını soruyor.'],
   not:'Kaptan, yolcular ve bu olaylar kurgudur. Gemi ise gerçek: Uluburun batığını 1982\'de Yalıkavaklı sünger dalgıcı Mehmet Çakır buldu ve gördüklerini “kulaklı metal bisküviler” diye anlattı. Kazı 1984\'te başladı, 11 sezon ve 22 binden fazla dalış sürdü. Gemiden yaklaşık 10 ton bakır, 1 ton kalay, mavi cam külçeler, reçine dolu küpler, tartı ağırlıkları, aşık kemikleri ve fildişi menteşeli, balmumu yok olmuş bir tablet çıktı. Eserler Bodrum Sualtı Arkeoloji Müzesi\'nde.'})},
 out(){raporKapat()},draw(){g.fillStyle='#efe5d3';g.fillRect(0,0,W,H)}}
});
const dalgaKat2=(y,a)=>{g.strokeStyle='#eafff8';g.lineWidth=3*u;g.beginPath();for(let x=0;x<=W+10;x+=10)g.lineTo(x,y+sin(x/(26*u)+T*1.8)*a);g.stroke()};
const sahipler=()=>[...(S.tayfaKurtuldu||[]).map(i=>TAYFA[i]),...(S.savasciKurtuldu?[SAVASCI]:[]),...(S.cocuk?[COCUK]:[])];
function limanBitti(){S.yap.push(iz.name+S.yer);S.hak--;go(S.hak>0?'iskele':S.yer?'tablet':'yolcu')}
CAG.deniz={ad:'Akdeniz',yer:'denizde',giris:'baslikDeniz',ilk:'yukle',basla:'Gemiyi yükle',yazi:'MÖ 1320, Akdeniz.\nBir geminin son yolculuğu.',
 devam:()=>{const k=KAYITD.oku();return k&&(()=>{S={...yeniDeniz(),...k.S};go(k.sahne)})}};
