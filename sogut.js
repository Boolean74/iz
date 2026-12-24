/* İz: Söğüt, 1300. index.html'deki ortak çizim, ses ve arayüz yardımcılarını kullanır. */

Object.assign(PAL,{
 sabah:{amp:.62,seed:3,sky:['#5f92a6','#f8d9a4'],far:'#8fa9a6',mid:'#708d72',near:'#577549',gr:['#a39a4c','#565f30'],sun:['#fff0c4',.72,.47]},
 ogle:{amp:.62,seed:3,sky:['#4f8ba6','#dfe3c0'],far:'#8aa8a4',mid:'#6d9070',near:'#5b7c48',gr:['#b5a35c','#6e6433']},
 ay:{amp:.62,seed:3,sky:['#131c3c','#4c5a80'],far:'#38466a',mid:'#2a3654',near:'#202a42',gr:['#38422f','#161d1f'],stars:1},
 asir:{open:1,amp:.62,seed:3,sky:['#5b9ab8','#f5e2b8'],far:'#8aa8a4',mid:'#6d9070',near:'#5b7c48',gr:['#8f9a4e','#4a5a30']}
});

const yeniSogut=()=>({damga:[],ocak:0,suSert:0,vurus:0,enVurus:0,atis:0,gumus:0,araya:null,mev:0,hak:2,koyun:6,erzak:3,itibar:0,eksik:0,is:{},kilim:null,kilimN:0});
const ease=k=>k*k*(3-2*k);
const zar=n=>{const v=sin(n*12.9898+4.1)*43758.5453;return v-Math.floor(v)};
const karis=(a,b,k)=>{const p=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=p(a),y=p(b);return `rgb(${x.map((v,i)=>Math.round(lerp(v,y[i],k))).join()})`};
const saz=(notalar,ara=190,ses=.09)=>notalar.forEach((f,i)=>f&&setTimeout(()=>{A.tone(f,1.3,ses,'triangle');A.tone(f*2,.5,ses*.25)},i*ara));
const cizgi=(c,col,w,...p)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()};
const yuvar=(c,col,x,y,r,r2=r,a=0)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,r2,a,0,TAU);c.fill()};
// Sahne hâlâ açıksa çalışan gecikmeli iş
const sonra=(sahne,ms,f)=>{const no=sahne.no;setTimeout(()=>scene===sahne&&sahne.no===no&&f(),ms)};

/* ---------- Oyuncunun damgası ---------- */
function damgaCiz(c,x,y,boy,col,kalin=.09){
 const d=S.damga;if(!d||!d.length)return;
 let a=1,b=1,e=0,f=0;for(const s of d)for(const [m,n] of s){a=min(a,m);b=min(b,n);e=max(e,m);f=max(f,n)}
 const k=boy/max(e-a,f-b,.12),mx=(a+e)/2,my=(b+f)/2;
 c.save();c.strokeStyle=c.fillStyle=col;c.lineWidth=boy*kalin;c.lineCap=c.lineJoin='round';
 for(const s of d){c.beginPath();s.forEach(([m,n],i)=>c[i?'lineTo':'moveTo'](x+(m-mx)*k,y+(n-my)*k));if(s.length<2)c.lineTo(x+(s[0][0]-mx)*k+.1,y+(s[0][1]-my)*k);c.stroke()}
 c.restore()}

/* ---------- İnsan, at, koyun, çadır ---------- */
const SEN={kaftan:'#2f6468',ic:'#e0b566',kusak:'#b8412a',bork:'#f1e6d0'};
function er(c,x,y,s,o={}){ // y = zemin; el = [x,y] dünya koordinatında tutan el
 const {t=0,dir=1,move=0,pose='dur',kaftan,ic,kusak,bork,skin='#bd8058',kadin=0,sakal='#2b1a1a',alpha=1,el,el2}={...SEN,...o};
 c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(s*dir,s);c.lineCap=c.lineJoin='round';
 const yerel=e=>[(e[0]-x)/(s*dir),(e[1]-y)/s];
 const kol=(e,col)=>{const [ex,ey]=yerel(e),sx=2,sy=-62,mx=(sx+ex)/2,my=(sy+ey)/2+7;cizgi(c,col,8.5,sx,sy,mx,my,lerp(mx,ex,.75),lerp(my,ey,.75));cizgi(c,skin,6,lerp(mx,ex,.75),lerp(my,ey,.75),ex,ey)};
 const b=sin(t*1.7)*.7,w=move?sin(t*10)*11:0,dip=pose==='otur'?-26:0;
 const bas=()=>{const hy=-79-dip+b;
  if(kadin){yuvar(c,bork,0,hy,12,13);c.fillStyle=bork;c.beginPath();c.moveTo(-11,hy);c.quadraticCurveTo(-17,hy+20,-12,hy+30);c.lineTo(8,hy+22);c.lineTo(9,hy+4);c.fill();yuvar(c,skin,4.5,hy+1,7,8.5);cizgi(c,kusak,2.5,-6,hy-9,7,hy-10)}
  else{yuvar(c,skin,3,hy,9.5);if(sakal){c.fillStyle=sakal;c.beginPath();c.moveTo(-5,hy+1);c.quadraticCurveTo(-3,hy+15,8,hy+15);c.quadraticCurveTo(14,hy+8,12,hy+3);c.quadraticCurveTo(4,hy+6,-1,hy-2);c.fill()}
   c.fillStyle=bork;c.beginPath();c.moveTo(-8,hy-4);c.quadraticCurveTo(-10,hy-22,-4,hy-27);c.quadraticCurveTo(8,hy-29,12,hy-6);c.closePath();c.fill();cizgi(c,'#0002',1,-2,hy-24,2,hy-8);cizgi(c,ic,4,-8,hy-5,12,hy-7)}
  yuvar(c,'#24131a',8.5,hy-.5,1.1)};
 if(pose==='otur'){
  c.fillStyle=kaftan;c.beginPath();c.moveTo(-26,0);c.bezierCurveTo(-24,-14,-16,-20,-14,-30);c.quadraticCurveTo(-10,-46+b,1,-45+b);c.quadraticCurveTo(12,-44+b,13,-28);c.bezierCurveTo(16,-18,28,-14,30,-3);c.quadraticCurveTo(28,1,20,1);c.closePath();c.fill();
  c.fillStyle=ic;c.globalAlpha*=.85;c.beginPath();c.moveTo(3,-45+b);c.quadraticCurveTo(12,-44+b,13,-28);c.lineTo(15,-20);c.lineTo(10,-19);c.quadraticCurveTo(9,-34,1,-45+b);c.fill();c.globalAlpha=alpha;
  cizgi(c,kusak,5,-14,-20,14,-19);if(el)kol(el,kaftan);else{cizgi(c,kaftan,8,1,-37+b,8,-22,18,-16);yuvar(c,skin,20,-15,3.6)}bas();c.restore();return}
 if(pose==='bin'){cizgi(c,'#3a2a3a',10,2,-36,15,-18,10,2);cizgi(c,'#5a2f20',9,10,0,18,3)}
 else for(const q of [-1,1]){const k=w*q;cizgi(c,'#42303a',9,q*4,-22,q*4+k,-4);cizgi(c,'#5a2f20',8,q*4+k-1,-3,q*4+k+7,-3)}
 const etek=kadin?-4:pose==='bin'?-24:-15;
 c.fillStyle=kaftan;c.beginPath();c.moveTo(-9,-68+b);c.bezierCurveTo(-16,-55,-13,-44,-20,etek);c.quadraticCurveTo(0,etek+5,18,etek);c.bezierCurveTo(12,-44,16,-56,9,-68+b);c.closePath();c.fill();
 c.fillStyle=ic;c.beginPath();c.moveTo(4,-68+b);c.lineTo(9,-68+b);c.bezierCurveTo(15,-56,11,-44,17,etek);c.lineTo(9,etek+2);c.bezierCurveTo(6,-40,9,-54,4,-68+b);c.fill();
 cizgi(c,kusak,6,-12,-43,12,-43);
 if(el2)kol(el2,karis(kaftan,'#1a1020',.25));
 bas();
 if(el)kol(el,kaftan);else{cizgi(c,kaftan,8,1,-61,4+w*.5,-46,8+w*.8,-38);yuvar(c,skin,9+w*.9,-35,3.6)}
 c.restore()}

function at(c,x,y,s,o={}){
 const {t=0,kos=0,col='#6e3f2a',yele='#2b1a1c',dir=1,ot=0,alpha=1}=o;
 c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(s*dir,s);c.lineCap=c.lineJoin='round';
 if(kos){c.translate(0,-6-sin(t*11)*5);c.rotate(sin(t*11+.8)*.035)}
 const koyu=karis(col,'#1a1018',.4);
 const bacak=(lx,ph,cc,geri)=>{const a=kos?sin(t*11+ph)*.85:geri?-.05:.03,bk=kos?max(0,sin(t*11+ph+1.3))*1.15:0,kx=lx+sin(a)*25,ky=-48+cos(a)*25,n=a-bk*(geri?.8:1);
  cizgi(c,cc,11,lx,-50,kx,ky);cizgi(c,cc,6.5,kx,ky,kx+sin(n)*24,ky+cos(n)*22);yuvar(c,'#1f1417',kx+sin(n)*24+1.5,ky+cos(n)*22,5,3.2)};
 bacak(-26,.5,koyu,1);bacak(34,2.9,koyu);
 c.strokeStyle=yele;c.lineWidth=9;c.beginPath();c.moveTo(-42,-68);if(kos)c.bezierCurveTo(-62,-80,-72,-62+sin(t*9)*6,-90,-66+sin(t*9+1)*8);else c.bezierCurveTo(-56,-66,-54,-40,-52+sin(t)*2,-22);c.stroke();
 bacak(-34,0,col,1);bacak(27,2.3,col);
 c.fillStyle=col;c.beginPath();c.moveTo(-45,-62);c.bezierCurveTo(-46,-82,-22,-80,-4,-75);c.bezierCurveTo(16,-76,32,-84,41,-72);c.bezierCurveTo(47,-52,32,-42,12,-43);c.bezierCurveTo(-8,-38,-42,-38,-45,-62);c.fill();
 c.save();c.translate(30,-68);c.rotate(ot?1.25:kos?.18:0);
 c.fillStyle=col;c.beginPath();c.moveTo(-14,-8);c.quadraticCurveTo(6,-30,15,-46);c.lineTo(29,-38);c.quadraticCurveTo(24,-8,10,14);c.closePath();c.fill();
 c.strokeStyle=yele;c.lineWidth=7;c.beginPath();c.moveTo(-10,-14);c.quadraticCurveTo(4,-30,13,-48);c.stroke();
 c.translate(21,-43);c.rotate(.62);c.fillStyle=col;c.beginPath();c.moveTo(-10,-8);c.quadraticCurveTo(6,-12,28,-4);c.quadraticCurveTo(33,3,26,7);c.quadraticCurveTo(8,10,-8,10);c.closePath();c.fill();
 c.beginPath();c.moveTo(-8,-6);c.lineTo(-9,-19);c.lineTo(0,-8);c.fill();yuvar(c,'#160d10',7,-3,1.8);cizgi(c,'#d9a94e',2.2,12,-8,11,9,-6,8);c.restore();
 c.restore()}

