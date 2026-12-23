/* =========================================================
   KINO — tarix multfilmlari uchun chizish tizimi (canvas, tashqi fayllarsiz).
   Manzara: balandlik xaritasidan haqiqiy relyef (quyosh yorug‘ligi, soya, tuman);
   odam/ot/tuya: bo‘g‘inli harakat; xarita: PH_GEO qirg‘oqlari + tog‘ relyefi.
   Har bir kadr — vaqtning funksiyasi: draw(c,t,p) (t — soniya, p — 0..1), shuning uchun
   to‘xtatish va o‘tkazish aniq ishlaydi.
   PH.KINO.play(host,sahnalar,fd): sahna = {title,shots:[{d:ulush,make(){return draw}}]}
   ========================================================= */
(function(){
"use strict";
var K=PH.KINO={},W=1600,H=900,PI=Math.PI,TAU=PI*2,sin=Math.sin,cos=Math.cos,abs=Math.abs,min=Math.min,max=Math.max;
K.W=W;K.H=H;
function cv(w,h){var c=document.createElement("canvas");c.width=w;c.height=h;return c}
function cl(v,a,b){return v<a?a:v>b?b:v}
function sm(a,b,v){v=cl((v-a)/(b-a),0,1);return v*v*(3-2*v)}
function lerp(a,b,k){return a+(b-a)*k}
function rng(s){s=(s||1)*48271%2147483647;return function(){s=s*48271%2147483647;return s/2147483647}}
var HX={};function hx(c){if(Array.isArray(c))return c;if(c.charAt(0)==="r")return c.match(/[\d.]+/g).slice(0,3).map(Number);return HX[c]||(HX[c]=[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)])}
function rgb(a,o){return o==null?"rgb("+(a[0]|0)+","+(a[1]|0)+","+(a[2]|0)+")":"rgba("+(a[0]|0)+","+(a[1]|0)+","+(a[2]|0)+","+o+")"}
function mx(a,b,k){a=hx(a);b=hx(b);return [lerp(a[0],b[0],k),lerp(a[1],b[1],k),lerp(a[2],b[2],k)]}
function al(c,o){return rgb(hx(c),o)}
K.cv=cv;K.cl=cl;K.sm=sm;K.lerp=lerp;K.rng=rng;K.mx=function(a,b,k){return rgb(mx(a,b,k))};K.al=al;

/* ---------- shovqin ---------- */
var NT=new Float32Array(65536);(function(){var r=rng(77);for(var i=0;i<65536;i++)NT[i]=r()})();
function ns(x,y){var xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi;fx=fx*fx*(3-2*fx);fy=fy*fy*(3-2*fy);
 var a=(yi&255)<<8,b=((yi+1)&255)<<8,x0=xi&255,x1=(xi+1)&255,p=NT[a+x0],q=NT[b+x0];p+=(NT[a+x1]-p)*fx;q+=(NT[b+x1]-q)*fx;return p+(q-p)*fy}
function fbm(x,y,o){var v=0,a=.5,i;for(i=0;i<o;i++){v+=a*ns(x,y);var xr=x*1.6-y*1.2+17.1;y=x*1.2+y*1.6+9.7;x=xr;a*=.5}return v}
function ridge(x,y,o){var v=0,a=.5,w=1,i;for(i=0;i<o;i++){var n=1-abs(ns(x,y)*2-1);n*=n*w;w=cl(n*1.8,0,1);v+=n*a;var xr=x*1.62-y*1.26+13.3;y=x*1.26+y*1.62+5.1;x=xr;a*=.5}return v}
K.fbm=fbm;

/* ---------- osmon ---------- */
/* o:{top,bot,sun:[x,y],sunC,sunR,cloud,cloudC,stars,moon} */
K.sky=function(o){var c=cv(W,H),g=c.getContext("2d"),G=g.createLinearGradient(0,0,0,o.hor||560);
 G.addColorStop(0,o.top);if(o.mid)G.addColorStop(.55,o.mid);G.addColorStop(1,o.bot);g.fillStyle=G;g.fillRect(0,0,W,H);
 var r=rng(o.seed||5),i;
 if(o.stars)for(i=0;i<260;i++){var y=r()*560;g.fillStyle="rgba(255,248,230,"+(r()*.8*(1-y/620)).toFixed(2)+")";var s=r()<.08?2.4:1.3;g.beginPath();g.arc(r()*W,y,s,0,TAU);g.fill()}
 if(o.sun){var sx=o.sun[0],sy=o.sun[1];g.globalCompositeOperation="screen";
  [[900,.55],[420,.5],[170,.6]].forEach(function(q){var R=g.createRadialGradient(sx,sy,0,sx,sy,q[0]);R.addColorStop(0,al(o.sunC||"#ffcf80",q[1]));R.addColorStop(1,al(o.sunC||"#ffcf80",0));g.fillStyle=R;g.fillRect(0,0,W,H)});
  g.globalCompositeOperation="source-over";var R2=g.createRadialGradient(sx,sy,0,sx,sy,o.sunR||46);R2.addColorStop(0,"#fffbe8");R2.addColorStop(.75,"#fff0bd");R2.addColorStop(1,al("#ffdf98",0));g.fillStyle=R2;g.beginPath();g.arc(sx,sy,o.sunR||46,0,TAU);g.fill()}
 if(o.moon){var mxx=o.moon[0],my=o.moon[1],R3=g.createRadialGradient(mxx,my,20,mxx,my,260);R3.addColorStop(0,"rgba(220,230,255,.35)");R3.addColorStop(1,"rgba(220,230,255,0)");g.fillStyle=R3;g.fillRect(0,0,W,H);g.fillStyle="#f4f1e2";g.beginPath();g.arc(mxx,my,38,0,TAU);g.fill();g.fillStyle="rgba(170,170,180,.35)";[[-10,-8,9],[12,6,7],[-4,15,5]].forEach(function(q){g.beginPath();g.arc(mxx+q[0],my+q[1],q[2],0,TAU);g.fill()})}
 if(o.cloud){var w=480,h=200,q=cv(w,h),x=q.getContext("2d"),D=x.createImageData(w,h),d=D.data,lc=hx(o.cloudC||"#fff2dc"),dc=hx(o.cloudD||"#8a7a86"),sd=(o.seed||5)*3.7,sX=o.sun?o.sun[0]/W*w:w/2,yy,xx;
  for(yy=0;yy<h;yy++)for(xx=0;xx<w;xx++){var pers=1/(1.12-yy/h),u=(xx-w/2)*pers*.012+sd,v=pers*3.2+sd,n=fbm(u,v*1.6,5),n2=fbm(u+cl((sX-xx)/70,-1,1)*.12,v*1.6-.1,4),a=sm(1-o.cloud*.62,1.02-o.cloud*.36,n*1.06)*sm(h,h*.72,yy)*.95,li=cl(.55+(n-n2)*3.2,0,1),k=(yy*w+xx)*4;
   d[k]=lerp(dc[0],lc[0],li);d[k+1]=lerp(dc[1],lc[1],li);d[k+2]=lerp(dc[2],lc[2],li);d[k+3]=a*255}
  x.putImageData(D,0,0);g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high";g.drawImage(q,0,0,W,(o.hor||560)*1.02)}
 return c};

/* ---------- relyef: balandlik xaritasi + ustunli render ---------- */
/* o:{seed,kind:"mount|dune|step|snow",hor,cam,amp,sun:[az(-1..1),alt],low,mid,high,snow,fog,fogD,key,amb,river,flat} */
K.land=function(o){var N=512,hm=new Float32Array(N*N),lit=new Float32Array(N*N),sd=(o.seed||1)*11.3,x,y,i,amp=o.amp||1,k=o.kind||"mount";
 for(y=0;y<N;y++)for(x=0;x<N;x++){var h,u=x/N*8,v=y/N*8;
  if(k==="dune"){var wv=u*.55+fbm(u*.5+sd,v*.5,3)*2.4,f=(wv+v*.9)%1;if(f<0)f+=1;h=(f<.72?Math.pow(f/.72,1.35):Math.pow((1-f)/.28,1.1))*26*(.4+ns(u*.6+sd,v*.6))+fbm(u*.6+sd,v*.6,2)*34}
  else if(k==="step")h=fbm(u*.7+sd,v*.7+sd,4)*34+ridge(u*.5+sd,v*.5,3)*16;
  else h=ridge(u*.62+sd,v*.62+sd*.7,6)*165*(.35+fbm(u*.35+sd,v*.35,2)*1.2);
  hm[y*N+x]=h*amp}
 var az=o.sun?o.sun[0]:-.6,alt=o.sun?o.sun[1]:.45,lx=az,ly=-Math.sqrt(max(0,1-az*az))*(o.back?-1:1)*.55,ln=Math.sqrt(lx*lx+ly*ly+alt*alt);lx/=ln;ly/=ln;var lz=alt/ln,hl=Math.sqrt(lx*lx+ly*ly);
 for(y=0;y<N;y++)for(x=0;x<N;x++){i=y*N+x;var hh=hm[i],dx=hm[y*N+((x+1)&511)]-hm[y*N+((x-1)&511)],dy=hm[((y+1)&511)*N+x]-hm[((y-1)&511)*N+x],nl=Math.sqrt(dx*dx+dy*dy+12),L=(-dx*lx-dy*ly+3.46*lz)/nl,sh=1,s;
  for(s=2;s<26;s+=2){var qx=(x+lx/hl*s*1.6)&511,qy=(y+ly/hl*s*1.6)&511,dh=hm[qy*N+qx]-hh-s*1.6*3.46*.5*lz/hl;if(dh>0)sh=min(sh,1-cl(dh/8,0,1)*.85)}
  lit[i]=max(0,L)*sh}
 var ww=o.w||1840,c=cv(ww,H),g=c.getContext("2d"),D=g.createImageData(ww,H),d=D.data,hor=o.hor||470,cam=(o.cam||60),F=ww*.62,cx,
  lo=hx(o.low),mi=hx(o.mid),hi=hx(o.high||o.mid),sn=hx(o.snow||"#f4f6fb"),fg=hx(o.fog),key=hx(o.key||"#ffe2b0"),am=hx(o.amb||"#5a5a78"),fD=o.fogD||900,flat=o.flat==null?170:o.flat,snl=o.snowL||1e9,riv=o.river,rc=hx(o.riverC||"#5c8fa8"),skyc=hx(o.fog);
 var base=0;for(i=0;i<N*N;i+=37)base+=hm[i];base/=(N*N/37);var c0=base*.55+cam;
 for(cx=0;cx<ww;cx++){var top=H,z=26,rx=(cx-ww/2)/F,pr=-1,pg=0,pb=0;
  while(z<2600&&top>0){var wx=rx*z+256+(o.ox||0),wy=z*.9+(o.oy||0),gx=wx*.55,gy=wy*.55,ix=Math.floor(gx)&511,iy=Math.floor(gy)&511,fx=gx-Math.floor(gx),fy=gy-Math.floor(gy),a=iy*N,b=((iy+1)&511)*N,x1=(ix+1)&511,
    hv=(hm[a+ix]*(1-fx)+hm[a+x1]*fx)*(1-fy)+(hm[b+ix]*(1-fx)+hm[b+x1]*fx)*fy,li=(lit[a+ix]*(1-fx)+lit[a+x1]*fx)*(1-fy)+(lit[b+ix]*(1-fx)+lit[b+x1]*fx)*fy,
    fl=sm(flat,flat+230,z),gn=base*.55,hw=gn+(hv-base*.55)*fl,w=0;
   if(riv){var rm=abs(z-riv[0]-sin(wx*.012)*riv[1]*.5-(ns(wx*.03,3)-.5)*riv[1]);w=1-sm(riv[1]*.8,riv[1],rm);hw=lerp(hw,gn-3,1-sm(riv[1],riv[1]*2.2,rm));li=lerp(li,.55,1-sm(riv[1],riv[1]*1.6,rm))}
   var sy=hor+(c0-hw)*F/(z*1.0)*.42;sy=sy|0;if(sy<0)sy=0;
   if(sy<top){li=lerp(.5+.25*lz,li,cl(fl*1.3,0,1));
    var alt2=(hw-gn)/(120*amp),n1=ns(wx*.21,wy*.21),n2=ns(wx*1.7+9,wy*1.7),n3=z<420?ns(wx*3.1,wy*3.1):.5,m=cl(alt2*1.6+(n1-.5)*.7,0,1),r=lerp(lo[0],mi[0],m),gg=lerp(lo[1],mi[1],m),bb=lerp(lo[2],mi[2],m),m2=cl(alt2*1.7-.8+(n1-.5)*.5,0,1);
    r=lerp(r,hi[0],m2);gg=lerp(gg,hi[1],m2);bb=lerp(bb,hi[2],m2);
    var ss=sm(snl-.08,snl+.12,alt2+(n1-.5)*.3+(n2-.5)*.12);r=lerp(r,sn[0],ss);gg=lerp(gg,sn[1],ss);bb=lerp(bb,sn[2],ss);
    var tx=.86+(n2-.5)*.22+(n3-.5)*.26*(z<420?1-z/420:0)+n1*.14,kk=li*1.25;
    r=r*tx*(am[0]/255*.62+key[0]/255*kk);gg=gg*tx*(am[1]/255*.62+key[1]/255*kk);bb=bb*tx*(am[2]/255*.62+key[2]/255*kk);
    if(w>0){var gl=.75+ns(wx*.5,wy*3)*.5;r=lerp(r,(rc[0]*.6+skyc[0]*.4)*gl,w);gg=lerp(gg,(rc[1]*.6+skyc[1]*.4)*gl,w);bb=lerp(bb,(rc[2]*.6+skyc[2]*.4)*gl,w)}
    var ff=1-Math.exp(-Math.pow(z/fD,1.35));r=lerp(r,fg[0],ff);gg=lerp(gg,fg[1],ff);bb=lerp(bb,fg[2],ff);
    var sp0=top-sy;if(pr<0||sp0>26&&z>420){pr=r;pg=gg;pb=bb}for(y=sy;y<top;y++){var q=(y*ww+cx)*4,e=(y-sy)/sp0;d[q]=r+(pr-r)*e;d[q+1]=gg+(pg-gg)*e;d[q+2]=bb+(pb-bb)*e;d[q+3]=255}top=sy;pr=r;pg=gg;pb=bb}
   z+=z<300?.3+z*.003:z*.0038}}
 g.putImageData(D,0,0);return c};

/* ---------- yorug‘lik holati ---------- */
var LT={dir:-1,key:"#ffdca0",amb:"#4a3f58",k:.55,sh:.5,rim:.6};
K.light=function(o){LT=Object.assign({dir:-1,key:"#ffdca0",amb:"#4a3f58",k:.5,sh:.5,rim:.6,haze:null},o)};
var HZ=0,HZC="#c0a080";
function tone(col,f){var c=mx(mx(col,LT.amb,LT.sh*(1-f)),LT.key,LT.k*f*.45);c=[c[0]*(.42+.62*f),c[1]*(.42+.62*f),c[2]*(.42+.62*f)];if(HZ)c=mx(c,HZC,HZ);return rgb(c)}
/* shaklni hajmli bo‘yash: x0..x1 yorug‘ tomondan soyaga */
function vol(c,col,x0,x1,y0,y1){var g=LT.dir<0?c.createLinearGradient(x0,y0||0,x1,y1||0):c.createLinearGradient(x1,y0||0,x0,y1||0);g.addColorStop(0,tone(col,1.05));g.addColorStop(.4,tone(col,.78));g.addColorStop(1,tone(col,.3));return g}
function vv(c,col,y0,y1){var g=c.createLinearGradient(0,y0,0,y1);g.addColorStop(0,tone(col,1.1));g.addColorStop(.45,tone(col,.75));g.addColorStop(1,tone(col,.28));return g}
K.vol=vol;K.vv=vv;K.tone=tone;
/* silliq yopiq egri chiziq */
function sp(c,p,open){var n=p.length,i;c.beginPath();if(open){c.moveTo(p[0][0],p[0][1]);for(i=0;i<n-1;i++){var a=p[max(0,i-1)],b=p[i],d=p[i+1],e=p[min(n-1,i+2)];c.bezierCurveTo(b[0]+(d[0]-a[0])/6,b[1]+(d[1]-a[1])/6,d[0]-(e[0]-b[0])/6,d[1]-(e[1]-b[1])/6,d[0],d[1])}return}
 c.moveTo(p[0][0],p[0][1]);for(i=0;i<n;i++){var a2=p[(i-1+n)%n],b2=p[i],d2=p[(i+1)%n],e2=p[(i+2)%n];c.bezierCurveTo(b2[0]+(d2[0]-a2[0])/6,b2[1]+(d2[1]-a2[1])/6,d2[0]-(e2[0]-b2[0])/6,d2[1]-(e2[1]-b2[1])/6,d2[0],d2[1])}c.closePath()}
K.sp=sp;
function limb(c,a,b,r0,r1){var dx=b[0]-a[0],dy=b[1]-a[1],l=Math.sqrt(dx*dx+dy*dy)||1,nx=-dy/l,ny=dx/l;c.beginPath();c.arc(a[0],a[1],r0,0,TAU);c.arc(b[0],b[1],r1,0,TAU);c.fill();c.beginPath();c.moveTo(a[0]+nx*r0,a[1]+ny*r0);c.lineTo(b[0]+nx*r1,b[1]+ny*r1);c.lineTo(b[0]-nx*r1,b[1]-ny*r1);c.lineTo(a[0]-nx*r0,a[1]-ny*r0);c.fill()}
K.limb=limb;
function pol(a,l,an){return [a[0]+sin(an)*l,a[1]+cos(an)*l]}

/* ---------- ot (o‘ngga qaragan, oyoq osti — 0) ---------- */
/* o:{x,y,s,flip,col,mane,gait:"gallop|walk|stand|rear",ph,rider:{…},cloth} */
function horse(c,o){var s=o.s||1,g=o.gait||"gallop",ph=o.ph||0,col=o.col||"#6b432a",mn=o.mane||"#1d130d",bob=0,pit=0,na=0;
 if(g==="gallop"){bob=-7-sin(ph*TAU)*8;pit=sin(ph*TAU+1.1)*.055;na=.34+sin(ph*TAU+.6)*.1}
 else if(g==="walk"){bob=-abs(sin(ph*TAU*2))*2;na=.02+sin(ph*TAU*2)*.04}else if(g==="rear"){pit=-.52;na=-.12;bob=-6}else na=sin(ph*TAU)*.03;
 c.save();c.translate(o.x,o.y);
 if(!o.noShadow){c.fillStyle="rgba(12,6,10,.34)";c.beginPath();c.ellipse(0,1,96*s,11*s,0,0,TAU);c.fill()}
 c.scale(o.flip?-s:s,s);var od=LT.dir;if(o.flip)LT.dir=-LT.dir;
 var lg=function(front,off,far){var p=(ph+off)*TAU,root,a1,a2,l1,l2,t,h;
  if(front){root=[54,-98];l1=44;l2=45;if(g==="gallop"){a1=sin(p)*.92+.1;a2=a1-max(0,cos(p+.25))*1.55-.05}else if(g==="walk"){a1=sin(p)*.38;a2=a1-max(0,cos(p))*.75}else if(g==="rear"){a1=1.25+off*.4;a2=a1-1.5}else{a1=far?.1:-.04;a2=a1-.02}}
  else{root=[-62,-104];l1=57;l2=48;if(g==="gallop"){a1=sin(p)*.78-.12;a2=a1-.12-max(0,cos(p+.1))*1.05+(a1<-.4?.05:.3)}else if(g==="walk"){a1=sin(p)*.33-.2;a2=a1+.38-max(0,cos(p))*.7}else if(g==="rear"){a1=.25;a2=-.1}else{a1=far?-.12:-.27;a2=far?.12:.16}}
  t=pol(root,l1,a1);h=pol(t,l2,a2);var ff=pol(h,11,a2+(g==="gallop"?-.2:.45));
  c.fillStyle=tone(col,far?.22:.62);if(!far)c.fillStyle=vol(c,col,root[0]-16,root[0]+18);
  limb(c,root,t,front?16:23,front?7.6:8.6);limb(c,t,h,front?7.6:8.4,5.2);
  c.fillStyle=tone(o.sock||mn,far?.2:.5);limb(c,[lerp(t[0],h[0],.55),lerp(t[1],h[1],.55)],h,5.6,5.4);limb(c,h,ff,5.2,6.4);
  c.fillStyle=tone("#15100c",.4);c.beginPath();c.ellipse(ff[0],ff[1]+1,8,5.5,a2*-.6,0,TAU);c.fill()};
 var B=function(){c.translate(0,bob);c.translate(-20,-100);c.rotate(pit);c.translate(20,100)};
 c.save();if(g==="rear"){c.save();c.translate(-60,0);c.rotate(-.0);c.translate(60,0);lg(false,.5,true);lg(false,.4,false);c.restore();B();lg(true,.3,true)}else{B();lg(true,g==="gallop"?.12:.5,true);lg(false,g==="gallop"?.62:.25,true)}
 /* dum */
 var tl=[[-82,-132]],i,tw=g==="gallop"?1:.25;for(i=1;i<=6;i++)tl.push([-82-i*(12*tw+3),-134+i*(20-14*tw)+sin(ph*TAU-i*.7)*(g==="gallop"?6:2)+i*i*.5]);
 c.strokeStyle=tone(mn,.45);c.lineCap="round";for(i=0;i<5;i++){c.lineWidth=9-i*1.3;sp(c,tl.map(function(q,j){return [q[0]+i*1.5*j*.3,q[1]+(i-2)*j*1.5]}),true);c.stroke()}
 /* gavda */
 var bd=[[36,-150],[14,-143],[-14,-141],[-40,-146],[-64,-147],[-82,-134],[-87,-114],[-78,-94],[-56,-84],[-24,-79],[8,-76],[36,-82],[60,-92],[76,-110],[76,-130],[58,-146]];
 sp(c,bd);c.fillStyle=vv(c,col,-154,-74);c.fill();
 c.save();sp(c,bd);c.clip();c.fillStyle=al("#000000",.16);c.beginPath();c.ellipse(44,-112,20,34,.35,0,TAU);c.fill();c.fillStyle=tone(col,.95);c.globalAlpha=.55;c.beginPath();c.ellipse(-58,-128,24,18,-.2,0,TAU);c.fill();c.beginPath();c.ellipse(34,-132,18,16,.3,0,TAU);c.fill();c.globalAlpha=1;c.restore();
 /* bo‘yin + bosh */
 c.save();c.translate(50,-132);c.rotate(na);c.translate(-50,132);
 var nk=[[30,-148],[52,-172],[74,-192],[92,-206],[104,-204],[106,-190],[98,-172],[88,-150],[80,-126],[70,-108],[50,-112]];
 sp(c,nk);c.fillStyle=vv(c,col,-208,-96);c.fill();
 var hd=[[90,-207],[104,-209],[120,-200],[136,-184],[148,-170],[153,-161],[149,-153],[140,-152],[127,-160],[114,-168],[102,-172],[92,-182]];
 sp(c,hd);c.fillStyle=vv(c,col,-212,-150);c.fill();
 c.fillStyle=tone(col,.7);c.beginPath();c.moveTo(94,-205);c.lineTo(95,-224);c.lineTo(104,-207);c.fill();c.fillStyle=tone(mn,.3);c.beginPath();c.ellipse(118,-189,3,2.4,.4,0,TAU);c.fill();c.beginPath();c.ellipse(147,-161,2.4,1.8,.3,0,TAU);c.fill();
 c.strokeStyle=tone("#2a1810",.4);c.lineWidth=2.2;c.beginPath();c.moveTo(103,-207);c.lineTo(112,-170);c.moveTo(128,-192);c.lineTo(133,-156);c.moveTo(106,-192);c.lineTo(131,-176);c.stroke();
 /* yol */
 c.strokeStyle=tone(mn,.5);for(i=0;i<13;i++){var kx=lerp(98,34,i/12),ky=lerp(-208,-152,i/12)+sin(i*.26)*-6,wl=g==="gallop"?1:.3;c.lineWidth=5.2;c.beginPath();c.moveTo(kx,ky);c.quadraticCurveTo(kx-8-10*wl,ky+2+sin(ph*TAU+i*.6)*4,kx-6-22*wl,ky+16+sin(ph*TAU+i*.6)*6);c.stroke()}
 if(LT.rim){c.strokeStyle=al(LT.key,LT.rim*.75);c.lineWidth=2;c.beginPath();c.moveTo(104,-208);c.quadraticCurveTo(126,-198,149,-168);c.stroke()}
 c.restore();
 if(LT.rim){c.strokeStyle=al(LT.key,LT.rim*.6);c.lineWidth=2.2;sp(c,[[14,-143],[-14,-141],[-40,-146],[-64,-147],[-82,-134]],true);c.stroke()}
 if(o.cloth){c.fillStyle=vv(c,o.cloth,-150,-86);c.beginPath();c.moveTo(-34,-146);c.quadraticCurveTo(-4,-138,28,-149);c.lineTo(30,-98);c.quadraticCurveTo(-2,-88,-36,-98);c.closePath();c.fill();c.strokeStyle=tone(o.trim||"#d9a441",.9);c.lineWidth=3.5;c.beginPath();c.moveTo(30,-102);c.quadraticCurveTo(-2,-92,-36,-102);c.stroke()}
 if(o.rider)rider(c,o.rider,ph,g);
 if(g==="rear")lg(true,.0,false);else{lg(true,0,false);lg(false,g==="gallop"?.5:.75,false)}
 c.restore();LT.dir=od;c.restore()}
K.horse=horse;

/* chavandoz (ot koordinatasida) */
function rider(c,r,ph,g){var lean=g==="gallop"?.2:g==="rear"?.45:.02,b=r.col||"#8a2f2a",sw=sin(ph*TAU)*(g==="gallop"?.04:.01);
 /* oyoq */
 c.fillStyle=tone(r.pant||"#3a2c2c",.6);limb(c,[2,-152],[28,-124],13,10);limb(c,[28,-124],[17,-92],9,7);c.fillStyle=tone("#2a1a10",.55);limb(c,[19,-100],[15,-84],7.5,7);limb(c,[15,-82],[28,-80],5.5,4);
 c.save();c.translate(0,-150);c.rotate(lean+sw);
 if(r.cape){c.fillStyle=vv(c,r.cape,-62,0);c.beginPath();c.moveTo(-6,-58);var f=g==="gallop"?1:.25,wv=sin(ph*TAU)*7;c.bezierCurveTo(-30*f-10,-54,-58*f-8,-34+wv,-88*f-12,-18-wv);c.bezierCurveTo(-60*f-10,2+wv,-34,8,-6,2);c.closePath();c.fill()}
 if(r.bowcase){c.fillStyle=tone("#4a2c18",.6);c.save();c.translate(-10,-2);c.rotate(.5);c.fillRect(-5,-10,11,46);c.restore()}
 arm(c,r,true);
 c.fillStyle=vol(c,b,-17,18);sp(c,[[-13,-58],[2,-62],[15,-56],[17,-36],[14,-8],[18,8],[-2,12],[-18,8],[-15,-10],[-17,-36]]);c.fill();
 if(r.armor){c.save();sp(c,[[-13,-58],[2,-62],[15,-56],[17,-36],[14,-8],[18,8],[-2,12],[-18,8],[-15,-10],[-17,-36]]);c.clip();c.strokeStyle=tone(r.armor,.95);c.lineWidth=1.5;for(var y=-58;y<12;y+=6)for(var x=-20;x<22;x+=7){c.beginPath();c.arc(x+(y/6%2?3.5:0),y,3.8,0,PI);c.stroke()}c.restore()}
 c.fillStyle=tone(r.belt||"#c99a3a",.8);c.fillRect(-16,-11,31,5);
 headd(c,2,-74,r,1);arm(c,r,false);
 if(r.shield){c.save();c.translate(-12,-34);c.fillStyle=vol(c,r.shield,-20,20);c.beginPath();c.ellipse(0,0,17,20,0,0,TAU);c.fill();c.strokeStyle=tone("#d9b45a",.9);c.lineWidth=2.5;c.stroke();c.fillStyle=tone("#e0c070",.95);c.beginPath();c.arc(0,0,4.5,0,TAU);c.fill();c.restore()}
 c.restore()}
function arm(c,r,far){var w=r.weapon,sh=far?[8,-52]:[-4,-52],el,ha,col=r.sleeve||r.col||"#8a2f2a";
 if(far){el=[24,-36];ha=[38,-26];if(w==="bow"){el=[30,-50];ha=[52,-52]}}else{el=[10,-32];ha=[32,-24];if(w==="spear"){el=[8,-30];ha=[26,-34]}if(w==="sword"){el=[-18,-72];ha=[-8,-98]}if(w==="bow"){el=[-22,-46];ha=[4,-54]}if(w==="point"){el=[22,-58];ha=[46,-70]}if(w==="banner"){el=[10,-32];ha=[26,-38]}}
 if(!far&&(w==="spear")){c.save();c.translate(ha[0],ha[1]);c.rotate(r.ang==null?1.15:r.ang);c.strokeStyle=tone("#6a4526",.8);c.lineWidth=3.4;c.beginPath();c.moveTo(0,70);c.lineTo(0,-118);c.stroke();c.fillStyle=tone("#d8dce0",1);c.beginPath();c.moveTo(0,-146);c.lineTo(6,-120);c.lineTo(-6,-120);c.fill();if(r.pen){c.fillStyle=tone(r.pen,.9);c.beginPath();c.moveTo(0,-114);c.quadraticCurveTo(-18,-110,-32,-98);c.quadraticCurveTo(-16,-98,0,-94);c.fill()}c.restore()}
 if(!far&&w==="banner"){banner(c,ha[0],ha[1]+40,r.pen||"#a8322a",r.t||0,190,r.emb)}
 c.fillStyle=tone(col,far?.35:.82);limb(c,sh,el,7.5,6.2);limb(c,el,ha,6,4.6);c.fillStyle=tone("#c98e66",far?.4:.85);c.beginPath();c.arc(ha[0],ha[1],4.8,0,TAU);c.fill();
 if(!far&&w==="sword"){c.save();c.translate(ha[0],ha[1]);c.rotate(.55);c.fillStyle=tone("#e4e8ec",1);c.beginPath();c.moveTo(-2,0);c.quadraticCurveTo(-6,-38,8,-72);c.quadraticCurveTo(3,-36,3,0);c.fill();c.fillStyle=tone("#c99a3a",.8);c.fillRect(-7,-2,14,4);c.restore()}
 if(far&&w==="bow"){c.strokeStyle=tone("#5a3018",.8);c.lineWidth=3.6;c.beginPath();c.moveTo(44,-92);c.quadraticCurveTo(64,-76,53,-52);c.quadraticCurveTo(64,-28,44,-12);c.stroke();c.strokeStyle="rgba(240,230,210,.7)";c.lineWidth=1;c.beginPath();c.moveTo(44,-92);c.lineTo(5,-54);c.lineTo(44,-12);c.stroke();c.strokeStyle=tone("#caa070",1);c.lineWidth=1.8;c.beginPath();c.moveTo(4,-54);c.lineTo(66,-53);c.stroke()}}
/* bosh: yonidan, o‘ngga qaragan. hat: turban|helmet|fur|crown|cap|tang|bare|hood */
function headd(c,x,y,r,s){c.save();c.translate(x,y);c.scale(s,s);var sk=r.skin||"#d39a70",hr=r.hair||"#23170f",hc=r.hat||"helmet",hC=r.hatC||"#b8bcc4";
 c.fillStyle=tone(sk,.6);limb(c,[0,4],[-1,16],6,6.5);
 if(hc==="hood"||r.veil){c.fillStyle=vol(c,r.veil||hC,-14,12);sp(c,[[-2,-17],[9,-12],[9,-2],[6,12],[10,24],[-14,24],[-14,4],[-12,-10]]);c.fill()}
 c.fillStyle=vol(c,sk,-11,12);sp(c,[[-1,-13],[8,-10],[10,-4],[13.5,1],[10.5,3],[10.5,7],[6,12],[-2,11],[-9,5],[-10,-5]]);c.fill();
 if(r.beard!==0){c.fillStyle=tone(r.beard||hr,.6);var bl=r.bl||7;sp(c,[[10.5,5],[9.5,8+bl*.6],[5,12+bl],[-1,10+bl*.6],[-6,4],[-4,1],[3,5]]);c.fill();c.fillStyle=tone(r.beard||hr,.5);c.fillRect(6,3.2,5.6,1.8)}
 c.fillStyle="#1a0f0a";c.beginPath();c.ellipse(7.4,-2.6,1.25,1.5,0,0,TAU);c.fill();c.strokeStyle=tone(hr,.4);c.lineWidth=1.5;c.beginPath();c.moveTo(4,-5.8);c.lineTo(9.6,-5.9);c.stroke();
 c.fillStyle=tone(hr,.5);if(hc!=="hood"&&!r.veil){sp(c,[[-3,-12],[-1,-6],[-4,2],[-8,8],[-12,3],[-11,-8]]);c.fill()}
 c.fillStyle=tone(sk,.72);c.beginPath();c.ellipse(-2.4,-.5,2.2,3.2,0,0,TAU);c.fill();
 if(hc==="helmet"){c.fillStyle=vol(c,hC,-13,12);c.beginPath();c.moveTo(-12.5,-5);c.quadraticCurveTo(-12,-20,-1,-28);c.quadraticCurveTo(10,-20,11,-6);c.closePath();c.fill();c.fillStyle=tone(r.hatT||"#c99a3a",.9);c.fillRect(-13,-7,25,3.4);c.strokeStyle=tone(hC,.8);c.lineWidth=2;c.beginPath();c.moveTo(-1,-27);c.lineTo(-1,-37);c.stroke();if(r.plume){c.fillStyle=tone(r.plume,.9);c.beginPath();c.moveTo(-1,-38);c.quadraticCurveTo(-14,-42,-22,-30);c.quadraticCurveTo(-10,-34,-1,-30);c.fill()}c.fillStyle=tone(hC,.42);c.beginPath();c.moveTo(-13,-5);c.lineTo(-4,-5);c.lineTo(-6,13);c.lineTo(-15,14);c.fill()}
 else if(hc==="turban"){c.fillStyle=vol(c,hC,-16,15);sp(c,[[-14,-6],[-16,-15],[-8,-24],[3,-25],[13,-18],[13,-8],[2,-6]]);c.fill();c.strokeStyle=al("#000000",.2);c.lineWidth=1.3;for(var i=0;i<4;i++){c.beginPath();c.moveTo(-14+i*2,-8-i*4);c.quadraticCurveTo(0,-13-i*3.4,13,-9-i*3.4);c.stroke()}if(r.jewel){c.fillStyle=tone(r.jewel,1);c.beginPath();c.arc(9,-15,2.8,0,TAU);c.fill();c.strokeStyle=tone("#f4efe0",1);c.lineWidth=2.4;c.beginPath();c.moveTo(8,-18);c.quadraticCurveTo(4,-34,-3,-38);c.stroke()}}
 else if(hc==="fur"){c.fillStyle=vol(c,hC,-13,12);c.beginPath();c.moveTo(-11,-10);c.quadraticCurveTo(-8,-26,1,-28);c.quadraticCurveTo(10,-24,11,-10);c.fill();c.strokeStyle=tone(r.hatT||"#3a2414",.7);c.lineWidth=7;c.lineCap="round";c.beginPath();c.moveTo(-11,-8);c.quadraticCurveTo(0,-13,11,-9);c.stroke()}
 else if(hc==="crown"){c.fillStyle=vol(c,"#e8b93e",-13,12);c.beginPath();c.moveTo(-12,-6);c.lineTo(-15,-22);c.lineTo(-7,-14);c.lineTo(-1,-28);c.lineTo(5,-14);c.lineTo(13,-22);c.lineTo(11,-6);c.fill();c.fillStyle=tone("#c0302a",1);c.beginPath();c.arc(0,-12,2.4,0,TAU);c.fill()}
 else if(hc==="cap"){c.fillStyle=vol(c,hC,-12,12);c.beginPath();c.moveTo(-11,-7);c.quadraticCurveTo(-10,-20,0,-20);c.quadraticCurveTo(10,-19,11,-8);c.fill()}
 else if(hc==="tang"){c.fillStyle=vol(c,hC,-12,12);c.beginPath();c.moveTo(-12,-6);c.quadraticCurveTo(-11,-20,0,-21);c.quadraticCurveTo(10,-19,11,-7);c.fill();c.fillRect(-15,-8,28,4);c.fillStyle=tone(r.plume||"#c0302a",.9);c.beginPath();c.arc(-1,-25,5,0,TAU);c.fill();c.fillStyle=tone(hC,.4);c.fillRect(-14,-5,8,17)}
 else if(hc==="bare"){c.fillStyle=tone(hr,.6);sp(c,[[-11,-4],[-10,-13],[-1,-16],[8,-12],[9,-8],[0,-9],[-5,-3]]);c.fill()}
 if(LT.rim){c.strokeStyle=al(LT.key,LT.rim*.8);c.lineWidth=1.4;if(LT.dir>0){c.beginPath();c.moveTo(10,-6);c.lineTo(13.5,1);c.lineTo(10.6,4);c.stroke()}}
 c.restore()}
K.head=headd;
function banner(c,x,y,col,t,h,emb){c.save();c.translate(x,y);c.strokeStyle=tone("#5a3a20",.8);c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(0,-h);c.stroke();
 c.fillStyle=tone("#e0b850",1);c.beginPath();c.arc(0,-h-5,6,0,TAU);c.fill();
 var w=74,hh=54,i,a=[],b=[];for(i=0;i<=10;i++){var u=i/10,yy=sin(t*5-u*5)*7*u;a.push([-u*w,-h+8+yy]);b.push([-u*w+(i===10?16:0),-h+8+hh*(1-u*.25)+yy+sin(t*5-u*5-1)*3*u])}
 var g=c.createLinearGradient(0,0,-w,0);for(i=0;i<=5;i++)g.addColorStop(i/5,tone(col,.78+sin(t*5-i)*.25));c.fillStyle=g;c.beginPath();c.moveTo(a[0][0],a[0][1]);a.forEach(function(q){c.lineTo(q[0],q[1])});b.reverse().forEach(function(q){c.lineTo(q[0],q[1])});c.closePath();c.fill();
 if(emb==="wolf"){c.fillStyle=tone("#f0c860",1);c.beginPath();c.moveTo(-22,-h+20);c.lineTo(-26,-h+12);c.lineTo(-31,-h+19);c.lineTo(-37,-h+19);c.lineTo(-42,-h+12);c.lineTo(-45,-h+22);c.lineTo(-52,-h+34);c.lineTo(-38,-h+40);c.lineTo(-28,-h+38);c.fill()}else if(emb){c.fillStyle=tone(emb,1);c.beginPath();c.arc(-32,-h+32+sin(t*5-2)*3,11,0,TAU);c.fill()}
 c.restore()}
K.banner=banner;

/* ---------- odam (oyoq osti — 0, bo‘yi ~168) ---------- */
/* o:{x,y,s,flip,col,trim,long,hat,…,pose:"stand|walk|bow|sit|kneel|point|give|work",ph,hold} */
K.man=function(c,o){var s=o.s||1,ph=o.ph||0,p=o.pose||"stand",b=o.col||"#7a3a2c",lo=o.long!==0,od=LT.dir,wk=p==="walk"?1:0,sw=sin(ph*TAU)*wk;c.save();c.translate(o.x,o.y);
 if(!o.noShadow){c.fillStyle="rgba(12,6,10,.32)";c.beginPath();c.ellipse(4*s,0,34*s,6.5*s,0,0,TAU);c.fill()}
 c.scale(o.flip?-s:s,s);if(o.flip)LT.dir=-LT.dir;var dn=0,ln=0;if(p==="bow"){ln=.62}if(p==="sit")dn=62;if(p==="kneel")dn=46;if(p==="walk")dn=-abs(cos(ph*TAU))*2.5;if(p==="work")ln=.3+sin(ph*TAU)*.08;
 c.translate(0,dn);
 if(p!=="sit"&&p!=="kneel"){var f=function(k,far){var a=k*.34,kn=pol([0,-74],36,a),ft=pol(kn,36,a-max(0,-k)*.5-(wk?.05:0));c.fillStyle=tone(o.pant||"#3a2a24",far?.3:.55);limb(c,[0,-76],kn,10,8);limb(c,kn,ft,8,6);c.fillStyle=tone(o.boot||"#2c1a10",far?.28:.55);limb(c,pol(kn,14,a-.05),ft,7.4,6.6);limb(c,ft,[ft[0]+11,ft[1]+3],5.4,4)};f(wk?-sw:-.12,true);f(wk?sw:.14,false)}
 else{c.fillStyle=vv(c,b,-78,-58);sp(c,[[-30,-60],[-24,-78],[0,-84],[30,-78],[48,-66],[44,-58],[0,-56]]);c.fill()}
 c.save();c.translate(0,-78);if(p==="bow"){c.rotate(.3)}else c.rotate(ln);c.translate(0,78);
 var hem=lo?(p==="bow"?-18:p==="sit"||p==="kneel"?-60:-14):-52,h1=sw*7,back=[[-9,-140],[-17,-134],[-19,-112],[-15,-92],[-19,-66],[-24-h1,hem]],fr=[[23+h1,hem],[18,-66],[14,-92],[17,-114],[14,-134],[7,-141]];
 var body=back.concat(fr);
 man_arm(c,o,p,true,ph);
 c.fillStyle=vol(c,b,-21,20);sp(c,body);c.fill();
 c.save();sp(c,body);c.clip();c.strokeStyle=al("#000000",.17);c.lineWidth=2.4;[-9,0,9].forEach(function(k,i){c.beginPath();c.moveTo(k*.5,-90);c.quadraticCurveTo(k*1.1+sw*3,-50,k*1.6+h1,hem);c.stroke()});
 if(o.pat){c.fillStyle=al(o.pat,.55);for(var yy=-134;yy<hem;yy+=15)for(var xx=-22;xx<24;xx+=13){c.beginPath();c.arc(xx+((yy/15|0)%2?6:0),yy,3,0,TAU);c.fill()}}
 if(o.trim){c.strokeStyle=tone(o.trim,.95);c.lineWidth=4;c.beginPath();c.moveTo(6,-140);c.quadraticCurveTo(12,-100,13+h1,hem);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(-28,hem+1);c.lineTo(28,hem+1);c.stroke()}
 if(o.armor){c.strokeStyle=tone(o.armor,.95);c.lineWidth=1.5;for(var y2=-138;y2<-60;y2+=6)for(var x2=-20;x2<22;x2+=7){c.beginPath();c.arc(x2+(y2/6%2?3.5:0),y2,3.8,0,PI);c.stroke()}}
 c.restore();
 c.fillStyle=tone(o.belt||"#c99a3a",.8);c.save();sp(c,body);c.clip();c.fillRect(-24,-95,48,6);c.restore();
 if(LT.rim){c.strokeStyle=al(LT.key,LT.rim*.55);c.lineWidth=1.8;sp(c,LT.dir<0?back:fr,true);c.stroke()}
 if(p==="bow"){c.save();c.translate(3,-138);c.rotate(.42);c.translate(-1,138);headd(c,1,-150,o,.98);c.restore()}else headd(c,1,-152,o,.98);man_arm(c,o,p,false,ph);
 c.restore();LT.dir=od;c.restore()};
function man_arm(c,o,p,far,ph){var sh=far?[6,-128]:[-3,-128],el,ha,sw=p==="walk"?sin(ph*TAU)*.5:0,col=o.sleeve||o.col||"#7a3a2c";
 if(p==="walk"){el=pol(sh,29,far?sw:-sw);ha=pol(el,26,(far?sw:-sw)+.35)}
 else if(p==="point"&&!far){el=[20,-122];ha=[45,-134]}
 else if(p==="give"||p==="work"){el=[17,-108];ha=[40,far?-108:-104]}
 else if(p==="bow"){el=[12,-104];ha=[18,-118]}
 else if(p==="sit"||p==="kneel"){el=[12,-104];ha=[34,far?-98:-94]}
 else if(o.hold==="spear"&&!far){el=[12,-106];ha=[27,-112]}
 else{el=far?[12,-104]:[-5,-102];ha=far?[20,-86]:[14,-90]}
 if(!far&&o.hold==="spear"){c.strokeStyle=tone("#6a4526",.8);c.lineWidth=3.6;c.beginPath();c.moveTo(29,0);c.lineTo(27,-206);c.stroke();c.fillStyle=tone("#d8dce0",1);c.beginPath();c.moveTo(27,-234);c.lineTo(33,-206);c.lineTo(21,-206);c.fill()}
 c.fillStyle=far?tone(col,.32):vol(c,col,-12,30);limb(c,sh,el,8.4,7.4);limb(c,el,ha,8,7);c.fillStyle=tone(o.skin||"#d39a70",far?.45:.88);c.beginPath();c.arc(ha[0]+3,ha[1],5,0,TAU);c.fill();
 if(!far&&o.hold==="scroll"){c.save();c.translate(ha[0]+7,ha[1]-4);c.rotate(-.25);c.fillStyle=tone("#f0e0ba",1);c.fillRect(-4,-18,10,36);c.fillStyle=tone("#b8322a",.9);c.fillRect(-4,-2,10,5);c.restore()}
 if(!far&&o.hold==="book"){c.fillStyle=tone(o.bookC||"#7a2a20",.9);c.fillRect(ha[0]-2,ha[1]-18,24,20);c.fillStyle=tone("#f0e0ba",1);c.fillRect(ha[0],ha[1]-15,20,3)}
 if(!far&&o.hold==="gift"){c.fillStyle=vol(c,"#d9a441",ha[0]-6,ha[0]+24);c.beginPath();c.moveTo(ha[0]-4,ha[1]-6);c.quadraticCurveTo(ha[0]+10,ha[1]+12,ha[0]+26,ha[1]-6);c.fill();c.fillStyle=tone("#c0302a",1);c.beginPath();c.arc(ha[0]+6,ha[1]-9,5,0,TAU);c.arc(ha[0]+15,ha[1]-9,5,0,TAU);c.fill()}}

/* ---------- tuya ---------- */
K.camel=function(c,o){var s=o.s||1,ph=o.ph||0,col=o.col||"#a8794a",od=LT.dir;c.save();c.translate(o.x,o.y);c.fillStyle="rgba(12,6,10,.32)";c.beginPath();c.ellipse(0,1,92*s,10*s,0,0,TAU);c.fill();c.scale(o.flip?-s:s,s);if(o.flip)LT.dir=-LT.dir;
 var bob=-abs(sin(ph*TAU*2))*2.5,lg=function(x,off,far){var p=(ph+off)*TAU,a=sin(p)*.27,k=[x+sin(a)*52,-104+cos(a)*52],b=a-max(0,cos(p))*.55,f=pol(k,48,b);c.fillStyle=far?tone(col,.24):vol(c,col,x-14,x+14);limb(c,[x,-106],k,15,8);limb(c,k,f,8.4,5.4);limb(c,f,[f[0]+8,f[1]+3],7,5.5)};
 c.translate(0,bob);lg(46,.5,true);lg(-50,.25,true);
 c.strokeStyle=tone(col,.4);c.lineWidth=5;c.beginPath();c.moveTo(-76,-128);c.quadraticCurveTo(-92,-110,-86+sin(ph*TAU)*5,-88);c.stroke();
 var bd=[[62,-142],[44,-150],[34,-178],[20,-184],[8,-152],[-6,-148],[-20,-180],[-36,-184],[-48,-152],[-70,-144],[-80,-122],[-68,-98],[-30,-86],[14,-86],[48,-96],[68,-116]];sp(c,bd);c.fillStyle=vv(c,col,-186,-84);c.fill();
 var nk=[[50,-142],[72,-124],[92,-130],[104,-152],[108,-182],[122,-190],[142,-186],[149,-194],[140,-204],[122,-212],[106,-208],[98,-196],[92,-168],[82,-148]];sp(c,nk);c.fillStyle=vv(c,col,-212,-108);c.fill();
 c.fillStyle=tone("#4a2e18",.5);c.beginPath();c.ellipse(120,-201,2.6,2.6,0,0,TAU);c.fill();c.fillStyle=tone(col,.6);c.beginPath();c.ellipse(108,-212,4,7,-.5,0,TAU);c.fill();c.strokeStyle=tone("#7a2a1c",.7);c.lineWidth=2.4;c.beginPath();c.moveTo(110,-208);c.lineTo(112,-186);c.moveTo(131,-207);c.lineTo(131,-187);c.stroke();
 c.fillStyle=tone(o.wool||"#6a4526",.5);sp(c,[[70,-128],[90,-122],[104,-146],[100,-156],[86,-132],[72,-118]]);c.fill();
 /* yuk */
 var ld=o.load||["#9a3a2c","#3a6a74","#c9953a"];if(o.load!==0){c.fillStyle=vv(c,ld[0],-172,-92);sp(c,[[-46,-158],[-8,-166],[34,-158],[42,-128],[30,-104],[-8,-98],[-44,-106],[-54,-132]]);c.fill();c.strokeStyle=tone(ld[2],.85);c.lineWidth=3.4;[-26,-4,18].forEach(function(x){c.beginPath();c.moveTo(x,-163);c.quadraticCurveTo(x+4,-130,x,-101);c.stroke()});
  c.fillStyle=vol(c,ld[1],-34,34);c.save();c.beginPath();c.ellipse(-6,-172,38,13,0,0,TAU);c.fill();c.strokeStyle=tone("#2a1a10",.5);c.lineWidth=2;c.beginPath();c.ellipse(-24,-172,4,13,0,0,TAU);c.moveTo(16,-184);c.ellipse(12,-172,4,13,0,0,TAU);c.stroke();c.restore()}
 if(LT.rim){c.strokeStyle=al(LT.key,LT.rim*.6);c.lineWidth=2;sp(c,[[92,-168],[98,-196],[106,-208],[122,-212],[140,-204]],true);c.stroke()}
 lg(46,0,false);lg(-50,.75,false);LT.dir=od;c.restore()};

/* ---------- me’morchilik ---------- */
/* kungurali devor va burjlar: o:{x,y,w,h,col,towers:n,gate,seed} */
K.wall=function(c,o){var col=o.col||"#b98a58",x=o.x,y=o.y,w=o.w,h=o.h,i,r=rng(o.seed||3),bat=h*.13;
 var seg=function(X,Y,ww,hh,tw){c.fillStyle=tw?vol(c,col,X,X+ww):vv(c,col,Y-hh,Y+hh*.15);c.beginPath();var sl=tw?ww*.09:0;c.moveTo(X-sl,Y);c.lineTo(X,Y-hh);var n=max(3,Math.round(ww/(bat*1.5))),k,d=ww/n;for(k=0;k<n;k++){c.lineTo(X+k*d,Y-hh-bat);c.lineTo(X+k*d+d*.58,Y-hh-bat);c.lineTo(X+k*d+d*.58,Y-hh);c.lineTo(X+(k+1)*d,Y-hh)}c.lineTo(X+ww+sl,Y);c.closePath();c.fill();
  c.save();c.clip();c.fillStyle=al("#1a0c06",.10);for(k=0;k<ww*hh/420;k++)c.fillRect(X+r()*ww,Y-r()*hh,4+r()*13,1.6);c.fillStyle=al("#1a0c06",.42);var sn=max(2,Math.round(ww/(h*.32)));for(k=0;k<sn;k++)c.fillRect(X+ww*(k+.5)/sn-2,Y-hh*.8,4,h*.13);
  c.strokeStyle=al("#1a0c06",.17);c.lineWidth=3;c.beginPath();c.moveTo(X-9,Y-hh+4);c.lineTo(X+ww+9,Y-hh+4);c.stroke();c.restore()};
 seg(x,y,w,h*.8,false);var n=o.towers||4,tw=h*.42;for(i=0;i<n;i++)seg(x+(w-tw)*i/(n-1),y+h*.03,tw,h*1.06,true);
 if(o.gate!=null){var gx=x+w*o.gate,gw=h*.72,gh=h*1.12;seg(gx-gw/2,y+h*.04,gw,gh,true);c.fillStyle="#140a08";c.beginPath();c.moveTo(gx-gw*.24,y+h*.04);c.lineTo(gx-gw*.24,y-gh*.34);c.quadraticCurveTo(gx-gw*.2,y-gh*.56,gx,y-gh*.62);c.quadraticCurveTo(gx+gw*.2,y-gh*.56,gx+gw*.24,y-gh*.34);c.lineTo(gx+gw*.24,y+h*.04);c.fill();c.strokeStyle=tone(o.trim||"#3a8a88",.8);c.lineWidth=4;c.stroke()}};
/* uylar to‘dasi */
K.town=function(c,o){var r=rng(o.seed||4),i,n=o.n||26,L=[];for(i=0;i<n;i++)L.push([o.x+r()*o.w,r(),r(),r()]);L.sort(function(a,b){return a[1]-b[1]});L.forEach(function(q){var s=o.s||1,w=(34+q[2]*46)*s,h=(26+q[3]*42)*s,y=o.y-(1-q[1])*(o.dep||60)*s,col=["#c79a68","#b98a58","#d3aa7a","#a87a4c"][q[3]*4|0];c.fillStyle=vol(c,col,q[0]-w/2,q[0]+w/2);c.fillRect(q[0]-w/2,y-h,w,h+8);c.fillStyle=tone(col,1.05);c.fillRect(q[0]-w/2-2*s,y-h-3*s,w+4*s,4*s);c.fillStyle=al("#1a0c06",.6);var k;for(k=0;k<(w/(18*s)|0);k++)if(q[2]*7+k*3|0)c.fillRect(q[0]-w/2+(6+k*17)*s,y-h*.68,5*s,9*s);
  if(o.dome&&q[2]>.62){c.fillStyle=vol(c,q[3]>.5?"#3f9a98":col,q[0]-w*.36,q[0]+w*.36);c.beginPath();c.moveTo(q[0]-w*.34,y-h);c.bezierCurveTo(q[0]-w*.4,y-h-w*.36,q[0]-w*.12,y-h-w*.5,q[0],y-h-w*.6);c.bezierCurveTo(q[0]+w*.12,y-h-w*.5,q[0]+w*.4,y-h-w*.36,q[0]+w*.34,y-h);c.fill()}})};
K.minar=function(c,x,y,h,col){var w=h*.12;c.fillStyle=vol(c,col||"#c08c55",x-w,x+w);c.beginPath();c.moveTo(x-w*.75,y);c.lineTo(x-w*.42,y-h*.82);c.lineTo(x+w*.42,y-h*.82);c.lineTo(x+w*.75,y);c.fill();c.fillRect(x-w*.62,y-h*.86,w*1.24,h*.05);c.fillRect(x-w*.42,y-h*.95,w*.84,h*.1);c.beginPath();c.moveTo(x-w*.5,y-h*.95);c.quadraticCurveTo(x,y-h*1.08,x+w*.5,y-h*.95);c.fill();c.fillStyle="rgba(20,10,8,.6)";[-.24,.02,.26].forEach(function(k){c.fillRect(x+w*k-w*.05,y-h*.93,w*.13,h*.055)});c.strokeStyle=al("#2a1408",.28);c.lineWidth=2;for(var i=1;i<9;i++){var k=i/9.6,ww=lerp(w*.75,w*.42,k);c.beginPath();c.moveTo(x-ww,y-h*.82*k);c.quadraticCurveTo(x,y-h*.82*k+4,x+ww,y-h*.82*k);c.stroke()}};
K.yurt=function(c,x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);c.fillStyle="rgba(10,6,12,.35)";c.beginPath();c.ellipse(4,2,92,11,0,0,TAU);c.fill();c.fillStyle=vol(c,col||"#e3d3b4",-78,78);c.beginPath();c.moveTo(-76,0);c.lineTo(-80,-50);c.quadraticCurveTo(-52,-96,-14,-108);c.lineTo(14,-108);c.quadraticCurveTo(52,-96,80,-50);c.lineTo(76,0);c.quadraticCurveTo(0,8,-76,0);c.fill();c.strokeStyle=tone("#9a3a2c",.8);c.lineWidth=6;c.beginPath();c.moveTo(-80,-50);c.quadraticCurveTo(0,-40,80,-50);c.stroke();c.strokeStyle=al("#5a3a20",.45);c.lineWidth=1.8;for(var i=-3;i<=3;i++){c.beginPath();c.moveTo(i*4,-108);c.quadraticCurveTo(i*17,-86,i*25,-46);c.stroke()}c.fillStyle=tone("#5a2c1a",.6);c.fillRect(-16,-46,32,48);c.strokeStyle=tone("#c9953a",.9);c.lineWidth=3;c.strokeRect(-16,-46,32,48);c.fillStyle=tone("#7a5a3a",.6);c.fillRect(-16,-113,32,8);c.restore()};
var SF={};function soft(col){if(!SF[col]){var q=cv(64,64),g=q.getContext('2d'),R=g.createRadialGradient(32,32,0,32,32,32);R.addColorStop(0,al(col,1));R.addColorStop(.5,al(col,.45));R.addColorStop(1,al(col,0));g.fillStyle=R;g.fillRect(0,0,64,64);SF[col]=q}return SF[col]}
/* olov */
K.fire=function(c,x,y,s,t){c.save();c.translate(x,y);c.scale(s,s);c.globalCompositeOperation="screen";var g=c.createRadialGradient(0,-24,0,0,-24,190);g.addColorStop(0,"rgba(255,150,50,"+(.5+sin(t*9)*.06)+")");g.addColorStop(1,"rgba(255,120,30,0)");c.fillStyle=g;c.fillRect(-190,-214,380,380);c.globalCompositeOperation="source-over";[["#e2521c",1],["#ff9a2a",.7],["#ffe68a",.4]].forEach(function(q,i){var k=q[1],a=sin(t*7+i)*7,b=sin(t*11+i*2)*5;c.fillStyle=q[0];c.beginPath();c.moveTo(-22*k,0);c.bezierCurveTo(-30*k,-26*k,-8*k+a,-38*k,a+b,-72*k);c.bezierCurveTo(10*k+b,-40*k,32*k,-26*k,22*k,0);c.fill()});c.restore()};
K.smoke=function(c,x,y,s,t,col){var i;for(i=0;i<9;i++){var a=((t*.12+i/9)%1),r=(18+a*90)*s;c.globalAlpha=.6*(1-a)*min(1,a*6);c.drawImage(soft(col||"#3a3038"),x+sin(i*2.1+t*.4)*20*s*a+a*70*s-r*1.5,y-a*330*s-r*1.5,r*3,r*3)}c.globalAlpha=1};
K.dust=function(c,x,y,w,t,col,k){var i,r=rng(9);for(i=0;i<16;i++){var a=(t*.35+r())%1,xx=x+r()*w,rr=(16+a*64)*(k||1);c.globalAlpha=.42*(1-a)*min(1,a*7);c.drawImage(soft(col||"#d9b98a"),xx-a*50-rr*1.9,y-a*30*(k||1)-rr*1.1,rr*3.8,rr*2.2)}c.globalAlpha=1};
K.motes=function(c,t,n,col,vx,vy,sz){var r=rng(21),i;for(i=0;i<n;i++){var a=r(),b=r(),d=.4+r()*.9,x=((a*W+t*(vx||12)*d)%(W+40)+W+40)%(W+40)-20,y=((b*H+t*(vy||-6)*d)%(H+40)+H+40)%(H+40)-20;c.fillStyle=al(col||"#ffe6b0",.15+.45*(sin(t*1.4+i)*.5+.5));c.beginPath();c.arc(x,y,(sz||2)*d,0,TAU);c.fill()}};
K.arrows=function(c,t,n,x0,x1,y0,y1,dir,sp0){var r=rng(31),i;c.strokeStyle="rgba(30,18,12,.85)";c.lineCap="round";for(i=0;i<n;i++){var a=(t*(sp0||.45)+r())%1,xs=lerp(x0,x1,a)+r()*140,h=(r()*.4+.8)*(y1),y=lerp(y0,y0+60,a)-sin(a*PI)*h+r()*60,sl=-cos(a*PI)*h*PI/abs(x1-x0)*1,l=34,dx=l*(dir||1),dy=l*sl;c.lineWidth=2.4;c.beginPath();c.moveTo(xs,y);c.lineTo(xs-dx,y-dy);c.stroke();c.strokeStyle="rgba(230,220,200,.75)";c.beginPath();c.moveTo(xs-dx,y-dy);c.lineTo(xs-dx*.82,y-dy*.82);c.stroke();c.strokeStyle="rgba(30,18,12,.85)"}};

/* ---------- yakuniy ishlov ---------- */
var VG=null,GR=null;K.finish=function(c,t,o){o=o||{};if(!VG){VG=cv(W/4,H/4);var g=VG.getContext("2d"),R=g.createRadialGradient(W/8,H/8.6,H/9,W/8,H/8,W/6.6);R.addColorStop(0,"rgba(0,0,0,0)");R.addColorStop(1,"rgba(8,3,10,.46)");g.fillStyle=R;g.fillRect(0,0,W/4,H/4);
  GR=cv(256,256);var q=GR.getContext("2d"),D=q.createImageData(256,256),r=rng(8);for(var i=0;i<65536;i++){var v=r()*255;D.data[i*4]=D.data[i*4+1]=D.data[i*4+2]=v;D.data[i*4+3]=8}q.putImageData(D,0,0)}
 if(o.tint){c.globalCompositeOperation="soft-light";c.fillStyle=o.tint;c.fillRect(0,0,W,H);c.globalCompositeOperation="source-over"}
 c.drawImage(VG,0,0,W,H);c.fillStyle=c.createPattern(GR,"repeat");c.save();var j=(t*12|0)*57%256;c.translate(-j,-(j*3%256));c.fillRect(0,0,W+256,H+256);c.restore()};
/* yozuv */
K.txt=function(c,s,x,y,z,o){o=o||{};c.save();c.globalAlpha=o.a==null?1:cl(o.a,0,1);c.font=(o.w||800)+" "+z+"px "+(o.f==="s"?'"Playfair Display",Georgia,serif':"Onest,system-ui,sans-serif");c.textAlign=o.al||"center";c.textBaseline="middle";c.lineJoin="round";if(o.st!==0){c.strokeStyle=o.st||"rgba(16,8,6,.82)";c.lineWidth=z*.2;c.strokeText(s,x,y)}c.fillStyle=o.c||"#fff4dc";c.fillText(s,x,y);c.restore()};
K.title=function(c,s,t){if(!s)return;var a=sm(.2,1.1,t);if(!a)return;c.save();c.globalAlpha=a;c.font='900 46px "Playfair Display",Georgia,serif';var w=c.measureText(s).width,x=W/2,y=78,g=c.createLinearGradient(x-w/2-150,0,x+w/2+150,0);g.addColorStop(0,"rgba(14,7,6,0)");g.addColorStop(.2,"rgba(14,7,6,.66)");g.addColorStop(.8,"rgba(14,7,6,.66)");g.addColorStop(1,"rgba(14,7,6,0)");c.fillStyle=g;c.fillRect(x-w/2-150,y-42,w+300,84);
 c.fillStyle="#e6b45c";c.fillRect(x-(w/2+40)*a,y-42,(w+80)*a,2);c.fillRect(x-(w/2+40)*a,y+40,(w+80)*a,2);c.textAlign="center";c.textBaseline="middle";c.fillStyle="#ffe3a8";c.fillText(s,x,y);c.restore()};

/* ---------- xarita ---------- */
var RG={};/* tog‘ tizmalari: [lon,lat,lon,lat,kenglik,balandlik] */
var MT=[[66,39,74,39.5,2.6,.8],[70,41.5,80,42.3,2.2,.95],[80,42,95,43,2.2,.8],[67,34.5,73,36.6,2.6,.95],[73,36.5,79,34.5,3,1.1],[79,33,95,28.3,3,1.2],[78,36.5,98,36,3,.95],[84,50,97,47,3,.8],[92,53,112,51,3.4,.5],[45,37.5,55,28.5,2.5,.75],[48,37,56,36.6,1.4,.75],[56,38,61,36.2,1.4,.5],[39,43.6,48,41,1.5,.95],[30,37,44,39,2.6,.6],[57.5,51,59.5,62,1.6,.4],[36,33,37,37,1,.45],[38,21,43,14,1.8,.5],[98,34,104,30,4,.9],[104,36,113,40,3,.45]];
/* box=[lon0,lat0,lon1,lat1] */
K.map=function(box){var G=window.PH_GEO,key=box.join();if(RG[key])return RG[key];var pts=[],i,j;function P(l){return G.p(l[0],l[1])}
 for(i=0;i<=8;i++){pts.push(G.p(lerp(box[0],box[2],i/8),box[1]),G.p(lerp(box[0],box[2],i/8),box[3]),G.p(box[0],lerp(box[1],box[3],i/8)),G.p(box[2],lerp(box[1],box[3],i/8)))}
 var xs=pts.map(function(p){return p[0]}),ys=pts.map(function(p){return p[1]}),x0=min.apply(0,xs),x1=max.apply(0,xs),y0=min.apply(0,ys),y1=max.apply(0,ys),k=max((x1-x0)/W,(y1-y0)/H),ox=(x0+x1)/2-W/2*k,oy=(y0+y1)/2-H/2*k;
 function q(l){var p=P(l);return [(p[0]-ox)/k,(p[1]-oy)/k]}
 var c=cv(W,H),g=c.getContext("2d"),paths=Object.keys(G.c).map(function(n){return new Path2D(G.c[n])}),mask=cv(W/2,H/2),m=mask.getContext("2d");
 m.setTransform(.5/k,0,0,.5/k,-ox*.5/k,-oy*.5/k);m.fillStyle="#fff";m.strokeStyle="#fff";m.lineWidth=1.8*k;paths.forEach(function(p){m.fill(p);m.stroke(p)});
 m.setTransform(.5,0,0,.5,0,0);m.globalCompositeOperation="destination-out";sp(m,[[58.4,45],[58.6,45.8],[59.5,46.4],[60.6,46.7],[61.6,46.4],[61.9,45.6],[61.4,44.6],[60.4,43.7],[59.4,43.6],[58.7,44.2]].map(q));m.fill();sp(m,[[73.8,45.2],[74.2,46.6],[76,46.8],[79,46.7],[78.6,46.2],[76,46.2],[74.6,45]].map(q));m.fill();m.globalCompositeOperation="source-over";
 var w=W/2,h=H/2,md=m.getImageData(0,0,w,h).data,hm=new Float32Array(w*h),bl=new Float32Array(w*h),R=MT.map(function(r){var a=q([r[0],r[1]]),b=q([r[2],r[3]]),s=abs(q([r[0]+1,r[1]])[0]-a[0]);return [a[0]/2,a[1]/2,b[0]/2,b[1]/2,r[4]*s/2,r[5]]}),y,x;
 for(y=0;y<h;y++)for(x=0;x<w;x++){var e=0;for(j=0;j<R.length;j++){var r=R[j],dx=r[2]-r[0],dy=r[3]-r[1],tt=cl(((x-r[0])*dx+(y-r[1])*dy)/(dx*dx+dy*dy),0,1),ex=x-r[0]-dx*tt,ey=y-r[1]-dy*tt,d=Math.sqrt(ex*ex+ey*ey)/r[4];if(d<1.7)e=max(e,r[5]*Math.exp(-d*d*1.6))}
  hm[y*w+x]=(e>.03?ridge((x+fbm(x*.045,y*.045,3)*26)*.05+(x+y)*.012,(y+fbm(x*.045+9,y*.045,3)*26)*.05-(x-y)*.012,4)*e*24:0)+fbm(x*.03,y*.03,4)*3+e*7;bl[y*w+x]=md[(y*w+x)*4+3]/255}
 /* dengiz chuqurligi (blur) */
 var tmp=new Float32Array(bl),rad=9;for(var pass=0;pass<2;pass++){for(y=0;y<h;y++){var acc=0;for(x=-rad;x<w;x++){if(x+rad<w)acc+=tmp[y*w+x+rad];if(x-rad-1>=0)acc-=tmp[y*w+x-rad-1];if(x>=0)hmB(x,y,acc/(2*rad+1))}}tmp.set(B2);for(x=0;x<w;x++){acc=0;for(y=-rad;y<h;y++){if(y+rad<h)acc+=tmp[(y+rad)*w+x];if(y-rad-1>=0)acc-=tmp[(y-rad-1)*w+x];if(y>=0)B2[y*w+x]=acc/(2*rad+1)}}tmp.set(B2)}
 function hmB(x,y,v){B2[y*w+x]=v}
 var im=cv(w,h),ig=im.getContext("2d"),D=ig.createImageData(w,h),dd=D.data;
 for(y=0;y<h;y++)for(x=0;x<w;x++){var i0=y*w+x,L=bl[i0],hx0=hm[i0],sx=hm[y*w+min(w-1,x+1)]-hm[y*w+max(0,x-1)],sy=hm[min(h-1,y+1)*w+x]-hm[max(0,y-1)*w+x],sh=cl(.72+(sx*.55+sy*.62)*-.17*-1,.28,1.3),n=fbm(x*.05,y*.05,4),e2=cl(hx0/30,0,1),lat=cl((y/h-.35)*1.3,0,1),r1=lerp(lerp(196,206,lat),148,e2),g1=lerp(lerp(170,172,lat),116,e2),b1=lerp(lerp(112,108,lat),84,e2),sn=sm(.52,.85,e2);r1=lerp(r1,238,sn);g1=lerp(g1,232,sn);b1=lerp(b1,220,sn);var f=sh*(.98+n*.34),sea=cl(tmp[i0]*1.7,0,1),s2=.9+ns(x*.3,y*1.1)*.12;
  dd[i0*4]=lerp(lerp(16,62,sea)*s2,r1*f,L);dd[i0*4+1]=lerp(lerp(38,104,sea)*s2,g1*f,L);dd[i0*4+2]=lerp(lerp(56,112,sea)*s2,b1*f,L);dd[i0*4+3]=255}
 ig.putImageData(D,0,0);g.imageSmoothingQuality="high";g.drawImage(im,0,0,W,H);
 g.save();g.setTransform(1/k,0,0,1/k,-ox/k,-oy/k);g.restore();
 g.strokeStyle="rgba(70,130,150,.85)";g.lineCap="round";[[[73.7,37.3],[71.6,37.1],[70.2,37.6],[69.2,37.2],[67.3,37.2],[65.2,38.3],[63,39.6],[61.3,41.2],[59.8,42.6],[59.3,43.8]],[[73,40.8],[71.8,40.9],[70.6,40.4],[69.6,40.3],[68.6,41.6],[67.2,43.8],[65.2,45],[62.6,46],[61.2,46.3]],[[69.5,39.4],[67.6,39.5],[66.2,39.8],[64.4,39.7]],[[44.4,33],[46,31.5],[48.2,30.2]],[[40,38.6],[39,36],[42,34],[44.4,32.6],[47,31]],[[78,30],[74.5,32],[71.5,30],[69,27],[67.6,24.5]]].forEach(function(r,i){g.lineWidth=(i===2?2.4:4)*min(1.6,.05/k*22);g.lineWidth=cl(1.1/k*(i===2?.6:1),1.6,i===2?3:5.5);sp(g,r.map(q),true);g.stroke()});
 return RG[key]={c:c,q:q,k:k}};
var B2=new Float32Array(W/2*H/2);
/* hudud: markazdan yoyiladi (a 0..1) */
K.terr=function(c,M,pts,col,a,o){if(a<=0)return;var p=pts.map(M.q),xs=0,ys=0,R=0;p.forEach(function(q){xs+=q[0]/p.length;ys+=q[1]/p.length});p.forEach(function(q){R=max(R,Math.hypot(q[0]-xs,q[1]-ys))});if(o&&o.from){var f=M.q(o.from);xs=f[0];ys=f[1];R*=1.9}
 c.save();if(a<1){c.beginPath();var n=60;for(var i=0;i<=n;i++){var an=i/n*TAU,rr=R*1.08*a*(1+(ns(i*.7%n,2)-.5)*.3);c.lineTo(xs+cos(an)*rr,ys+sin(an)*rr)}c.clip()}
 sp(c,p);c.save();c.clip();c.globalCompositeOperation="multiply";c.fillStyle=al(mx(col,"#ffffff",.12),.55);sp(c,p);c.fill();c.globalCompositeOperation="source-over";c.fillStyle=al(col,.34);c.fill();c.strokeStyle=al(col,.34);[46,30,16].forEach(function(l){c.lineWidth=l;sp(c,p);c.stroke()});c.restore();
 c.strokeStyle=al(mx(col,"#fff0c8",.45),.95);c.lineWidth=3.4;if(o&&o.dash)c.setLineDash([16,10]);sp(c,p);c.stroke();c.restore()};
K.city=function(c,M,l,name,a,o){if(a<=0)return;o=o||{};var p=M.q(l),s=(o.s||1)*sm(0,1,a)*(1+max(0,.35*(1-abs(a-.6)*3)));c.save();c.translate(p[0],p[1]);c.scale(s,s);c.fillStyle="rgba(10,5,5,.4)";c.beginPath();c.ellipse(2,5,17,6,0,0,TAU);c.fill();c.fillStyle=o.c||"#f7e4b8";c.strokeStyle="#4a2010";c.lineWidth=2.6;c.beginPath();c.moveTo(-13,3);c.lineTo(-13,-9);c.lineTo(-7,-9);c.lineTo(-7,-14);c.bezierCurveTo(-7,-21,-2,-22,0,-27);c.bezierCurveTo(2,-22,7,-21,7,-14);c.lineTo(7,-9);c.lineTo(13,-9);c.lineTo(13,3);c.closePath();c.fill();c.stroke();c.fillStyle="#4a2010";c.fillRect(-3,-6,6,9);c.restore();
 var d=o.side||"b",z=o.z||27;K.txt(c,name,p[0]+(d==="l"?-22:d==="r"?22:0),p[1]+(d==="t"?-46:d==="b"?25:-8),z,{al:d==="l"?"right":d==="r"?"left":"center",a:a,c:o.tc||"#fff4dc"})};
K.lab=function(c,M,l,s,z,a,col){var p=M.q(l);K.txt(c,s,p[0],p[1],z,{a:a,c:col||"#fff0cc",f:"s",w:900})};
/* mo‘yqalam o‘qi */
K.arrow=function(c,M,A,B,col,a,o){if(a<=0)return;o=o||{};var p=M.q(A),q=M.q(B),dx=q[0]-p[0],dy=q[1]-p[1],b=o.b==null?.2:o.b,mxx=(p[0]+q[0])/2-dy*b,my=(p[1]+q[1])/2+dx*b,n=26,i,L=[],Rr=[],w=o.w||13,E=cl(a,0,1)*(1-34/Math.hypot(dx,dy));
 var f=function(u){return [(1-u)*(1-u)*p[0]+2*(1-u)*u*mxx+u*u*q[0],(1-u)*(1-u)*p[1]+2*(1-u)*u*my+u*u*q[1]]};
 for(i=0;i<=n;i++){var u=E*i/n,z=f(u),v=f(u+.01),tx=v[0]-z[0],ty=v[1]-z[1],l=Math.hypot(tx,ty)||1,ww=w*(.25+.75*i/n);L.push([z[0]-ty/l*ww/2,z[1]+tx/l*ww/2]);Rr.push([z[0]+ty/l*ww/2,z[1]-tx/l*ww/2])}
 var e=f(E),e2=f(E+.01),tx2=e2[0]-e[0],ty2=e2[1]-e[1],l2=Math.hypot(tx2,ty2)||1;tx2/=l2;ty2/=l2;var hw=w*1.35,hl=w*2.7;
 c.save();c.shadowColor="rgba(10,4,4,.55)";c.shadowBlur=9;c.shadowOffsetY=5;c.fillStyle=al(col,1);c.strokeStyle="rgba(255,238,200,.85)";c.lineWidth=2.4;c.beginPath();L.forEach(function(z,i){i?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1])});c.lineTo(e[0]-ty2*hw,e[1]+tx2*hw);c.lineTo(e[0]+tx2*hl,e[1]+ty2*hl);c.lineTo(e[0]+ty2*hw,e[1]-tx2*hw);Rr.reverse().forEach(function(z){c.lineTo(z[0],z[1])});c.closePath();c.fill();c.shadowColor="transparent";c.stroke();c.restore()};