function koyun(c,x,y,s,dir=1,t=0){c.save();c.translate(x,y);c.scale(s*dir,s);c.lineCap='round';
 for(const l of [-14,-8,9,15])cizgi(c,'#33242a',4,l,-14,l,0);
 for(const [a,b,r] of [[-14,-22,11],[-4,-27,12],[8,-26,12],[16,-20,10],[0,-17,13]])yuvar(c,'#d8c9ae',a,b,r);
 for(const [a,b,r] of [[-12,-26,8],[0,-31,8],[11,-29,7]])yuvar(c,'#f3e8d2',a,b,r);
 const k=sin(t*1.3)*2;yuvar(c,'#3b2a2f',27,-27+k,8,6,.5);yuvar(c,'#3b2a2f',20,-31+k,5,2.6,-.5);yuvar(c,'#f3e8d2',29,-29+k,1.2);c.restore()}

function cadir(c,x,y,s,o={}){ // topak ev
 const {isik=0,renk='#dccaa4',damgali=0,alpha=1}=o;c.save();c.globalAlpha*=alpha;c.translate(x,y);c.scale(s,s);
 yuvar(c,'#0003',4,1,62,8);
 const g1=c.createLinearGradient(-55,0,55,0);g1.addColorStop(0,karis(renk,'#3a2230',.38));g1.addColorStop(.6,renk);g1.addColorStop(1,karis(renk,'#fff2d0',.35));
 c.fillStyle=g1;c.beginPath();c.moveTo(-54,0);c.lineTo(-56,-42);c.bezierCurveTo(-46,-70,-22,-84,0,-86);c.bezierCurveTo(22,-84,46,-70,56,-42);c.lineTo(54,0);c.quadraticCurveTo(0,8,-54,0);c.fill();
 c.fillStyle='#4a2b28';c.beginPath();c.ellipse(0,-85,11,4,0,0,TAU);c.fill();
 // dokuma kuşak
 c.fillStyle='#9c3524';c.beginPath();c.moveTo(-56,-44);c.quadraticCurveTo(0,-34,56,-44);c.lineTo(55.5,-33);c.quadraticCurveTo(0,-23,-55.5,-33);c.fill();
 c.fillStyle='#ecca7c';for(let i=-4;i<5;i++){if(abs(i)<2&&!damgali)continue;const X=i*11.5,Y=-33.5-X*X*.0031;c.beginPath();c.moveTo(X-4,Y);c.lineTo(X,Y-4);c.lineTo(X+4,Y);c.lineTo(X,Y+4);c.fill()}
 c.strokeStyle='#0002';c.lineWidth=1.2;for(const q of [-34,-17,17,34]){c.beginPath();c.moveTo(q*.25,-84);c.quadraticCurveTo(q*1.1,-72,q*1.35,-43);c.stroke()}
 c.fillStyle=isik?karis('#3a1a18','#f29a45',isik):'#3a1f22';c.beginPath();c.moveTo(-13,3);c.lineTo(-12,-32);c.quadraticCurveTo(0,-39,12,-32);c.lineTo(13,3);c.fill();
 c.fillStyle='#2f6468';c.beginPath();c.moveTo(-13,3);c.lineTo(-12,-32);c.quadraticCurveTo(-6,-36,-1,-36);c.quadraticCurveTo(-3,-14,-9,3);c.fill();
 if(damgali){c.save();damgaCiz(c,33,-15,17,'#8c2f1d',.14);c.restore()}
 c.restore()}

/* ---------- Çınar: g 0..1 yaş, h boy ---------- */
function cinar(c,x,y,h,g,o={}){
 const {yaprak=['#4f7a3c','#86a84e'],dolu=1,t=0}=o,derin=1.6+g*5.6,uc=[];
 c.save();c.lineCap='round';
 const dal=(X,Y,a,len,w,d,id)=>{const k=clamp(derin-d);if(k<=0)return;
  const e=a+(calm?0:sin(t*1.2+id)*.006*d),nx=X+sin(e)*len*k,ny=Y-cos(e)*len*k;
  c.strokeStyle=d<3?'#7b6552':'#5f4a3d';c.lineWidth=max(.8,w);c.beginPath();c.moveTo(X,Y);c.lineTo(nx,ny);c.stroke();
  if(d>1&&d<4&&g>.3){c.strokeStyle='#cdbf9f88';c.lineWidth=w*.3;c.beginPath();c.moveTo(lerp(X,nx,.2)-w*.15,lerp(Y,ny,.2));c.lineTo(lerp(X,nx,.7)-w*.15,lerp(Y,ny,.7));c.stroke()}
  if(d>=min(3,Math.floor(derin)-1))uc.push([nx,ny,k,id]);
  const ac=.34+zar(id)*.3;dal(nx,ny,a-ac,len*(.72+zar(id+.3)*.14),w*.64,d+1,id*2);dal(nx,ny,a+ac*.95,len*(.72+zar(id+.7)*.14),w*.64,d+1,id*2+1);
  if(d===1&&g>.25)dal(nx,ny,a*.3,len*.8,w*.6,d+1,id*2+977)};
 dal(x,y,.03,h*.25,h*(.02+.085*g),0,1);
 if(g>.3){c.fillStyle='#7b6552';const w=h*.075*g;c.beginPath();c.moveTo(x-w*1.9,y+w*.35);c.quadraticCurveTo(x-w*.6,y-w*.2,x-w*.55,y-w*2);c.lineTo(x+w*.6,y-w*2);c.quadraticCurveTo(x+w*.6,y-w*.2,x+w*2,y+w*.35);c.fill()}
 if(dolu>.02){const r=h*lerp(.075,.062,g);c.globalAlpha=min(1,dolu*1.4);
  for(const [a,b,k,id] of uc)yuvar(c,yaprak[0],a,b+r*.25,r*k*(.8+zar(id)*.5)*lerp(.4,1,dolu));
  for(const [a,b,k,id] of uc)yuvar(c,yaprak[1],a-r*.22,b-r*.2,r*k*(.45+zar(id+.5)*.35)*lerp(.4,1,dolu))}
 c.restore()}

/* ---------- Bıçak ---------- */
function bicak(c,x,y,s,o={}){const {pas=0,a=0,damgali=1}=o;c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);
 c.fillStyle=pas?'#6b3a26':'#aeb4ba';c.beginPath();c.moveTo(-14,-8);c.lineTo(48,-8);c.quadraticCurveTo(66,-6,74,4);c.quadraticCurveTo(50,10,-14,8);c.closePath();c.fill();
 c.fillStyle=pas?'#8f5230':'#e6e9ea';c.beginPath();c.moveTo(-14,4);c.quadraticCurveTo(44,6,74,4);c.quadraticCurveTo(50,10,-14,8);c.fill();
 if(pas){c.fillStyle='#4a2519';for(let i=0;i<14;i++){c.beginPath();c.arc(-10+zar(i)*68,-5+zar(i+.4)*11,1+zar(i+.8)*2.4,0,TAU);c.fill()}cizgi(c,'#5a3222',7,-38,0,-14,0)}
 else{c.fillStyle='#d9c3a0';c.beginPath();c.moveTo(-56,-9);c.quadraticCurveTo(-34,-6,-14,-9);c.lineTo(-14,9);c.quadraticCurveTo(-36,7,-56,11);c.quadraticCurveTo(-62,0,-56,-9);c.fill();for(const q of [-46,-24])yuvar(c,'#6b4630',q,0,2.4)}
 if(damgali)damgaCiz(c,8,-1,11,pas?'#3a1c14':'#3b3f46',.13);c.restore()}
// Yakın plan: damganın kazındığı yer. Kare, ekranın ortasında durur.
const KARE=()=>{const k=min(W*.62,H*.34);return{k,x:W/2-k/2,y:H*.47-k/2}};
function yakin(c,kazi='#2e3238'){const {k,y}=KARE(),a=y-k*.16,b=y+k*1.2;
 const q=c.createLinearGradient(0,a,0,b);q.addColorStop(0,'#7d858d');q.addColorStop(.55,'#b9bfc4');q.addColorStop(.8,'#8f979e');q.addColorStop(.82,'#dfe3e5');q.addColorStop(1,'#f4f5f4');
 c.fillStyle=q;c.beginPath();c.moveTo(W*.09,a);c.lineTo(W+20,a-k*.03);c.lineTo(W+20,b-k*.05);c.quadraticCurveTo(W*.5,b+k*.05,W*.09,b);c.closePath();c.fill();
 c.fillStyle='#d9c3a0';c.fillRect(-10,a-k*.03,W*.1+10,b-a+k*.06);c.fillStyle='#9b7a52';c.fillRect(W*.075,a-k*.05,W*.022,b-a+k*.1);
 c.strokeStyle='#ffffff22';c.lineWidth=1;for(let i=0;i<26;i++){const Y=lerp(a+4,b-k*.3,zar(i)),X=W*(.12+zar(i+.5)*.6);c.beginPath();c.moveTo(X,Y);c.lineTo(X+W*(.06+zar(i+.2)*.3),Y-1);c.stroke()}
 damgaHam(c,kazi)}
function damgaHam(c,col){const {k,x,y}=KARE();c.save();c.lineCap=c.lineJoin='round';
 for(const [dx,cc,w] of [[1.6,'#ffffffaa',.05],[0,col,.045]]){c.strokeStyle=cc;c.lineWidth=k*w;for(const s of S.damga){c.beginPath();s.forEach(([m,n],i)=>c[i?'lineTo':'moveTo'](x+m*k+dx,y+n*k+dx));if(s.length<2)c.lineTo(x+s[0][0]*k+dx+.1,y+s[0][1]*k+dx);c.stroke()}}c.restore()}

/* ---------- Pazar tezgâhı ---------- */
function tezgah(c,x,y,s,renk,mal){c.save();c.translate(x,y);c.scale(s,s);
 cizgi(c,'#5b3b2b',4,-44,0,-44,-86);cizgi(c,'#5b3b2b',4,44,0,44,-86);
 for(let i=0;i<8;i++){c.fillStyle=i%2?'#efe0bd':renk;c.beginPath();c.moveTo(-40+i*10,-98);c.lineTo(-30+i*10,-98);c.lineTo(-37+(i+1)*11.8-7,-74);c.arc(-52+i*13+6.5,-74,6.5,0,PI);c.closePath();c.fill()}
 c.fillStyle='#7b4f35';c.fillRect(-48,-32,96,9);c.fillStyle='#5b3828';c.fillRect(-44,-23,88,23);
 if(mal==='kilim')for(let i=0;i<4;i++){c.fillStyle=['#9c3524','#2f6468','#d49a3c','#6b2f4a'][i];c.fillRect(-42+i*22,-58,18,40);c.fillStyle='#efe0bd';for(let k=0;k<3;k++){c.beginPath();c.moveTo(-37+i*22,-50+k*12);c.lineTo(-33+i*22,-55+k*12);c.lineTo(-29+i*22,-50+k*12);c.lineTo(-33+i*22,-45+k*12);c.fill()}}
 if(mal==='meyve')for(let i=0;i<14;i++)yuvar(c,i%3?'#c2412c':'#d99a3a',-38+(i%7)*12.5,-37-(i>6?7:0),6);
 if(mal==='testi')for(let i=0;i<4;i++)bardak(c,-33+i*22,-32,.62);
 c.restore()}
function bardak(c,x,y,s,o={}){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle=o.kirik?'#8f4f33':'#b5653f';
 c.beginPath();if(o.kirik){c.moveTo(-15,0);c.lineTo(-19,-20);c.lineTo(-9,-15);c.lineTo(-2,-25);c.lineTo(5,-12);c.lineTo(14,0)}else{c.moveTo(-12,0);c.bezierCurveTo(-24,-16,-18,-30,-11,-38);c.lineTo(-14,-46);c.lineTo(14,-46);c.lineTo(11,-38);c.bezierCurveTo(18,-30,24,-16,12,0)}c.closePath();c.fill();
 if(!o.kirik){c.strokeStyle='#b5653f';c.lineWidth=5;c.beginPath();c.arc(19,-25,10,-1.6,1.5);c.stroke();c.fillStyle='#d98a5c';c.beginPath();c.moveTo(-9,-3);c.bezierCurveTo(-19,-16,-13,-30,-7,-38);c.lineTo(-3,-38);c.bezierCurveTo(-9,-28,-13,-14,-4,-3);c.fill();yuvar(c,'#6b3524',0,-46,14,3.4);cizgi(c,'#f0dcb4',2,-17,-24,17,-24)}
 if(o.damgali)damgaCiz(c,1,-13,16,'#3f1c14',.13);c.restore()}

/* Kazılacak ya da silinecek örtü */
function ortuYap(boya){const c=mk(W/2,H/2),k=c.getContext('2d');k.scale(.5,.5);boya(k);return c}
function ortuSil(o,x,y,r){const k=o.getContext('2d'),s=o.width/W;k.setTransform(1,0,0,1,0,0);k.globalCompositeOperation='destination-out';const q=k.createRadialGradient(x*s,y*s,r*s*.3,x*s,y*s,r*s);q.addColorStop(0,'rgba(0,0,0,.6)');q.addColorStop(1,'rgba(0,0,0,0)');k.fillStyle=q;k.fillRect((x-r)*s,(y-r)*s,r*2*s,r*2*s);k.globalCompositeOperation='source-over'}
const halka=(x,y,r,k,col)=>{g.lineCap='round';g.lineWidth=7*u;g.strokeStyle='#170b1066';g.beginPath();g.arc(x,y,r,PI,TAU);g.stroke();if(k>.01){g.strokeStyle=col;g.beginPath();g.arc(x,y,r,PI,PI+PI*clamp(k));g.stroke()}};
const golge=(x,y,r)=>yuvar(g,'#1c101844',x,y,r,r*.22);
const yaprakRengi=k=>k<.5?[karis('#4f7a3c','#b06a2c',ease(k*2)),karis('#86a84e','#e0a040',ease(k*2))]:[karis('#b06a2c','#4f7a3c',ease(k*2-1)),karis('#e0a040','#86a84e',ease(k*2-1))];