/* yo‘l bo‘ylab nuqta */
K.path=function(M,pts){var p=pts.map(M.q),L=[0],i;for(i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));var T=L[L.length-1];return {p:p,at:function(u){var d=cl(u,0,1)*T;for(i=1;i<L.length;i++)if(d<=L[i]){var k=(d-L[i-1])/(L[i]-L[i-1]);return [lerp(p[i-1][0],p[i][0],k),lerp(p[i-1][1],p[i][1],k)]}return p[p.length-1]},draw:function(c,u,col){c.save();c.lineJoin=c.lineCap="round";[["rgba(30,12,6,.55)",13],[col||"#ffcf6a",7]].forEach(function(q){c.strokeStyle=q[0];c.lineWidth=q[1];c.beginPath();for(var j=0;j<=80;j++){var z=this.at(u*j/80);j?c.lineTo(z[0],z[1]):c.moveTo(z[0],z[1])}c.stroke()},this);c.restore()}}};

/* ---------- sprayt keshi (qo‘shinlar uchun) ---------- */
var SPR={};K.spr=function(key,n,w,h,ax,ay,fn){key+="|"+LT.key+LT.amb+LT.dir+LT.k;if(!SPR[key]){SPR[key]={f:[],w:w,h:h,ax:ax,ay:ay,n:n,fn:fn,lt:LT}}var S=SPR[key];return function(c,x,y,s,ph,flip){var i=((Math.floor(ph*n)%n)+n)%n;if(!S.f[i]){var q=cv(w,h),g=q.getContext("2d"),o=LT;LT=S.lt;g.translate(ax,ay);fn(g,i/n);LT=o;S.f[i]=q}c.save();c.translate(x,y);c.scale(flip?-s:s,s);c.drawImage(S.f[i],-ax,-ay);c.restore()}};
K.clearSpr=function(){SPR={}};