/* ---------- Sahneler ---------- */
Object.assign(SC,{
baslikSogut:{in(){S=yeniSogut();$('title').hidden=false;baslikYaz('sogut');A.mix(.07,0)},
 out(){$('title').hidden=true},
 draw(){g.drawImage(getLand('sabah'),0,0,W,H);
  cadir(g,W*.84,H*.625,.62*u);cadir(g,W*.16,H*.645,.8*u);cadir(g,W*.6,H*.665,.95*u);
  for(const [x,y] of [[.84,.57],[.6,.55]])for(let i=0;i<7;i++){const k=((T*.12+i/7)%1);g.globalAlpha=(1-k)*.32;yuvar(g,'#fff4e0',W*x+sin(k*5+i)*9*u+k*26*u,H*y-k*105*u,(4+k*13)*u)}g.globalAlpha=1;
  for(const [x,y,s,d] of [[.34,.7,.5,1],[.46,.715,.55,-1],[.93,.69,.5,-1]])koyun(g,W*x,H*y,s*u,d,T+x*9);
  golge(W*.71,H*.755,52*u);at(g,W*.71,H*.755,.98*u,{t:T,dir:-1,ot:1});golge(W*.27,H*.765,26*u);er(g,W*.27,H*.765,1.25*u,{t:T})}},

demir:{in(){this.no=(this.no||0)+1;this.ph=0;this.isi=0;this.par=[0,0,0,0,0,0,0];this.cek=0;this.ly=null;this.bas=P.n;this.ilk=1;this.su=0;this.cekic=0;this.str=null;
  say('Söğüt, 1300. Sabah serin.\nUsta sana bir parça demir bıraktı.');hint('Parmağını yukarı aşağı çek, körüğü bas');acts();A.mix(.03,.18)},
 bitir(){acts();A.tone(392,1.6,.08);saz([294,330,392,440]);say('Artık bu bıçak senin.\nDamganı gören seni bilir.');sonra(this,2300,()=>acts(['Obaya çık',()=>go('oba'),'go']))},
 kazimaUI(){acts(['Sil',()=>{S.damga=[];this.kazimaUI()},'',!S.damga.length],['Damgam bu',()=>{this.ph=4;hint('');this.bitir()},'go',!S.damga.length])},
 draw(dt){const {k,x:kx,y:ky}=KARE();
  if(this.ph>=3){ // yakın plan
   const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2a1418');q.addColorStop(1,'#4a241c');g.fillStyle=q;g.fillRect(0,0,W,H);yakin(g);
   if(this.ph===3){g.strokeStyle='#170b1055';g.setLineDash([5,7]);g.lineWidth=1.5;g.strokeRect(kx,ky,k,k);g.setLineDash([]);
    const ic=P.x>kx&&P.x<kx+k&&P.y>ky&&P.y<ky+k;
    if(P.on&&ic){const p=[(P.x-kx)/k,(P.y-ky)/k];if(!this.str){this.str=[p];S.damga.push(this.str);this.kazimaUI();hint('')}else{const l=this.str[this.str.length-1];if(hypot(p[0]-l[0],p[1]-l[1])>.012){this.str.push(p);if(random()<.4)A.hit(3800,.05,.13,'bandpass',5);for(let i=0;i<2;i++)spark(P.x,P.y,rnd(-60,60),rnd(-90,10),.35,'#fff2cf',1)}}}else this.str=null}
   drawParts(dt);return}
  const v=min(u*1.22,W/320),ox=W*.5,oy=H*.665,fx=W*.5,fy=H*.47;
  // sundurma ve ocak
  let q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#2c191f');q.addColorStop(.6,'#553026');q.addColorStop(1,'#2a161b');g.fillStyle=q;g.fillRect(0,0,W,H);
  for(let i=0;i<7;i++){g.fillStyle=i%2?'#3a2024':'#432628';g.fillRect(W*i/7,H*.0,W/7+1,H*.52)}
  g.fillStyle='#6b4a3c';g.beginPath();g.moveTo(W*.16,H*.56);g.lineTo(W*.22,H*.36);g.quadraticCurveTo(W*.5,H*.3,W*.78,H*.36);g.lineTo(W*.84,H*.56);g.fill();
  for(let i=0;i<22;i++){g.fillStyle=i%2?'#7f5a48':'#5a3c33';g.beginPath();g.ellipse(W*(.21+(i%8)*.083),H*(.385+Math.floor(i/8)*.05),17*v,9*v,0,0,TAU);g.fill()}
  g.fillStyle='#180b0e';g.beginPath();g.ellipse(fx,fy,86*v,46*v,0,0,TAU);g.fill();
  const kor=.25+this.isi*.75;for(let i=0;i<20;i++)yuvar(g,karis('#5a1a14',i%3?'#ff8a2e':'#ffd06a',clamp(kor*(.6+.4*sin(T*3+i)))),fx+(zar(i)-.5)*140*v,fy+(12+zar(i+.4)*22)*v,(7+zar(i+.6)*6)*v,6*v);
  flame(g,fx-24*v,fy+22*v,(.3+this.isi*.5)*v,T);flame(g,fx+28*v,fy+22*v,(.24+this.isi*.42)*v,T+2);flame(g,fx,fy+26*v,(.35+this.isi*.62)*v,T+1);
  g.fillStyle='#26141a';g.fillRect(0,H*.615,W,H*.385);g.fillStyle='#38201f';g.beginPath();g.moveTo(0,H*.6);g.lineTo(W,H*.6);g.lineTo(W,H*.64);g.lineTo(0,H*.63);g.fill();
  // körük
  const kb=this.cek;g.save();g.translate(W*.1,H*.6);g.scale(v,v);g.fillStyle='#7b4a2e';g.beginPath();g.moveTo(66,-28);g.lineTo(-30,-52-kb*24);g.lineTo(-34,4);g.closePath();g.fill();for(let i=1;i<5;i++)cizgi(g,'#4a2a20',2.5,66-i*20,-28,62-i*21,-32-(5+kb*5)*i);cizgi(g,'#b98a5c',7,64,-30,-42,-55-kb*24);cizgi(g,'#b98a5c',7,64,-26,-42,6);g.restore();
  // örs
  g.save();g.translate(ox,oy);g.scale(v,v);g.fillStyle='#5a3826';g.fillRect(-46,34,92,92);g.fillStyle='#704a33';g.fillRect(-46,34,92,10);g.fillStyle='#3d4048';g.beginPath();g.moveTo(-88,0);g.lineTo(96,0);g.quadraticCurveTo(70,20,34,22);g.lineTo(40,38);g.lineTo(-40,38);g.lineTo(-34,22);g.lineTo(-70,20);g.closePath();g.fill();g.fillStyle='#8a8f99';g.fillRect(-88,-3,178,7);g.restore();
  // demir: yedi parça, dövüldükçe bıçağa döner
  const L=196*v,x0=ox-L*.47,sg=L/7,by=oy-9*v;
  const renk=this.ph===2?karis('#ffb347','#8f979e',clamp(this.su*1.5)):this.isi<.5?karis('#565a63','#d1401e',this.isi*2):karis('#d1401e','#ffd980',this.isi*2-1);
  const yy=by;
  const dem=()=>{const ust=[],alt=[];for(let i=0;i<=7;i++){const p=(this.par[min(6,i)]+this.par[max(0,i-1)])/2,f=i/7;const inc=lerp(12,i===7?1:15-f*f*7,p);ust.push([x0+f*L*lerp(.72,1,this.par.reduce((a,b)=>a+b)/7),yy-inc*v]);alt.push([ust[i][0],yy+lerp(6,5,p)*v])}
   g.fillStyle=renk;g.beginPath();ust.forEach(p=>g.lineTo(...p));alt.reverse().forEach(p=>g.lineTo(...p));g.closePath();g.fill();
   if(this.isi>.25&&this.ph<2){g.globalCompositeOperation='lighter';const r=g.createRadialGradient(ox,yy,0,ox,yy,150*v);r.addColorStop(0,`rgba(255,120,30,${this.isi*.42})`);r.addColorStop(1,'rgba(255,120,30,0)');g.fillStyle=r;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}};
  const dokun=P.n!==this.bas;this.bas=P.n; // çok kısa dokunuşlar da sayılır

  if(this.ph===0){dem();if(P.on){if(this.ly!=null){const d=abs(P.y-this.ly);this.cek=clamp(this.cek+(this.ly-P.y)/(90*v));this.isi=min(1,this.isi+d/(1150*v));if(d>3*v&&random()<.25)A.hit(260,.22,.2,'lowpass');if(d>4*v&&random()<.5)spark(fx+rnd(-40,40)*v,fy,rnd(-30,30)*v,rnd(-200,-70)*v,rnd(.4,1),'#ffb347',1.6,30)}this.ly=P.y}else this.ly=null;
   if(this.isi>=1){this.ph=1;P.on=false;A.mix(.03,.34);hint('Kızaran demire dokun, çekiçle döv');if(this.ilk){this.ilk=0;say('Tam kıvamında. Soğumadan döv.')}else say('Yeniden kızardı.')}}
  if(this.ph===1){this.isi=max(0,this.isi-dt*.085);this.cekic=max(0,this.cekic-dt*5);dem();
   if(dokun&&abs(P.y-by)<95*v){const i=clamp(Math.floor((P.x-x0)/(L*.86)*7),0,6),guc=.36+this.isi*.4;S.ocak++;this.cekic=1;this.cx=x0+(i+.5)*sg*.9;for(let j=0;j<7;j++)this.par[j]=min(1,this.par[j]+guc*[1,.45,.15][min(2,abs(j-i))]);
    A.tone(rnd(1150,1300),.35,.1,'triangle');A.hit(2600,.09,.55,'bandpass',4);A.hit(160,.1,.5,'lowpass');for(let n=0;n<18;n++)spark(this.cx,by-10*v,rnd(-220,220)*v,rnd(-260,-30)*v,rnd(.25,.7),random()<.5?'#ffd98a':'#ff8a3a',rnd(1,2.4))}
   else this.par.forEach((p,i)=>{if(p<.93){const X=x0+(i+.5)*sg*.9;g.globalAlpha=.35+.3*sin(T*6);yuvar(g,'#fff6d8',X,by-23*v,3*v);g.globalAlpha=1}});
   if(this.cekic>0||S.ocak){const a=lerp(-1.15,-.1,this.cekic),X=(this.cx||ox);g.save();g.translate(X+72*v,by-26*v);g.rotate(this.cekic?-a-1.1+.98:.9);g.scale(v,v);cizgi(g,'#a9774a',8,0,0,-62,0);g.fillStyle='#5c616b';g.fillRect(-82,-15,26,34);g.fillStyle='#8a909b';g.fillRect(-82,-15,26,7);g.restore()}
   if(this.par.every(p=>p>=.93)){this.ph=2;this.su=0;P.on=false;say('Bıçağın biçimi çıktı.\nŞimdi suyunu vereceksin.');hint('Basılı tut, yay dolmadan hemen önce bırak')}
   else if(this.isi<.28){this.ph=0;this.ly=null;P.on=false;say('Soğudu. Soğuk demir dövülmez.');hint('Yukarı aşağı çek, körüğü bas')}}
  if(this.ph===2){if(P.on){this.su+=dt*.55;this.tut=1;if(random()<dt*26){A.hit(rnd(3000,6000),.2,.13,'highpass')}for(let i=0;i<2;i++)spark(ox+rnd(-80,80)*v,by,rnd(-20,20)*v,rnd(-130,-50)*v,rnd(.5,1.1),'#ffffff55',rnd(4,9),-30)}
   g.save();g.translate(ox,by+30*v);g.scale(v,v);g.fillStyle='#3b5e6b';g.beginPath();g.ellipse(0,-14,122,20,0,0,TAU);g.fill();g.restore();dem();
   g.save();g.translate(ox,by+30*v);g.scale(v,v);g.globalAlpha=P.on?.8:.35;g.fillStyle='#4f8796';g.beginPath();g.ellipse(0,-10,122,20,0,0,PI);g.lineTo(-122,-10-(P.on?16:0));g.lineTo(122,-10-(P.on?16:0));g.fill();g.globalAlpha=1;g.fillStyle='#6b4430';g.beginPath();g.moveTo(-126,-12);g.quadraticCurveTo(0,22,126,-12);g.lineTo(108,46);g.quadraticCurveTo(0,64,-108,46);g.fill();cizgi(g,'#a9774a',4,-120,8,-60,20,0,23,60,20,120,8);g.restore();
   halka(ox,by-34*v,58*v,this.su,this.su>.72?'#ffd980':'#a9d5e0');
   if(this.tut&&(!P.on||this.su>=1)){S.suSert=this.su>=.7&&this.su<1?1:0;this.tut=0;P.on=false;this.ph=2.5;hint('');
    say(S.suSert?'Usta parmağıyla ağzını yokladı.\n“Bu bıçak seni gömer” dedi.':this.su>=1?'Fazla bekledi, biraz gevrek oldu.\nAma keskin.':'Suyunu erken çektin, biraz yumuşak kaldı.\nAma iş görür.');A.tone(880,1.6,.06);
    sonra(this,3000,()=>{this.ph=3;say('Şimdi damganı kazı.\nBu işaret yalnız senin olacak.');hint('Kareye parmağınla bir işaret çiz');this.kazimaUI()})}}
  if(this.ph===2.5){g.save();bicak(g,ox-8*v,by-6*v,1.5*v,{damgali:0});g.restore()}
  drawParts(dt)}},

kabak:{in(){this.no=(this.no||0)+1;this.yol=0;this.i=0;this.px=W*1.2;this.ok=null;this.drag=null;this.son=0;this.kir=0;this.dur=0;this.bek=0;S.vurus=0;
  say('Obanın gençleri kabak oyununda.\nDört nala, direkteki kabağı vur.');hint('Geriye çek, kabağa nişan al, bırak');acts();A.mix(.16,0)},
 draw(dt){const gy=H*.77,s=1.02*u,ax=W*.25,N=5,G=420*u,VM=Math.sqrt(520*u*max(W,300*u)*2.1);
  const yavas=(P.on||this.ok)&&!this.dur?.3:1;this.hiz=lerp(this.hiz||1,yavas,1-Math.exp(-dt*12));const d=dt*this.hiz,v=(this.dur?max(0,1-this.dur*.7):1)*max(W*.46,190*u);if(this.dur)this.dur+=dt;
  this.yol+=v*d;this.kt=(this.kt||0)+d*(this.dur?max(0,1-this.dur*.7):1);
  g.drawImage(getLand(yilPal()),0,0,W,H);
  // arkada akan oba
  const M=W*2.2;for(const [o,f] of [[.2,()=>[cadir,.6]],[.9,()=>[cadir,.52]],[1.5,()=>[cadir,.66]]]){const X=((o*W-this.yol*.3)%M+M)%M-W*.35;cadir(g,X,H*.665,f()[1]*u)}
  for(let i=0;i<9;i++){const X=((i*M/9+zar(i)*60-this.yol*.55)%M+M)%M-W*.35;er(g,X,H*.7,.62*u,{t:T+i,dir:-1,kaftan:['#8c3a2a','#4a5a86','#7a6a35'][i%3],ic:'#e8d3a0',kadin:i%4===2,el:i%2?null:[X-9*u,H*.7-(62+abs(sin(T*7+i))*9)*u]})}
  for(let i=0;i<26;i++){const X=((i*M/26-this.yol)%M+M)%M-W*.2,Y=H*(.72+zar(i)*.2);cizgi(g,i%2?'#6e6433':'#d6c67c',2*u,X,Y,X+6*u,Y-9*u);cizgi(g,'#6e6433',2*u,X,Y,X-3*u,Y-10*u)}
  // direk ve kabak
  const tepe=gy-min(H*.3,235*u);if(!this.son){this.px-=v*d;cizgi(g,'#6b4632',6*u,this.px,gy+4*u,this.px,tepe+14*u);if(!this.kir){yuvar(g,'#c98a2c',this.px,tepe,17*u,16*u);yuvar(g,'#c98a2c',this.px,tepe-17*u,9*u,10*u);yuvar(g,'#ffe08a',this.px-6*u,tepe-5*u,5*u,7*u,.4);cizgi(g,'#5b6b32',4*u,this.px,tepe-26*u,this.px+4*u,tepe-34*u)}
   if(this.px<-30*u){if(++this.i>=N){this.son=1;this.dur=.01;P.on=false;this.drag=null;hint('');const n=S.vurus;S.enVurus=max(S.enVurus,n);S.is.kabak=1;if(n>=4)S.koyun++;if(n>=2)S.itibar++;say(n>=4?`${N} kabaktan ${n} tanesi yerde.\nÖdülün besili bir koç!`:n>=2?`${N} kabaktan ${n} tanesini vurdun.\nYaşlılar başıyla onayladı.`:n?'Bir tane vurdun.\nAt üstünde bu bile kolay değil.':'Hiçbirini vuramadın. Herkes güldü,\nsen de güldün.');if(n>1)saz([392,440,494,587,494,587],140);sonra(this,2200,()=>acts(['Obaya dön',isBitti,'go']))}else{this.px=W*1.2;this.kir=0}}}
  // nişan
  const kose=()=>({x:ax+6*u,y:gy-139*s});let a=-.5,pw=0;
  if(!this.son&&!this.ok){this.bek=max(0,this.bek-d);if(P.on&&!this.bek){if(!this.drag)this.drag={x:P.x,y:P.y};const dx=this.drag.x-P.x,dy=this.drag.y-P.y;pw=clamp(hypot(dx,dy)/(110*u));if(pw>.05)a=clamp(Math.atan2(dy,dx),-1.45,.25);this.a=a;this.pw=pw}
   else if(!P.on&&this.drag){this.drag=null;if(this.pw>.15){const p=kose(),V=VM*(.45+.55*this.pw);S.atis++;this.ok={x:p.x,y:p.y,vx:cos(this.a)*V,vy:sin(this.a)*V,om:0};A.tone(220,.3,.12,'triangle');A.hit(1800,.16,.3)}}}
  golge(ax,gy+4*u,58*u);at(g,ax,gy,s,{t:this.kt,kos:this.dur<1.4});g.save();g.translate(ax-31*s,gy-64*s);damgaCiz(g,0,0,14*s,'#e9c79a',.13);g.restore();
  const zip=this.dur<1.4?-sin(this.kt*11)*4*u:0,ry=gy-40*s+zip,p=kose();p.y+=zip;const cekili=pw>.05,ya=cekili?a:-.15,yx=p.x+cos(ya)*34*s,yy2=p.y+sin(ya)*34*s,ger=cekili?pw*20*s:4*s;
  er(g,ax-2*u,ry,s,{pose:'bin',t:0,el:[p.x-cos(ya)*ger+cos(ya)*6*s,p.y-sin(ya)*ger],el2:[yx,yy2]});
  g.save();g.translate(yx,yy2);g.rotate(ya);g.scale(s,s);g.lineCap='round';g.strokeStyle='#8c3a24';g.lineWidth=4;g.beginPath();g.moveTo(-9,-34);g.quadraticCurveTo(-13,-27,-3,-16);g.quadraticCurveTo(5,-7,1,0);g.quadraticCurveTo(5,7,-3,16);g.quadraticCurveTo(-13,27,-9,34);g.stroke();const nx=-34-ger/s+6;cizgi(g,'#f3e8d2',1.2,-9,-34,cekili?nx:-9,0,-9,34);if(cekili){cizgi(g,'#d9b98a',2.4,nx,0,12,0);g.fillStyle='#e6e9ea';g.beginPath();g.moveTo(11,-3.5);g.lineTo(21,0);g.lineTo(11,3.5);g.fill()}g.restore();
  if(cekili){const V=VM*(.45+.55*pw),z={x:p.x,y:p.y,vx:cos(a)*V,vy:sin(a)*V};g.fillStyle='#fff6e6';for(let i=0;i<13;i++){for(let k=0;k<3;k++){z.vy+=G*.012;z.x+=z.vx*.012;z.y+=z.vy*.012}g.globalAlpha=1-i/14;yuvar(g,'#fff6e6',z.x,z.y,(3.2-i*.12)*u)}g.globalAlpha=1}
  const o=this.ok;if(o){for(let k=0;k<4;k++){const h=d*2.2/4;o.vy+=G*h;o.x+=o.vx*h;o.y+=o.vy*h;if(!this.kir&&!this.son&&hypot(o.x-this.px,o.y-(tepe-5*u))<31*u){this.kir=1;S.vurus++;o.om=9;A.hit(900,.14,.7,'bandpass',2);A.hit(300,.12,.5,'lowpass');A.tone(587+S.vurus*50,.8,.08,'triangle');say(['Vurdun!','Bir tane daha!','Tam ortasından!','Kabak tuzla buz.','Gözünden bir şey kaçmıyor.'][S.vurus-1]||'Vurdun!');for(let i=0;i<30;i++)spark(this.px,tepe,rnd(-190,230)*u,rnd(-260,90)*u,rnd(.5,1.1),['#c98a2c','#ffe08a','#f3e0a8'][i%3],rnd(2,5.5),520)}}
   const an=Math.atan2(o.vy,o.vx);g.save();g.translate(o.x,o.y);g.rotate(an);g.scale(s,s);cizgi(g,'#d9b98a',2.6,-38,0,8,0);cizgi(g,'#c2412c',5,-37,0,-29,0);g.fillStyle='#f4f5f4';g.beginPath();g.moveTo(8,-4);g.lineTo(18,0);g.lineTo(8,4);g.fill();g.restore();o.om+=d;if(o.om>8||o.x>W+50||o.y>gy+6*u||o.y<-120){this.ok=null;this.bek=.12}}
  if(!this.son){for(let i=0;i<N;i++){g.globalAlpha=i<S.vurus?1:.4;yuvar(g,i<S.vurus?'#ffcf5a':'#170b10',W/2+(i-2)*20*u,H*.215,6*u)}g.globalAlpha=1}
  if(!this.dur&&random()<d*22)spark(ax-rnd(20,45)*u,gy+2*u,-rnd(60,160)*u,rnd(-60,-10)*u,.6,'#d8c48c88',rnd(3,7),20);drawParts(d)}},

pazar:{in(){this.no=(this.no||0)+1;this.ph=0;this.tur=0;KAYIT.yaz('pazar');S.araya=null;this.mal=this.mallar();this.yeni();A.mix(.06,0)},
 // iyi ad ve güzel desen fiyatın tavanını yükseltir
 mallar(){const ek=min(5,S.itibar);return[{ad:'koyun',a:5,b:16+ek,k:{kaftan:'#7a4a86',ic:'#e8c88a',kusak:'#d49a3c',bork:'#c2412c'},g:S.itibar>2?'Alıcı adını duymuş.\nKoyununu görünce elini uzattı.':'Alıcı koyununu beğendi,\nelini uzattı.'},S.kilim?{ad:'kilim',a:8,b:19+ek+(S.renk>3?5:0),k:{kaftan:'#8c5a2a',ic:'#f0dcae',kusak:'#2f6468',bork:'#efe0bd',sakal:'#c9c0b4'},g:'Bir tüccar dokuduğun kilime bakıyor.\nBakışından belli, çok beğendi.'}:{ad:'yün',a:4,b:12+ek,k:{kaftan:'#8c5a2a',ic:'#f0dcae',kusak:'#2f6468',bork:'#efe0bd',sakal:'#c9c0b4'},g:'Dokunmuş kilimin yok.\nTüccar yün çuvalına razı oldu.'}]},
 yeni(){const m=this.mal[this.tur];this.tt=0;this.lim=rnd(2.5,5);this.ph=0;this.elv=0;this.uyar=0;this.tuttu=0;say(m.g);hint('Basılı tut, fiyat artsın. Kızmadan önce bırak');acts()},
 fiyat(){const m=this.mal[this.tur];return Math.round(m.a+(m.b-m.a)*clamp(this.tt/5))},
 kapat(satti){const m=this.mal[this.tur],f=satti?this.fiyat():m.a-2;S.gumus+=f;if(m.ad==='koyun')S.koyun=max(1,S.koyun-1);this.ph=1;this.sat=satti;this.f=f;P.on=false;hint('');
  if(satti){A.hit(700,.08,.6);[0,1,2,3].forEach(i=>setTimeout(()=>A.tone(rnd(1900,2500),.4,.05,'triangle'),i*90));say(f>m.b*.7?`${f} gümüş! Alıcı gülerek\n“sende iş var” dedi.`:`${f} gümüşe anlaştınız.\nBiraz daha bekleseydin artardı belki.`)}else{A.hit(200,.25,.5,'lowpass');say(`Elini çekti, gitti.\nMalı akşama doğru ${f} gümüşe verdin.`)}
  sonra(this,3000,()=>{if(++this.tur<this.mal.length)this.yeni();else this.olay()})},
 olay(){this.ph=2;this.o=0;this.sec=0;say('Bir bağırış koptu. Bir Germiyanlı,\nBilecikli çömlekçinin malını aldı,\nparasını vermedi.');A.hit(240,.3,.6,'lowpass');sonra(this,3000,()=>S.araya==null&&acts(['Araya gir',()=>this.karar(true),'go'],['Karışma',()=>this.karar(false)]))},
 karar(b){S.araya=b;this.sec=.01;acts();if(b){say('“Gördüm, ödemedi” dedin.\nOsman Bey parayı tastamam ödetti.');saz([294,392,440,392]);sonra(this,4200,()=>{say('Çömlekçi kadın damgana\nuzun uzun baktı.\nSonra sana bir bardak verdi.');sonra(this,3000,()=>acts(['Obaya dön',()=>go('oba'),'go']))})}
  else{say('Başını çevirdin. Kadın kırılan\nbardağın parçalarını topladı.');sonra(this,4200,()=>{say('Osman Bey akşam duydu, ödetti.\nSustuğunu kimse söylemedi.\nAma sen biliyorsun.');sonra(this,3000,()=>acts(['Obaya dön',()=>go('oba'),'go']))})}},
 draw(dt){g.drawImage(getLand('guz'),0,0,W,H);
  tezgah(g,W*.14,H*.655,.82*u,'#2f6468','meyve');tezgah(g,W*.5,H*.65,.82*u,'#9c3524','kilim');tezgah(g,W*.87,H*.655,.82*u,'#d08a34','testi');
  for(let i=0;i<6;i++){const X=((zar(i+3)*W*1.3+T*(i%2?9:-7)*u)%(W*1.3)+W*1.3)%(W*1.3)-W*.15;er(g,X,H*(.685+.008*(i%3)),.72*u,{t:T+i*2,move:.6,dir:i%2?1:-1,kaftan:['#8c3a2a','#4a5a86','#7a6a35','#5a7a4a'][i%4],ic:'#e8d3a0',kadin:i%3===1})}
  const y=H*.835;$('cnt').textContent=`Gümüş: ${S.gumus}`;
  if(this.ph<2){const m=this.mal[this.tur],git=this.ph===1&&!this.sat?(this.gt=(this.gt||0)+dt):(this.gt=0),x1=W*.29,x2=W*.71+git*70*u;
   if(this.ph===0){if(P.on){this.tuttu=1;this.tt+=dt;const k=this.tt/this.lim;if(k>.68&&!this.uyar){this.uyar=1;say('“Son sözüm bu!”');A.hit(300,.2,.4,'lowpass')}const f=this.fiyat();if(f!==this.elv){this.elv=f;A.tone(520+f*22,.18,.05,'triangle')}if(k>=1)this.kapat(false)}else if(this.tuttu)this.kapat(true)}
   const k=clamp(this.tt/this.lim),sal=this.ph===0&&P.on?sin(T*(8+k*9))*(9+k*8)*u:0,ey=y-98*u+sal,birlik=this.ph===0||this.sat;
   golge(x1,y,32*u);golge(x2,y,32*u);if(this.tur===0)koyun(g,W*.1,y+6*u,1.15*u,1,T);else if(S.kilim)kilimCiz(g,W*.015,y-78*u,66*u,S.kilim);else{g.save();g.translate(W*.1,y);g.scale(u,u);for(let i=0;i<4;i++){g.fillStyle=['#2f6468','#9c3524','#d49a3c','#9c3524'][i];g.fillRect(-32,-14-i*13,58,12);g.fillStyle='#efe0bd';for(let q=0;q<5;q++){g.beginPath();g.moveTo(-28+q*12,-8-i*13);g.lineTo(-24+q*12,-12-i*13);g.lineTo(-20+q*12,-8-i*13);g.lineTo(-24+q*12,-4-i*13);g.fill()}}g.restore()}
   er(g,x1,y,1.62*u,{t:T,el:birlik?[W*.49,ey]:null});er(g,x2,y,1.62*u,{...m.k,t:T+1,dir:git?1:-1,move:git?1:0,el:birlik&&!git?[W*.51,ey]:null});if(birlik)yuvar(g,'#bd8058',W*.5,ey,9*u,7*u);
   if(this.ph===0){const ry=H*.47;halka(W/2,ry,62*u,k,k>.68?'#ff5a3a':'#ffd980');g.textAlign='center';g.font=`700 ${44*u}px Grenze,Georgia,serif`;g.fillStyle='#fff6e6';g.shadowColor='#170b10';g.shadowBlur=10;g.fillText(this.fiyat(),W/2,ry-8*u);g.font=`500 ${19*u}px Grenze,Georgia,serif`;g.fillText('gümüş',W/2,ry+14*u);g.shadowBlur=0}}
  else{this.o=min(1,this.o+dt*.6);const b=S.araya;if(this.sec)this.sec=min(1,this.sec+dt*.6);const q=this.sec;
   const kx=W*.24;golge(kx,y,30*u);for(let i=0;i<3;i++)if(!(b===false&&i===2))bardak(g,W*(.06+i*.075)+(i===2?W*.2:0),y+12*u+(i%2)*5*u,.62*u);if(b===false)bardak(g,W*.41,y+14*u,.7*u,{kirik:1});
   er(g,kx,y,1.45*u,{kadin:1,kaftan:'#5a6a9a',ic:'#d9e0ea',kusak:'#d49a3c',bork:'#f3ead8',t:T,el:b?null:[kx+44*u,y-(92+sin(T*6)*5)*u]});
   const gx=b===false?lerp(W*.68,W*1.25,q):lerp(W*.5,W*.68,this.o)+(b?q*W*.16:0);golge(gx,y,30*u);er(g,gx,y,1.5*u,{kaftan:'#4b2f3c',ic:'#a98a5a',kusak:'#7a7a3a',bork:'#3a2a3a',t:T,dir:b?-1:1,move:b?(q<1?1:0):(this.o<1||b===false&&q<1?1:0),el:[gx+(b?-1:1)*24*u,y-72*u]});bardak(g,gx+(b?-1:1)*27*u,y-66*u,.55*u);
   if(b){const ox=W*.98;er(g,lerp(W*1.2,W*.62,q),y-14*u,1.62*u,{kaftan:'#a8321f',ic:'#f2cf7a',kusak:'#f2cf7a',bork:'#fbf3e2',t:T,dir:1,move:q<1?1:0,el:q===1?[W*.62+34*u,y-96*u]:null});er(g,lerp(-W*.2,W*.43,q),y+8*u,1.5*u,{t:T,move:q<1?1:0,el:q===1?[W*.43+34*u,y-82*u]:null})}
   else er(g,W*.02,y+16*u,1.55*u,{t:T,dir:b===false?-1:1})}},
 out(){$('cnt').textContent=''}},

fidan:{in(){this.no=(this.no||0)+1;this.ph=0;this.kaz=0;this.su=0;this.l=null;this.dik=0;this.t=0;KAYIT.yaz('fidan');say('Ninen bir çınar fidanı verdi:\n“Gölgesinde oturmayacağın\nbir ağaç dik.”');hint('Bıçağınla toprağı kaz: parmağını işaretli yere sürt');acts();A.mix(.05,.3)},
 draw(dt){const x=W*.42,y=H*.8;g.drawImage(getLand('ay'),0,0,W,H);g.fillStyle='#f6edd2';g.beginPath();g.arc(W*.78,H*.29,18*u,.6,PI*2-1.4);g.quadraticCurveTo(W*.78-12*u,H*.29-2*u,W*.78+18*u*cos(.6),H*.29+18*u*sin(.6));g.fill();
  cadir(g,W*.9,H*.655,.7*u,{isik:.8});cadir(g,W*.2,H*.68,1.02*u,{isik:.7+sin(T*3)*.08,damgali:1});
  const fx=W*.8,fy=H*.745;hearth(g,fx,fy,.62*u,true);flame(g,fx,fy,.62*u,T);er(g,W*.62,H*.752,1.12*u,{pose:'otur',kadin:1,kaftan:'#6b2f4a',ic:'#d9b26a',bork:'#efe6d6',t:T,skin:'#b98062'});
  er(g,W*.94,H*.765,1.05*u,{pose:'otur',dir:-1,kaftan:'#7a6a35',ic:'#e8d3a0',t:T+1});
  this.t+=dt;yuvar(g,'#5a4530',x,y+3*u,58*u,17*u);for(let i=0;i<12;i++)yuvar(g,i%2?'#6e563a':'#48361f',x+(zar(i)-.5)*104*u,y+(zar(i+.4)-.3)*20*u,(4+zar(i+.7)*5)*u,3*u);
  const ks=this.ph===0?this.kaz:max(0,1-this.dik);if(ks>.02)yuvar(g,'#170d0c',x,y,34*ks*u,10*ks*u);if(this.kaz>.2)yuvar(g,'#6e563a',x-52*u,y-2*u,20*this.kaz*u,9*this.kaz*u);
  if(this.su>0)yuvar(g,`rgba(25,14,12,${this.su*.55})`,x,y+3*u,44*u,13*u);
  if(this.ph===0){if(!P.on){g.globalAlpha=.4+.3*sin(T*3);g.strokeStyle='#ffe0a0';g.lineWidth=2*u;g.setLineDash([5*u,6*u]);g.beginPath();g.ellipse(x,y,64*u,24*u,0,0,TAU);g.stroke();g.setLineDash([]);g.globalAlpha=1;bicak(g,x+44*u,y-20*u,.8*u,{a:2.2});this.l=null}
   else{if(this.l&&hypot(P.x-x,(P.y-y)*1.2)<92*u){const d=hypot(P.x-this.l.x,P.y-this.l.y);this.kaz=min(1,this.kaz+d/(1500*u));if(d>4*u){if(random()<.5)A.hit(rnd(300,700),.07,.32,'lowpass');for(let i=0;i<2;i++)spark(P.x,y,rnd(-110,110)*u,rnd(-170,-50)*u,.6,i?'#7a5f40':'#48361f',rnd(2,4))}}this.l={x:P.x,y:P.y};bicak(g,P.x+22*u,P.y-32*u,.95*u,{a:2.2})}
   if(this.kaz>=1){this.ph=1;P.on=false;hint('');say('Kökleri çukura yerleştirdin,\ntoprağı avucunla bastırdın.');A.hit(180,.3,.5,'lowpass')}}
  if(this.ph>=1){this.dik=min(1,this.dik+dt*.7);cinar(g,x,y+2*u,74*u*ease(this.dik),.12,{t:T,yaprak:['#5d8a45','#9cc060']});if(this.ph===1&&this.dik>=1){this.ph=2;say(S.araya?'Can suyunu çömlekçinin bardağıyla ver.':'Şimdi can suyunu ver.');hint('Fidanın üstünde basılı tut')}}
  if(this.ph===2){const bx=P.on?clamp(P.x,x-60*u,x+60*u):x+58*u,by=y-(P.on?92:70)*u;g.save();g.translate(bx+26*u,by);g.rotate(P.on?-1.25:0);if(S.araya)bardak(g,0,20*u,.85*u);else{g.scale(u,u);yuvar(g,'#7b4a2e',0,2,15,19);yuvar(g,'#a56a42',-4,-2,6,10);cizgi(g,'#d9b26a',4,-5,-18,5,-18)}g.restore();
   if(P.on){this.su=min(1,this.su+dt*.42);for(let i=0;i<3;i++)spark(bx+rnd(-6,4)*u,by+8*u,rnd(-14,14)*u,rnd(20,70)*u,.42,'#a9d8e8',rnd(1.4,2.6),700);if(random()<dt*22)A.hit(rnd(900,2200),.09,.12,'bandpass',4)}
   if(this.su>=1){this.ph=3;P.on=false;hint('');saz([262,330,392,330,294,262],260);say('Küçük yapraklar\nay ışığında kıpırdadı.');sonra(this,4000,()=>{say('Kazdığın bıçağı toprakta unuttun.\nSabah çok aradın, bulamadın.');sonra(this,2600,()=>acts(['Uyu',()=>go('asirlar'),'go']))})}}
  dark(.55,[[fx,fy-20*u,H*.34*flick()],[x,y-20*u,H*.24,.85],[W*.2,H*.65,120*u,.6]],'#ff9a4a');drawParts(dt)}},

asirlar:{in(){this.no=(this.no||0)+1;this.t=0;this.i=-1;$('year').hidden=false;say('');hint('');acts();A.mix(.1,0);const simdi=new Date().getFullYear();
  this.ev=[[1301,'Oba yaylaya göçtü. Fidan burada kaldı.'],[1326,'Bursa alındı. Fidanın boyu seni geçti.'],[1453,'İstanbul alındı.\nGölgesinde çobanlar uyuyor.'],[1650,'Yolcular burada mola veriyor.\nKim diktiğini bilen yok.'],[1800,'Dalına salıncak kurdular.'],[1922,'Savaş Söğüt\'ten geçti.\nÇınar ayakta kaldı.'],[1923,'Cumhuriyet ilan edildi.'],[simdi,'Köklerinin yanında kazı var.']]},
 out(){$('year').hidden=true},
 draw(dt){this.t+=dt*(P.on?2:1);const sg=3.1,n=this.ev.length,i=min(n-1,this.t/sg|0),k=clamp((this.t-i*sg)/sg),e=this.ev[i],nx=this.ev[min(n-1,i+1)],yil=lerp(e[0],nx[0],ease(clamp((k-.45)/.55)));
  $('year').textContent=Math.round(yil);if(i!==this.i){this.i=i;say('');sonra(this,60,()=>say(e[1]));A.tone([147,165,196,220,262,196,294,392][i],3.4,.09)}
  sky(g,PAL.asir);if(!calm){const a=(this.t*2/TAU+.25)%1;sun(W*(a*1.3-.15),H*.56-sin(a*PI)*H*.19,17*u,'#ffeec4')}g.drawImage(getLand('asir'),0,0,W,H);
  const ar=(a,b,c,d)=>clamp((yil-a)/max(1,b-a))*clamp((d-yil)/max(1,d-c));
  const oba=1-clamp((yil-1301)/14);if(oba>0){cadir(g,W*.17,H*.68,.95*u,{damgali:1,alpha:oba});cadir(g,W*.85,H*.66,.7*u,{alpha:oba})}
  // kasaba büyür
  const ev=(x,y,s,al,cati,mod)=>{if(al<=0)return;g.save();g.globalAlpha=al;g.translate(W*x,H*y);g.scale(s*u,s*u);g.fillStyle=mod?'#d8d2c6':'#e8d9b8';g.fillRect(-24,-34*(mod||1),48,34*(mod||1));g.fillStyle='#5b3b2b';for(let r=0;r<(mod||1);r++)for(const q of [-15,-3,9]){g.fillStyle=mod?'#7d9aa8':'#5b3b2b';g.fillRect(q,-26-r*34,8,12)}g.fillStyle=cati;g.beginPath();g.moveTo(-29,-34*(mod||1));g.lineTo(-14,-34*(mod||1)-15);g.lineTo(14,-34*(mod||1)-15);g.lineTo(29,-34*(mod||1));g.fill();g.restore()};
  const kb=clamp((yil-1400)/60),kc=clamp((yil-1600)/80);ev(.1,.655,.72,kb,'#a4452c');ev(.24,.66,.8,kc,'#a4452c');ev(.9,.655,.75,kc,'#8c3a24');ev(.75,.645,.6,kb,'#a4452c');
  if(kb>0){g.save();g.globalAlpha=kb;g.translate(W*.83,H*.645);g.scale(u*.8,u*.8);g.fillStyle='#d9d0bd';g.fillRect(-20,-24,40,24);g.beginPath();g.arc(0,-24,18,PI,TAU);g.fillStyle='#7d8a92';g.fill();g.fillStyle='#e6decb';g.fillRect(24,-74,7,74);g.fillStyle='#7d8a92';g.beginPath();g.moveTo(22,-74);g.lineTo(27.5,-94);g.lineTo(33,-74);g.fill();g.restore()}
  const yeni=clamp((yil-1950)/40);ev(.03,.65,.8,yeni,'#8a4a38',3);ev(.97,.65,.8,yeni,'#7a5a4a',3);
  const gy=H*.82,yas=clamp((this.t/((n-1)*sg))),b=Math.pow(yas,.72),h=lerp(74*u,min(H*.5,W*1.02),b);
  g.globalAlpha=.25;yuvar(g,'#1c1018',W*.5,gy+3*u,h*.42*b+20*u,9*u+b*12*u);g.globalAlpha=1;
  cinar(g,W*.5,gy,h,lerp(.12,1,b),{t:T,yaprak:yaprakRengi(calm?0:(this.t*.32)%1)});
  // gölgesinden geçenler
  const kisi=(al,f)=>{if(al>0){g.save();g.globalAlpha=al;f();g.restore()}};
  kisi(ar(1400,1440,1560,1600),()=>{er(g,W*.36,gy+8*u,.95*u,{pose:'otur',kaftan:'#7a6a35',t:T,alpha:g.globalAlpha});koyun(g,W*.2,gy+14*u,.7*u,1,T);koyun(g,W*.72,gy+10*u,.7*u,-1,T+2)});
  kisi(ar(1610,1640,1720,1760),()=>{at(g,W*.24,gy+10*u,.8*u,{ot:1,t:T,dir:-1,alpha:g.globalAlpha});er(g,W*.64,gy+12*u,.95*u,{pose:'otur',dir:-1,kaftan:'#8c3a2a',bork:'#f6efe0',t:T,alpha:g.globalAlpha})});
  kisi(ar(1770,1795,1880,1915),()=>{const a=sin(T*2)*.35,sx=W*.5+h*.2,sy=gy-h*.36,L=h*.27;const ex=sx+sin(a)*L,ey=sy+cos(a)*L;cizgi(g,'#4a3528',1.6*u,sx-5*u,sy,ex-8*u,ey);cizgi(g,'#4a3528',1.6*u,sx+5*u,sy,ex+8*u,ey);cizgi(g,'#7b4f35',4*u,ex-10*u,ey,ex+10*u,ey);er(g,ex,ey+13*u,.55*u,{pose:'otur',kadin:1,kaftan:'#c2412c',bork:'#f0dcae',t:T,alpha:g.globalAlpha})});
  kisi(clamp((yil-1980)/30),()=>{g.fillStyle='#6b4a35';g.fillRect(W*.16,gy-14*u,62*u,5*u);g.fillRect(W*.16,gy-26*u,62*u,4*u);g.fillRect(W*.16+6*u,gy-12*u,4*u,14*u);g.fillRect(W*.16+52*u,gy-12*u,4*u,14*u);cizgi(g,'#3a4048',3*u,W*.88,gy,W*.88,gy-104*u);yuvar(g,'#ffeec4',W*.88,gy-106*u,7*u)});
  const gece=calm?.3:.5-.5*sin(this.t*2);g.fillStyle=`rgba(20,22,58,${gece*.42})`;g.fillRect(0,0,W,H);
  const sv=ar(1905,1919,1922,1923.4);if(sv>0){g.fillStyle=`rgba(150,40,20,${sv*.38})`;g.fillRect(0,0,W,H);if(random()<.5)spark(random()*W,H*.7,rnd(-20,30),rnd(-120,-50),1.4,'#ffb347',1.8,-20)}
  drawParts(dt);if(this.t>n*sg-.2)go('bugun')}},

bugun:{in(){this.no=(this.no||0)+1;this.ph=0;this.bul=[];this.l=null;this.hold=0;this.w=0;this.bitti=0;this.t=0;this.idle=0;this.goz=new Set();
  const g3=S.gumus,yerler=[
   S.is.kabak&&{k:'ok',t:S.enVurus>=3?'Eğilmiş bir ok ucu.\nHedefini bulmuş bir oktan kalma.':S.enVurus?'Bir ok ucu. Ucu körelmiş,\nçokça toprağa saplanmış.':'Bir ok ucu. Tertemiz.\nHiçbir şeye değmemiş gibi.'},
   g3>0&&{k:'gumus',t:g3>=26?`Çürümüş bir kese, içinde ${g3} gümüş.\nBiri çok iyi pazarlık etmiş.`:g3>=16?`Küçük bir kese, içinde ${g3} gümüş.\nBir yılın birikimi.`:`Birkaç gümüş. Topu topu ${g3} tane.\nKötü bir pazar yılı olmalı.`},
   S.araya?{k:'bardak',t:'Üç yüz yıl sonrasından bir bardak.\nDibinde senin damgan var.'}:{k:'kirik',t:'Kırık bir bardak parçası.\nBiri onu pazardan alıp saklamış.'},
   S.is.suru&&{k:'can',t:'Küçük bir koyun çanı.\nSallayınca hâlâ ses veriyor.'},
   {k:'dis',t:S.kurt?`Bir kurt dişi ve ${S.kurt} koyunun kemikleri.\nZor bir kış gecesinden kalma.`:'Bir kurt dişi, ucu delinmiş.\nBiri boynunda taşımış.'},
   {k:'bicak',t:'Paslı bir bıçak.\nÜzerinde bir şey kazılı gibi.'}].filter(Boolean);
  const yer=[[.2,.635],[.5,.62],[.8,.64],[.2,.785],[.79,.79]];let yi=0;this.it=yerler.map(q=>{const [x,y]=q.k==='bicak'?[.5,.775]:yer[yi++];return{...q,x,y}});
  this.ortu=ortuYap(c=>{const [a,b,e,f]=this.alan();const q=c.createLinearGradient(0,b,0,b+f);q.addColorStop(0,'#8a6a48');q.addColorStop(1,'#6e5238');c.fillStyle=q;c.fillRect(a,b,e,f);for(let i=0;i<420;i++){c.fillStyle=['#a58560','#5d432d','#7a5c3e'][i%3];c.globalAlpha=.6;c.beginPath();c.ellipse(a+zar(i)*e,b+zar(i+.3)*f,1.5+zar(i+.6)*5,1+zar(i+.8)*3,zar(i),0,TAU);c.fill()}});
  say('Kazıyı yapan sensin.');hint('Toprağı parmağınla fırçala');acts();A.mix(.06,0)},
 alan(){return[W*.06,H*.555,W*.88,H*.305]},
 agac(w){const X=W*.5,k=min(W*.23,150*u);g.fillStyle='#6d5846';g.beginPath();g.moveTo(X-k*1.9,H*.56);g.bezierCurveTo(X-k*1.05,H*.53,X-k*.95,H*.44,X-k*.86,H*.3);g.lineTo(X-k*1.5,-5);g.lineTo(X+k*1.6,-5);g.lineTo(X+k*.86,H*.28);g.bezierCurveTo(X+k*.95,H*.44,X+k*1.1,H*.53,X+k*2,H*.56);g.closePath();g.fill();
  for(let i=0;i<34;i++){g.fillStyle=['#cbbd9d','#8d7a62','#a8a288','#57463a'][i%4];g.globalAlpha=.55;const Y=H*(.03+zar(i*7.31+2)*.47),gen=k*(Y<H*.28?.95:.82);g.beginPath();const cx=X+(zar(i*3.17+5)-.5)*gen*1.7,r=(9+zar(i+.6)*20)*u;for(let q=0;q<8;q++){const a=q/8*TAU,d=r*(.6+zar(i*9+q)*.6);g.lineTo(cx+cos(a)*d*.6,Y+sin(a)*d)}g.fill()}g.globalAlpha=1;
  const yr=['#4f7a3c','#86a84e','#6a9444'];for(let i=0;i<46;i++)yuvar(g,yr[i%3],zar(i+50)*W,H*(.0+zar(i+.2)*.1)+(calm?0:sin(T+i)*2*u),(16+zar(i+.9)*22)*u)},
 draw(dt){const [ax,ay,aw,ah]=this.alan();this.t+=dt;
  if(this.ph===2){ // pası sil
   const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,'#1f2a30');q.addColorStop(1,'#3a3a34');g.fillStyle=q;g.fillRect(0,0,W,H);yakin(g);g.globalAlpha=this.acildi?max(0,1-this.t*.9):1;g.drawImage(this.pas,0,0,W,H);g.globalAlpha=1;
   const {k,x,y}=KARE();if(P.on&&!this.acildi){const l=this.l||P,d=hypot(P.x-l.x,P.y-l.y),n=max(1,d/(12*u)|0);for(let i=0;i<n;i++){const X=lerp(l.x,P.x,(i+1)/n),Y=lerp(l.y,P.y,(i+1)/n);ortuSil(this.pas,X,Y,36*u);const a=Math.floor((X-x)/k*6),b=Math.floor((Y-y)/k*6);if(a>=0&&a<6&&b>=0&&b<6)this.goz.add(a+b*6)}if(d>3){if(random()<.4)A.hit(rnd(2500,4500),.07,.12,'bandpass',3);spark(P.x,P.y,rnd(-50,50),rnd(-40,40),.6,'#a4582f',2,300)}this.l={x:P.x,y:P.y};
    if(this.goz.size>=25){this.acildi=1;this.t=0;hint('');say('Bu işareti tanıyorsun.');saz([294,330,392,440,587],240);sonra(this,3600,()=>{this.ph=3;P.on=false;this.t=0;say('Bir şey daha var.\nBu ağacı bir akşam sen diktin.');hint('Avucunu gövdeye koy ve bekle')})}}else this.l=null;drawParts(dt);return}
  const w=this.w;sky(g,PAL.asir);g.drawImage(getLand('asir'),0,0,W,H);this.agac();
  g.fillStyle='#7c8a45';g.fillRect(0,H*.545,W,H*.455);for(let i=0;i<60;i++)cizgi(g,i%2?'#5a6a30':'#a3ad5c',2*u,zar(i)*W,H*(.555+zar(i+.4)*.44),zar(i)*W+3*u,H*(.555+zar(i+.4)*.44)-8*u);
  // kazı çukuru
  g.fillStyle='#3b281c';g.fillRect(ax,ay,aw,ah);g.fillStyle='#2a1a13';g.fillRect(ax,ay,aw,8*u);for(let i=0;i<70;i++){g.globalAlpha=.5;yuvar(g,i%2?'#4e3727':'#2c1c14',ax+zar(i+9)*aw,ay+zar(i+9.4)*ah,(2+zar(i)*5)*u,(1+zar(i+.5)*3)*u)}g.globalAlpha=1;
  g.lineCap='round';for(let i=0;i<5;i++){g.strokeStyle='#6d5846';g.lineWidth=(9-i)*u;g.beginPath();const X=ax+aw*(.12+i*.19);g.moveTo(X,ay);g.bezierCurveTo(X+20*u,ay+ah*.3,X-30*u,ay+ah*.4,X+(i-2)*14*u,ay+ah*(.45+zar(i)*.4));g.stroke()}
  for(const q of this.it)this.esya(q);
  g.drawImage(this.ortu,0,0,W,H);g.strokeStyle='#f3ead8';g.lineWidth=1.6*u;g.strokeRect(ax,ay,aw,ah);for(const [a,b] of [[ax,ay],[ax+aw,ay],[ax,ay+ah],[ax+aw,ay+ah]])cizgi(g,'#a9774a',5*u,a,b-10*u,a,b+8*u);
  if(this.ph<2)$('cnt').textContent=`Bulunan: ${this.bul.length} / ${this.it.length}`;
  if(this.ph===0){this.idle+=dt;
   if(P.on){const l=this.l||P,d=hypot(P.x-l.x,P.y-l.y),n=max(1,d/(12*u)|0);for(let i=0;i<n;i++)ortuSil(this.ortu,lerp(l.x,P.x,(i+1)/n),lerp(l.y,P.y,(i+1)/n),34*u);
    if(d>3){if(random()<.4)A.hit(rnd(1400,2600),.08,.12);spark(P.x,P.y,rnd(-50,50),rnd(-60,20),.5,'#a58560',2.4,300);for(const q of this.it){if(this.bul.includes(q)||hypot(P.x-q.x*W,P.y-q.y*H)>46*u)continue;q.d=(q.d||0)+d;if(q.d>210*u){this.bul.push(q);this.idle=0;ortuSil(this.ortu,q.x*W,q.y*H,62*u);ortuSil(this.ortu,q.x*W,q.y*H,62*u);hint('');say(q.t);A.tone(440+this.bul.length*70,1.2,.08);if(this.bul.length===this.it.length){this.ph=1;const ek=q.k==='bicak'?3600:4600;sonra(this,ek,()=>acts(['Bıçağı eline al',()=>this.sil(),'go']))}}}}
    this.l={x:P.x,y:P.y}}else this.l=null;
   if(this.idle>8){const q=this.it.find(q=>!this.bul.includes(q));g.globalAlpha=.35+.3*sin(T*3);g.strokeStyle='#fff6e6';g.lineWidth=2.5*u;g.beginPath();g.arc(q.x*W,q.y*H,36*u,0,TAU);g.stroke();g.globalAlpha=1}}
  if(this.ph===3){const tx=W*.5,ty=H*.4;if(!this.bitti){const on=P.on&&abs(P.x-tx)<min(W*.3,190*u)&&P.y>H*.12&&P.y<H*.58;this.hold=on?this.hold+dt:max(0,this.hold-dt*1.4);this.w=clamp((this.hold-.3)/2.6);
     g.globalAlpha=(1-w)*(.7+.2*sin(T*3));hand(g,tx,ty,1.05*u,false,'#f6e7cf');g.globalAlpha=1;
     if(this.w>=1){this.bitti=1;this.w=1;this.t=0;hint('');A.mix(.05,.35);saz([262,330,392,523,392,440,330,262],300,.1);say('Bir an için oba geri geldi.');sonra(this,4600,()=>{say('Gölgesinde hiç oturmadın.\nAma yedi yüz yıldır birileri oturuyor.');sonra(this,3200,()=>acts(['Müzedeki yazıyı oku',()=>go('muzeSogut'),'go']))})}}
   if(w>0){g.globalAlpha=w;g.drawImage(this.ani(),0,0,W,H);g.globalAlpha=1}}
  drawParts(dt)},
 // 1300 akşamı ayrı bir tuvale çizilir, böylece tek parça hâlinde belirir
 ani(){const t=this.buf&&this.buf.width===Math.floor(W*D)?this.buf:(this.buf=mk(W*D,H*D)),c=t.getContext('2d');c.setTransform(D,0,0,D,0,0);c.drawImage(this.gok||(this.gok=ortuYap(k=>sky(k,PAL.dusk))),0,0,W,H);yuvar(c,'#ffd596',W*.7,H*.55,30*u);c.drawImage(getLand('asir'),0,0,W,H);c.fillStyle='rgba(120,50,40,.32)';c.fillRect(0,0,W,H);
  cadir(c,W*.17,H*.68,1.02*u,{isik:.8,damgali:1});cadir(c,W*.87,H*.66,.75*u,{isik:.8});at(c,W*.77,H*.72,.72*u,{ot:1,t:T,dir:-1});hearth(c,W*.7,H*.775,.7*u,true);flame(c,W*.7,H*.775,.75*u,T);
  er(c,W*.88,H*.785,1.1*u,{pose:'otur',dir:-1,kadin:1,kaftan:'#6b2f4a',ic:'#d9b26a',bork:'#efe6d6',t:T});if(S.araya)er(c,W*.55,H*.775,1.1*u,{pose:'otur',kadin:1,kaftan:'#5a6a9a',ic:'#d9e0ea',bork:'#f3ead8',t:T+2});
  if(S.komsu)er(c,W*.09,H*.79,1.05*u,{pose:'otur',kaftan:'#7a6a35',ic:'#e8d3a0',t:T+3});if(S.dervis)er(c,W*.7,H*.85,1.1*u,{pose:'otur',dir:-1,kaftan:'#8a8272',ic:'#d8cfb8',bork:'#a58a5c',kusak:'#4a3a30',sakal:'#e6e0d4',t:T+4});for(let i=0;i<min(S.koyun,6);i++)koyun(c,W*(.3+i*.045),H*(.7+(i%2)*.012),.45*u,1,T+i);cinar(c,W*.4,H*.83,82*u,.12,{t:T,yaprak:['#5d8a45','#b9d070']});er(c,W*.24,H*.845,1.4*u,{t:T,el:[W*.24+38*u,H*.845-66*u]});return t},
 sil(){acts();this.ph=2;P.on=false;this.l=null;this.acildi=0;$('cnt').textContent='';this.pas=ortuYap(c=>{const {k,y}=KARE(),a=y-k*.19,b=y+k*1.24;c.fillStyle='#7a4128';c.fillRect(W*.09,a,W,b-a);for(let i=0;i<620;i++){c.fillStyle=['#9c5630','#56291b','#b86f3c','#68351f'][i%4];c.globalAlpha=.65;c.beginPath();c.ellipse(W*.09+zar(i)*W*.95,a+zar(i+.3)*(b-a),2+zar(i+.6)*11,1.5+zar(i+.8)*7,zar(i)*3,0,TAU);c.fill()}});say('Yedi yüz yıllık pas.');hint('Pası parmağınla sil')},
 esya(q){const x=q.x*W,y=q.y*H;if(q.k==='bicak')return bicak(g,x-6*u,y,.95*u,{pas:1,a:-.22,damgali:0});if(q.k==='bardak')return bardak(g,x,y+22*u,1.05*u,{damgali:1});if(q.k==='kirik')return bardak(g,x,y+12*u,1.25*u,{kirik:1});
  g.save();g.translate(x,y);g.scale(u,u);if(q.k==='ok'){g.rotate(-.6);cizgi(g,'#6b4a35',5,-34,2,-8,0);g.fillStyle='#8d8f90';g.beginPath();g.moveTo(-12,-5);g.lineTo(4,-11);g.lineTo(32,S.enVurus>=3?7:0);g.lineTo(4,11);g.lineTo(-12,5);g.fill();cizgi(g,'#c9cbc9',2,-10,0,28,S.enVurus>=3?5:0)}
  else if(q.k==='can'){g.rotate(.3);g.strokeStyle='#8f7a3c';g.lineWidth=4;g.beginPath();g.arc(0,-19,7,PI,TAU);g.stroke();g.fillStyle='#8f7a3c';g.beginPath();g.moveTo(-11,-17);g.lineTo(11,-17);g.lineTo(18,15);g.lineTo(-18,15);g.fill();g.fillStyle='#5f8a72';for(let i=0;i<9;i++)yuvar(g,'#5f8a72',-10+zar(i)*22,-10+zar(i+.4)*22,2+zar(i+.7)*3);yuvar(g,'#4a3a22',0,17,5)}
  else if(q.k==='dis'){g.rotate(-.4);g.fillStyle='#efe4cc';g.beginPath();g.moveTo(-9,-18);g.quadraticCurveTo(14,-16,11,2);g.quadraticCurveTo(8,18,-6,26);g.quadraticCurveTo(2,6,-9,-18);g.fill();g.strokeStyle='#b8a684';g.lineWidth=1.4;g.stroke();yuvar(g,'#5a4232',1,-10,2.6)}
  else{yuvar(g,'#5a3a26',-4,4,30,19);const n=min(12,max(4,S.gumus/2|0));for(let i=0;i<n;i++){const X=-24+zar(i*5.3+1)*40,Y=-6+i*1.7;yuvar(g,'#7f868c',X,Y+1.6,7.5,5.6);yuvar(g,'#ced4d6',X,Y,7.5,5.4);yuvar(g,'#9aa2a7',X,Y,4,2.6)}}g.restore()},
 out(){$('cnt').textContent='';this.buf=this.gok=this.ortu=this.pas=null}},

muzeSogut:{in(){say('');hint('');acts();KAYIT.sil();const c=$('shot').getContext('2d');c.globalAlpha=1;const q=c.createLinearGradient(0,0,0,760);q.addColorStop(0,'#24424a');q.addColorStop(1,'#152a31');c.fillStyle=q;c.fillRect(0,0,1000,760);
  if(S.kilim)kilimCiz(c,610,60,330,S.kilim);c.fillStyle='#0004';c.beginPath();c.ellipse(400,600,340,38,0,0,TAU);c.fill();bicak(c,S.kilim?300:430,S.kilim?250:300,S.kilim?4.1:5.4,{a:-.12});if(S.araya)bardak(c,S.kilim?450:790,690,S.kilim?4.4:5.2,{damgali:1});else bardak(c,S.kilim?430:800,670,3.8,{kirik:1});
  const kir=S.is.kabak?(S.enVurus>=4?'Ok atmakta ustaydı':S.enVurus>=2?'Fena ok atmazdı':'Ok atmakta pek iyi değildi'):S.is.gures>1?'Güreşte sırtını yere getiren azdı':'Oku yayı pek eline almamış',paz=S.gumus>=26?'pazarlıkta ondan iyisi zor bulunurdu':S.gumus>=12?'pazarda hakkını almayı bilirdi':'para biriktirmeyi pek sevmezdi';
  const kis=S.eksik>2?'O yılın kışı sert geçti, sürüsünün bir kısmını yitirdi.':S.kurt?'Kurtların indiği bir kışı az kayıpla atlattı.':'Kurtların indiği kışı tek koyun kaptırmadan atlattı.';
  const iyi=[S.komsu&&'selden kaçan bir aileyle ekmeğini bölüşmüş',S.dervis&&'hasta bir dervişi üç gün yatırmış',S.germ&&'kendisine kötülük edeni bile kapıda bırakmamış'].filter(Boolean);
  rapor({ad:'Bu damganın sahibi',tarih:'1300 dolayları, Söğüt',
   p:[`Damga bilinen hiçbir boyun işaretine benzemiyor. Tek bir kişiye ait olmalı. ${kir}, ${paz}. ${kis}`,
    S.araya?'Aynı damga, Bilecik\'te üç yüz yıl boyunca bardakların dibine vuruldu. Çömlekçi bir ailenin, bir Söğütlünün işaretini neden taşıdığı bilinmiyor. Sen biliyorsun.':'Damga başka hiçbir yerde görülmedi. Yanında kırık bir bardak parçası bulundu. Birinin onu neden yıllarca sakladığı bilinmiyor. Sen biliyorsun.',
    iyi.length?`${S.dervis?'Bir dervişin defterinde adı geçiyor: “Söğüt\'te bir kapı vardı, bana açıldı.”':'Adı hiçbir deftere yazılmamış.'} Anlatılanlara göre ${iyi.join(', ')}.`:'Adı hiçbir deftere yazılmamış. O yıl kapısını çalan üç kişi de geri dönmüş.',
    `${S.kilim?'Dokuduğu desen, yüzyıllar sonra çevre köylerin kilimlerinde hâlâ görülüyor. ':''}Çınarı kimin diktiği yazılı değil. Köklerin altındaki bıçaktan, dikenin o olduğu sanılıyor. Ağaç hâlâ yaprak veriyor.`],
   not:'Bu kişi, komşuları, çınar, damga ve çömlekçi kurgudur. At üstünde kabak oyunu, Bilecikli Hristiyanların Eskişehir çevresindeki pazara gelmesi ve Osman Bey\'in ödenmeyen bir borcu geri aldırması ise kaynaklarda anlatılır. Oyunda pazar Söğüt\'e yakın gösterildi.'})},
 out(){raporKapat()},draw(){g.fillStyle='#efe5d3';g.fillRect(0,0,W,H)}}
});