/* ---------- pleer ---------- */
K.play=function(host,scenes,fd,style){var U=PU,$=U.$,$$=U.$$,ic=U.ic,i=0,t=0,on=false,started=false,raf=0,last=0,buf=null,fade=0,clock=0,cache=[];SPR={};RG={};
 scenes.forEach(function(s,k){s.cap=(fd.scenes[k]||{}).cap||[];s.dur=Math.max(9,s.cap.length*5.5)});
 host.innerHTML='<div class="film f-kino"><div class="fstage" id="fSt"><canvas class="kcv" width="'+W+'" height="'+H+'"></canvas><div class="fcap" id="fCap"></div><button class="fbig" id="fBig" aria-label="'+PL.tr("Ijro")+'"><span>'+ic("play")+'</span></button></div>'+
  '<div class="fctl"><button class="pbtn icon" id="fPl">'+ic("play")+'</button><div class="fbar">'+scenes.map(function(s,k){return '<span data-j="'+k+'"><i></i></span>'}).join("")+'</div><span class="fn" id="fN"></span></div></div>';
 var C=$(".kcv",host),c=C.getContext("2d");
 function shot(k,tm){var s=scenes[k],n=s.shots.length,u=tm/s.dur,a=0,j,sum=s.shots.reduce(function(q,z){return q+(z.d||1)},0);for(j=0;j<n;j++){var d=(s.shots[j].d||1)/sum;if(u<a+d||j===n-1)return {j:j,t:(u-a)*s.dur,d:d*s.dur};a+=d}}
 function get(k,j){cache[k]=cache[k]||[];return cache[k][j]||(cache[k][j]=scenes[k].shots[j].make())}
 function draw(){var q=shot(i,t),f=get(i,q.j);c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.globalCompositeOperation="source-over";f(c,q.t,cl(q.t/q.d,0,1));c.setTransform(1,0,0,1,0,0);
  if(q.j>0&&q.t<.5){c.fillStyle="rgba(8,4,6,"+(1-q.t/.5)+")";c.fillRect(0,0,W,H)}else if(q.j<scenes[i].shots.length-1&&q.d-q.t<.4){c.fillStyle="rgba(8,4,6,"+(1-(q.d-q.t)/.4)+")";c.fillRect(0,0,W,H)}
  K.title(c,scenes[i].title,t);if(buf&&fade<.7){c.globalAlpha=1-fade/.7;c.drawImage(buf,0,0);c.globalAlpha=1}}
 function snap(){buf=buf||cv(W,H);buf.getContext("2d").drawImage(C,0,0);fade=0}
 function go(k,tm){snap();i=k;t=tm||0;$("#fN",host).textContent=(i+1)+" / "+scenes.length;if(started&&scenes[i].sfx)scenes[i].sfx();for(var z=0;z<cache.length;z++)if(cache[z]&&abs(z-i)>1)cache[z]=null;}
 function cap(){var s=scenes[i],n=s.cap.length,k=min(n-1,Math.floor(t/(s.dur/max(1,n)))),v=n?s.cap[k]:"",e=$("#fCap",host);if(e.innerHTML!==v)e.innerHTML=v}
 function bar(){$$(".fbar i",host).forEach(function(e,k){e.style.width=(k<i?100:k>i?0:t/scenes[i].dur*100)+"%"})}
 function loop(ts){if(!host.isConnected){on=false;return}raf=requestAnimationFrame(loop);var dt=last?min(.1,(ts-last)/1000):0;clock+=dt;if(clock<.03){last=ts;return}dt=clock;clock=0;last=ts;if(!on&&fade>=.7)return;fade+=dt;if(on){t+=dt;if(t>=scenes[i].dur){if(i<scenes.length-1)go(i+1);else{t=scenes[i].dur-.001;on=false;btn()}}}draw();cap();bar()}
 function btn(){$("#fPl",host).innerHTML=ic(on?"pause":"play");$("#fSt",host).classList.toggle("paused",!on)}
 function play(){if(!started){started=true;$("#fBig",host).hidden=true;if(scenes[0].sfx)scenes[0].sfx();t=0;}if(i===scenes.length-1&&t>=scenes[i].dur-.01)go(0);on=true;last=0;btn()}
 $("#fBig",host).onclick=play;$("#fPl",host).onclick=function(){if(on){on=false;btn()}else play()};
 $$("[data-j]",host).forEach(function(b){b.onclick=function(){if(!started){started=true;$("#fBig",host).hidden=true}go(+b.dataset.j,on?0:2.5);draw();cap();bar()}});
 t=3.2;$("#fN",host).textContent="1 / "+scenes.length;cap();bar();btn();fade=1;
 var first=function(){if(host.isConnected)draw()};if(document.fonts&&document.fonts.ready)document.fonts.ready.then(first);else first();raf=requestAnimationFrame(loop);
 return function(){cancelAnimationFrame(raf);cache=[];SPR={}}};
K.setHaze=function(k,col){HZ=k||0;if(col)HZC=col};
})();
