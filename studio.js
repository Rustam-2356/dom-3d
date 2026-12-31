"use strict";(()=>{var hp=Object.defineProperty;var up=(n,t)=>{for(var e in t)hp(n,e,{get:t[e],enumerable:!0})};var Ot=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]),Ke=(n,t,e=.002)=>Math.abs(n[0]-t[0])<e&&Math.abs(n[1]-t[1])<e,Dn=(n,t,e=.5)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e],Un=(n,t=.001)=>Math.round(n/t)*t,Ce=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2},pe=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i};function Fe(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s,o=r?Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r)):0,a=[t[0]+i*o,t[1]+s*o];return{k:o,c:a,d:Ot(n,a)}}var pl=n=>n.reduce((t,e,i)=>t+Ot(e,n[(i+1)%n.length]),0);function _u(n,t,e,i){let s=t[0]*i[1]-t[1]*i[0];if(Math.abs(s)<1e-6)return null;let r=((e[0]-n[0])*i[1]-(e[1]-n[1])*i[0])/s;return[n[0]+t[0]*r,n[1]+t[1]*r]}function fp(n,t=[]){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let[d,p]of n)e=Math.min(e,d),i=Math.max(i,d),s=Math.min(s,p),r=Math.max(r,p);let o=[n,...t],a=d=>{let p=1e9;for(let x of o)for(let g=0;g<x.length;g++)p=Math.min(p,Fe(d,x[g],x[(g+1)%x.length]).d);return p},l=null,h=-1,c=(e+i)/2,u=(s+r)/2,f=12;for(let d=0;d<=f;d++)for(let p=0;p<=f;p++){let x=[e+(i-e)*(d+.5)/(f+1),s+(r-s)*(p+.5)/(f+1)];if(!pe(n,...x)||t.some(m=>pe(m,...x)))continue;let g=a(x)-Math.hypot(x[0]-c,x[1]-u)*.05;g>h&&(h=g,l=x)}return l||[c,u]}function ml(n,t){let e=n,i=Math.sign(Ce(t));for(let s=0;s<t.length&&e.length;s++){let r=t[s],o=t[(s+1)%t.length],a=h=>((o[0]-r[0])*(h[1]-r[1])-(o[1]-r[1])*(h[0]-r[0]))*i,l=[];for(let h=0;h<e.length;h++){let c=e[h],u=e[(h+1)%e.length],f=a(c),d=a(u);if(f>=0&&l.push(c),f*d<0){let p=f/(f-d);l.push([c[0]+(u[0]-c[0])*p,c[1]+(u[1]-c[1])*p])}}e=l}return e}function yu(n){let t=[],e=c=>{let u=t.findIndex(f=>Ke(f.p,c));return u<0&&(u=t.push({p:[...c],out:[]})-1),u},i=[],s=new Set,r=n.filter(c=>Ot(c.a,c.b)>.02);for(let c of r){let u=Ot(c.a,c.b),f=[0,u];for(let p of r){if(p===c)continue;for(let g of[p.a,p.b]){let m=Fe(g,c.a,c.b);m.d<.003&&f.push(m.k*u)}let x=_u(c.a,[c.b[0]-c.a[0],c.b[1]-c.a[1]],p.a,[p.b[0]-p.a[0],p.b[1]-p.a[1]]);x&&Fe(x,c.a,c.b).d<.001&&Fe(x,p.a,p.b).d<.001&&f.push(Fe(x,c.a,c.b).k*u)}f.sort((p,x)=>p-x);let d=0;for(let p of f){if(p-d<.004)continue;let x=e(Dn(c.a,c.b,d/u)),g=e(Dn(c.a,c.b,p/u)),m=Math.min(x,g)+"_"+Math.max(x,g);x!=g&&!s.has(m)&&(s.add(m),i.push({w:c,s0:d,s1:p,a:x,b:g,t:c.t})),d=p}}let o=[];i.forEach((c,u)=>{let f=t[c.a].p,d=t[c.b].p,p=Ot(f,d),x=[(d[0]-f[0])/p,(d[1]-f[1])/p],g={e:c,i:u,from:c.a,to:c.b,d:x},m={e:c,i:u,from:c.b,to:c.a,d:[-x[0],-x[1]]};g.twin=m,m.twin=g,c.f=g,c.g=m,c.d=x,c.len=p,o.push(g,m)});for(let c of o)c.n=[-c.d[1],c.d[0]],c.an=Math.atan2(c.d[1],c.d[0]),t[c.from].out.push(c);for(let c of t){let u=c.out.sort((f,d)=>f.an-d.an);u.forEach((f,d)=>{let p=u[(d+1)%u.length];f.nx=p,p.pv=f;let x=c.p,g=[x[0]+f.n[0]*f.e.t/2,x[1]+f.n[1]*f.e.t/2],m=[x[0]-p.n[0]*p.e.t/2,x[1]-p.n[1]*p.e.t/2];if(f===p){f.left=g,f.right=m,f.end=!0;return}let M=Math.abs(f.d[0]*p.d[1]-f.d[1]*p.d[0])>.03?_u(g,f.d,m,p.d):null;M&&Ot(M,x)<4*Math.max(f.e.t,p.e.t)?(f.left=M,p.right=M):(f.left=g,p.right=m)})}for(let c of i)c.P=[c.f.left,c.g.right,c.g.left,c.f.right];let a=[];for(let c of o){if(c.face)continue;let u={h:[]},f=c;do f.face=u,u.h.push(f),f=f.twin.pv;while(f!==c&&u.h.length<9999);let d=u.h.map(x=>t[x.from].p);u.A=Ce(d);let p=[];for(let x of u.h)for(let g of[x.left,x.twin.right])(!p.length||!Ke(p[p.length-1],g))&&p.push(g);p.length>1&&Ke(p[0],p[p.length-1])&&p.pop(),u.P=p,u.ax=d,a.push(u)}let l=a.filter(c=>c.A>.05&&Ce(c.P)>.04).map(c=>({P:c.P,ax:c.ax,h:c.h,H:[],S:Ce(c.P)}));l.sort((c,u)=>c.S-u.S);let h=[];for(let c of a){if(c.A>.05)continue;let u=c.ax[0],f=new Set(c.h.map(p=>p.e)),d=l.find(p=>!p.h.some(x=>f.has(x.e))&&pe(p.ax,...u));d&&Math.abs(Ce(c.P))>.001?(d.H.push(c.P),d.S-=Math.abs(Ce(c.P)),d.isle=(d.isle||[]).concat(c.h)):c.P.length>2&&h.push(c.P)}for(let c of l)c.z0=Math.min(...c.P.map(u=>u[1])),c.x0=Math.min(...c.P.map(u=>u[0]));l.sort((c,u)=>Math.abs(c.z0-u.z0)>.5?c.z0-u.z0:c.x0-u.x0),l.forEach((c,u)=>{c.S=Math.max(0,c.S);for(let f of[...c.h,...c.isle||[]])f.room=u;c.c=fp(c.P,c.H)});for(let c of i)c.L=c.f.room??-1,c.R=c.g.room??-1;return{nodes:t,edges:i,rooms:l,outer:h}}var gl=1,ni=.3,dp=0,me=()=>Date.now().toString(36)+(dp++).toString(36)+Math.random().toString(36).slice(2,5),ln={house:{t:"Дом",h:2.8,out:.4,inn:.12,w:10,d:8,roof:"gable"},flat:{t:"Квартира",h:2.7,out:.25,inn:.1,w:9,d:7,roof:"none"},office:{t:"Офис",h:3,out:.3,inn:.12,w:18,d:12,roof:"flat"},ware:{t:"Склад",h:6,out:.25,inn:.15,w:24,d:15,roof:"gable"},other:{t:"Другое",h:3,out:.3,inn:.12,w:10,d:10,roof:"none"}},xl={none:"Без крыши",flat:"Плоская",gable:"Двускатная",hip:"Вальмовая"},Pe={door:{t:"Дверь",g:"door",W:.9,H:2.1,y:0},door2:{t:"Дверь двойная",g:"door",W:1.4,H:2.1,y:0},glass:{t:"Дверь стеклянная",g:"door",W:.9,H:2.1,y:0},slide:{t:"Раздвижная",g:"door",W:1.8,H:2.2,y:0},entry:{t:"Входная",g:"door",W:1,H:2.1,y:0},gate:{t:"Ворота",g:"door",W:3.5,H:3.5,y:0},hole:{t:"Проём без двери",g:"door",W:1,H:2.1,y:0},win1:{t:"Окно",g:"win",W:.8,H:1.4,y:.9,n:1},win2:{t:"Окно, две створки",g:"win",W:1.4,H:1.4,y:.9,n:2},win3:{t:"Окно, три створки",g:"win",W:2.1,H:1.4,y:.9,n:3},pano:{t:"Окно в пол",g:"win",W:2,H:2.3,y:.05,n:2},small:{t:"Окно под потолком",g:"win",W:.9,H:.5,y:1.7,n:1},strip:{t:"Ленточное окно",g:"win",W:4,H:1,y:1.2,n:5}},wr=n=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,e])=>{let i=Math.cos(n.r),s=Math.sin(n.r),r=t*n.w/2,o=e*n.d/2;return[n.x+i*r+s*o,n.z-s*r+i*o]}),ii=n=>Pe[n.k].g=="door";var Mr=(n,t)=>({id:me(),name:n,h:t,walls:[],ops:[],rooms:[],items:[],stairs:[],blocks:[]}),bu=(n,t="house")=>({v:gl,id:me(),name:n,kind:t,at:Date.now(),fac:"fac",roof:"none",floors:[Mr("1 этаж",ln[t].h)],est:{res:10,p:{}}}),Mu=(n,t,e,i)=>{let s=[[0,0],[t,0],[t,e],[0,e]].map(([r,o])=>[+(r+(r?i/2:-i/2)).toFixed(3),+(o+(o?i/2:-i/2)).toFixed(3)]);s.forEach((r,o)=>n.walls.push({id:me(),a:r,b:s[(o+1)%4],t:i}))},Gn=(n,t)=>n.walls.find(e=>e.id==t),si=(n,t)=>n.floors.slice(0,t).reduce((e,i)=>e+i.h+ni,0);function wn(n,t){let e=Gn(n,t.w);if(!e)return null;let i=Ot(e.a,e.b),s=[(e.b[0]-e.a[0])/i,(e.b[1]-e.a[1])/i];return{w:e,L:i,d:s,n:[-s[1],s[0]],p:Dn(e.a,e.b,t.s/i)}}var vu=new WeakMap;function te(n){let t=JSON.stringify(n.walls),e=vu.get(n);return e?.k!==t&&(e={k:t,n:yu(n.walls)},vu.set(n,e)),e.n}function Sn(n,t){return n.rooms.find(e=>pe(t.P,...e.p)&&!t.H.some(i=>pe(i,...e.p)))||null}function So(n,t){let e=Sn(n,t);return e||(e={id:me(),p:t.c.map(i=>+i.toFixed(3))},n.rooms.push(e)),e}var ri=(n,t,e)=>Sn(n,t)?.t||"Комната "+(e+1);function Yi(n,t){let e=Math.max(2,Math.round(t/.17)),i=t/e,s=[];if(n.k=="u"){let r=Math.ceil((e-1)/2),o=(n.l-n.w)/r,a=n.w;for(let l=0;l<r;l++)s.push({x:-a/2,z:o*(l+.5),w:a,d:o,y:i*(l+1)});s.push({x:0,z:n.l-n.w/2,w:a*2,d:n.w,y:i*(r+1)});for(let l=0;l<e-r-2;l++){let h=(n.l-n.w)/(e-r-2);s.push({x:a/2,z:n.l-n.w-h*(l+.5),w:a,d:h,y:i*(r+2+l)})}}else{let r=n.l/(e-1);for(let o=0;o<e-1;o++)s.push({x:0,z:r*(o+.5),w:n.w,d:r,y:i*(o+1)})}return s}var pp=n=>n.k=="u"?n.w*2:n.w,Ge=(n,t,e)=>{let i=Math.cos(n.r),s=Math.sin(n.r);return[n.x+i*t+s*e,n.z-s*t+i*e]},ws=n=>{let t=pp(n)/2;return[[-t,0],[t,0],[t,n.l],[-t,n.l]].map(e=>Ge(n,...e))},Wn=(n,t)=>t>0?n.floors[t-1].stairs.map(ws):[],To=(n,t)=>t.map(e=>ml(n,e)).filter(e=>e.length>2).map(e=>{let i=e.reduce((s,r)=>[s[0]+r[0]/e.length,s[1]+r[1]/e.length],[0,0]);return e.map(s=>Dn(i,s,.9985))});function Ai(n,t,e=t.s,i=t.id){let s=Gn(n,t.w);if(!s)return null;let r=te(n).edges.filter(l=>l.w.id==s.id||l.w===s),o=[];for(let l of r){let h=s.a,c=[l.d[0],l.d[1]],u=x=>(x[0]-h[0])*c[0]+(x[1]-h[1])*c[1],f=Math.max(u(l.P[0]),u(l.P[3]))+.03,d=Math.min(u(l.P[1]),u(l.P[2]))-.03,p=n.ops.filter(x=>x.w==t.w&&x.id!=i&&x.y<t.y+t.H&&x.y+x.H>t.y).map(x=>[x.s-x.W/2-.05,x.s+x.W/2+.05]).filter(x=>x[1]>f&&x[0]<d).sort((x,g)=>x[0]-g[0]);for(let[x,g]of p)x-f>=t.W-1e-6&&o.push([f,x]),f=Math.max(f,g);d-f>=t.W-1e-6&&o.push([f,d])}let a=null;for(let[l,h]of o){let c=Math.max(l+t.W/2,Math.min(h-t.W/2,e));(a==null||Math.abs(c-e)<Math.abs(a-e))&&(a=c)}return a}function Sr(n){let t=0;n.walls=n.walls.filter(e=>Ot(e.a,e.b)>.05);for(let e of[...n.ops]){e.H+e.y>n.h-.02&&(e.H=Math.max(.3,n.h-.02-e.y));let i=Ai(n,e);if(i==null){let s=e.W;for(;i==null&&e.W>.5;)e.W=+(e.W-.05).toFixed(3),i=Ai(n,e);i==null&&(e.W=s)}i==null?(n.ops.splice(n.ops.indexOf(e),1),t++):e.s=+i.toFixed(4)}return t}var be=(n,t,e,i)=>Number.isFinite(+n)&&n!==null&&n!==""?Math.max(t,Math.min(e,+n)):i,wo=(n,t=60)=>String(n??"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,t),qi=n=>Array.isArray(n)&&n.length==2&&n.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3)?[n[0],n[1]]:null,tn=n=>/^[\w-]{1,40}$/.test(n)?n:null,$i=(n,t)=>Array.isArray(n)?n.slice(0,t).filter(e=>e&&typeof e=="object"):[];function Eo(n){if(!n||typeof n!="object"||!Array.isArray(n.floors)||!(n.v<=gl))return null;let t=ln[n.kind]?n.kind:"other",e={v:gl,id:tn(n.id)||me(),name:wo(n.name)||"Без названия",kind:t,at:be(n.at,0,8e15,Date.now()),fac:tn(n.fac)||"fac",roof:xl[n.roof]?n.roof:"none",floors:[],est:{res:be(n.est?.res,0,100,10),p:{}}};for(let i in n.est?.p||{})Number.isFinite(n.est.p[i])&&n.est.p[i]>=0&&n.est.p[i]<1e10&&(e.est.p[i.slice(0,80)]=n.est.p[i]);for(let i of $i(n.floors,30)){let s=Mr(wo(i.name)||"Этаж",be(i.h,1.8,30,2.8));s.id=tn(i.id)||s.id;for(let r of $i(i.walls,2e3)){let o=qi(r.a),a=qi(r.b);o&&a&&Ot(o,a)>.02&&s.walls.push({id:tn(r.id)||me(),a:o,b:a,t:be(r.t,.03,2,.12)})}for(let r of $i(i.ops,2e3))Pe[r.k]&&Gn(s,r.w)&&s.ops.push({id:tn(r.id)||me(),w:r.w,k:r.k,s:be(r.s,0,2e3,0),W:be(r.W,.2,30,.9),H:be(r.H,.2,20,2.1),y:be(r.y,0,20,0),...r.fx?{fx:1}:{},...r.fz?{fz:1}:{},...tn(r.c)?{c:r.c}:{}});for(let r of $i(i.rooms,500)){let o=qi(r.p);o&&s.rooms.push({id:tn(r.id)||me(),p:o,...wo(r.t)?{t:wo(r.t)}:{},...tn(r.fl)?{fl:r.fl}:{},...tn(r.wl)?{wl:r.wl}:{}})}for(let r of $i(i.items,3e3))Number.isInteger(r.s)&&qi([r.x,r.z])&&s.items.push({id:tn(r.id)||me(),s:r.s,x:r.x,z:r.z,r:be(r.r,-1e3,1e3,0),y:be(r.y,-5,30,0),v:be(r.v,0,20,0)|0,k:Array.isArray(r.k)&&r.k.length==3?r.k.map(o=>be(o,.1,10,1)):[1,1,1]});for(let r of $i(i.stairs,50))qi([r.x,r.z])&&s.stairs.push({id:tn(r.id)||me(),k:r.k=="u"?"u":"i",x:r.x,z:r.z,r:be(r.r,-1e3,1e3,0),w:be(r.w,.5,6,1),l:be(r.l,1,20,3.6)});for(let r of $i(i.blocks,500))qi([r.x,r.z])&&s.blocks.push({id:tn(r.id)||me(),x:r.x,z:r.z,r:be(r.r,-1e3,1e3,0),w:be(r.w,.02,200,1),d:be(r.d,.02,200,1),h:be(r.h,.02,60,1),y:be(r.y,-5,60,0),...tn(r.c)?{c:r.c}:{}});i.under&&tn(i.under.id)&&qi([i.under.x,i.under.z])&&(s.under={id:i.under.id,x:i.under.x,z:i.under.z,m:be(i.under.m,1e-5,10,.01),w:be(i.under.w,1,1e5,1e3),h:be(i.under.h,1,1e5,1e3),o:be(i.under.o,.05,1,.5)}),e.floors.push(s)}return e.floors.length||e.floors.push(Mr("1 этаж",ln[t].h)),e}var _l=(n,t)=>{let e=ml(n,t),i=0;return e.forEach((s,r)=>{let o=e[(r+1)%e.length];i+=s[0]*o[1]-o[0]*s[1]}),Math.abs(i/2)};var Ml={};up(Ml,{blob:()=>Ro,copy:()=>vl,download:()=>Zi,drop:()=>yl,fromFile:()=>bl,list:()=>Ao,load:()=>Tr,putBlob:()=>Co,save:()=>Er,toFile:()=>Po});var mp="dom3d-studio",wu,gp=()=>wu??=new Promise((n,t)=>{let e=indexedDB.open(mp,1);e.onupgradeneeded=()=>{e.result.createObjectStore("p",{keyPath:"id"}),e.result.createObjectStore("b")},e.onsuccess=()=>n(e.result),e.onerror=()=>{wu=null,t(e.error)},e.onblocked=()=>t(new Error("Закрой другие вкладки с программой"))}),oi=async(n,t,e)=>{let i=await gp();return new Promise((s,r)=>{let o=i.transaction(n,t),a=e(o.objectStore(n));o.oncomplete=()=>s(a?.result),o.onerror=o.onabort=()=>r(o.error||new Error("Не удалось сохранить"))})},Ao=async()=>(await oi("p","readonly",n=>n.getAll())).filter(n=>n?.d&&n.id).sort((n,t)=>t.at-n.at),Tr=async n=>{let t=await oi("p","readonly",e=>e.get(n));return t?Eo(JSON.parse(t.d)):null},Er=(n,t)=>(n.at=Date.now(),oi("p","readwrite",e=>e.put({id:n.id,name:n.name,kind:n.kind,at:n.at,img:t||"",d:JSON.stringify(n)}))),Ro=n=>oi("b","readonly",t=>t.get(n)),Co=(n,t)=>oi("b","readwrite",e=>e.put(t,n)),Su=n=>n.floors.map(t=>t.under?.id).filter(Boolean);async function yl(n){await oi("p","readwrite",i=>i.delete(n));let t=new Set((await Ao()).flatMap(i=>Su(JSON.parse(i.d)))),e=await oi("b","readonly",i=>i.getAllKeys());for(let i of e)t.has(i)||await oi("b","readwrite",s=>s.delete(i))}async function vl(n){let t=await oi("p","readonly",i=>i.get(n)),e=Eo(JSON.parse(t.d));return e.id=me(),e.name=(e.name+" (копия)").slice(0,60),await Er(e,t.img),e}var xp=n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>t(i.result),i.onerror=()=>e(i.error),i.readAsDataURL(n)});async function Po(n){let t={};for(let e of Su(n)){let i=await Ro(e);i&&(t[e]=await xp(i))}return new Blob([JSON.stringify({type:"dom3d-project",project:n,pics:t})],{type:"application/json"})}async function bl(n){if(n.size>2e8)throw new Error("Файл слишком большой");let t;try{t=JSON.parse(await n.text())}catch{throw new Error("Это не файл проекта")}if(t?.type!="dom3d-project")throw new Error("Это не файл проекта");let e=Eo(t.project);if(!e)throw new Error("Файл проекта повреждён или сделан более новой программой");e.id=me();for(let i of e.floors)if(i.under){let s=t.pics?.[i.under.id];if(typeof s=="string"&&/^data:image\/(png|jpeg|webp);base64,/.test(s)){let r=me();await Co(r,await(await fetch(s)).blob()),i.under.id=r}else delete i.under}return await Er(e),e}function Zi(n,t){let e=document.createElement("a");e.href=URL.createObjectURL(n),e.download=t,document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}var ms={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},gs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_p=0,Tu=1,yp=2;var zf=1,Th=2,fi=3,Fi=0,ze=1,di=2,Ni=0,Vs=1,Eu=2,Au=3,Ru=4,vp=5,is=100,bp=101,Mp=102,wp=103,Sp=104,Tp=200,Ep=201,Ap=202,Rp=203,ic=204,sc=205,Cp=206,Pp=207,Ip=208,Lp=209,Dp=210,Up=211,Np=212,kp=213,Fp=214,rc=0,oc=1,ac=2,Xs=3,lc=4,cc=5,hc=6,uc=7,Vf=0,Op=1,Bp=2,ki=0,zp=1,Vp=2,Hp=3,eo=4,Gp=5,Wp=6,Xp=7;var Hf=300,qs=301,$s=302,fc=303,dc=304,Oa=306,zr=1e3,os=1001,pc=1002,zn=1003,qp=1004;var Io=1005;var qn=1006,wl=1007;var as=1008;var xi=1009,Gf=1010,Wf=1011,Vr=1012,Eh=1013,cs=1014,pi=1015,no=1016,Ah=1017,Rh=1018,Ys=1020,Xf=35902,qf=1021,$f=1022,On=1023,Yf=1024,Zf=1025,Hs=1026,Zs=1027,Jf=1028,Ch=1029,jf=1030,Ph=1031;var Ih=1033,sa=33776,ra=33777,oa=33778,aa=33779,mc=35840,gc=35841,xc=35842,_c=35843,yc=36196,vc=37492,bc=37496,Mc=37808,wc=37809,Sc=37810,Tc=37811,Ec=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Ic=37817,Lc=37818,Dc=37819,Uc=37820,Nc=37821,la=36492,kc=36494,Fc=36495,Qf=36283,Oc=36284,Bc=36285,zc=36286;var ca=2300,Vc=2301,Sl=2302,Cu=2400,Pu=2401,Iu=2402;var $p=3200,Yp=3201;var Kf=0,Zp=1,Ui="",Ye="srgb",rr="srgb-linear",Ba="linear",he="srgb";var Ss=7680;var Lu=519,Jp=512,jp=513,Qp=514,td=515,Kp=516,t0=517,e0=518,n0=519,Du=35044;var Uu="300 es",mi=2e3,ha=2001,_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Nu=1234567,Nr=Math.PI/180,Hr=180/Math.PI;function xs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function De(n,t,e){return Math.max(t,Math.min(e,n))}function Lh(n,t){return(n%t+t)%t}function i0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function s0(n,t,e){return n!==t?(e-n)/(t-n):0}function kr(n,t,e){return(1-e)*n+e*t}function r0(n,t,e,i){return kr(n,t,1-Math.exp(-e*i))}function o0(n,t=1){return t-Math.abs(Lh(n,t*2)-t)}function a0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function l0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function c0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function h0(n,t){return n+Math.random()*(t-n)}function u0(n){return n*(.5-Math.random())}function f0(n){n!==void 0&&(Nu=n);let t=Nu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function d0(n){return n*Nr}function p0(n){return n*Hr}function m0(n){return(n&n-1)===0&&n!==0}function g0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function x0(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*u,l*f,a*h);break;case"YZY":n.set(l*f,a*c,l*u,a*h);break;case"ZXZ":n.set(l*u,l*f,a*c,a*h);break;case"XZX":n.set(a*c,l*p,l*d,a*h);break;case"YXY":n.set(l*d,a*c,l*p,a*h);break;case"ZYZ":n.set(l*p,l*d,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Os(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ed={DEG2RAD:Nr,RAD2DEG:Hr,generateUUID:xs,clamp:De,euclideanModulo:Lh,mapLinear:i0,inverseLerp:s0,lerp:kr,damp:r0,pingpong:o0,smoothstep:a0,smootherstep:l0,randInt:c0,randFloat:h0,randFloatSpread:u0,seededRandom:f0,degToRad:d0,radToDeg:p0,isPowerOfTwo:m0,ceilPowerOfTwo:g0,floorPowerOfTwo:x0,setQuaternionFromProperEuler:_0,normalize:Je,denormalize:Os},it=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],u=i[7],f=i[2],d=i[5],p=i[8],x=s[0],g=s[3],m=s[6],M=s[1],_=s[4],b=s[7],T=s[2],S=s[5],C=s[8];return r[0]=o*x+a*M+l*T,r[3]=o*g+a*_+l*S,r[6]=o*m+a*b+l*C,r[1]=h*x+c*M+u*T,r[4]=h*g+c*_+u*S,r[7]=h*m+c*b+u*C,r[2]=f*x+d*M+p*T,r[5]=f*g+d*_+p*S,r[8]=f*m+d*b+p*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=c*o-a*h,f=a*l-c*r,d=h*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(s*h-c*i)*x,t[2]=(a*i-s*o)*x,t[3]=f*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(i*l-h*e)*x,t[8]=(o*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tl=new Zt;function nd(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ua(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function y0(){let n=ua("canvas");return n.style.display="block",n}var ku={};function Dr(n){n in ku||(ku[n]=!0,console.warn(n))}function v0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function b0(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function M0(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ie={enabled:!0,workingColorSpace:rr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(n.r=gi(n.r),n.g=gi(n.g),n.b=gi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(n.r=Gs(n.r),n.g=Gs(n.g),n.b=Gs(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?Ba:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function gi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Gs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fu=[.64,.33,.3,.6,.15,.06],Ou=[.2126,.7152,.0722],Bu=[.3127,.329],zu=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[rr]:{primaries:Fu,whitePoint:Bu,transfer:Ba,toXYZ:zu,fromXYZ:Vu,luminanceCoefficients:Ou,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:Fu,whitePoint:Bu,transfer:he,toXYZ:zu,fromXYZ:Vu,luminanceCoefficients:Ou,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}});var Ts,Hc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ts===void 0&&(Ts=ua("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ts}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ua("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(gi(e[i]/255)*255):e[i]=gi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},w0=0,fa=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(El(s[o].image)):r.push(El(s[o]))}else r=El(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function El(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var S0=0,un=class n extends _i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=os,s=os,r=qn,o=as,a=On,l=xi,h=n.DEFAULT_ANISOTROPY,c=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=xs(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zr:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zr:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Hf;un.DEFAULT_ANISOTROPY=1;var ue=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,b=(d+1)/2,T=(m+1)/2,S=(c+f)/4,C=(u+x)/4,A=(p+g)/4;return _>b&&_>T?_<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(_),s=S/i,r=C/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=A/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=C/r,s=A/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(u-x)/M,this.z=(f-c)/M,this.w=Math.acos((h+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends _i{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new un(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new fa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends Gc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},da=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends un{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(u!==x||l!==f||h!==d||c!==p){let g=1-a,m=l*f+h*d+c*p+u*x,M=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let T=Math.sqrt(_),S=Math.atan2(T,m*M);g=Math.sin(g*S)/T,a=Math.sin(a*S)/T}let b=a*M;if(l=l*g+f*b,h=h*g+d*b,c=c*g+p*b,u=u*g+x*b,g===1-a){let T=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=T,h*=T,c*=T,u*=T}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+c*u+l*d-h*f,t[e+1]=l*p+c*f+h*u-a*d,t[e+2]=h*p+c*d+a*f-l*u,t[e+3]=c*p-a*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"YXZ":this._x=f*c*u+h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"ZXY":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u-f*d*p;break;case"ZYX":this._x=f*c*u-h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u+f*d*p;break;case"YZX":this._x=f*c*u+h*d*p,this._y=h*d*u+f*c*p,this._z=h*c*p-f*d*u,this._w=h*c*u-f*d*p;break;case"XZY":this._x=f*c*u-h*d*p,this._y=h*d*u-f*c*p,this._z=h*c*p+f*d*u,this._w=h*c*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(De(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*h+o*u-a*c,this.y=i+l*c+a*h-r*u,this.z=s+l*u+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Al.copy(this).projectOnVector(t),this.sub(Al)}reflect(t){return this.sub(Al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(De(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Al=new N,Hu=new fn,nn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Nn):Nn.fromBufferAttribute(r,o),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Lo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lo.copy(i.boundingBox)),Lo.applyMatrix4(t.matrixWorld),this.union(Lo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),Do.subVectors(this.max,Ar),Es.subVectors(t.a,Ar),As.subVectors(t.b,Ar),Rs.subVectors(t.c,Ar),Ri.subVectors(As,Es),Ci.subVectors(Rs,As),Ji.subVectors(Es,Rs);let e=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Ji.z,Ji.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Ji.z,0,-Ji.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Ji.y,Ji.x,0];return!Rl(e,Es,As,Rs,Do)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,Es,As,Rs,Do))?!1:(Uo.crossVectors(Ri,Ci),e=[Uo.x,Uo.y,Uo.z],Rl(e,Es,As,Rs,Do))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ai=[new N,new N,new N,new N,new N,new N,new N,new N],Nn=new N,Lo=new nn,Es=new N,As=new N,Rs=new N,Ri=new N,Ci=new N,Ji=new N,Ar=new N,Do=new N,Uo=new N,ji=new N;function Rl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ji.fromArray(n,r);let a=s.x*Math.abs(ji.x)+s.y*Math.abs(ji.y)+s.z*Math.abs(ji.z),l=t.dot(ji),h=e.dot(ji),c=i.dot(ji);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var T0=new nn,Rr=new N,Cl=new N,Js=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):T0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rr.subVectors(t,this.center);let e=Rr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Rr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rr.copy(t.center).add(Cl)),this.expandByPoint(Rr.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new N,Pl=new N,No=new N,Pi=new N,Il=new N,ko=new N,Ll=new N,hs=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Pl.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Pi.copy(this.origin).sub(Pl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(No),a=Pi.dot(this.direction),l=-Pi.dot(No),h=Pi.lengthSq(),c=Math.abs(1-o*o),u,f,d,p;if(c>0)if(u=o*l-a,f=o*a-l,p=r*c,u>=0)if(f>=-p)if(f<=p){let x=1/c;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+h}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pl).addScaledVector(No,f),d}intersectSphere(t,e){li.subVectors(t.center,this.origin);let i=li.dot(this.direction),s=li.dot(li)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,i,s,r){Il.subVectors(e,t),ko.subVectors(i,t),Ll.crossVectors(Il,ko);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,t);let l=a*this.direction.dot(ko.crossVectors(Pi,ko));if(l<0)return null;let h=a*this.direction.dot(Il.cross(Pi));if(h<0||l+h>o)return null;let c=-a*Pi.dot(Ll);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class n{constructor(t,e,i,s,r,o,a,l,h,c,u,f,d,p,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,u,f,d,p,x,g)}set(t,e,i,s,r,o,a,l,h,c,u,f,d,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=h,m[6]=c,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),o=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*c,d=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+p*h,e[5]=f-x*h,e[9]=-a*l,e[2]=x-f*h,e[6]=p+d*h,e[10]=o*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,p=h*c,x=h*u;e[0]=f+x*a,e[4]=p*a-d,e[8]=o*h,e[1]=o*u,e[5]=o*c,e[9]=-a,e[2]=d*a-p,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,p=h*c,x=h*u;e[0]=f-x*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*c,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*c,d=o*u,p=a*c,x=a*u;e[0]=l*c,e[4]=p*h-d,e[8]=f*h+x,e[1]=l*u,e[5]=x*h+f,e[9]=d*h-p,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=x-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*u+p,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*l,d=o*h,p=a*l,x=a*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+x,e[5]=o*c,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*c,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(E0,t,A0)}lookAt(t,e,i){let s=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),Ii.crossVectors(i,cn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),Ii.crossVectors(i,cn)),Ii.normalize(),Fo.crossVectors(cn,Ii),s[0]=Ii.x,s[4]=Fo.x,s[8]=cn.x,s[1]=Ii.y,s[5]=Fo.y,s[9]=cn.y,s[2]=Ii.z,s[6]=Fo.z,s[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],u=i[5],f=i[9],d=i[13],p=i[2],x=i[6],g=i[10],m=i[14],M=i[3],_=i[7],b=i[11],T=i[15],S=s[0],C=s[4],A=s[8],y=s[12],v=s[1],w=s[5],P=s[9],U=s[13],L=s[2],O=s[6],F=s[10],V=s[14],B=s[3],j=s[7],ot=s[11],ht=s[15];return r[0]=o*S+a*v+l*L+h*B,r[4]=o*C+a*w+l*O+h*j,r[8]=o*A+a*P+l*F+h*ot,r[12]=o*y+a*U+l*V+h*ht,r[1]=c*S+u*v+f*L+d*B,r[5]=c*C+u*w+f*O+d*j,r[9]=c*A+u*P+f*F+d*ot,r[13]=c*y+u*U+f*V+d*ht,r[2]=p*S+x*v+g*L+m*B,r[6]=p*C+x*w+g*O+m*j,r[10]=p*A+x*P+g*F+m*ot,r[14]=p*y+x*U+g*V+m*ht,r[3]=M*S+_*v+b*L+T*B,r[7]=M*C+_*w+b*O+T*j,r[11]=M*A+_*P+b*F+T*ot,r[15]=M*y+_*U+b*V+T*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],p=t[3],x=t[7],g=t[11],m=t[15];return p*(+r*l*u-s*h*u-r*a*f+i*h*f+s*a*d-i*l*d)+x*(+e*l*d-e*h*f+r*o*f-s*o*d+s*h*c-r*l*c)+g*(+e*h*u-e*a*d-r*o*u+i*o*d+r*a*c-i*h*c)+m*(-s*a*c-e*l*u+e*a*f+s*o*u-i*o*f+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],p=t[12],x=t[13],g=t[14],m=t[15],M=u*g*h-x*f*h+x*l*d-a*g*d-u*l*m+a*f*m,_=p*f*h-c*g*h-p*l*d+o*g*d+c*l*m-o*f*m,b=c*x*h-p*u*h+p*a*d-o*x*d-c*a*m+o*u*m,T=p*u*l-c*x*l-p*a*f+o*x*f+c*a*g-o*u*g,S=e*M+i*_+s*b+r*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=M*C,t[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*m-i*f*m)*C,t[2]=(a*g*r-x*l*r+x*s*h-i*g*h-a*s*m+i*l*m)*C,t[3]=(u*l*r-a*f*r-u*s*h+i*f*h+a*s*d-i*l*d)*C,t[4]=_*C,t[5]=(c*g*r-p*f*r+p*s*d-e*g*d-c*s*m+e*f*m)*C,t[6]=(p*l*r-o*g*r-p*s*h+e*g*h+o*s*m-e*l*m)*C,t[7]=(o*f*r-c*l*r+c*s*h-e*f*h-o*s*d+e*l*d)*C,t[8]=b*C,t[9]=(p*u*r-c*x*r-p*i*d+e*x*d+c*i*m-e*u*m)*C,t[10]=(o*x*r-p*a*r+p*i*h-e*x*h-o*i*m+e*a*m)*C,t[11]=(c*a*r-o*u*r-c*i*h+e*u*h+o*i*d-e*a*d)*C,t[12]=T*C,t[13]=(c*x*s-p*u*s+p*i*f-e*x*f-c*i*g+e*u*g)*C,t[14]=(p*a*s-o*x*s-p*i*l+e*x*l+o*i*g-e*a*g)*C,t[15]=(o*u*s-c*a*s+c*i*l-e*u*l-o*i*f+e*a*f)*C,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,u=a+a,f=r*h,d=r*c,p=r*u,x=o*c,g=o*u,m=a*u,M=l*h,_=l*c,b=l*u,T=i.x,S=i.y,C=i.z;return s[0]=(1-(x+m))*T,s[1]=(d+b)*T,s[2]=(p-_)*T,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(f+m))*S,s[6]=(g+M)*S,s[7]=0,s[8]=(p+_)*C,s[9]=(g-M)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),o=Cs.set(s[4],s[5],s[6]).length(),a=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],kn.copy(this);let h=1/r,c=1/o,u=1/a;return kn.elements[0]*=h,kn.elements[1]*=h,kn.elements[2]*=h,kn.elements[4]*=c,kn.elements[5]*=c,kn.elements[6]*=c,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,e.setFromRotationMatrix(kn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=mi){let l=this.elements,h=2*r/(e-t),c=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s),d,p;if(a===mi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ha)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=mi){let l=this.elements,h=1/(e-t),c=1/(i-s),u=1/(o-r),f=(e+t)*h,d=(i+s)*c,p,x;if(a===mi)p=(o+r)*u,x=-2*u;else if(a===ha)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new N,kn=new ce,E0=new N(0,0,0),A0=new N(1,1,1),Ii=new N,Fo=new N,cn=new N,Gu=new ce,Wu=new fn,En=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(De(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-De(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(De(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-De(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(De(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-De(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},R0=0,Xu=new N,Ps=new fn,ci=new ce,Oo=new N,Cr=new N,C0=new N,P0=new fn,qu=new N(1,0,0),$u=new N(0,1,0),Yu=new N(0,0,1),Zu={type:"added"},I0={type:"removed"},Is={type:"childadded",child:null},Dl={type:"childremoved",child:null},Ze=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new En,i=new fn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Zt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.multiply(Ps),this}rotateOnWorldAxis(t,e){return Ps.setFromAxisAngle(t,e),this.quaternion.premultiply(Ps),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis($u,t)}rotateZ(t){return this.rotateOnAxis(Yu,t)}translateOnAxis(t,e){return Xu.copy(t).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis($u,t)}translateZ(t){return this.translateOnAxis(Yu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Oo.copy(t):Oo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Cr,Oo,this.up):ci.lookAt(Oo,Cr,this.up),this.quaternion.setFromRotationMatrix(ci),s&&(ci.extractRotation(s.matrixWorld),Ps.setFromRotationMatrix(ci),this.quaternion.premultiply(Ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zu),Is.child=t,this.dispatchEvent(Is),Is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(I0),Dl.child=t,this.dispatchEvent(Dl),Dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zu),Is.child=t,this.dispatchEvent(Is),Is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,C0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,P0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ze.DEFAULT_UP=new N(0,1,0);Ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new N,hi=new N,Ul=new N,ui=new N,Ls=new N,Ds=new N,Ju=new N,Nl=new N,kl=new N,Fl=new N,Ol=new ue,Bl=new ue,zl=new ue,ss=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),hi.subVectors(i,e),Ul.subVectors(t,e);let o=Fn.dot(Fn),a=Fn.dot(hi),l=Fn.dot(Ul),h=hi.dot(hi),c=hi.dot(Ul),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-a*c)*f,p=(o*c-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ol.setScalar(0),Bl.setScalar(0),zl.setScalar(0),Ol.fromBufferAttribute(t,e),Bl.fromBufferAttribute(t,i),zl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ol,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(zl,r.z),o}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),hi.subVectors(t,e),Fn.cross(hi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),hi.subVectors(this.a,this.b),Fn.cross(hi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ls.subVectors(s,i),Ds.subVectors(r,i),Nl.subVectors(t,i);let l=Ls.dot(Nl),h=Ds.dot(Nl);if(l<=0&&h<=0)return e.copy(i);kl.subVectors(t,s);let c=Ls.dot(kl),u=Ds.dot(kl);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(Ls,o);Fl.subVectors(t,r);let d=Ls.dot(Fl),p=Ds.dot(Fl);if(p>=0&&d<=p)return e.copy(r);let x=d*h-l*p;if(x<=0&&h>=0&&p<=0)return a=h/(h-p),e.copy(i).addScaledVector(Ds,a);let g=c*p-d*u;if(g<=0&&u-c>=0&&d-p>=0)return Ju.subVectors(r,s),a=(u-c)/(u-c+(d-p)),e.copy(s).addScaledVector(Ju,a);let m=1/(g+x+f);return o=x*m,a=f*m,e.copy(i).addScaledVector(Ls,o).addScaledVector(Ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},Bo={h:0,s:0,l:0};function Vl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ie.workingColorSpace){if(t=Lh(t,1),e=De(e,0,1),i=De(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Vl(o,r,t+1/3),this.g=Vl(o,r,t),this.b=Vl(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=id[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return ie.fromWorkingColorSpace($e.copy(this),t),Math.round(De($e.r*255,0,255))*65536+Math.round(De($e.g*255,0,255))*256+Math.round(De($e.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace($e.copy(this),e);let i=$e.r,s=$e.g,r=$e.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let u=o-a;switch(h=c<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=Ye){ie.fromWorkingColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,s=$e.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Li),this.setHSL(Li.h+t,Li.s+e,Li.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Li),t.getHSL(Bo);let i=kr(Li.h,Bo.h,e),s=kr(Li.s,Bo.s,e),r=kr(Li.l,Bo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Qt;Qt.NAMES=id;var L0=0,Oi=class extends _i{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L0++}),this.uuid=xs(),this.name="",this.blending=Vs,this.side=Fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=sc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ss,this.stencilZFail=Ss,this.stencilZPass=Ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vs&&(i.blending=this.blending),this.side!==Fi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==sc&&(i.blendDst=this.blendDst),this.blendEquation!==is&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},An=class extends Oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=Vf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new N,zo=new it,Ve=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Du,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Os(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Os(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Os(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Os(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Os(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Du&&(t.usage=this.usage),t}};var pa=class extends Ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ma=class extends Ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qt=class extends Ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},D0=0,Tn=new ce,Hl=new Ze,Us=new N,hn=new nn,Pr=new nn,Oe=new N,_e=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D0++}),this.uuid=xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nd(t)?ma:pa)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Tn.makeRotationFromQuaternion(t),this.applyMatrix4(Tn),this}rotateX(t){return Tn.makeRotationX(t),this.applyMatrix4(Tn),this}rotateY(t){return Tn.makeRotationY(t),this.applyMatrix4(Tn),this}rotateZ(t){return Tn.makeRotationZ(t),this.applyMatrix4(Tn),this}translate(t,e,i){return Tn.makeTranslation(t,e,i),this.applyMatrix4(Tn),this}scale(t,e,i){return Tn.makeScale(t,e,i),this.applyMatrix4(Tn),this}lookAt(t){return Hl.lookAt(t),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new qt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Js);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Pr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(hn.min,Pr.min),hn.expandByPoint(Oe),Oe.addVectors(hn.max,Pr.max),hn.expandByPoint(Oe)):(hn.expandByPoint(Pr.min),hn.expandByPoint(Pr.max))}hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)Oe.fromBufferAttribute(a,h),l&&(Us.fromBufferAttribute(t,h),Oe.add(Us)),s=Math.max(s,i.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new N,l[A]=new N;let h=new N,c=new N,u=new N,f=new it,d=new it,p=new it,x=new N,g=new N;function m(A,y,v){h.fromBufferAttribute(i,A),c.fromBufferAttribute(i,y),u.fromBufferAttribute(i,v),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,v),c.sub(h),u.sub(h),d.sub(f),p.sub(f);let w=1/(d.x*p.y-p.x*d.y);isFinite(w)&&(x.copy(c).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(c,-p.x).multiplyScalar(w),a[A].add(x),a[y].add(x),a[v].add(x),l[A].add(g),l[y].add(g),l[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,y=M.length;A<y;++A){let v=M[A],w=v.start,P=v.count;for(let U=w,L=w+P;U<L;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let _=new N,b=new N,T=new N,S=new N;function C(A){T.fromBufferAttribute(s,A),S.copy(T);let y=a[A];_.copy(y),_.sub(T.multiplyScalar(T.dot(y))).normalize(),b.crossVectors(S,y);let w=b.dot(l[A])<0?-1:1;o.setXYZW(A,_.x,_.y,_.z,w)}for(let A=0,y=M.length;A<y;++A){let v=M[A],w=v.start,P=v.count;for(let U=w,L=w+P;U<L;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,l=new N,h=new N,c=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),a.add(c),l.add(c),h.add(c),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),u.subVectors(s,r),c.cross(u),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,u=a.normalized,f=new h.constructor(l.length*c),d=0,p=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*c;for(let m=0;m<c;m++)f[p++]=h[d++]}return new Ve(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ju=new ce,Qi=new hs,Vo=new Js,Qu=new N,Ho=new N,Go=new N,Wo=new N,Gl=new N,Xo=new N,Ku=new N,qo=new N,re=class extends Ze{constructor(t=new _e,e=new An){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],u=r[l];c!==0&&(Gl.fromBufferAttribute(u,t),o?Xo.addScaledVector(Gl,c):Xo.addScaledVector(Gl.sub(e),c))}e.add(Xo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Vo.copy(i.boundingSphere),Vo.applyMatrix4(r),Qi.copy(t.ray).recast(t.near),!(Vo.containsPoint(Qi.origin)===!1&&(Qi.intersectSphere(Vo,Qu)===null||Qi.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),Qi.copy(t.ray).applyMatrix4(ju),!(i.boundingBox!==null&&Qi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=M,T=_;b<T;b+=3){let S=a.getX(b),C=a.getX(b+1),A=a.getX(b+2);s=$o(this,m,t,i,h,c,u,S,C,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=a.getX(g),_=a.getX(g+1),b=a.getX(g+2);s=$o(this,o,t,i,h,c,u,M,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let g=f[p],m=o[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let b=M,T=_;b<T;b+=3){let S=b,C=b+1,A=b+2;s=$o(this,m,t,i,h,c,u,S,C,A),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let M=g,_=g+1,b=g+2;s=$o(this,o,t,i,h,c,u,M,_,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function U0(n,t,e,i,s,r,o,a){let l;if(t.side===ze?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Fi,a),l===null)return null;qo.copy(a),qo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(qo);return h<e.near||h>e.far?null:{distance:h,point:qo.clone(),object:n}}function $o(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,Ho),n.getVertexPosition(l,Go),n.getVertexPosition(h,Wo);let c=U0(n,t,e,i,Ho,Go,Wo,Ku);if(c){let u=new N;ss.getBarycoord(Ku,Ho,Go,Wo,u),s&&(c.uv=ss.getInterpolatedAttribute(s,a,l,h,u,new it)),r&&(c.uv1=ss.getInterpolatedAttribute(r,a,l,h,u,new it)),o&&(c.normal=ss.getInterpolatedAttribute(o,a,l,h,u,new N),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let f={a,b:l,c:h,normal:new N,materialIndex:0};ss.getNormal(Ho,Go,Wo,f.normal),c.face=f,c.barycoord=u}return c}var us=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new qt(h,3)),this.setAttribute("normal",new qt(c,3)),this.setAttribute("uv",new qt(u,2));function p(x,g,m,M,_,b,T,S,C,A,y){let v=b/C,w=T/A,P=b/2,U=T/2,L=S/2,O=C+1,F=A+1,V=0,B=0,j=new N;for(let ot=0;ot<F;ot++){let ht=ot*w-U;for(let yt=0;yt<O;yt++){let Bt=yt*v-P;j[x]=Bt*M,j[g]=ht*_,j[m]=L,h.push(j.x,j.y,j.z),j[x]=0,j[g]=0,j[m]=S>0?1:-1,c.push(j.x,j.y,j.z),u.push(yt/C),u.push(1-ot/A),V+=1}}for(let ot=0;ot<A;ot++)for(let ht=0;ht<C;ht++){let yt=f+ht+O*ot,Bt=f+ht+O*(ot+1),Y=f+(ht+1)+O*(ot+1),rt=f+(ht+1)+O*ot;l.push(yt,Bt,rt),l.push(Bt,Y,rt),B+=6}a.addGroup(d,B,y),d+=B,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function js(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function je(n){let t={};for(let e=0;e<n.length;e++){let i=js(n[e]);for(let s in i)t[s]=i[s]}return t}function N0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function sd(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}var k0={clone:js,merge:je},F0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F0,this.fragmentShader=O0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=js(t.uniforms),this.uniformsGroups=N0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ga=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new N,tf=new it,ef=new it,Be=class extends ga{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Di.x,Di.y).multiplyScalar(-t/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-t/Di.z)}getViewSize(t,e){return this.getViewBounds(t,tf,ef),e.subVectors(ef,tf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,ks=1,Xc=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(Ns,ks,t,e);s.layers=this.layers,this.add(s);let r=new Be(Ns,ks,t,e);r.layers=this.layers,this.add(r);let o=new Be(Ns,ks,t,e);o.layers=this.layers,this.add(o);let a=new Be(Ns,ks,t,e);a.layers=this.layers,this.add(a);let l=new Be(Ns,ks,t,e);l.layers=this.layers,this.add(l);let h=new Be(Ns,ks,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},xa=class extends un{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:qs,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},qc=class extends yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new xa(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new us(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:js(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:Ni});r.uniforms.tEquirect.value=e;let o=new re(s,r),a=e.minFilter;return e.minFilter===as&&(e.minFilter=qn),new Xc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Wl=new N,B0=new N,z0=new Zt,en=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Wl.subVectors(i,e).cross(B0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Wl),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||z0.getNormalMatrix(t),s=this.coplanarPoint(Wl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ki=new Js,Yo=new N,Wr=class{constructor(t=new en,e=new en,i=new en,s=new en,r=new en,o=new en){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=mi){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],u=s[6],f=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],M=s[13],_=s[14],b=s[15];if(i[0].setComponents(l-r,f-h,g-d,b-m).normalize(),i[1].setComponents(l+r,f+h,g+d,b+m).normalize(),i[2].setComponents(l+o,f+c,g+p,b+M).normalize(),i[3].setComponents(l-o,f-c,g-p,b-M).normalize(),i[4].setComponents(l-a,f-u,g-x,b-_).normalize(),e===mi)i[5].setComponents(l+a,f+u,g+x,b+_).normalize();else if(e===ha)i[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(t){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yo.x=s.normal.x>0?t.max.x:t.min.x,Yo.y=s.normal.y>0?t.max.y:t.min.y,Yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function rd(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function V0(n){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,u=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,c),a.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,h){let c=l.array,u=l.updateRanges;if(n.bindBuffer(h,a),u.length===0)n.bufferSubData(h,0,c);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];n.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Yn=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,u=t/a,f=e/l,d=[],p=[],x=[],g=[];for(let m=0;m<c;m++){let M=m*f-o;for(let _=0;_<h;_++){let b=_*u-r;p.push(b,-M,0),x.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<a;M++){let _=M+h*m,b=M+h*(m+1),T=M+1+h*(m+1),S=M+1+h*m;d.push(_,b,S),d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},H0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,G0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,W0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,q0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Z0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,J0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,j0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,K0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,em=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,nm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,um=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,fm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Tm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Pm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Im=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Um=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,km=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Om=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,zm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Vm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,jm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Km=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,og=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ug=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Eg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ag=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Cg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ig=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ug=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Vg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Yg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Jg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,e1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,n1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,i1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,r1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,o1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,a1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,l1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,c1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,u1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,f1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,p1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,g1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,x1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,y1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,v1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,jt={alphahash_fragment:H0,alphahash_pars_fragment:G0,alphamap_fragment:W0,alphamap_pars_fragment:X0,alphatest_fragment:q0,alphatest_pars_fragment:$0,aomap_fragment:Y0,aomap_pars_fragment:Z0,batching_pars_vertex:J0,batching_vertex:j0,begin_vertex:Q0,beginnormal_vertex:K0,bsdfs:tm,iridescence_fragment:em,bumpmap_pars_fragment:nm,clipping_planes_fragment:im,clipping_planes_pars_fragment:sm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:om,color_fragment:am,color_pars_fragment:lm,color_pars_vertex:cm,color_vertex:hm,common:um,cube_uv_reflection_fragment:fm,defaultnormal_vertex:dm,displacementmap_pars_vertex:pm,displacementmap_vertex:mm,emissivemap_fragment:gm,emissivemap_pars_fragment:xm,colorspace_fragment:_m,colorspace_pars_fragment:ym,envmap_fragment:vm,envmap_common_pars_fragment:bm,envmap_pars_fragment:Mm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Um,envmap_vertex:Sm,fog_vertex:Tm,fog_pars_vertex:Em,fog_fragment:Am,fog_pars_fragment:Rm,gradientmap_pars_fragment:Cm,lightmap_pars_fragment:Pm,lights_lambert_fragment:Im,lights_lambert_pars_fragment:Lm,lights_pars_begin:Dm,lights_toon_fragment:Nm,lights_toon_pars_fragment:km,lights_phong_fragment:Fm,lights_phong_pars_fragment:Om,lights_physical_fragment:Bm,lights_physical_pars_fragment:zm,lights_fragment_begin:Vm,lights_fragment_maps:Hm,lights_fragment_end:Gm,logdepthbuf_fragment:Wm,logdepthbuf_pars_fragment:Xm,logdepthbuf_pars_vertex:qm,logdepthbuf_vertex:$m,map_fragment:Ym,map_pars_fragment:Zm,map_particle_fragment:Jm,map_particle_pars_fragment:jm,metalnessmap_fragment:Qm,metalnessmap_pars_fragment:Km,morphinstance_vertex:tg,morphcolor_vertex:eg,morphnormal_vertex:ng,morphtarget_pars_vertex:ig,morphtarget_vertex:sg,normal_fragment_begin:rg,normal_fragment_maps:og,normal_pars_fragment:ag,normal_pars_vertex:lg,normal_vertex:cg,normalmap_pars_fragment:hg,clearcoat_normal_fragment_begin:ug,clearcoat_normal_fragment_maps:fg,clearcoat_pars_fragment:dg,iridescence_pars_fragment:pg,opaque_fragment:mg,packing:gg,premultiplied_alpha_fragment:xg,project_vertex:_g,dithering_fragment:yg,dithering_pars_fragment:vg,roughnessmap_fragment:bg,roughnessmap_pars_fragment:Mg,shadowmap_pars_fragment:wg,shadowmap_pars_vertex:Sg,shadowmap_vertex:Tg,shadowmask_pars_fragment:Eg,skinbase_vertex:Ag,skinning_pars_vertex:Rg,skinning_vertex:Cg,skinnormal_vertex:Pg,specularmap_fragment:Ig,specularmap_pars_fragment:Lg,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ug,transmission_fragment:Ng,transmission_pars_fragment:kg,uv_pars_fragment:Fg,uv_pars_vertex:Og,uv_vertex:Bg,worldpos_vertex:zg,background_vert:Vg,background_frag:Hg,backgroundCube_vert:Gg,backgroundCube_frag:Wg,cube_vert:Xg,cube_frag:qg,depth_vert:$g,depth_frag:Yg,distanceRGBA_vert:Zg,distanceRGBA_frag:Jg,equirect_vert:jg,equirect_frag:Qg,linedashed_vert:Kg,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:s1,meshmatcap_vert:r1,meshmatcap_frag:o1,meshnormal_vert:a1,meshnormal_frag:l1,meshphong_vert:c1,meshphong_frag:h1,meshphysical_vert:u1,meshphysical_frag:f1,meshtoon_vert:d1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:x1,shadow_frag:_1,sprite_vert:y1,sprite_frag:v1},pt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Xn={basic:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:je([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:je([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:je([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:je([pt.points,pt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:je([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:je([pt.common,pt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:je([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:je([pt.sprite,pt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:je([pt.common,pt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:je([pt.lights,pt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Xn.physical={uniforms:je([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};var Zo={r:0,b:0,g:0},ts=new En,b1=new ce;function M1(n,t,e,i,s,r,o){let a=new Qt(0),l=r===!0?0:1,h,c,u=null,f=0,d=null;function p(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1,b=p(M);b===null?m(a,l):b&&b.isColor&&(m(b,1),_=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,_){let b=p(_);b&&(b.isCubeTexture||b.mapping===Oa)?(c===void 0&&(c=new re(new us(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:js(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ts.copy(_.backgroundRotation),ts.x*=-1,ts.y*=-1,ts.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ts.y*=-1,ts.z*=-1),c.material.uniforms.envMap.value=b,c.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(b1.makeRotationFromEuler(ts)),c.material.toneMapped=ie.getTransfer(b.colorSpace)!==he,(u!==b||f!==b.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new re(new Yn(2,2),new $n({name:"BackgroundMaterial",uniforms:js(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=ie.getTransfer(b.colorSpace)!==he,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null))}function m(M,_){M.getRGB(Zo,sd(n)),i.buffers.color.setClear(Zo.r,Zo.g,Zo.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,m(a,l)},render:x,addToRenderList:g}}function w1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(v,w,P,U,L){let O=!1,F=u(U,P,w);r!==F&&(r=F,h(r.object)),O=d(v,U,P,L),O&&p(v,U,P,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,b(v,w,P,U),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function h(v){return n.bindVertexArray(v)}function c(v){return n.deleteVertexArray(v)}function u(v,w,P){let U=P.wireframe===!0,L=i[v.id];L===void 0&&(L={},i[v.id]=L);let O=L[w.id];O===void 0&&(O={},L[w.id]=O);let F=O[U];return F===void 0&&(F=f(l()),O[U]=F),F}function f(v){let w=[],P=[],U=[];for(let L=0;L<e;L++)w[L]=0,P[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:P,attributeDivisors:U,object:v,attributes:{},index:null}}function d(v,w,P,U){let L=r.attributes,O=w.attributes,F=0,V=P.getAttributes();for(let B in V)if(V[B].location>=0){let ot=L[B],ht=O[B];if(ht===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor)),ot===void 0||ot.attribute!==ht||ht&&ot.data!==ht.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function p(v,w,P,U){let L={},O=w.attributes,F=0,V=P.getAttributes();for(let B in V)if(V[B].location>=0){let ot=O[B];ot===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor));let ht={};ht.attribute=ot,ot&&ot.data&&(ht.data=ot.data),L[B]=ht,F++}r.attributes=L,r.attributesNum=F,r.index=U}function x(){let v=r.newAttributes;for(let w=0,P=v.length;w<P;w++)v[w]=0}function g(v){m(v,0)}function m(v,w){let P=r.newAttributes,U=r.enabledAttributes,L=r.attributeDivisors;P[v]=1,U[v]===0&&(n.enableVertexAttribArray(v),U[v]=1),L[v]!==w&&(n.vertexAttribDivisor(v,w),L[v]=w)}function M(){let v=r.newAttributes,w=r.enabledAttributes;for(let P=0,U=w.length;P<U;P++)w[P]!==v[P]&&(n.disableVertexAttribArray(P),w[P]=0)}function _(v,w,P,U,L,O,F){F===!0?n.vertexAttribIPointer(v,w,P,L,O):n.vertexAttribPointer(v,w,P,U,L,O)}function b(v,w,P,U){x();let L=U.attributes,O=P.getAttributes(),F=w.defaultAttributeValues;for(let V in O){let B=O[V];if(B.location>=0){let j=L[V];if(j===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(j=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(j=v.instanceColor)),j!==void 0){let ot=j.normalized,ht=j.itemSize,yt=t.get(j);if(yt===void 0)continue;let Bt=yt.buffer,Y=yt.type,rt=yt.bytesPerElement,bt=Y===n.INT||Y===n.UNSIGNED_INT||j.gpuType===Eh;if(j.isInterleavedBufferAttribute){let lt=j.data,Dt=lt.stride,Gt=j.offset;if(lt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<B.locationSize;Ht++)m(B.location+Ht,lt.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ht=0;Ht<B.locationSize;Ht++)g(B.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let Ht=0;Ht<B.locationSize;Ht++)_(B.location+Ht,ht/B.locationSize,Y,ot,Dt*rt,(Gt+ht/B.locationSize*Ht)*rt,bt)}else{if(j.isInstancedBufferAttribute){for(let lt=0;lt<B.locationSize;lt++)m(B.location+lt,j.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let lt=0;lt<B.locationSize;lt++)g(B.location+lt);n.bindBuffer(n.ARRAY_BUFFER,Bt);for(let lt=0;lt<B.locationSize;lt++)_(B.location+lt,ht/B.locationSize,Y,ot,ht*rt,ht/B.locationSize*lt*rt,bt)}}else if(F!==void 0){let ot=F[V];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(B.location,ot);break;case 3:n.vertexAttrib3fv(B.location,ot);break;case 4:n.vertexAttrib4fv(B.location,ot);break;default:n.vertexAttrib1fv(B.location,ot)}}}}M()}function T(){A();for(let v in i){let w=i[v];for(let P in w){let U=w[P];for(let L in U)c(U[L].object),delete U[L];delete w[P]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;let w=i[v.id];for(let P in w){let U=w[P];for(let L in U)c(U[L].object),delete U[L];delete w[P]}delete i[v.id]}function C(v){for(let w in i){let P=i[w];if(P[v.id]===void 0)continue;let U=P[v.id];for(let L in U)c(U[L].object),delete U[L];delete P[v.id]}}function A(){y(),o=!0,r!==s&&(r=s,h(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function S1(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,u){u!==0&&(n.drawArraysInstanced(i,h,c,u),e.update(c,i,u))}function a(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,u);let d=0;for(let p=0;p<u;p++)d+=c[p];e.update(d,i,1)}function l(h,c,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<h.length;p++)o(h[p],c[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,c,0,f,0,u);let p=0;for(let x=0;x<u;x++)p+=c[x]*f[x];e.update(p,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function T1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==On&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let A=C===no&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==xi&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==pi&&!A)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=p>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:b,vertexTextures:T,maxSamples:S}}function E1(n){let t=this,e=null,i=0,s=!1,r=!1,o=new en,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||p===null||p.length===0||r&&!g)r?c(null):h();else{let M=r?0:i,_=M*4,b=m.clippingState||null;l.value=b,b=c(p,f,_,d);for(let T=0;T!==_;++T)b[T]=e[T];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,f,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<m)&&(g=new Float32Array(m));for(let _=0,b=d;_!==x;++_,b+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(g,b),g[b+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function A1(n){let t=new WeakMap;function e(o,a){return a===fc?o.mapping=qs:a===dc&&(o.mapping=$s),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===fc||a===dc)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new qc(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var vi=class extends ga{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bs=4,nf=[.125,.215,.35,.446,.526,.582],rs=20,Xl=new vi,sf=new Qt,ql=null,$l=0,Yl=0,Zl=!1,ns=(1+Math.sqrt(5))/2,Fs=1/ns,rf=[new N(-ns,Fs,0),new N(ns,Fs,0),new N(-Fs,0,ns),new N(Fs,0,ns),new N(0,ns,-Fs),new N(0,ns,Fs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Qs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ql=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=af(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ql,$l,Yl),this._renderer.xr.enabled=Zl,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qs||t.mapping===$s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ql=this._renderer.getRenderTarget(),$l=this._renderer.getActiveCubeFace(),Yl=this._renderer.getActiveMipmapLevel(),Zl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:no,format:On,colorSpace:rr,depthBuffer:!1},s=of(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=of(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R1(r)),this._blurMaterial=C1(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Xl)}_sceneToCubeUV(t,e,i,s){let a=new Be(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(sf),c.toneMapping=ki,c.autoClear=!1;let d=new An({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),p=new re(new us,d),x=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(sf),x=!0);for(let m=0;m<6;m++){let M=m%3;M===0?(a.up.set(0,l[m],0),a.lookAt(h[m],0,0)):M===1?(a.up.set(0,0,l[m]),a.lookAt(0,h[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,h[m]));let _=this._cubeSize;Jo(s,M*_,m>2?_:0,_,_),c.setRenderTarget(s),x&&c.render(p,a),c.render(t,a)}p.geometry.dispose(),p.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qs||t.mapping===$s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=af());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new re(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;Jo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Xl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rf[(s-r-1)%rf.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new re(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[i]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*rs-1),x=r/p,g=isFinite(r)?1+Math.floor(c*x):rs;g>rs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${rs}`);let m=[],M=0;for(let C=0;C<rs;++C){let A=C/x,y=Math.exp(-A*A/2);m.push(y),C===0?M+=y:C<g&&(M+=2*y)}for(let C=0;C<m.length;C++)m[C]=m[C]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=p,f.mipInt.value=_-i;let b=this._sizeLods[s],T=3*b*(s>_-Bs?s-_+Bs:0),S=4*(this._cubeSize-b);Jo(e,T,S,3*b,2*b),l.setRenderTarget(e),l.render(u,Xl)}};function R1(n){let t=[],e=[],i=[],s=n,r=n-Bs+1+nf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Bs?l=nf[o-n+Bs-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],d=6,p=6,x=3,g=2,m=1,M=new Float32Array(x*p*d),_=new Float32Array(g*p*d),b=new Float32Array(m*p*d);for(let S=0;S<d;S++){let C=S%3*2/3-1,A=S>2?0:-1,y=[C,A,0,C+2/3,A,0,C+2/3,A+1,0,C,A,0,C+2/3,A+1,0,C,A+1,0];M.set(y,x*p*S),_.set(f,g*p*S);let v=[S,S,S,S,S,S];b.set(v,m*p*S)}let T=new _e;T.setAttribute("position",new Ve(M,x)),T.setAttribute("uv",new Ve(_,g)),T.setAttribute("faceIndex",new Ve(b,m)),t.push(T),s>Bs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function of(n,t,e){let i=new yi(n,t,e);return i.texture.mapping=Oa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function C1(n,t,e){let i=new Float32Array(rs),s=new N(0,1,0);return new $n({name:"SphericalGaussianBlur",defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function af(){return new $n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function lf(){return new $n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ni,depthTest:!1,depthWrite:!1})}function Dh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function P1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===fc||l===dc,c=l===qs||l===$s;if(h||c){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Qs(n)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new Qs(n)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function I1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Dr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function L1(n,t,e,i){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let x=f.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)t.remove(x[g])}f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)t.update(x[g],n.ARRAY_BUFFER)}}function h(u){let f=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let M=d.array;x=d.version;for(let _=0,b=M.length;_<b;_+=3){let T=M[_+0],S=M[_+1],C=M[_+2];f.push(T,S,S,C,C,T)}}else if(p!==void 0){let M=p.array;x=p.version;for(let _=0,b=M.length/3-1;_<b;_+=3){let T=_+0,S=_+1,C=_+2;f.push(T,S,S,C,C,T)}}else return;let g=new(nd(f)?ma:pa)(f,1);g.version=x;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function c(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:c}}function D1(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function h(f,d,p){p!==0&&(n.drawElementsInstanced(i,d,r,f*o,p),e.update(d,i,p))}function c(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];e.update(g,i,1)}function u(f,d,p,x){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<f.length;m++)h(f[m]/o,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,p);let m=0;for(let M=0;M<p;M++)m+=d[M]*x[M];e.update(m,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function U1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function N1(n,t,e){let i=new WeakMap,s=new ue;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=c!==void 0?c.length:0,f=i.get(a);if(f===void 0||f.count!==u){let y=function(){C.dispose(),i.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;d===!0&&(_=1),p===!0&&(_=2),x===!0&&(_=3);let b=a.attributes.position.count*_,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*T*4*u),C=new da(S,b,T,u);C.type=pi,C.needsUpdate=!0;let A=_*4;for(let v=0;v<u;v++){let w=g[v],P=m[v],U=M[v],L=b*T*4*v;for(let O=0;O<w.count;O++){let F=O*A;d===!0&&(s.fromBufferAttribute(w,O),S[L+F+0]=s.x,S[L+F+1]=s.y,S[L+F+2]=s.z,S[L+F+3]=0),p===!0&&(s.fromBufferAttribute(P,O),S[L+F+4]=s.x,S[L+F+5]=s.y,S[L+F+6]=s.z,S[L+F+7]=0),x===!0&&(s.fromBufferAttribute(U,O),S[L+F+8]=s.x,S[L+F+9]=s.y,S[L+F+10]=s.z,S[L+F+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:C,size:new it(b,T)},i.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<h.length;x++)d+=h[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function k1(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var _a=class extends un{constructor(t,e,i,s,r,o,a,l,h,c=Hs){if(c!==Hs&&c!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Hs&&(i=cs),i===void 0&&c===Zs&&(i=Ys),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:zn,this.minFilter=l!==void 0?l:zn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},od=new un,cf=new _a(1,1),ad=new da,ld=new Wc,cd=new xa,hf=[],uf=[],ff=new Float32Array(16),df=new Float32Array(9),pf=new Float32Array(4);function or(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hf[s];if(r===void 0&&(r=new Float32Array(s),hf[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function za(n,t){let e=uf[t];e===void 0&&(e=new Int32Array(t),uf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function F1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function O1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function B1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function V1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;pf.set(i),n.uniformMatrix2fv(this.addr,!1,pf),Ne(e,i)}}function H1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;df.set(i),n.uniformMatrix3fv(this.addr,!1,df),Ne(e,i)}}function G1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;ff.set(i),n.uniformMatrix4fv(this.addr,!1,ff),Ne(e,i)}}function W1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function X1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function $1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Z1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function J1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function Q1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cf.compareFunction=td,r=cf):r=od,e.setTexture2D(t||r,s)}function K1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ld,s)}function tx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||cd,s)}function ex(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ad,s)}function nx(n){switch(n){case 5126:return F1;case 35664:return O1;case 35665:return B1;case 35666:return z1;case 35674:return V1;case 35675:return H1;case 35676:return G1;case 5124:case 35670:return W1;case 35667:case 35671:return X1;case 35668:case 35672:return q1;case 35669:case 35673:return $1;case 5125:return Y1;case 36294:return Z1;case 36295:return J1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}function ix(n,t){n.uniform1fv(this.addr,t)}function sx(n,t){let e=or(t,this.size,2);n.uniform2fv(this.addr,e)}function rx(n,t){let e=or(t,this.size,3);n.uniform3fv(this.addr,e)}function ox(n,t){let e=or(t,this.size,4);n.uniform4fv(this.addr,e)}function ax(n,t){let e=or(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function lx(n,t){let e=or(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function cx(n,t){let e=or(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function hx(n,t){n.uniform1iv(this.addr,t)}function ux(n,t){n.uniform2iv(this.addr,t)}function fx(n,t){n.uniform3iv(this.addr,t)}function dx(n,t){n.uniform4iv(this.addr,t)}function px(n,t){n.uniform1uiv(this.addr,t)}function mx(n,t){n.uniform2uiv(this.addr,t)}function gx(n,t){n.uniform3uiv(this.addr,t)}function xx(n,t){n.uniform4uiv(this.addr,t)}function _x(n,t,e){let i=this.cache,s=t.length,r=za(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||od,r[o])}function yx(n,t,e){let i=this.cache,s=t.length,r=za(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ld,r[o])}function vx(n,t,e){let i=this.cache,s=t.length,r=za(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||cd,r[o])}function bx(n,t,e){let i=this.cache,s=t.length,r=za(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ad,r[o])}function Mx(n){switch(n){case 5126:return ix;case 35664:return sx;case 35665:return rx;case 35666:return ox;case 35674:return ax;case 35675:return lx;case 35676:return cx;case 5124:case 35670:return hx;case 35667:case 35671:return ux;case 35668:case 35672:return fx;case 35669:case 35673:return dx;case 5125:return px;case 36294:return mx;case 36295:return gx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return yx;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return bx}}var $c=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=nx(e.type)}},Yc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Mx(e.type)}},Zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Jl=/(\w+)(\])?(\[|\.)?/g;function mf(n,t){n.seq.push(t),n.map[t.id]=t}function wx(n,t,e){let i=n.name,s=i.length;for(Jl.lastIndex=0;;){let r=Jl.exec(i),o=Jl.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){mf(e,h===void 0?new $c(a,n,t):new Yc(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Zc(a),mf(e,u)),e=u}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);wx(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function gf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Sx=37297,Tx=0;function Ex(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var xf=new Zt;function Ax(n){ie._getMatrix(xf,ie.workingColorSpace,n);let t=`mat3( ${xf.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(n)){case Ba:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _f(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ex(n.getShaderSource(t),o)}else return s}function Rx(n,t){let e=Ax(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Cx(n,t){let e;switch(t){case zp:e="Linear";break;case Vp:e="Reinhard";break;case Hp:e="Cineon";break;case eo:e="ACESFilmic";break;case Wp:e="AgX";break;case Xp:e="Neutral";break;case Gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new N;function Px(){ie.getLuminanceCoefficients(jo);let n=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ix(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function Lx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Dx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Ur(n){return n!==""}function yf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ux=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jc(n){return n.replace(Ux,kx)}var Nx=new Map;function kx(n,t){let e=jt[t];if(e===void 0){let i=Nx.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Jc(e)}var Fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(Fx,Ox)}function Ox(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mf(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Bx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Th?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===fi&&(t="SHADOWMAP_TYPE_VSM"),t}function zx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qs:case $s:t="ENVMAP_TYPE_CUBE";break;case Oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Vx(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$s&&(t="ENVMAP_MODE_REFRACTION"),t}function Hx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Vf:t="ENVMAP_BLENDING_MULTIPLY";break;case Op:t="ENVMAP_BLENDING_MIX";break;case Bp:t="ENVMAP_BLENDING_ADD";break}return t}function Gx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Wx(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Bx(e),h=zx(e),c=Vx(e),u=Hx(e),f=Gx(e),d=Ix(e),p=Lx(r),x=s.createProgram(),g,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ur).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ur).join(`
`),m.length>0&&(m+=`
`)):(g=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),m=[Mf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?jt.tonemapping_pars_fragment:"",e.toneMapping!==ki?Cx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Rx("linearToOutputTexel",e.outputColorSpace),Px(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=Jc(o),o=yf(o,e),o=vf(o,e),a=Jc(a),a=yf(a,e),a=vf(a,e),o=bf(o),a=bf(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",e.glslVersion===Uu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Uu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=M+g+o,b=M+m+a,T=gf(s,s.VERTEX_SHADER,_),S=gf(s,s.FRAGMENT_SHADER,b);s.attachShader(x,T),s.attachShader(x,S),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(w){if(n.debug.checkShaderErrors){let P=s.getProgramInfoLog(x).trim(),U=s.getShaderInfoLog(T).trim(),L=s.getShaderInfoLog(S).trim(),O=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,T,S);else{let V=_f(s,T,"vertex"),B=_f(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+V+`
`+B)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||L==="")&&(F=!1);F&&(w.diagnostics={runnable:O,programLog:P,vertexShader:{log:U,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(T),s.deleteShader(S),A=new Ws(s,x),y=Dx(s,x)}let A;this.getUniforms=function(){return A===void 0&&C(this),A};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Sx)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var Xx=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Qc(t),e.set(t,i)),i}},Qc=class{constructor(t){this.id=Xx++,this.code=t,this.usedTimes=0}};function qx(n,t,e,i,s,r,o){let a=new Gr,l=new jc,h=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return h.add(y),y===0?"uv":`uv${y}`}function g(y,v,w,P,U){let L=P.fog,O=U.geometry,F=y.isMeshStandardMaterial?P.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),B=V&&V.mapping===Oa?V.image.height:null,j=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));let ot=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ht=ot!==void 0?ot.length:0,yt=0;O.morphAttributes.position!==void 0&&(yt=1),O.morphAttributes.normal!==void 0&&(yt=2),O.morphAttributes.color!==void 0&&(yt=3);let Bt,Y,rt,bt;if(j){let le=Xn[j];Bt=le.vertexShader,Y=le.fragmentShader}else Bt=y.vertexShader,Y=y.fragmentShader,l.update(y),rt=l.getVertexShaderID(y),bt=l.getFragmentShaderID(y);let lt=n.getRenderTarget(),Dt=n.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Ht=U.isBatchedMesh===!0,ne=!!y.map,nt=!!y.matcap,ut=!!V,k=!!y.aoMap,Ut=!!y.lightMap,at=!!y.bumpMap,St=!!y.normalMap,dt=!!y.displacementMap,zt=!!y.emissiveMap,Mt=!!y.metalnessMap,I=!!y.roughnessMap,E=y.anisotropy>0,W=y.clearcoat>0,Q=y.dispersion>0,st=y.iridescence>0,K=y.sheen>0,Ct=y.transmission>0,mt=E&&!!y.anisotropyMap,wt=W&&!!y.clearcoatMap,Kt=W&&!!y.clearcoatNormalMap,ct=W&&!!y.clearcoatRoughnessMap,Tt=st&&!!y.iridescenceMap,Vt=st&&!!y.iridescenceThicknessMap,Wt=K&&!!y.sheenColorMap,Et=K&&!!y.sheenRoughnessMap,ee=!!y.specularMap,Jt=!!y.specularColorMap,ge=!!y.specularIntensityMap,z=Ct&&!!y.transmissionMap,gt=Ct&&!!y.thicknessMap,Z=!!y.gradientMap,tt=!!y.alphaMap,vt=y.alphaTest>0,xt=!!y.alphaHash,$t=!!y.extensions,Re=ki;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Re=n.toneMapping);let Xe={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Bt,fragmentShader:Y,defines:y.defines,customVertexShaderID:rt,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Ht,batchingColor:Ht&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:rr,alphaToCoverage:!!y.alphaToCoverage,map:ne,matcap:nt,envMap:ut,envMapMode:ut&&V.mapping,envMapCubeUVHeight:B,aoMap:k,lightMap:Ut,bumpMap:at,normalMap:St,displacementMap:f&&dt,emissiveMap:zt,normalMapObjectSpace:St&&y.normalMapType===Zp,normalMapTangentSpace:St&&y.normalMapType===Kf,metalnessMap:Mt,roughnessMap:I,anisotropy:E,anisotropyMap:mt,clearcoat:W,clearcoatMap:wt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ct,dispersion:Q,iridescence:st,iridescenceMap:Tt,iridescenceThicknessMap:Vt,sheen:K,sheenColorMap:Wt,sheenRoughnessMap:Et,specularMap:ee,specularColorMap:Jt,specularIntensityMap:ge,transmission:Ct,transmissionMap:z,thicknessMap:gt,gradientMap:Z,opaque:y.transparent===!1&&y.blending===Vs&&y.alphaToCoverage===!1,alphaMap:tt,alphaTest:vt,alphaHash:xt,combine:y.combine,mapUv:ne&&x(y.map.channel),aoMapUv:k&&x(y.aoMap.channel),lightMapUv:Ut&&x(y.lightMap.channel),bumpMapUv:at&&x(y.bumpMap.channel),normalMapUv:St&&x(y.normalMap.channel),displacementMapUv:dt&&x(y.displacementMap.channel),emissiveMapUv:zt&&x(y.emissiveMap.channel),metalnessMapUv:Mt&&x(y.metalnessMap.channel),roughnessMapUv:I&&x(y.roughnessMap.channel),anisotropyMapUv:mt&&x(y.anisotropyMap.channel),clearcoatMapUv:wt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(y.sheenRoughnessMap.channel),specularMapUv:ee&&x(y.specularMap.channel),specularColorMapUv:Jt&&x(y.specularColorMap.channel),specularIntensityMapUv:ge&&x(y.specularIntensityMap.channel),transmissionMapUv:z&&x(y.transmissionMap.channel),thicknessMapUv:gt&&x(y.thicknessMap.channel),alphaMapUv:tt&&x(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(St||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(ne||tt),fog:!!L,useFog:y.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Dt,skinning:U.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:yt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Re,decodeVideoTexture:ne&&y.map.isVideoTexture===!0&&ie.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:zt&&y.emissiveMap.isVideoTexture===!0&&ie.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===di,flipSided:y.side===ze,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$t&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&y.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Xe.vertexUv1s=h.has(1),Xe.vertexUv2s=h.has(2),Xe.vertexUv3s=h.has(3),h.clear(),Xe}function m(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)v.push(w),v.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(M(v,y),_(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function M(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function _(y,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){let v=p[y.type],w;if(v){let P=Xn[v];w=k0.clone(P.uniforms)}else w=y.uniforms;return w}function T(y,v){let w;for(let P=0,U=c.length;P<U;P++){let L=c[P];if(L.cacheKey===v){w=L,++w.usedTimes;break}}return w===void 0&&(w=new Wx(n,v,y,r),c.push(w)),w}function S(y){if(--y.usedTimes===0){let v=c.indexOf(y);c[v]=c[c.length-1],c.pop(),y.destroy()}}function C(y){l.remove(y)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:b,acquireProgram:T,releaseProgram:S,releaseShaderCache:C,programs:c,dispose:A}}function $x(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Yx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,d,p,x,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),t++,m}function a(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,x,g){let m=o(u,f,d,p,x,g);d.transmission>0?i.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||Yx),i.length>1&&i.sort(f||wf),s.length>1&&s.sort(f||wf)}function c(){for(let u=t,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Zx(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Sf,n.set(i,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Jx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Qt};break;case"SpotLight":e={position:new N,direction:new N,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function jx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Qx=0;function Kx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function t_(n){let t=new Jx,e=jx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new N);let s=new N,r=new ce,o=new ce;function a(h){let c=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,M=0,_=0,b=0,T=0,S=0,C=0;h.sort(Kx);for(let y=0,v=h.length;y<v;y++){let w=h[y],P=w.color,U=w.intensity,L=w.distance,O=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)c+=P.r*U,u+=P.g*U,f+=P.b*U;else if(w.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(w.sh.coefficients[F],U);C++}else if(w.isDirectionalLight){let F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let V=w.shadow,B=e.get(w);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.directionalShadow[d]=B,i.directionalShadowMap[d]=O,i.directionalShadowMatrix[d]=w.shadow.matrix,M++}i.directional[d]=F,d++}else if(w.isSpotLight){let F=t.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(P).multiplyScalar(U),F.distance=L,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,i.spot[x]=F;let V=w.shadow;if(w.map&&(i.spotLightMap[T]=w.map,T++,V.updateMatrices(w),w.castShadow&&S++),i.spotLightMatrix[x]=V.matrix,w.castShadow){let B=e.get(w);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,i.spotShadow[x]=B,i.spotShadowMap[x]=O,b++}x++}else if(w.isRectAreaLight){let F=t.get(w);F.color.copy(P).multiplyScalar(U),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=F,g++}else if(w.isPointLight){let F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let V=w.shadow,B=e.get(w);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,i.pointShadow[p]=B,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=w.shadow.matrix,_++}i.point[p]=F,p++}else if(w.isHemisphereLight){let F=t.get(w);F.skyColor.copy(w.color).multiplyScalar(U),F.groundColor.copy(w.groundColor).multiplyScalar(U),i.hemi[m]=F,m++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=f;let A=i.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==x||A.rectAreaLength!==g||A.hemiLength!==m||A.numDirectionalShadows!==M||A.numPointShadows!==_||A.numSpotShadows!==b||A.numSpotMaps!==T||A.numLightProbes!==C)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=p,i.hemi.length=m,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=b,i.spotShadowMap.length=b,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=b+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=C,A.directionalLength=d,A.pointLength=p,A.spotLength=x,A.rectAreaLength=g,A.hemiLength=m,A.numDirectionalShadows=M,A.numPointShadows=_,A.numSpotShadows=b,A.numSpotMaps=T,A.numLightProbes=C,i.version=Qx++)}function l(h,c){let u=0,f=0,d=0,p=0,x=0,g=c.matrixWorldInverse;for(let m=0,M=h.length;m<M;m++){let _=h[m];if(_.isDirectionalLight){let b=i.directional[u];b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(_.isSpotLight){let b=i.spot[d];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let b=i.rectArea[p];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(_.width*.5,0,0),b.halfHeight.set(0,_.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(_.matrixWorld),b.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let b=i.hemi[x];b.direction.setFromMatrixPosition(_.matrixWorld),b.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:i}}function Tf(n){let t=new t_(n),e=[],i=[];function s(c){h.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function e_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Tf(n),t.set(s,[a])):r>=o.length?(a=new Tf(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Kc=class extends Oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=$p,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},th=class extends Oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},n_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s_(n,t,e){let i=new Wr,s=new it,r=new it,o=new ue,a=new Kc({depthPacking:Yp}),l=new th,h={},c=e.maxTextureSize,u={[Fi]:ze,[ze]:Fi,[di]:di},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:n_,fragmentShader:i_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new _e;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zf;let m=this.type;this.render=function(S,C,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let y=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Ni),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let U=m!==fi&&this.type===fi,L=m===fi&&this.type!==fi;for(let O=0,F=S.length;O<F;O++){let V=S[O],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();if(s.multiply(j),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/j.y),s.y=r.y*j.y,B.mapSize.y=r.y)),B.map===null||U===!0||L===!0){let ht=this.type!==fi?{minFilter:zn,magFilter:zn}:{};B.map!==null&&B.map.dispose(),B.map=new yi(s.x,s.y,ht),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();let ot=B.getViewportCount();for(let ht=0;ht<ot;ht++){let yt=B.getViewport(ht);o.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),P.viewport(o),B.updateMatrices(V,ht),i=B.getFrustum(),b(C,A,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===fi&&M(B,A),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(y,v,w)};function M(S,C){let A=t.update(x);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new yi(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(C,null,A,f,x,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(C,null,A,d,x,null)}function _(S,C,A,y){let v=null,w=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)v=w;else if(v=A.isPointLight===!0?l:a,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let P=v.uuid,U=C.uuid,L=h[P];L===void 0&&(L={},h[P]=L);let O=L[U];O===void 0&&(O=v.clone(),L[U]=O,C.addEventListener("dispose",T)),v=O}if(v.visible=C.visible,v.wireframe=C.wireframe,y===fi?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:u[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let P=n.properties.get(v);P.light=A}return v}function b(S,C,A,y,v){if(S.visible===!1)return;if(S.layers.test(C.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===fi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let U=t.update(S),L=S.material;if(Array.isArray(L)){let O=U.groups;for(let F=0,V=O.length;F<V;F++){let B=O[F],j=L[B.materialIndex];if(j&&j.visible){let ot=_(S,j,y,v);S.onBeforeShadow(n,S,C,A,U,ot,B),n.renderBufferDirect(A,null,U,ot,S,B),S.onAfterShadow(n,S,C,A,U,ot,B)}}}else if(L.visible){let O=_(S,L,y,v);S.onBeforeShadow(n,S,C,A,U,O,null),n.renderBufferDirect(A,null,U,O,S,null),S.onAfterShadow(n,S,C,A,U,O,null)}}let P=S.children;for(let U=0,L=P.length;U<L;U++)b(P[U],C,A,y,v)}function T(S){S.target.removeEventListener("dispose",T);for(let A in h){let y=h[A],v=S.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}var r_={[rc]:oc,[ac]:hc,[lc]:uc,[Xs]:cc,[oc]:rc,[hc]:ac,[uc]:lc,[cc]:Xs};function o_(n,t){function e(){let z=!1,gt=new ue,Z=null,tt=new ue(0,0,0,0);return{setMask:function(vt){Z!==vt&&!z&&(n.colorMask(vt,vt,vt,vt),Z=vt)},setLocked:function(vt){z=vt},setClear:function(vt,xt,$t,Re,Xe){Xe===!0&&(vt*=Re,xt*=Re,$t*=Re),gt.set(vt,xt,$t,Re),tt.equals(gt)===!1&&(n.clearColor(vt,xt,$t,Re),tt.copy(gt))},reset:function(){z=!1,Z=null,tt.set(-1,0,0,0)}}}function i(){let z=!1,gt=!1,Z=null,tt=null,vt=null;return{setReversed:function(xt){if(gt!==xt){let $t=t.get("EXT_clip_control");gt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);let Re=vt;vt=null,this.setClear(Re)}gt=xt},getReversed:function(){return gt},setTest:function(xt){xt?lt(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(xt){Z!==xt&&!z&&(n.depthMask(xt),Z=xt)},setFunc:function(xt){if(gt&&(xt=r_[xt]),tt!==xt){switch(xt){case rc:n.depthFunc(n.NEVER);break;case oc:n.depthFunc(n.ALWAYS);break;case ac:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case lc:n.depthFunc(n.EQUAL);break;case cc:n.depthFunc(n.GEQUAL);break;case hc:n.depthFunc(n.GREATER);break;case uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}tt=xt}},setLocked:function(xt){z=xt},setClear:function(xt){vt!==xt&&(gt&&(xt=1-xt),n.clearDepth(xt),vt=xt)},reset:function(){z=!1,Z=null,tt=null,vt=null,gt=!1}}}function s(){let z=!1,gt=null,Z=null,tt=null,vt=null,xt=null,$t=null,Re=null,Xe=null;return{setTest:function(le){z||(le?lt(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(le){gt!==le&&!z&&(n.stencilMask(le),gt=le)},setFunc:function(le,In,ti){(Z!==le||tt!==In||vt!==ti)&&(n.stencilFunc(le,In,ti),Z=le,tt=In,vt=ti)},setOp:function(le,In,ti){(xt!==le||$t!==In||Re!==ti)&&(n.stencilOp(le,In,ti),xt=le,$t=In,Re=ti)},setLocked:function(le){z=le},setClear:function(le){Xe!==le&&(n.clearStencil(le),Xe=le)},reset:function(){z=!1,gt=null,Z=null,tt=null,vt=null,xt=null,$t=null,Re=null,Xe=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,_=null,b=null,T=null,S=null,C=new Qt(0,0,0),A=0,y=!1,v=null,w=null,P=null,U=null,L=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),F=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),F=V>=2);let j=null,ot={},ht=n.getParameter(n.SCISSOR_BOX),yt=n.getParameter(n.VIEWPORT),Bt=new ue().fromArray(ht),Y=new ue().fromArray(yt);function rt(z,gt,Z,tt){let vt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(z,xt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<Z;$t++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,tt,0,n.RGBA,n.UNSIGNED_BYTE,vt):n.texImage2D(gt+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,vt);return xt}let bt={};bt[n.TEXTURE_2D]=rt(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(n.DEPTH_TEST),o.setFunc(Xs),at(!1),St(Tu),lt(n.CULL_FACE),k(Ni);function lt(z){c[z]!==!0&&(n.enable(z),c[z]=!0)}function Dt(z){c[z]!==!1&&(n.disable(z),c[z]=!1)}function Gt(z,gt){return u[z]!==gt?(n.bindFramebuffer(z,gt),u[z]=gt,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=gt),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ht(z,gt){let Z=d,tt=!1;if(z){Z=f.get(gt),Z===void 0&&(Z=[],f.set(gt,Z));let vt=z.textures;if(Z.length!==vt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,$t=vt.length;xt<$t;xt++)Z[xt]=n.COLOR_ATTACHMENT0+xt;Z.length=vt.length,tt=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,tt=!0);tt&&n.drawBuffers(Z)}function ne(z){return p!==z?(n.useProgram(z),p=z,!0):!1}let nt={[is]:n.FUNC_ADD,[bp]:n.FUNC_SUBTRACT,[Mp]:n.FUNC_REVERSE_SUBTRACT};nt[wp]=n.MIN,nt[Sp]=n.MAX;let ut={[Tp]:n.ZERO,[Ep]:n.ONE,[Ap]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[Dp]:n.SRC_ALPHA_SATURATE,[Ip]:n.DST_COLOR,[Cp]:n.DST_ALPHA,[Rp]:n.ONE_MINUS_SRC_COLOR,[sc]:n.ONE_MINUS_SRC_ALPHA,[Lp]:n.ONE_MINUS_DST_COLOR,[Pp]:n.ONE_MINUS_DST_ALPHA,[Up]:n.CONSTANT_COLOR,[Np]:n.ONE_MINUS_CONSTANT_COLOR,[kp]:n.CONSTANT_ALPHA,[Fp]:n.ONE_MINUS_CONSTANT_ALPHA};function k(z,gt,Z,tt,vt,xt,$t,Re,Xe,le){if(z===Ni){x===!0&&(Dt(n.BLEND),x=!1);return}if(x===!1&&(lt(n.BLEND),x=!0),z!==vp){if(z!==g||le!==y){if((m!==is||b!==is)&&(n.blendEquation(n.FUNC_ADD),m=is,b=is),le)switch(z){case Vs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFunc(n.ONE,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Vs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Au:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,_=null,T=null,S=null,C.set(0,0,0),A=0,g=z,y=le}return}vt=vt||gt,xt=xt||Z,$t=$t||tt,(gt!==m||vt!==b)&&(n.blendEquationSeparate(nt[gt],nt[vt]),m=gt,b=vt),(Z!==M||tt!==_||xt!==T||$t!==S)&&(n.blendFuncSeparate(ut[Z],ut[tt],ut[xt],ut[$t]),M=Z,_=tt,T=xt,S=$t),(Re.equals(C)===!1||Xe!==A)&&(n.blendColor(Re.r,Re.g,Re.b,Xe),C.copy(Re),A=Xe),g=z,y=!1}function Ut(z,gt){z.side===di?Dt(n.CULL_FACE):lt(n.CULL_FACE);let Z=z.side===ze;gt&&(Z=!Z),at(Z),z.blending===Vs&&z.transparent===!1?k(Ni):k(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let tt=z.stencilWrite;a.setTest(tt),tt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),zt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function at(z){v!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),v=z)}function St(z){z!==_p?(lt(n.CULL_FACE),z!==w&&(z===Tu?n.cullFace(n.BACK):z===yp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),w=z}function dt(z){z!==P&&(F&&n.lineWidth(z),P=z)}function zt(z,gt,Z){z?(lt(n.POLYGON_OFFSET_FILL),(U!==gt||L!==Z)&&(n.polygonOffset(gt,Z),U=gt,L=Z)):Dt(n.POLYGON_OFFSET_FILL)}function Mt(z){z?lt(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function I(z){z===void 0&&(z=n.TEXTURE0+O-1),j!==z&&(n.activeTexture(z),j=z)}function E(z,gt,Z){Z===void 0&&(j===null?Z=n.TEXTURE0+O-1:Z=j);let tt=ot[Z];tt===void 0&&(tt={type:void 0,texture:void 0},ot[Z]=tt),(tt.type!==z||tt.texture!==gt)&&(j!==Z&&(n.activeTexture(Z),j=Z),n.bindTexture(z,gt||bt[z]),tt.type=z,tt.texture=gt)}function W(){let z=ot[j];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Kt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Wt(z){Bt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Bt.copy(z))}function Et(z){Y.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Y.copy(z))}function ee(z,gt){let Z=h.get(gt);Z===void 0&&(Z=new WeakMap,h.set(gt,Z));let tt=Z.get(z);tt===void 0&&(tt=n.getUniformBlockIndex(gt,z.name),Z.set(z,tt))}function Jt(z,gt){let tt=h.get(gt).get(z);l.get(gt)!==tt&&(n.uniformBlockBinding(gt,tt,z.__bindingPointIndex),l.set(gt,tt))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},j=null,ot={},u={},f=new WeakMap,d=[],p=null,x=!1,g=null,m=null,M=null,_=null,b=null,T=null,S=null,C=new Qt(0,0,0),A=0,y=!1,v=null,w=null,P=null,U=null,L=null,Bt.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Dt,bindFramebuffer:Gt,drawBuffers:Ht,useProgram:ne,setBlending:k,setMaterial:Ut,setFlipSided:at,setCullFace:St,setLineWidth:dt,setPolygonOffset:zt,setScissorTest:Mt,activeTexture:I,bindTexture:E,unbindTexture:W,compressedTexImage2D:Q,compressedTexImage3D:st,texImage2D:Tt,texImage3D:Vt,updateUBOMapping:ee,uniformBlockBinding:Jt,texStorage2D:Kt,texStorage3D:ct,texSubImage2D:K,texSubImage3D:Ct,compressedTexSubImage2D:mt,compressedTexSubImage3D:wt,scissor:Wt,viewport:Et,reset:ge}}function Ef(n,t,e,i){let s=a_(i);switch(e){case qf:return n*t;case Yf:return n*t;case Zf:return n*t*2;case Jf:return n*t/s.components*s.byteLength;case Ch:return n*t/s.components*s.byteLength;case jf:return n*t*2/s.components*s.byteLength;case Ph:return n*t*2/s.components*s.byteLength;case $f:return n*t*3/s.components*s.byteLength;case On:return n*t*4/s.components*s.byteLength;case Ih:return n*t*4/s.components*s.byteLength;case sa:case ra:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oa:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gc:case _c:return Math.max(n,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(n,8)*Math.max(t,8)/2;case yc:case vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Uc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Nc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case la:case kc:case Fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Qf:case Oc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Bc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function a_(n){switch(n){case xi:case Gf:return{byteLength:1,components:1};case Vr:case Wf:case no:return{byteLength:2,components:1};case Ah:case Rh:return{byteLength:2,components:4};case cs:case Eh:case pi:return{byteLength:4,components:1};case Xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function l_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new it,c=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,E){return d?new OffscreenCanvas(I,E):ua("canvas")}function x(I,E,W){let Q=1,st=Mt(I);if((st.width>W||st.height>W)&&(Q=W/Math.max(st.width,st.height)),Q<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(Q*st.width),Ct=Math.floor(Q*st.height);u===void 0&&(u=p(K,Ct));let mt=E?p(K,Ct):u;return mt.width=K,mt.height=Ct,mt.getContext("2d").drawImage(I,0,0,K,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+K+"x"+Ct+")."),mt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),I;return I}function g(I){return I.generateMipmaps}function m(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,E,W,Q,st=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let K=E;if(E===n.RED&&(W===n.FLOAT&&(K=n.R32F),W===n.HALF_FLOAT&&(K=n.R16F),W===n.UNSIGNED_BYTE&&(K=n.R8)),E===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.R8UI),W===n.UNSIGNED_SHORT&&(K=n.R16UI),W===n.UNSIGNED_INT&&(K=n.R32UI),W===n.BYTE&&(K=n.R8I),W===n.SHORT&&(K=n.R16I),W===n.INT&&(K=n.R32I)),E===n.RG&&(W===n.FLOAT&&(K=n.RG32F),W===n.HALF_FLOAT&&(K=n.RG16F),W===n.UNSIGNED_BYTE&&(K=n.RG8)),E===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RG8UI),W===n.UNSIGNED_SHORT&&(K=n.RG16UI),W===n.UNSIGNED_INT&&(K=n.RG32UI),W===n.BYTE&&(K=n.RG8I),W===n.SHORT&&(K=n.RG16I),W===n.INT&&(K=n.RG32I)),E===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGB8UI),W===n.UNSIGNED_SHORT&&(K=n.RGB16UI),W===n.UNSIGNED_INT&&(K=n.RGB32UI),W===n.BYTE&&(K=n.RGB8I),W===n.SHORT&&(K=n.RGB16I),W===n.INT&&(K=n.RGB32I)),E===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),W===n.UNSIGNED_INT&&(K=n.RGBA32UI),W===n.BYTE&&(K=n.RGBA8I),W===n.SHORT&&(K=n.RGBA16I),W===n.INT&&(K=n.RGBA32I)),E===n.RGB&&W===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),E===n.RGBA){let Ct=st?Ba:ie.getTransfer(Q);W===n.FLOAT&&(K=n.RGBA32F),W===n.HALF_FLOAT&&(K=n.RGBA16F),W===n.UNSIGNED_BYTE&&(K=Ct===he?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function b(I,E){let W;return I?E===null||E===cs||E===Ys?W=n.DEPTH24_STENCIL8:E===pi?W=n.DEPTH32F_STENCIL8:E===Vr&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===cs||E===Ys?W=n.DEPTH_COMPONENT24:E===pi?W=n.DEPTH_COMPONENT32F:E===Vr&&(W=n.DEPTH_COMPONENT16),W}function T(I,E){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==zn&&I.minFilter!==qn?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function S(I){let E=I.target;E.removeEventListener("dispose",S),A(E),E.isVideoTexture&&c.delete(E)}function C(I){let E=I.target;E.removeEventListener("dispose",C),v(E)}function A(I){let E=i.get(I);if(E.__webglInit===void 0)return;let W=I.source,Q=f.get(W);if(Q){let st=Q[E.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(I),Object.keys(Q).length===0&&f.delete(W)}i.remove(I)}function y(I){let E=i.get(I);n.deleteTexture(E.__webglTexture);let W=I.source,Q=f.get(W);delete Q[E.__cacheKey],o.memory.textures--}function v(I){let E=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let st=0;st<E.__webglFramebuffer[Q].length;st++)n.deleteFramebuffer(E.__webglFramebuffer[Q][st]);else n.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)n.deleteFramebuffer(E.__webglFramebuffer[Q]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let W=I.textures;for(let Q=0,st=W.length;Q<st;Q++){let K=i.get(W[Q]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(W[Q])}i.remove(I)}let w=0;function P(){w=0}function U(){let I=w;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),w+=1,I}function L(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function O(I,E){let W=i.get(I);if(I.isVideoTexture&&dt(I),I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){let Q=I.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(W,I,E);return}}e.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+E)}function F(I,E){let W=i.get(I);if(I.version>0&&W.__version!==I.version){Y(W,I,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+E)}function V(I,E){let W=i.get(I);if(I.version>0&&W.__version!==I.version){Y(W,I,E);return}e.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+E)}function B(I,E){let W=i.get(I);if(I.version>0&&W.__version!==I.version){rt(W,I,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+E)}let j={[zr]:n.REPEAT,[os]:n.CLAMP_TO_EDGE,[pc]:n.MIRRORED_REPEAT},ot={[zn]:n.NEAREST,[qp]:n.NEAREST_MIPMAP_NEAREST,[Io]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[wl]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},ht={[Jp]:n.NEVER,[n0]:n.ALWAYS,[jp]:n.LESS,[td]:n.LEQUAL,[Qp]:n.EQUAL,[e0]:n.GEQUAL,[Kp]:n.GREATER,[t0]:n.NOTEQUAL};function yt(I,E){if(E.type===pi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qn||E.magFilter===wl||E.magFilter===Io||E.magFilter===as||E.minFilter===qn||E.minFilter===wl||E.minFilter===Io||E.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,j[E.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,j[E.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,j[E.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,ot[E.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,ot[E.minFilter]),E.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ht[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===zn||E.minFilter!==Io&&E.minFilter!==as||E.type===pi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let W=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Bt(I,E){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",S));let Q=E.source,st=f.get(Q);st===void 0&&(st={},f.set(Q,st));let K=L(E);if(K!==I.__cacheKey){st[K]===void 0&&(st[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[K].usedTimes++;let Ct=st[I.__cacheKey];Ct!==void 0&&(st[I.__cacheKey].usedTimes--,Ct.usedTimes===0&&y(E)),I.__cacheKey=K,I.__webglTexture=st[K].texture}return W}function Y(I,E,W){let Q=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=n.TEXTURE_3D);let st=Bt(I,E),K=E.source;e.bindTexture(Q,I.__webglTexture,n.TEXTURE0+W);let Ct=i.get(K);if(K.version!==Ct.__version||st===!0){e.activeTexture(n.TEXTURE0+W);let mt=ie.getPrimaries(ie.workingColorSpace),wt=E.colorSpace===Ui?null:ie.getPrimaries(E.colorSpace),Kt=E.colorSpace===Ui||mt===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ct=x(E.image,!1,s.maxTextureSize);ct=zt(E,ct);let Tt=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type),Wt=_(E.internalFormat,Tt,Vt,E.colorSpace,E.isVideoTexture);yt(Q,E);let Et,ee=E.mipmaps,Jt=E.isVideoTexture!==!0,ge=Ct.__version===void 0||st===!0,z=K.dataReady,gt=T(E,ct);if(E.isDepthTexture)Wt=b(E.format===Zs,E.type),ge&&(Jt?e.texStorage2D(n.TEXTURE_2D,1,Wt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Wt,ct.width,ct.height,0,Tt,Vt,null));else if(E.isDataTexture)if(ee.length>0){Jt&&ge&&e.texStorage2D(n.TEXTURE_2D,gt,Wt,ee[0].width,ee[0].height);for(let Z=0,tt=ee.length;Z<tt;Z++)Et=ee[Z],Jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,Tt,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,Z,Wt,Et.width,Et.height,0,Tt,Vt,Et.data);E.generateMipmaps=!1}else Jt?(ge&&e.texStorage2D(n.TEXTURE_2D,gt,Wt,ct.width,ct.height),z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,Tt,Vt,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Wt,ct.width,ct.height,0,Tt,Vt,ct.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Jt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Wt,ee[0].width,ee[0].height,ct.depth);for(let Z=0,tt=ee.length;Z<tt;Z++)if(Et=ee[Z],E.format!==On)if(Tt!==null)if(Jt){if(z)if(E.layerUpdates.size>0){let vt=Ef(Et.width,Et.height,E.format,E.type);for(let xt of E.layerUpdates){let $t=Et.data.subarray(xt*vt/Et.data.BYTES_PER_ELEMENT,(xt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,xt,Et.width,Et.height,1,Tt,$t)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,ct.depth,Tt,Et.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Wt,Et.width,Et.height,ct.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?z&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Et.width,Et.height,ct.depth,Tt,Vt,Et.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Wt,Et.width,Et.height,ct.depth,0,Tt,Vt,Et.data)}else{Jt&&ge&&e.texStorage2D(n.TEXTURE_2D,gt,Wt,ee[0].width,ee[0].height);for(let Z=0,tt=ee.length;Z<tt;Z++)Et=ee[Z],E.format!==On?Tt!==null?Jt?z&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,Tt,Et.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Wt,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Et.width,Et.height,Tt,Vt,Et.data):e.texImage2D(n.TEXTURE_2D,Z,Wt,Et.width,Et.height,0,Tt,Vt,Et.data)}else if(E.isDataArrayTexture)if(Jt){if(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Wt,ct.width,ct.height,ct.depth),z)if(E.layerUpdates.size>0){let Z=Ef(ct.width,ct.height,E.format,E.type);for(let tt of E.layerUpdates){let vt=ct.data.subarray(tt*Z/ct.data.BYTES_PER_ELEMENT,(tt+1)*Z/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,tt,ct.width,ct.height,1,Tt,Vt,vt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Vt,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Wt,ct.width,ct.height,ct.depth,0,Tt,Vt,ct.data);else if(E.isData3DTexture)Jt?(ge&&e.texStorage3D(n.TEXTURE_3D,gt,Wt,ct.width,ct.height,ct.depth),z&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Tt,Vt,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Wt,ct.width,ct.height,ct.depth,0,Tt,Vt,ct.data);else if(E.isFramebufferTexture){if(ge)if(Jt)e.texStorage2D(n.TEXTURE_2D,gt,Wt,ct.width,ct.height);else{let Z=ct.width,tt=ct.height;for(let vt=0;vt<gt;vt++)e.texImage2D(n.TEXTURE_2D,vt,Wt,Z,tt,0,Tt,Vt,null),Z>>=1,tt>>=1}}else if(ee.length>0){if(Jt&&ge){let Z=Mt(ee[0]);e.texStorage2D(n.TEXTURE_2D,gt,Wt,Z.width,Z.height)}for(let Z=0,tt=ee.length;Z<tt;Z++)Et=ee[Z],Jt?z&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Tt,Vt,Et):e.texImage2D(n.TEXTURE_2D,Z,Wt,Tt,Vt,Et);E.generateMipmaps=!1}else if(Jt){if(ge){let Z=Mt(ct);e.texStorage2D(n.TEXTURE_2D,gt,Wt,Z.width,Z.height)}z&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Tt,Vt,ct)}else e.texImage2D(n.TEXTURE_2D,0,Wt,Tt,Vt,ct);g(E)&&m(Q),Ct.__version=K.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function rt(I,E,W){if(E.image.length!==6)return;let Q=Bt(I,E),st=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+W);let K=i.get(st);if(st.version!==K.__version||Q===!0){e.activeTexture(n.TEXTURE0+W);let Ct=ie.getPrimaries(ie.workingColorSpace),mt=E.colorSpace===Ui?null:ie.getPrimaries(E.colorSpace),wt=E.colorSpace===Ui||Ct===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);let Kt=E.isCompressedTexture||E.image[0].isCompressedTexture,ct=E.image[0]&&E.image[0].isDataTexture,Tt=[];for(let tt=0;tt<6;tt++)!Kt&&!ct?Tt[tt]=x(E.image[tt],!0,s.maxCubemapSize):Tt[tt]=ct?E.image[tt].image:E.image[tt],Tt[tt]=zt(E,Tt[tt]);let Vt=Tt[0],Wt=r.convert(E.format,E.colorSpace),Et=r.convert(E.type),ee=_(E.internalFormat,Wt,Et,E.colorSpace),Jt=E.isVideoTexture!==!0,ge=K.__version===void 0||Q===!0,z=st.dataReady,gt=T(E,Vt);yt(n.TEXTURE_CUBE_MAP,E);let Z;if(Kt){Jt&&ge&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ee,Vt.width,Vt.height);for(let tt=0;tt<6;tt++){Z=Tt[tt].mipmaps;for(let vt=0;vt<Z.length;vt++){let xt=Z[vt];E.format!==On?Wt!==null?Jt?z&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,xt.width,xt.height,Wt,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,ee,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,xt.width,xt.height,Wt,Et,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,ee,xt.width,xt.height,0,Wt,Et,xt.data)}}}else{if(Z=E.mipmaps,Jt&&ge){Z.length>0&&gt++;let tt=Mt(Tt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,ee,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(ct){Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Tt[tt].width,Tt[tt].height,Wt,Et,Tt[tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Tt[tt].width,Tt[tt].height,0,Wt,Et,Tt[tt].data);for(let vt=0;vt<Z.length;vt++){let $t=Z[vt].image[tt].image;Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,$t.width,$t.height,Wt,Et,$t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,ee,$t.width,$t.height,0,Wt,Et,$t.data)}}else{Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Wt,Et,Tt[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ee,Wt,Et,Tt[tt]);for(let vt=0;vt<Z.length;vt++){let xt=Z[vt];Jt?z&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Wt,Et,xt.image[tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,ee,Wt,Et,xt.image[tt])}}}g(E)&&m(n.TEXTURE_CUBE_MAP),K.__version=st.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function bt(I,E,W,Q,st,K){let Ct=r.convert(W.format,W.colorSpace),mt=r.convert(W.type),wt=_(W.internalFormat,Ct,mt,W.colorSpace),Kt=i.get(E),ct=i.get(W);if(ct.__renderTarget=E,!Kt.__hasExternalTextures){let Tt=Math.max(1,E.width>>K),Vt=Math.max(1,E.height>>K);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,K,wt,Tt,Vt,E.depth,0,Ct,mt,null):e.texImage2D(st,K,wt,Tt,Vt,0,Ct,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),St(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,st,ct.__webglTexture,0,at(E)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,st,ct.__webglTexture,K),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(I,E,W){if(n.bindRenderbuffer(n.RENDERBUFFER,I),E.depthBuffer){let Q=E.depthTexture,st=Q&&Q.isDepthTexture?Q.type:null,K=b(E.stencilBuffer,st),Ct=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=at(E);St(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,K,E.width,E.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,K,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,K,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,I)}else{let Q=E.textures;for(let st=0;st<Q.length;st++){let K=Q[st],Ct=r.convert(K.format,K.colorSpace),mt=r.convert(K.type),wt=_(K.internalFormat,Ct,mt,K.colorSpace),Kt=at(E);W&&St(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,wt,E.width,E.height):St(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(I,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),O(E.depthTexture,0);let st=Q.__webglTexture,K=at(E);if(E.depthTexture.format===Hs)St(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,st,0);else if(E.depthTexture.format===Zs)St(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Gt(I){let E=i.get(I),W=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let Q=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let st=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",st)};Q.addEventListener("dispose",st),E.__depthDisposeCallback=st}E.__boundDepthTexture=Q}if(I.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");Dt(E.__webglFramebuffer,I)}else if(W){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=n.createRenderbuffer(),lt(E.__webglDepthbuffer[Q],I,!1);else{let st=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=E.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,K)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),lt(E.__webglDepthbuffer,I,!1);else{let Q=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,st),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,st)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(I,E,W){let Q=i.get(I);E!==void 0&&bt(Q.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Gt(I)}function ne(I){let E=I.texture,W=i.get(I),Q=i.get(E);I.addEventListener("dispose",C);let st=I.textures,K=I.isWebGLCubeRenderTarget===!0,Ct=st.length>1;if(Ct||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=E.version,o.memory.textures++),K){W.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[mt]=[];for(let wt=0;wt<E.mipmaps.length;wt++)W.__webglFramebuffer[mt][wt]=n.createFramebuffer()}else W.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let mt=0;mt<E.mipmaps.length;mt++)W.__webglFramebuffer[mt]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let mt=0,wt=st.length;mt<wt;mt++){let Kt=i.get(st[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&St(I)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let mt=0;mt<st.length;mt++){let wt=st[mt];W.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[mt]);let Kt=r.convert(wt.format,wt.colorSpace),ct=r.convert(wt.type),Tt=_(wt.internalFormat,Kt,ct,wt.colorSpace,I.isXRRenderTarget===!0),Vt=at(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Tt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,W.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(W.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),yt(n.TEXTURE_CUBE_MAP,E);for(let mt=0;mt<6;mt++)if(E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)bt(W.__webglFramebuffer[mt][wt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,wt);else bt(W.__webglFramebuffer[mt],I,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(E)&&m(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let mt=0,wt=st.length;mt<wt;mt++){let Kt=st[mt],ct=i.get(Kt);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),yt(n.TEXTURE_2D,Kt),bt(W.__webglFramebuffer,I,Kt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),g(Kt)&&m(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(mt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,Q.__webglTexture),yt(mt,E),E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)bt(W.__webglFramebuffer[wt],I,E,n.COLOR_ATTACHMENT0,mt,wt);else bt(W.__webglFramebuffer,I,E,n.COLOR_ATTACHMENT0,mt,0);g(E)&&m(mt),e.unbindTexture()}I.depthBuffer&&Gt(I)}function nt(I){let E=I.textures;for(let W=0,Q=E.length;W<Q;W++){let st=E[W];if(g(st)){let K=M(I),Ct=i.get(st).__webglTexture;e.bindTexture(K,Ct),m(K),e.unbindTexture()}}}let ut=[],k=[];function Ut(I){if(I.samples>0){if(St(I)===!1){let E=I.textures,W=I.width,Q=I.height,st=n.COLOR_BUFFER_BIT,K=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(I),mt=E.length>1;if(mt)for(let wt=0;wt<E.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let wt=0;wt<E.length;wt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let Kt=i.get(E[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,st,n.NEAREST),l===!0&&(ut.length=0,k.length=0,ut.push(n.COLOR_ATTACHMENT0+wt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ut.push(K),k.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,k)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let wt=0;wt<E.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[wt]);let Kt=i.get(E[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){let E=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function at(I){return Math.min(s.maxSamples,I.samples)}function St(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function dt(I){let E=o.render.frame;c.get(I)!==E&&(c.set(I,E),I.update())}function zt(I,E){let W=I.colorSpace,Q=I.format,st=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==rr&&W!==Ui&&(ie.getTransfer(W)===he?(Q!==On||st!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Mt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=U,this.resetTextureUnits=P,this.setTexture2D=O,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=Ht,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=St}function c_(n,t){function e(i,s=Ui){let r,o=ie.getTransfer(s);if(i===xi)return n.UNSIGNED_BYTE;if(i===Ah)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gf)return n.BYTE;if(i===Wf)return n.SHORT;if(i===Vr)return n.UNSIGNED_SHORT;if(i===Eh)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===no)return n.HALF_FLOAT;if(i===qf)return n.ALPHA;if(i===$f)return n.RGB;if(i===On)return n.RGBA;if(i===Yf)return n.LUMINANCE;if(i===Zf)return n.LUMINANCE_ALPHA;if(i===Hs)return n.DEPTH_COMPONENT;if(i===Zs)return n.DEPTH_STENCIL;if(i===Jf)return n.RED;if(i===Ch)return n.RED_INTEGER;if(i===jf)return n.RG;if(i===Ph)return n.RG_INTEGER;if(i===Ih)return n.RGBA_INTEGER;if(i===sa||i===ra||i===oa||i===aa)if(o===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mc||i===gc||i===xc||i===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yc||i===vc||i===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===yc||i===vc)return o===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===bc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mc||i===wc||i===Sc||i===Tc||i===Ec||i===Ac||i===Rc||i===Cc||i===Pc||i===Ic||i===Lc||i===Dc||i===Uc||i===Nc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Mc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Sc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Tc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ec)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ac)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Rc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Cc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ic)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nc)return o===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===la||i===kc||i===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===la)return o===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qf||i===Oc||i===Bc||i===zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===la)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var eh=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Bn=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},h_={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,p=.005;h.inputState.pinching&&f>d+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(h_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Bn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},u_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,nh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new un,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:u_,fragmentShader:f_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new Yn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ih=class extends _i{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,p=null,x=new nh,g=e.getContextAttributes(),m=null,M=null,_=[],b=[],T=new it,S=null,C=new Be;C.viewport=new ue;let A=new Be;A.viewport=new ue;let y=[C,A],v=new eh,w=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Fr,_[Y]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Fr,_[Y]=rt),rt.getGripSpace()},this.getHand=function(Y){let rt=_[Y];return rt===void 0&&(rt=new Fr,_[Y]=rt),rt.getHandSpace()};function U(Y){let rt=b.indexOf(Y.inputSource);if(rt===-1)return;let bt=_[rt];bt!==void 0&&(bt.update(Y.inputSource,Y.frame,h||o),bt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function L(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",O);for(let Y=0;Y<_.length;Y++){let rt=b[Y];rt!==null&&(b[Y]=null,_[Y].disconnect(rt))}w=null,P=null,x.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,M=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",L),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let rt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new yi(d.framebufferWidth,d.framebufferHeight,{format:On,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,bt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?Zs:Hs,bt=g.stencil?Ys:cs);let Dt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new yi(f.textureWidth,f.textureHeight,{format:On,type:xi,depthTexture:new _a(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function O(Y){for(let rt=0;rt<Y.removed.length;rt++){let bt=Y.removed[rt],lt=b.indexOf(bt);lt>=0&&(b[lt]=null,_[lt].disconnect(bt))}for(let rt=0;rt<Y.added.length;rt++){let bt=Y.added[rt],lt=b.indexOf(bt);if(lt===-1){for(let Gt=0;Gt<_.length;Gt++)if(Gt>=b.length){b.push(bt),lt=Gt;break}else if(b[Gt]===null){b[Gt]=bt,lt=Gt;break}if(lt===-1)break}let Dt=_[lt];Dt&&Dt.connect(bt)}}let F=new N,V=new N;function B(Y,rt,bt){F.setFromMatrixPosition(rt.matrixWorld),V.setFromMatrixPosition(bt.matrixWorld);let lt=F.distanceTo(V),Dt=rt.projectionMatrix.elements,Gt=bt.projectionMatrix.elements,Ht=Dt[14]/(Dt[10]-1),ne=Dt[14]/(Dt[10]+1),nt=(Dt[9]+1)/Dt[5],ut=(Dt[9]-1)/Dt[5],k=(Dt[8]-1)/Dt[0],Ut=(Gt[8]+1)/Gt[0],at=Ht*k,St=Ht*Ut,dt=lt/(-k+Ut),zt=dt*-k;if(rt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(zt),Y.translateZ(dt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Dt[10]===-1)Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse);else{let Mt=Ht+dt,I=ne+dt,E=at-zt,W=St+(lt-zt),Q=nt*ne/I*Mt,st=ut*ne/I*Mt;Y.projectionMatrix.makePerspective(E,W,Q,st,Mt,I),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function j(Y,rt){rt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(rt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let rt=Y.near,bt=Y.far;x.texture!==null&&(x.depthNear>0&&(rt=x.depthNear),x.depthFar>0&&(bt=x.depthFar)),v.near=A.near=C.near=rt,v.far=A.far=C.far=bt,(w!==v.near||P!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,P=v.far),C.layers.mask=Y.layers.mask|2,A.layers.mask=Y.layers.mask|4,v.layers.mask=C.layers.mask|A.layers.mask;let lt=Y.parent,Dt=v.cameras;j(v,lt);for(let Gt=0;Gt<Dt.length;Gt++)j(Dt[Gt],lt);Dt.length===2?B(v,C,A):v.projectionMatrix.copy(C.projectionMatrix),ot(Y,v,lt)};function ot(Y,rt,bt){bt===null?Y.matrix.copy(rt.matrixWorld):(Y.matrix.copy(bt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(rt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(rt.projectionMatrix),Y.projectionMatrixInverse.copy(rt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Hr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let ht=null;function yt(Y,rt){if(c=rt.getViewerPose(h||o),p=rt,c!==null){let bt=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let lt=!1;bt.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let Gt=0;Gt<bt.length;Gt++){let Ht=bt[Gt],ne=null;if(d!==null)ne=d.getViewport(Ht);else{let ut=u.getViewSubImage(f,Ht);ne=ut.viewport,Gt===0&&(t.setRenderTargetTextures(M,ut.colorTexture,f.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(M))}let nt=y[Gt];nt===void 0&&(nt=new Be,nt.layers.enable(Gt),nt.viewport=new ue,y[Gt]=nt),nt.matrix.fromArray(Ht.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Ht.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ne.x,ne.y,ne.width,ne.height),Gt===0&&(v.matrix.copy(nt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(nt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Gt=u.getDepthInformation(bt[0]);Gt&&Gt.isValid&&Gt.texture&&x.init(t,Gt,s.renderState)}}for(let bt=0;bt<_.length;bt++){let lt=b[bt],Dt=_[bt];lt!==null&&Dt!==void 0&&Dt.update(lt,rt,h||o)}ht&&ht(Y,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),p=null}let Bt=new rd;Bt.setAnimationLoop(yt),this.setAnimationLoop=function(Y){ht=Y},this.dispose=function(){}}},es=new En,d_=new ce;function p_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,sd(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,M,_,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),c(g,m)):m.isMeshStandardMaterial?(r(g,m),f(g,m),m.isMeshPhysicalMaterial&&d(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(o(g,m),m.isLineDashedMaterial&&a(g,m)):m.isPointsMaterial?l(g,m,M,_):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let M=t.get(m),_=M.envMap,b=M.envMapRotation;_&&(g.envMap.value=_,es.copy(b),es.x*=-1,es.y*=-1,es.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),g.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(es)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function o(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function a(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,M,_){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*M,g.scale.value=_*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function f(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,M){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let M=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function m_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let b=_.program;i.uniformBlockBinding(M,b)}function h(M,_){let b=s[M.id];b===void 0&&(p(M),b=c(M),s[M.id]=b,M.addEventListener("dispose",g));let T=_.program;i.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(f(M),r[M.id]=S)}function c(M){let _=u();M.__bindingPointIndex=_;let b=n.createBuffer(),T=M.__size,S=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,b),b}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],b=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,C=b.length;S<C;S++){let A=Array.isArray(b[S])?b[S]:[b[S]];for(let y=0,v=A.length;y<v;y++){let w=A[y];if(d(w,S,y,T)===!0){let P=w.__offset,U=Array.isArray(w.value)?w.value:[w.value],L=0;for(let O=0;O<U.length;O++){let F=U[O],V=x(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,P+L,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,_,b,T){let S=M.value,C=_+"_"+b;if(T[C]===void 0)return typeof S=="number"||typeof S=="boolean"?T[C]=S:T[C]=S.clone(),!0;{let A=T[C];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[C]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function p(M){let _=M.uniforms,b=0,T=16;for(let C=0,A=_.length;C<A;C++){let y=Array.isArray(_[C])?_[C]:[_[C]];for(let v=0,w=y.length;v<w;v++){let P=y[v],U=Array.isArray(P.value)?P.value:[P.value];for(let L=0,O=U.length;L<O;L++){let F=U[L],V=x(F),B=b%T,j=B%V.boundary,ot=B+j;b+=j,ot!==0&&T-ot<V.storage&&(b+=T-ot),P.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=b,b+=V.storage}}}let S=b%T;return S>0&&(b+=T-S),M.__size=b,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){let _=M.target;_.removeEventListener("dispose",g);let b=o.indexOf(_.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:h,dispose:m}}var Ks=class{constructor(t={}){let{canvas:e=y0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,M=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this.toneMapping=ki,this.toneMappingExposure=1;let b=this,T=!1,S=0,C=0,A=null,y=-1,v=null,w=new ue,P=new ue,U=null,L=new Qt(0),O=0,F=e.width,V=e.height,B=1,j=null,ot=null,ht=new ue(0,0,F,V),yt=new ue(0,0,F,V),Bt=!1,Y=new Wr,rt=!1,bt=!1,lt=new ce,Dt=new ce,Gt=new N,Ht=new ue,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function ut(){return A===null?B:1}let k=i;function Ut(R,H){return e.getContext(R,H)}try{let R={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),k===null){let H="webgl2";if(k=Ut(H,R),k===null)throw Ut(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,St,dt,zt,Mt,I,E,W,Q,st,K,Ct,mt,wt,Kt,ct,Tt,Vt,Wt,Et,ee,Jt,ge,z;function gt(){at=new I1(k),at.init(),Jt=new c_(k,at),St=new T1(k,at,t,Jt),dt=new o_(k,at),St.reverseDepthBuffer&&f&&dt.buffers.depth.setReversed(!0),zt=new U1(k),Mt=new $x,I=new l_(k,at,dt,Mt,St,Jt,zt),E=new A1(b),W=new P1(b),Q=new V0(k),ge=new w1(k,Q),st=new L1(k,Q,zt,ge),K=new k1(k,st,Q,zt),Wt=new N1(k,St,I),ct=new E1(Mt),Ct=new qx(b,E,W,at,St,ge,ct),mt=new p_(b,Mt),wt=new Zx,Kt=new e_(at),Vt=new M1(b,E,W,dt,K,d,l),Tt=new s_(b,K,St),z=new m_(k,zt,St,dt),Et=new S1(k,at,zt),ee=new D1(k,at,zt),zt.programs=Ct.programs,b.capabilities=St,b.extensions=at,b.properties=Mt,b.renderLists=wt,b.shadowMap=Tt,b.state=dt,b.info=zt}gt();let Z=new ih(b,k);this.xr=Z,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(R){R!==void 0&&(B=R,this.setSize(F,V,!1))},this.getSize=function(R){return R.set(F,V)},this.setSize=function(R,H,q=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=R,V=H,e.width=Math.floor(R*B),e.height=Math.floor(H*B),q===!0&&(e.style.width=R+"px",e.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(F*B,V*B).floor()},this.setDrawingBufferSize=function(R,H,q){F=R,V=H,B=q,e.width=Math.floor(R*q),e.height=Math.floor(H*q),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(w)},this.getViewport=function(R){return R.copy(ht)},this.setViewport=function(R,H,q,$){R.isVector4?ht.set(R.x,R.y,R.z,R.w):ht.set(R,H,q,$),dt.viewport(w.copy(ht).multiplyScalar(B).round())},this.getScissor=function(R){return R.copy(yt)},this.setScissor=function(R,H,q,$){R.isVector4?yt.set(R.x,R.y,R.z,R.w):yt.set(R,H,q,$),dt.scissor(P.copy(yt).multiplyScalar(B).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(R){dt.setScissorTest(Bt=R)},this.setOpaqueSort=function(R){j=R},this.setTransparentSort=function(R){ot=R},this.getClearColor=function(R){return R.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(R=!0,H=!0,q=!0){let $=0;if(R){let G=!1;if(A!==null){let ft=A.texture.format;G=ft===Ih||ft===Ph||ft===Ch}if(G){let ft=A.texture.type,_t=ft===xi||ft===cs||ft===Vr||ft===Ys||ft===Ah||ft===Rh,Pt=Vt.getClearColor(),It=Vt.getClearAlpha(),Xt=Pt.r,Yt=Pt.g,Lt=Pt.b;_t?(p[0]=Xt,p[1]=Yt,p[2]=Lt,p[3]=It,k.clearBufferuiv(k.COLOR,0,p)):(x[0]=Xt,x[1]=Yt,x[2]=Lt,x[3]=It,k.clearBufferiv(k.COLOR,0,x))}else $|=k.COLOR_BUFFER_BIT}H&&($|=k.DEPTH_BUFFER_BIT),q&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),wt.dispose(),Kt.dispose(),Mt.dispose(),E.dispose(),W.dispose(),K.dispose(),ge.dispose(),z.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",hu),Z.removeEventListener("sessionend",uu),Xi.stop()};function tt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let R=zt.autoReset,H=Tt.enabled,q=Tt.autoUpdate,$=Tt.needsUpdate,G=Tt.type;gt(),zt.autoReset=R,Tt.enabled=H,Tt.autoUpdate=q,Tt.needsUpdate=$,Tt.type=G}function xt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function $t(R){let H=R.target;H.removeEventListener("dispose",$t),Re(H)}function Re(R){Xe(R),Mt.remove(R)}function Xe(R){let H=Mt.get(R).programs;H!==void 0&&(H.forEach(function(q){Ct.releaseProgram(q)}),R.isShaderMaterial&&Ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,q,$,G,ft){H===null&&(H=ne);let _t=G.isMesh&&G.matrixWorld.determinant()<0,Pt=ap(R,H,q,$,G);dt.setMaterial($,_t);let It=q.index,Xt=1;if($.wireframe===!0){if(It=st.getWireframeAttribute(q),It===void 0)return;Xt=2}let Yt=q.drawRange,Lt=q.attributes.position,se=Yt.start*Xt,xe=(Yt.start+Yt.count)*Xt;ft!==null&&(se=Math.max(se,ft.start*Xt),xe=Math.min(xe,(ft.start+ft.count)*Xt)),It!==null?(se=Math.max(se,0),xe=Math.min(xe,It.count)):Lt!=null&&(se=Math.max(se,0),xe=Math.min(xe,Lt.count));let ye=xe-se;if(ye<0||ye===1/0)return;ge.setup(G,$,Pt,q,It);let Qe,oe=Et;if(It!==null&&(Qe=Q.get(It),oe=ee,oe.setIndex(Qe)),G.isMesh)$.wireframe===!0?(dt.setLineWidth($.wireframeLinewidth*ut()),oe.setMode(k.LINES)):oe.setMode(k.TRIANGLES);else if(G.isLine){let Nt=$.linewidth;Nt===void 0&&(Nt=1),dt.setLineWidth(Nt*ut()),G.isLineSegments?oe.setMode(k.LINES):G.isLineLoop?oe.setMode(k.LINE_LOOP):oe.setMode(k.LINE_STRIP)}else G.isPoints?oe.setMode(k.POINTS):G.isSprite&&oe.setMode(k.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)oe.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))oe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Nt=G._multiDrawStarts,ei=G._multiDrawCounts,ae=G._multiDrawCount,Ln=It?Q.get(It).bytesPerElement:1,Ms=Mt.get($).currentProgram.getUniforms();for(let an=0;an<ae;an++)Ms.setValue(k,"_gl_DrawID",an),oe.render(Nt[an]/Ln,ei[an])}else if(G.isInstancedMesh)oe.renderInstances(se,ye,G.count);else if(q.isInstancedBufferGeometry){let Nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ei=Math.min(q.instanceCount,Nt);oe.renderInstances(se,ye,ei)}else oe.render(se,ye)};function le(R,H,q){R.transparent===!0&&R.side===di&&R.forceSinglePass===!1?(R.side=ze,R.needsUpdate=!0,Mo(R,H,q),R.side=Fi,R.needsUpdate=!0,Mo(R,H,q),R.side=di):Mo(R,H,q)}this.compile=function(R,H,q=null){q===null&&(q=R),m=Kt.get(q),m.init(H),_.push(m),q.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==q&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let $=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ft=G.material;if(ft)if(Array.isArray(ft))for(let _t=0;_t<ft.length;_t++){let Pt=ft[_t];le(Pt,q,G),$.add(Pt)}else le(ft,q,G),$.add(ft)}),_.pop(),m=null,$},this.compileAsync=function(R,H,q=null){let $=this.compile(R,H,q);return new Promise(G=>{function ft(){if($.forEach(function(_t){Mt.get(_t).currentProgram.isReady()&&$.delete(_t)}),$.size===0){G(R);return}setTimeout(ft,10)}at.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let In=null;function ti(R){In&&In(R)}function hu(){Xi.stop()}function uu(){Xi.start()}let Xi=new rd;Xi.setAnimationLoop(ti),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(R){In=R,Z.setAnimationLoop(R),R===null?Xi.stop():Xi.start()},Z.addEventListener("sessionstart",hu),Z.addEventListener("sessionend",uu),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(H),H=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,H,A),m=Kt.get(R,_.length),m.init(H),_.push(m),Dt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Y.setFromProjectionMatrix(Dt),bt=this.localClippingEnabled,rt=ct.init(this.clippingPlanes,bt),g=wt.get(R,M.length),g.init(),M.push(g),Z.enabled===!0&&Z.isPresenting===!0){let ft=b.xr.getDepthSensingMesh();ft!==null&&dl(ft,H,-1/0,b.sortObjects)}dl(R,H,0,b.sortObjects),g.finish(),b.sortObjects===!0&&g.sort(j,ot),nt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,nt&&Vt.addToRenderList(g,R),this.info.render.frame++,rt===!0&&ct.beginShadows();let q=m.state.shadowsArray;Tt.render(q,R,H),rt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let ft=H.cameras;if(G.length>0)for(let _t=0,Pt=ft.length;_t<Pt;_t++){let It=ft[_t];du($,G,R,It)}nt&&Vt.render(R);for(let _t=0,Pt=ft.length;_t<Pt;_t++){let It=ft[_t];fu(g,R,It,It.viewport)}}else G.length>0&&du($,G,R,H),nt&&Vt.render(R),fu(g,R,H);A!==null&&(I.updateMultisampleRenderTarget(A),I.updateRenderTargetMipmap(A)),R.isScene===!0&&R.onAfterRender(b,R,H),ge.resetDefaultState(),y=-1,v=null,_.pop(),_.length>0?(m=_[_.length-1],rt===!0&&ct.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function dl(R,H,q,$){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)q=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||Y.intersectsSprite(R)){$&&Ht.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Dt);let _t=K.update(R),Pt=R.material;Pt.visible&&g.push(R,_t,Pt,q,Ht.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||Y.intersectsObject(R))){let _t=K.update(R),Pt=R.material;if($&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ht.copy(R.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ht.copy(_t.boundingSphere.center)),Ht.applyMatrix4(R.matrixWorld).applyMatrix4(Dt)),Array.isArray(Pt)){let It=_t.groups;for(let Xt=0,Yt=It.length;Xt<Yt;Xt++){let Lt=It[Xt],se=Pt[Lt.materialIndex];se&&se.visible&&g.push(R,_t,se,q,Ht.z,Lt)}}else Pt.visible&&g.push(R,_t,Pt,q,Ht.z,null)}}let ft=R.children;for(let _t=0,Pt=ft.length;_t<Pt;_t++)dl(ft[_t],H,q,$)}function fu(R,H,q,$){let G=R.opaque,ft=R.transmissive,_t=R.transparent;m.setupLightsView(q),rt===!0&&ct.setGlobalState(b.clippingPlanes,q),$&&dt.viewport(w.copy($)),G.length>0&&bo(G,H,q),ft.length>0&&bo(ft,H,q),_t.length>0&&bo(_t,H,q),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function du(R,H,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new yi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?no:xi,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));let ft=m.state.transmissionRenderTarget[$.id],_t=$.viewport||w;ft.setSize(_t.z,_t.w);let Pt=b.getRenderTarget();b.setRenderTarget(ft),b.getClearColor(L),O=b.getClearAlpha(),O<1&&b.setClearColor(16777215,.5),b.clear(),nt&&Vt.render(q);let It=b.toneMapping;b.toneMapping=ki;let Xt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),rt===!0&&ct.setGlobalState(b.clippingPlanes,$),bo(R,q,$),I.updateMultisampleRenderTarget(ft),I.updateRenderTargetMipmap(ft),at.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Lt=0,se=H.length;Lt<se;Lt++){let xe=H[Lt],ye=xe.object,Qe=xe.geometry,oe=xe.material,Nt=xe.group;if(oe.side===di&&ye.layers.test($.layers)){let ei=oe.side;oe.side=ze,oe.needsUpdate=!0,pu(ye,q,$,Qe,oe,Nt),oe.side=ei,oe.needsUpdate=!0,Yt=!0}}Yt===!0&&(I.updateMultisampleRenderTarget(ft),I.updateRenderTargetMipmap(ft))}b.setRenderTarget(Pt),b.setClearColor(L,O),Xt!==void 0&&($.viewport=Xt),b.toneMapping=It}function bo(R,H,q){let $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,ft=R.length;G<ft;G++){let _t=R[G],Pt=_t.object,It=_t.geometry,Xt=$===null?_t.material:$,Yt=_t.group;Pt.layers.test(q.layers)&&pu(Pt,H,q,It,Xt,Yt)}}function pu(R,H,q,$,G,ft){R.onBeforeRender(b,H,q,$,G,ft),R.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(b,H,q,$,R,ft),G.transparent===!0&&G.side===di&&G.forceSinglePass===!1?(G.side=ze,G.needsUpdate=!0,b.renderBufferDirect(q,H,$,G,R,ft),G.side=Fi,G.needsUpdate=!0,b.renderBufferDirect(q,H,$,G,R,ft),G.side=di):b.renderBufferDirect(q,H,$,G,R,ft),R.onAfterRender(b,H,q,$,G,ft)}function Mo(R,H,q){H.isScene!==!0&&(H=ne);let $=Mt.get(R),G=m.state.lights,ft=m.state.shadowsArray,_t=G.state.version,Pt=Ct.getParameters(R,G.state,ft,H,q),It=Ct.getProgramCacheKey(Pt),Xt=$.programs;$.environment=R.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(R.isMeshStandardMaterial?W:E).get(R.envMap||$.environment),$.envMapRotation=$.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,Xt===void 0&&(R.addEventListener("dispose",$t),Xt=new Map,$.programs=Xt);let Yt=Xt.get(It);if(Yt!==void 0){if($.currentProgram===Yt&&$.lightsStateVersion===_t)return gu(R,Pt),Yt}else Pt.uniforms=Ct.getUniforms(R),R.onBeforeCompile(Pt,b),Yt=Ct.acquireProgram(Pt,It),Xt.set(It,Yt),$.uniforms=Pt.uniforms;let Lt=$.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),gu(R,Pt),$.needsLights=cp(R),$.lightsStateVersion=_t,$.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=Yt,$.uniformsList=null,Yt}function mu(R){if(R.uniformsList===null){let H=R.currentProgram.getUniforms();R.uniformsList=Ws.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function gu(R,H){let q=Mt.get(R);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function ap(R,H,q,$,G){H.isScene!==!0&&(H=ne),I.resetTextureUnits();let ft=H.fog,_t=$.isMeshStandardMaterial?H.environment:null,Pt=A===null?b.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rr,It=($.isMeshStandardMaterial?W:E).get($.envMap||_t),Xt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Yt=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!q.morphAttributes.position,se=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color,ye=ki;$.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=b.toneMapping);let Qe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,oe=Qe!==void 0?Qe.length:0,Nt=Mt.get($),ei=m.state.lights;if(rt===!0&&(bt===!0||R!==v)){let Mn=R===v&&$.id===y;ct.setState($,R,Mn)}let ae=!1;$.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==ei.state.version||Nt.outputColorSpace!==Pt||G.isBatchedMesh&&Nt.batching===!1||!G.isBatchedMesh&&Nt.batching===!0||G.isBatchedMesh&&Nt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Nt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Nt.instancing===!1||!G.isInstancedMesh&&Nt.instancing===!0||G.isSkinnedMesh&&Nt.skinning===!1||!G.isSkinnedMesh&&Nt.skinning===!0||G.isInstancedMesh&&Nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Nt.instancingMorph===!1&&G.morphTexture!==null||Nt.envMap!==It||$.fog===!0&&Nt.fog!==ft||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ct.numPlanes||Nt.numIntersection!==ct.numIntersection)||Nt.vertexAlphas!==Xt||Nt.vertexTangents!==Yt||Nt.morphTargets!==Lt||Nt.morphNormals!==se||Nt.morphColors!==xe||Nt.toneMapping!==ye||Nt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Nt.__version=$.version);let Ln=Nt.currentProgram;ae===!0&&(Ln=Mo($,H,G));let Ms=!1,an=!1,vr=!1,ve=Ln.getUniforms(),Hn=Nt.uniforms;if(dt.useProgram(Ln.program)&&(Ms=!0,an=!0,vr=!0),$.id!==y&&(y=$.id,an=!0),Ms||v!==R){dt.buffers.depth.getReversed()?(lt.copy(R.projectionMatrix),b0(lt),M0(lt),ve.setValue(k,"projectionMatrix",lt)):ve.setValue(k,"projectionMatrix",R.projectionMatrix),ve.setValue(k,"viewMatrix",R.matrixWorldInverse);let Ti=ve.map.cameraPosition;Ti!==void 0&&Ti.setValue(k,Gt.setFromMatrixPosition(R.matrixWorld)),St.logarithmicDepthBuffer&&ve.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ve.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),v!==R&&(v=R,an=!0,vr=!0)}if(G.isSkinnedMesh){ve.setOptional(k,G,"bindMatrix"),ve.setOptional(k,G,"bindMatrixInverse");let Mn=G.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),ve.setValue(k,"boneTexture",Mn.boneTexture,I))}G.isBatchedMesh&&(ve.setOptional(k,G,"batchingTexture"),ve.setValue(k,"batchingTexture",G._matricesTexture,I),ve.setOptional(k,G,"batchingIdTexture"),ve.setValue(k,"batchingIdTexture",G._indirectTexture,I),ve.setOptional(k,G,"batchingColorTexture"),G._colorsTexture!==null&&ve.setValue(k,"batchingColorTexture",G._colorsTexture,I));let br=q.morphAttributes;if((br.position!==void 0||br.normal!==void 0||br.color!==void 0)&&Wt.update(G,q,Ln),(an||Nt.receiveShadow!==G.receiveShadow)&&(Nt.receiveShadow=G.receiveShadow,ve.setValue(k,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Hn.envMap.value=It,Hn.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Hn.envMapIntensity.value=H.environmentIntensity),an&&(ve.setValue(k,"toneMappingExposure",b.toneMappingExposure),Nt.needsLights&&lp(Hn,vr),ft&&$.fog===!0&&mt.refreshFogUniforms(Hn,ft),mt.refreshMaterialUniforms(Hn,$,B,V,m.state.transmissionRenderTarget[R.id]),Ws.upload(k,mu(Nt),Hn,I)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ws.upload(k,mu(Nt),Hn,I),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ve.setValue(k,"center",G.center),ve.setValue(k,"modelViewMatrix",G.modelViewMatrix),ve.setValue(k,"normalMatrix",G.normalMatrix),ve.setValue(k,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Mn=$.uniformsGroups;for(let Ti=0,Ei=Mn.length;Ti<Ei;Ti++){let xu=Mn[Ti];z.update(xu,Ln),z.bind(xu,Ln)}}return Ln}function lp(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function cp(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(R,H,q){Mt.get(R.texture).__webglTexture=H,Mt.get(R.depthTexture).__webglTexture=q;let $=Mt.get(R);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,H){let q=Mt.get(R);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(R,H=0,q=0){A=R,S=H,C=q;let $=!0,G=null,ft=!1,_t=!1;if(R){let It=Mt.get(R);if(It.__useDefaultFramebuffer!==void 0)dt.bindFramebuffer(k.FRAMEBUFFER,null),$=!1;else if(It.__webglFramebuffer===void 0)I.setupRenderTarget(R);else if(It.__hasExternalTextures)I.rebindTextures(R,Mt.get(R.texture).__webglTexture,Mt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Lt=R.depthTexture;if(It.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(R.width!==Lt.image.width||R.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(R)}}let Xt=R.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(_t=!0);let Yt=Mt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[H])?G=Yt[H][q]:G=Yt[H],ft=!0):R.samples>0&&I.useMultisampledRTT(R)===!1?G=Mt.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?G=Yt[q]:G=Yt,w.copy(R.viewport),P.copy(R.scissor),U=R.scissorTest}else w.copy(ht).multiplyScalar(B).floor(),P.copy(yt).multiplyScalar(B).floor(),U=Bt;if(dt.bindFramebuffer(k.FRAMEBUFFER,G)&&$&&dt.drawBuffers(R,G),dt.viewport(w),dt.scissor(P),dt.setScissorTest(U),ft){let It=Mt.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,It.__webglTexture,q)}else if(_t){let It=Mt.get(R.texture),Xt=H||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,q||0,Xt)}y=-1},this.readRenderTargetPixels=function(R,H,q,$,G,ft,_t){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(Pt=Pt[_t]),Pt){dt.bindFramebuffer(k.FRAMEBUFFER,Pt);try{let It=R.texture,Xt=It.format,Yt=It.type;if(!St.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-$&&q>=0&&q<=R.height-G&&k.readPixels(H,q,$,G,Jt.convert(Xt),Jt.convert(Yt),ft)}finally{let It=A!==null?Mt.get(A).__webglFramebuffer:null;dt.bindFramebuffer(k.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(R,H,q,$,G,ft,_t){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Mt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&_t!==void 0&&(Pt=Pt[_t]),Pt){let It=R.texture,Xt=It.format,Yt=It.type;if(!St.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=R.width-$&&q>=0&&q<=R.height-G){dt.bindFramebuffer(k.FRAMEBUFFER,Pt);let Lt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.bufferData(k.PIXEL_PACK_BUFFER,ft.byteLength,k.STREAM_READ),k.readPixels(H,q,$,G,Jt.convert(Xt),Jt.convert(Yt),0);let se=A!==null?Mt.get(A).__webglFramebuffer:null;dt.bindFramebuffer(k.FRAMEBUFFER,se);let xe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await v0(k,xe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,Lt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ft),k.deleteBuffer(Lt),k.deleteSync(xe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,H=null,q=0){R.isTexture!==!0&&(Dr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,R=arguments[1]);let $=Math.pow(2,-q),G=Math.floor(R.image.width*$),ft=Math.floor(R.image.height*$),_t=H!==null?H.x:0,Pt=H!==null?H.y:0;I.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,q,0,0,_t,Pt,G,ft),dt.unbindTexture()},this.copyTextureToTexture=function(R,H,q=null,$=null,G=0){R.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1],H=arguments[2],G=arguments[3]||0,q=null);let ft,_t,Pt,It,Xt,Yt,Lt,se,xe,ye=R.isCompressedTexture?R.mipmaps[G]:R.image;q!==null?(ft=q.max.x-q.min.x,_t=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,It=q.min.x,Xt=q.min.y,Yt=q.isBox3?q.min.z:0):(ft=ye.width,_t=ye.height,Pt=ye.depth||1,It=0,Xt=0,Yt=0),$!==null?(Lt=$.x,se=$.y,xe=$.z):(Lt=0,se=0,xe=0);let Qe=Jt.convert(H.format),oe=Jt.convert(H.type),Nt;H.isData3DTexture?(I.setTexture3D(H,0),Nt=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(I.setTexture2DArray(H,0),Nt=k.TEXTURE_2D_ARRAY):(I.setTexture2D(H,0),Nt=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);let ei=k.getParameter(k.UNPACK_ROW_LENGTH),ae=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ln=k.getParameter(k.UNPACK_SKIP_PIXELS),Ms=k.getParameter(k.UNPACK_SKIP_ROWS),an=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ye.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ye.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,It),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xt),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Yt);let vr=R.isDataArrayTexture||R.isData3DTexture,ve=H.isDataArrayTexture||H.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Hn=Mt.get(R),br=Mt.get(H),Mn=Mt.get(Hn.__renderTarget),Ti=Mt.get(br.__renderTarget);dt.bindFramebuffer(k.READ_FRAMEBUFFER,Mn.__webglFramebuffer),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Ti.__webglFramebuffer);for(let Ei=0;Ei<Pt;Ei++)vr&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(R).__webglTexture,G,Yt+Ei),R.isDepthTexture?(ve&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.get(H).__webglTexture,G,xe+Ei),k.blitFramebuffer(It,Xt,ft,_t,Lt,se,ft,_t,k.DEPTH_BUFFER_BIT,k.NEAREST)):ve?k.copyTexSubImage3D(Nt,G,Lt,se,xe+Ei,It,Xt,ft,_t):k.copyTexSubImage2D(Nt,G,Lt,se,xe+Ei,It,Xt,ft,_t);dt.bindFramebuffer(k.READ_FRAMEBUFFER,null),dt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ve?R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Nt,G,Lt,se,xe,ft,_t,Pt,Qe,oe,ye.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(Nt,G,Lt,se,xe,ft,_t,Pt,Qe,ye.data):k.texSubImage3D(Nt,G,Lt,se,xe,ft,_t,Pt,Qe,oe,ye):R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,G,Lt,se,ft,_t,Qe,oe,ye.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,G,Lt,se,ye.width,ye.height,Qe,ye.data):k.texSubImage2D(k.TEXTURE_2D,G,Lt,se,ft,_t,Qe,oe,ye);k.pixelStorei(k.UNPACK_ROW_LENGTH,ei),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ae),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ln),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ms),k.pixelStorei(k.UNPACK_SKIP_IMAGES,an),G===0&&H.generateMipmaps&&k.generateMipmap(Nt),dt.unbindTexture()},this.copyTextureToTexture3D=function(R,H,q=null,$=null,G=0){return R.isTexture!==!0&&(Dr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,R=arguments[2],H=arguments[3],G=arguments[4]||0),Dr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,H,q,$,G)},this.initRenderTarget=function(R){Mt.get(R).__webglFramebuffer===void 0&&I.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?I.setTextureCube(R,0):R.isData3DTexture?I.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?I.setTexture2DArray(R,0):I.setTexture2D(R,0),dt.unbindTexture()},this.resetState=function(){S=0,C=0,A=null,dt.reset(),ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}};var ya=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Bi=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var va=class extends Oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ba=new N,Ma=new N,Af=new ce,Ir=new hs,Qo=new Js,jl=new N,Rf=new N,sh=class extends Ze{constructor(t=new _e,e=new va){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ba.fromBufferAttribute(e,s-1),Ma.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ba.distanceTo(Ma);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(s),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Af.copy(s).invert(),Ir.copy(t.ray).applyMatrix4(Af);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=h){let m=c.getX(x),M=c.getX(x+1),_=Ko(this,t,Ir,l,m,M);_&&e.push(_)}if(this.isLineLoop){let x=c.getX(p-1),g=c.getX(d),m=Ko(this,t,Ir,l,x,g);m&&e.push(m)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,g=p-1;x<g;x+=h){let m=Ko(this,t,Ir,l,x,x+1);m&&e.push(m)}if(this.isLineLoop){let x=Ko(this,t,Ir,l,p-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ko(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(ba.fromBufferAttribute(o,s),Ma.fromBufferAttribute(o,r),e.distanceSqToSegment(ba,Ma,jl,Rf)>i)return;jl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(jl);if(!(l<t.near||l>t.far))return{distance:l,point:Rf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Cf=new N,Pf=new N,rh=class extends sh{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cf.fromBufferAttribute(e,s),Pf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cf.distanceTo(Pf);t.setAttribute("lineDistance",new qt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tr=class extends un{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],f=i[s+1]-c,d=(o-c)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new it:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new N,s=[],r=[],o=[],a=new N,l=new ce;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new N)}r[0]=new N,o[0]=new N;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),f<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(De(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(De(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Xr=class extends Rn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new it){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},oh=class extends Xr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Uh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,u){let f=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+u)+(l-a)/u;f*=c,d*=c,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var ta=new N,Ql=new Uh,Kl=new Uh,tc=new Uh,qr=class extends Rn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(ta.subVectors(s[0],s[1]).add(s[0]),h=ta);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=ta),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(c),d);x<1e-4&&(x=1),p<1e-4&&(p=x),g<1e-4&&(g=x),Ql.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,p,x,g),Kl.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,p,x,g),tc.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,p,x,g)}else this.curveType==="catmullrom"&&(Ql.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),Kl.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),tc.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return i.set(Ql.calc(l),Kl.calc(l),tc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function If(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function g_(n,t){let e=1-n;return e*e*t}function x_(n,t){return 2*(1-n)*n*t}function __(n,t){return n*n*t}function Or(n,t,e,i){return g_(n,t)+x_(n,e)+__(n,i)}function y_(n,t){let e=1-n;return e*e*e*t}function v_(n,t){let e=1-n;return 3*e*e*n*t}function b_(n,t){return 3*(1-n)*n*n*t}function M_(n,t){return n*n*n*t}function Br(n,t,e,i,s){return y_(n,t)+v_(n,e)+b_(n,i)+M_(n,s)}var wa=class extends Rn{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ah=class extends Rn{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Sa=class extends Rn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lh=class extends Rn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ta=class extends Rn{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Rn{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Aa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(If(a,l.x,h.x,c.x,u.x),If(a,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Ra=Object.freeze({__proto__:null,ArcCurve:oh,CatmullRomCurve3:qr,CubicBezierCurve:wa,CubicBezierCurve3:ah,EllipseCurve:Xr,LineCurve:Sa,LineCurve3:lh,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Ea,SplineCurve:Aa}),ch=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ra[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ra[s.type]().fromJSON(s))}return this}},Ca=class extends ch{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Sa(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ta(this.currentPoint.clone(),new it(t,e),new it(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new wa(this.currentPoint.clone(),new it(t,e),new it(i,s),new it(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Aa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let h=new Xr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zn=class n extends _e{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=De(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,u=new N,f=new it,d=new N,p=new N,x=new N,g=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,d.x=m*1,d.y=-g,d.z=m*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let M=0;M<=e;M++){let _=i+M*c*s,b=Math.sin(_),T=Math.cos(_);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*b,u.y=t[S].y,u.z=t[S].x*T,o.push(u.x,u.y,u.z),f.x=M/e,f.y=S/(t.length-1),a.push(f.x,f.y);let C=l[3*S+0]*b,A=l[3*S+1],y=l[3*S+0]*T;h.push(C,A,y)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){let b=_+M*t.length,T=b,S=b+t.length,C=b+t.length+1,A=b+1;r.push(T,S,A),r.push(C,A,S)}this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("uv",new qt(a,2)),this.setAttribute("normal",new qt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var $r=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new N,c=new it;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new qt(o,3)),this.setAttribute("normal",new qt(a,3)),this.setAttribute("uv",new qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},er=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],p=0,x=[],g=i/2,m=0;M(),o===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function M(){let b=new N,T=new N,S=0,C=(e-t)/i;for(let A=0;A<=r;A++){let y=[],v=A/r,w=v*(e-t)+t;for(let P=0;P<=s;P++){let U=P/s,L=U*l+a,O=Math.sin(L),F=Math.cos(L);T.x=w*O,T.y=-v*i+g,T.z=w*F,u.push(T.x,T.y,T.z),b.set(O,C,F).normalize(),f.push(b.x,b.y,b.z),d.push(U,1-v),y.push(p++)}x.push(y)}for(let A=0;A<s;A++)for(let y=0;y<r;y++){let v=x[y][A],w=x[y+1][A],P=x[y+1][A+1],U=x[y][A+1];(t>0||y!==0)&&(c.push(v,w,U),S+=3),(e>0||y!==r-1)&&(c.push(w,P,U),S+=3)}h.addGroup(m,S,0),m+=S}function _(b){let T=p,S=new it,C=new N,A=0,y=b===!0?t:e,v=b===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),p++;let w=p;for(let P=0;P<=s;P++){let L=P/s*l+a,O=Math.cos(L),F=Math.sin(L);C.x=y*F,C.y=g*v,C.z=y*O,u.push(C.x,C.y,C.z),f.push(0,v,0),S.x=O*.5+.5,S.y=F*.5*v+.5,d.push(S.x,S.y),p++}for(let P=0;P<s;P++){let U=T+P,L=w+P;b===!0?c.push(L,L+1,U):c.push(L+1,L,U),A+=3}h.addGroup(m,A,b===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yr=class extends Ca{constructor(t){super(t),this.uuid=xs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ca().fromJSON(s))}return this}},w_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=hd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,u,f,d;if(i&&(r=R_(n,t,r,e)),n.length>80*e){a=h=n[0],l=c=n[1];for(let p=e;p<s;p+=e)u=n[p],f=n[p+1],u<a&&(a=u),f<l&&(l=f),u>h&&(h=u),f>c&&(c=f);d=Math.max(h-a,c-l),d=d!==0?32767/d:0}return Zr(r,o,e,a,l,d,0),o}};function hd(n,t,e,i,s){let r,o;if(s===B_(n,t,e,i)>0)for(r=t;r<e;r+=i)o=Lf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=Lf(r,n[r],n[r+1],o);return o&&Va(o,o.next)&&(jr(o),o=o.next),o}function fs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Va(e,e.next)||Te(e.prev,e,e.next)===0)){if(jr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zr(n,t,e,i,s,r,o){if(!n)return;!o&&r&&D_(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?T_(n,i,s,r):S_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),jr(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=E_(fs(n),t,e),Zr(n,t,e,i,s,r,2)):o===2&&A_(n,t,e,i,s,r):Zr(fs(n),t,e,i,s,r,1);break}}}function S_(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,u=a<l?a<h?a:h:l<h?l:h,f=s>r?s>o?s:o:r>o?r:o,d=a>l?a>h?a:h:l>h?l:h,p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=f&&p.y>=u&&p.y<=d&&zs(s,a,r,l,o,h,p.x,p.y)&&Te(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function T_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,u=r.y,f=o.y,d=a<l?a<h?a:h:l<h?l:h,p=c<u?c<f?c:f:u<f?u:f,x=a>l?a>h?a:h:l>h?l:h,g=c>u?c>f?c:f:u>f?u:f,m=hh(d,p,t,e,i),M=hh(x,g,t,e,i),_=n.prevZ,b=n.nextZ;for(;_&&_.z>=m&&b&&b.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&zs(a,c,l,u,h,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&zs(a,c,l,u,h,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=m;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=g&&_!==s&&_!==o&&zs(a,c,l,u,h,f,_.x,_.y)&&Te(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=M;){if(b.x>=d&&b.x<=x&&b.y>=p&&b.y<=g&&b!==s&&b!==o&&zs(a,c,l,u,h,f,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function E_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Va(s,r)&&ud(s,i,i.next,r)&&Jr(s,r)&&Jr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),jr(i),jr(i.next),i=n=r),i=i.next}while(i!==n);return fs(i)}function A_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&k_(o,a)){let l=fd(o,a);o=fs(o,o.next),l=fs(l,l.next),Zr(o,t,e,i,s,r,0),Zr(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function R_(n,t,e,i){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=hd(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(N_(h));for(s.sort(C_),r=0;r<s.length;r++)e=P_(s[r],e);return e}function C_(n,t){return n.x-t.x}function P_(n,t){let e=I_(n,t);if(!e)return t;let i=fd(e,n);return fs(i,i.next),fs(e,e.next)}function I_(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>i&&(i=f,s=e.x<e.next.x?e:e.next,f===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&zs(o<h?r:i,o,l,h,o<h?i:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Jr(e,n)&&(u<c||u===c&&(e.x>s.x||e.x===s.x&&L_(s,e)))&&(s=e,c=u)),e=e.next;while(e!==a);return s}function L_(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function D_(n,t,e,i){let s=n;do s.z===0&&(s.z=hh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,U_(s)}function U_(n){let t,e,i,s,r,o,a,l,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function hh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function N_(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function zs(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function k_(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!F_(n,t)&&(Jr(n,t)&&Jr(t,n)&&O_(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||Va(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Va(n,t){return n.x===t.x&&n.y===t.y}function ud(n,t,e,i){let s=na(Te(n,t,e)),r=na(Te(n,t,i)),o=na(Te(e,i,n)),a=na(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&ea(n,e,t)||r===0&&ea(n,i,t)||o===0&&ea(e,n,i)||a===0&&ea(e,t,i))}function ea(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function na(n){return n>0?1:n<0?-1:0}function F_(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&ud(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Jr(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function O_(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function fd(n,t){let e=new uh(n.i,n.x,n.y),i=new uh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Lf(n,t,e,i){let s=new uh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function jr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function uh(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function B_(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ls=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Df(t),Uf(i,t);let o=t.length;e.forEach(Df);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Uf(i,e[l]);let a=w_.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Df(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Uf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Pa=class n extends _e{constructor(t=new Yr([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new qt(s,3)),this.setAttribute("uv",new qt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:z_,_,b=!1,T,S,C,A;m&&(_=m.getSpacedPoints(c),b=!0,f=!1,T=m.computeFrenetFrames(c,!1),S=new N,C=new N,A=new N),f||(g=0,d=0,p=0,x=0);let y=a.extractPoints(h),v=y.shape,w=y.holes;if(!ls.isClockWise(v)){v=v.reverse();for(let nt=0,ut=w.length;nt<ut;nt++){let k=w[nt];ls.isClockWise(k)&&(w[nt]=k.reverse())}}let U=ls.triangulateShape(v,w),L=v;for(let nt=0,ut=w.length;nt<ut;nt++){let k=w[nt];v=v.concat(k)}function O(nt,ut,k){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ut,k)}let F=v.length,V=U.length;function B(nt,ut,k){let Ut,at,St,dt=nt.x-ut.x,zt=nt.y-ut.y,Mt=k.x-nt.x,I=k.y-nt.y,E=dt*dt+zt*zt,W=dt*I-zt*Mt;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(E),st=Math.sqrt(Mt*Mt+I*I),K=ut.x-zt/Q,Ct=ut.y+dt/Q,mt=k.x-I/st,wt=k.y+Mt/st,Kt=((mt-K)*I-(wt-Ct)*Mt)/(dt*I-zt*Mt);Ut=K+dt*Kt-nt.x,at=Ct+zt*Kt-nt.y;let ct=Ut*Ut+at*at;if(ct<=2)return new it(Ut,at);St=Math.sqrt(ct/2)}else{let Q=!1;dt>Number.EPSILON?Mt>Number.EPSILON&&(Q=!0):dt<-Number.EPSILON?Mt<-Number.EPSILON&&(Q=!0):Math.sign(zt)===Math.sign(I)&&(Q=!0),Q?(Ut=-zt,at=dt,St=Math.sqrt(E)):(Ut=dt,at=zt,St=Math.sqrt(E/2))}return new it(Ut/St,at/St)}let j=[];for(let nt=0,ut=L.length,k=ut-1,Ut=nt+1;nt<ut;nt++,k++,Ut++)k===ut&&(k=0),Ut===ut&&(Ut=0),j[nt]=B(L[nt],L[k],L[Ut]);let ot=[],ht,yt=j.concat();for(let nt=0,ut=w.length;nt<ut;nt++){let k=w[nt];ht=[];for(let Ut=0,at=k.length,St=at-1,dt=Ut+1;Ut<at;Ut++,St++,dt++)St===at&&(St=0),dt===at&&(dt=0),ht[Ut]=B(k[Ut],k[St],k[dt]);ot.push(ht),yt=yt.concat(ht)}for(let nt=0;nt<g;nt++){let ut=nt/g,k=d*Math.cos(ut*Math.PI/2),Ut=p*Math.sin(ut*Math.PI/2)+x;for(let at=0,St=L.length;at<St;at++){let dt=O(L[at],j[at],Ut);lt(dt.x,dt.y,-k)}for(let at=0,St=w.length;at<St;at++){let dt=w[at];ht=ot[at];for(let zt=0,Mt=dt.length;zt<Mt;zt++){let I=O(dt[zt],ht[zt],Ut);lt(I.x,I.y,-k)}}}let Bt=p+x;for(let nt=0;nt<F;nt++){let ut=f?O(v[nt],yt[nt],Bt):v[nt];b?(C.copy(T.normals[0]).multiplyScalar(ut.x),S.copy(T.binormals[0]).multiplyScalar(ut.y),A.copy(_[0]).add(C).add(S),lt(A.x,A.y,A.z)):lt(ut.x,ut.y,0)}for(let nt=1;nt<=c;nt++)for(let ut=0;ut<F;ut++){let k=f?O(v[ut],yt[ut],Bt):v[ut];b?(C.copy(T.normals[nt]).multiplyScalar(k.x),S.copy(T.binormals[nt]).multiplyScalar(k.y),A.copy(_[nt]).add(C).add(S),lt(A.x,A.y,A.z)):lt(k.x,k.y,u/c*nt)}for(let nt=g-1;nt>=0;nt--){let ut=nt/g,k=d*Math.cos(ut*Math.PI/2),Ut=p*Math.sin(ut*Math.PI/2)+x;for(let at=0,St=L.length;at<St;at++){let dt=O(L[at],j[at],Ut);lt(dt.x,dt.y,u+k)}for(let at=0,St=w.length;at<St;at++){let dt=w[at];ht=ot[at];for(let zt=0,Mt=dt.length;zt<Mt;zt++){let I=O(dt[zt],ht[zt],Ut);b?lt(I.x,I.y+_[c-1].y,_[c-1].x+k):lt(I.x,I.y,u+k)}}}Y(),rt();function Y(){let nt=s.length/3;if(f){let ut=0,k=F*ut;for(let Ut=0;Ut<V;Ut++){let at=U[Ut];Dt(at[2]+k,at[1]+k,at[0]+k)}ut=c+g*2,k=F*ut;for(let Ut=0;Ut<V;Ut++){let at=U[Ut];Dt(at[0]+k,at[1]+k,at[2]+k)}}else{for(let ut=0;ut<V;ut++){let k=U[ut];Dt(k[2],k[1],k[0])}for(let ut=0;ut<V;ut++){let k=U[ut];Dt(k[0]+F*c,k[1]+F*c,k[2]+F*c)}}i.addGroup(nt,s.length/3-nt,0)}function rt(){let nt=s.length/3,ut=0;bt(L,ut),ut+=L.length;for(let k=0,Ut=w.length;k<Ut;k++){let at=w[k];bt(at,ut),ut+=at.length}i.addGroup(nt,s.length/3-nt,1)}function bt(nt,ut){let k=nt.length;for(;--k>=0;){let Ut=k,at=k-1;at<0&&(at=nt.length-1);for(let St=0,dt=c+g*2;St<dt;St++){let zt=F*St,Mt=F*(St+1),I=ut+Ut+zt,E=ut+at+zt,W=ut+at+Mt,Q=ut+Ut+Mt;Gt(I,E,W,Q)}}}function lt(nt,ut,k){l.push(nt),l.push(ut),l.push(k)}function Dt(nt,ut,k){Ht(nt),Ht(ut),Ht(k);let Ut=s.length/3,at=M.generateTopUV(i,s,Ut-3,Ut-2,Ut-1);ne(at[0]),ne(at[1]),ne(at[2])}function Gt(nt,ut,k,Ut){Ht(nt),Ht(ut),Ht(Ut),Ht(ut),Ht(k),Ht(Ut);let at=s.length/3,St=M.generateSideWallUV(i,s,at-6,at-3,at-2,at-1);ne(St[0]),ne(St[1]),ne(St[3]),ne(St[1]),ne(St[2]),ne(St[3])}function Ht(nt){s.push(l[nt*3+0]),s.push(l[nt*3+1]),s.push(l[nt*3+2])}function ne(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return V_(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ra[s.type]().fromJSON(s)),new n(i,t.options)}},z_={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],h=t[s*3],c=t[s*3+1];return[new it(r,o),new it(a,l),new it(h,c)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],x=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new it(o,1-l),new it(h,1-u),new it(f,1-p),new it(x,1-m)]:[new it(a,1-l),new it(c,1-u),new it(d,1-p),new it(g,1-m)]}};function V_(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qr=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],u=new N,f=new N,d=[],p=[],x=[],g=[];for(let m=0;m<=i;m++){let M=[],_=m/i,b=0;m===0&&o===0?b=.5/e:m===i&&l===Math.PI&&(b=-.5/e);for(let T=0;T<=e;T++){let S=T/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+_*a),u.y=t*Math.cos(o+_*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+_*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(S+b,1-_),M.push(h++)}c.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let _=c[m][M+1],b=c[m][M],T=c[m+1][M],S=c[m+1][M+1];(m!==0||o>0)&&d.push(_,b,S),(m!==i-1||l<Math.PI)&&d.push(b,T,S)}this.setIndex(d),this.setAttribute("position",new qt(p,3)),this.setAttribute("normal",new qt(x,3)),this.setAttribute("uv",new qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ia=class n extends _e{constructor(t=new Ea(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,h=new it,c=new N,u=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new qt(u,3)),this.setAttribute("normal",new qt(f,3)),this.setAttribute("uv",new qt(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),m()}function g(_){c=t.getPointAt(_/e,c);let b=o.normals[_],T=o.binormals[_];for(let S=0;S<=s;S++){let C=S/s*Math.PI*2,A=Math.sin(C),y=-Math.cos(C);l.x=y*b.x+A*T.x,l.y=y*b.y+A*T.y,l.z=y*b.z+A*T.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,u.push(a.x,a.y,a.z)}}function m(){for(let _=1;_<=e;_++)for(let b=1;b<=s;b++){let T=(s+1)*(_-1)+(b-1),S=(s+1)*_+(b-1),C=(s+1)*_+b,A=(s+1)*(_-1)+b;p.push(T,S,A),p.push(S,C,A)}}function M(){for(let _=0;_<=e;_++)for(let b=0;b<=s;b++)h.x=_/e,h.y=b/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Ra[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Cn=class extends Oi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kf,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ia(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function H_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fh=class extends nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:r=t,a=2*e-i;break;case Iu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:o=t,l=2*i-e;break;case Iu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-f*g+2*f*x-f*p,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*p+1,_=(-1-d)*g+(1.5+d)*x+.5*p,b=d*g-d*x;for(let T=0;T!==a;++T)r[T]=m*o[c+T]+M*o[h+T]+_*o[l+T]+b*o[u+T];return r}},dh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),u=1-c;for(let f=0;f!==a;++f)r[f]=o[h+f]*u+o[l+f]*c;return r}},ph=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new ph(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ca:e=this.InterpolantFactoryMethodDiscrete;break;case Vc:e=this.InterpolantFactoryMethodLinear;break;case Sl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return Vc;case this.InterpolantFactoryMethodSmooth:return Sl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&H_(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[f+p]||x!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Vc;var ds=class extends Vn{constructor(t,e,i){super(t,e,i)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ca;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends Vn{};mh.prototype.ValueTypeName="color";var gh=class extends Vn{};gh.prototype.ValueTypeName="number";var xh=class extends nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)fn.slerpFlat(r,0,o,h-a,o,h,l);return r}},La=class extends Vn{InterpolantFactoryMethodLinear(t){return new xh(this.times,this.values,this.getValueSize(),t)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Vn{constructor(t,e,i){super(t,e,i)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=ca;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends Vn{};_h.prototype.ValueTypeName="vector";var yh=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],p=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null}}},G_=new yh,vh=class{constructor(t){this.manager=t!==void 0?t:G_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kr=class extends Ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},ir=class extends Kr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ec=new ce,Nf=new N,kf=new N,Da=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Nf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Nf),kf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(kf),e.updateMatrixWorld(),ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ec)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ff=new ce,Lr=new N,nc=new N,bh=class extends Da{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new ue(2,1,1,1),new ue(0,1,1,1),new ue(3,1,1,1),new ue(1,1,1,1),new ue(3,0,1,1),new ue(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Lr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Lr),nc.copy(i.position),nc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(nc),i.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Ff.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ff)}},Ua=class extends Kr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new bh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Mh=class extends Da{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},sr=class extends Kr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Mh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Nh="\\[\\]\\.:\\/",W_=new RegExp("["+Nh+"]","g"),kh="[^"+Nh+"]",X_="[^"+Nh.replace("\\.","")+"]",q_=/((?:WC+[\/:])*)/.source.replace("WC",kh),$_=/(WCOD+)?/.source.replace("WCOD",X_),Y_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),J_=new RegExp("^"+q_+$_+Y_+Z_+"$"),j_=["material","materials","bones","map"],wh=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(W_,"")}static parseTrackName(t){let e=J_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);j_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=wh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var av=new Float32Array(1);var Of=new ce,Na=class{constructor(t,e,i=0,s=1/0){this.ray=new hs(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Of.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Of),this}intersectObject(t,e=!0,i=[]){return Sh(t,this,i,e),i.sort(Bf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,i,e);return i.sort(Bf),i}};function Bf(n,t){return n.distance-t.distance}function Sh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],t,e,!0)}}var to=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(De(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var ka=class extends rh{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new _e;r.setIndex(new Ve(i,1)),r.setAttribute("position",new qt(s,3)),super(r,new va({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}};var Fa=class extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var dn={},Ft=Math.PI;var Q_=n=>()=>(n=n*16807%2147483647)/2147483647,Vi=(n,t,e,i)=>{let s=document.createElement("canvas");s.width=n,s.height=t,i(s.getContext("2d"),n,t,Q_(n*31+t+e[0]*1e3|0));let r=new tr(s);return r.colorSpace=Ye,r.wrapS=r.wrapT=zr,r.anisotropy=8,r.rep=e,r},Wa=(n,t,e)=>`hsl(${n} ${t}% ${e}%)`,_s=(n,t,e,i)=>{n.fillStyle=i,n.fillRect(0,0,t,e)},ar=(n,t,e)=>Vi(256,512,[.5,1],(i,s,r,o)=>{_s(i,s,r,Wa(n,t,e));for(let a=0;a<260;a++)i.fillStyle=Wa(n+o()*5-2,t,e+(o()-.5)*16),i.globalAlpha=.35,i.fillRect(o()*s,0,.6+o()*2.4,r);i.globalAlpha=1}),pn=n=>Vi(128,128,[.25,.25],(t,e,i,s)=>{_s(t,e,i,n);for(let r=0;r<e;r+=2)for(let o=0;o<i;o+=2)t.fillStyle=s()<.5?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",t.fillRect(r,o,2,1+(r+o)/2%2)}),io=(n,t,e)=>Vi(1024,1024,[2.4,1.6],(i,s,r,o)=>{let l=r/8;for(let h=0;h<8;h++){let c=-o()*500;for(;c<s;){let u=420+o()*260;i.fillStyle=Wa(n+o()*4,t+o()*6,e+o()*8),i.fillRect(c,h*l,u,l);for(let f=0;f<22;f++)i.fillStyle=`rgba(70,45,20,${o()*.09})`,i.fillRect(c,h*l+o()*l,u,1+o()*2);i.fillStyle="rgba(50,34,18,.5)",i.fillRect(c,h*l,2,l),c+=u}i.fillStyle="rgba(50,34,18,.45)",i.fillRect(0,h*l,s,2)}}),lr=(n,t,e,i)=>Vi(512,512,i,(s,r,o,a)=>{_s(s,r,o,t);let l=r/e;for(let h=0;h<e;h++)for(let c=0;c<e;c++)s.fillStyle=n,s.fillRect(h*l+1,c*l+1,l-2,l-2),s.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*.05})`,s.fillRect(h*l+1,c*l+1,l-2,l-2)}),Ga=(n,t,e)=>Vi(1024,1024,e,(i,s,r,o)=>{_s(i,s,r,n);for(let a=0;a<30;a++){i.strokeStyle=t,i.globalAlpha=.1+o()*.3,i.lineWidth=.8+o()*3;let l=o()*s,h=o()*r,c=o()*6;i.beginPath(),i.moveTo(l,h);for(let u=0;u<14;u++)c+=(o()-.5)*1.1,i.lineTo(l+=Math.cos(c)*50,h+=Math.sin(c)*50);i.stroke()}i.globalAlpha=1}),so=(n,t=.12)=>Vi(512,512,[1.6,1.6],(e,i,s,r)=>{_s(e,i,s,n);for(let o=0;o<12e3;o++)e.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*t})`,e.fillRect(r()*i,r()*s,1+r()*2,1+r()*2)}),Fh=(n,t,e)=>Vi(512,512,[1,.6],(i,s,r,o)=>{_s(i,s,r,"#cfc6ba");let a=8,l=r/a;for(let h=0;h<a;h++)for(let c=-1;c<4;c++)i.fillStyle=Wa(n+o()*6,t+o()*8,e+o()*9),i.fillRect(c*s/4+h%2*s/8+3,h*l+3,s/4-6,l-6)}),dd=n=>Vi(256,64,[1,1],(t,e,i)=>{_s(t,e,i,n);for(let s=0;s<e;s+=32)t.fillStyle="rgba(0,0,0,.14)",t.fillRect(s,0,4,i),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(s+4,0,3,i)}),At=(n,t={})=>new Cn({...n.isTexture?{map:n}:{color:n},roughness:.8,...t});Object.assign(dn,{wall:At("#f4f2ed"),white:At("#f7f6f2",{roughness:.45}),lac:At("#e9e5dc",{roughness:.5}),wood:At(ar(30,36,52),{roughness:.6}),wal:At(ar(22,34,27),{roughness:.55}),oakp:At(ar(31,34,62),{roughness:.55}),oakd:At(ar(27,26,33),{roughness:.55}),grey:At(pn("#a9a59d")),sofa:At(pn("#3f6b66")),clay:At(pn("#a5644a")),blue:At(pn("#4f7d9c")),sage:At(pn("#7f9477")),must:At(pn("#d5a441")),linen:At(pn("#f1ede4")),sand:At(pn("#cdbfa8")),bcl:At(pn("#e6dccb")),greige:At(pn("#b7a892")),taupe:At(pn("#86796a")),graf:At(pn("#55524e")),blk:At("#1b1d1e",{roughness:.4}),brass:At("#c79a4b",{metalness:1,roughness:.28}),chr:At("#dfe4e6",{metalness:1,roughness:.15}),mir:At("#e8eef0",{metalness:1,roughness:.05}),metal:At("#1d1e20",{roughness:.45,metalness:.3}),cer:At("#fdfdfc",{roughness:.12}),scr:At("#101820",{roughness:.12}),glass:new Cn({color:"#cfe4ea",transparent:!0,opacity:.22,roughness:.03,depthWrite:!1,side:2}),stone:At(lr("#e6e4df","#c4c1ba",2,[1.2,1.2]),{roughness:.25}),stone2:At(lr("#d8cdbb","#b9ad99",2,[1.6,1.6]),{roughness:.3}),trav:At(Ga("#e3d8c6","#b29a78",[2,2]),{roughness:.4}),marb:At(Ga("#ece6da","#968062",[2.4,2.4]),{roughness:.25}),marbd:At(Ga("#2a2927","#beaa8c",[1.2,1.2]),{roughness:.25}),leaf:At("#4b7f46",{side:2,roughness:.55}),pot:At("#d9d3c7"),cream:At("#ece2d1",{roughness:.45}),doorx:At("#6e543d",{roughness:.5}),deck:At(io(28,26,42),{roughness:.8})});var bi=n=>At(n,{roughness:.92}),fe=(n,t,e,i)=>{let s;return{t:n,k:t,sw:i,get mat(){return s??=e()}}},mn={oak:fe("Паркет, дуб","wood",()=>At(io(31,32,56),{roughness:.5}),"#c49d6c"),wal:fe("Паркет, орех","wood",()=>At(io(22,32,30),{roughness:.5}),"#6b4a34"),lam:fe("Ламинат серый","lam",()=>At(io(34,8,60),{roughness:.55}),"#a8a298"),tile:fe("Керамогранит светлый","tile",()=>At(lr("#e2ded6","#bdb8ae",2,[1.2,1.2]),{roughness:.28}),"#e2ded6"),dark:fe("Керамогранит тёмный","tile",()=>At(lr("#55534f","#3b3936",2,[1.2,1.2]),{roughness:.3}),"#55534f"),marb:fe("Мрамор","own",()=>At(Ga("#ece8e0","#8f8674",[2.4,2.4]),{roughness:.18}),"#ece8e0"),con:fe("Бетон","own",()=>At(so("#a9a7a2"),{roughness:.85}),"#a9a7a2"),carp:fe("Ковролин","own",()=>At(pn("#a79e92"),{roughness:1}),"#a79e92")},Pn={white:fe("Белая краска","paint",()=>bi("#f5f3ee"),"#f5f3ee"),milk:fe("Молочная","paint",()=>bi("#ede4d3"),"#ede4d3"),beige:fe("Бежевая","paint",()=>bi("#d9c7ab"),"#d9c7ab"),gray:fe("Серая","paint",()=>bi("#bfbeba"),"#bfbeba"),sage:fe("Шалфей","paint",()=>bi("#a9b59f"),"#a9b59f"),sky:fe("Голубая","paint",()=>bi("#a9c0cc"),"#a9c0cc"),rose:fe("Пудровая","paint",()=>bi("#dcbcae"),"#dcbcae"),clay:fe("Терракота","paint",()=>bi("#b9745a"),"#b9745a"),graf:fe("Графит","paint",()=>bi("#4c4d4f"),"#4c4d4f"),tile:fe("Плитка белая","tile",()=>At(lr("#f3f2ee","#cfccc4",4,[1.2,1.2]),{roughness:.2}),"#e9e8e4"),tileb:fe("Плитка голубая","tile",()=>At(lr("#9dbccb","#e6eef0",5,[.75,.75]),{roughness:.2}),"#9dbccb"),wood:fe("Деревянные панели","own",()=>At(ar(29,34,50),{roughness:.6}),"#a57c4f"),brick:fe("Кирпич","own",()=>At(Fh(14,42,42)),"#a45a41")},gn={fac:fe("Штукатурка бежевая","own",()=>At(so("#d8cbb3"),{roughness:.95}),"#d8cbb3"),facw:fe("Штукатурка белая","own",()=>At(so("#efede7",.06),{roughness:.95}),"#efede7"),facg:fe("Штукатурка серая","own",()=>At(so("#a3a29e"),{roughness:.95}),"#a3a29e"),fbr:fe("Кирпич красный","own",()=>At(Fh(12,46,40)),"#a04f38"),fbw:fe("Кирпич светлый","own",()=>At(Fh(36,22,72)),"#d6c5a4"),fwd:fe("Дерево","own",()=>At(io(27,34,44)),"#8d6644"),fmt:fe("Сэндвич-панели","own",()=>At(dd("#c9ced1"),{roughness:.5,metalness:.2}),"#c9ced1")},zi={white:["Белая","#f4f3ef"],brown:["Коричневая","#5d4431"],graf:["Графит","#3a3c3e"],oak:["Дуб","#b48a5a"]},K_={},pd=n=>K_[n]??=At((zi[n]||zi.white)[1],{roughness:.45}),Ee={ceil:At("#fbfaf7",{roughness:.95}),slab:At("#b9b4aa"),step:At(ar(29,32,54),{roughness:.5}),roof:At(dd("#6b4a3c"),{roughness:.6}),ground:At(so("#93a573",.1),{roughness:1}),sel:new An({color:"#ff9a1f",depthTest:!1,transparent:!0})};function gd(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _e,h=0;for(let c=0;c<n.length;++c){let u=n[c],f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+c);c+=n[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=md(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in o){let u=o[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<o[c].length;++x)d.push(o[c][x][f]);let p=md(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(p)}}return l}function md(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Ve(o,e,i),l=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=c.count;f<d;f++)for(let p=0;p<e;p++){let x=c.getComponent(f,p);a.setComponent(f+u,p,x)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var xd={"Шкаф|Шкафы и полки":"1:Шкаф с зеркалом 2:Шкаф 8:Стеллаж с декором 9:Стеллаж с книгами 36:Стенка с нишами 63:Гардероб 111:Шкаф-пенал левый 112:Шкаф-пенал правый 135,138:Гардероб угловой 158,159:Книжный шкаф 165,166:Гардероб 167:Гардероб с зеркалом 184:Книжный шкаф 194:Стеллаж с канистрами","ТВ|ТВ-стенки и рабочие места":"10:ТВ-стенка 16:ТВ-стенка с витринами 37:ТВ-стенка 57:ТВ-стенка с зеркалом 85:ТВ-стенка с рейками 118:Рабочее место с телевизором 130:Рабочий стол с зеркалом 149:ТВ-стенка 192:Тумба под экран","Картина|Картины":"11:Картина 59:Картина 97,98:Картина 155:Картина 163:Картина 185:Панно","Бра|Бра":"12:Бра 17,18:Бра 99,100,101,102:Бра","Диван|Диваны и скамьи":"13:Диван с оттоманкой 56:Банкетка 152:Банкетка 189:Скамья","Стол|Столы и столики":"14:Журнальный столик 19:Консоль 20:Обеденный стол 43:Низкий стол со скатертью 84:Низкий столик 180:Столик 187:Столик","Растение|Растения":"15:Дерево в горшке 110:Цветок в горшке 181:Цветок в горшке","Стул|Стулья, кресла, пуфы":"21,22,23,24,25,26,27,28,29,30,31,32:Стул 58:Пуф 119:Кресло 131:Пуф 132,133:Кресло 160:Кресло для чтения 161:Подставка для ног 186:Кресло 206,207,208,209,210,211,212,213,214,215,216,217:Кресло кинотеатра","Шторы|Шторы":"33,34,35:Шторы 60:Шторы 90,91:Шторы 105,106:Штора 120:Шторы 134:Шторы 157:Шторы 162:Шторы 170:Римская штора 188:Шторы","Радиатор|Радиаторы и сушители":"42:Решётка радиатора 82,83,92,103,104,226,227,228,229,230,231,232,233:Радиатор 68,71,144,148,173:Полотенцесушитель","Валик|Валики":"44,45,46,47,48,49,50,51:Валик","Панель|Изголовья и панели":"52:Изголовье с панелью 75,77,79,81:Мягкая спинка 150:Изголовье с драпировкой","Тумба|Тумбы":"53,54:Круглая тумба 116,117:Прикроватная тумба 127,128,129:Прикроватная тумба 153,154:Прикроватная тумба","Кровать|Кровати":"55:Кровать двуспальная 115:Кровать двуспальная 124,125,126:Кровать односпальная 151:Кровать двуспальная","Зеркало|Зеркала":"64:Зеркало 137:Зеркало 140:Зеркало","Ванна|Ванны и души":"65:Ванна 69:Душ с перегородкой 141,145:Душ 175:Душевая кабина 178:Ванна","Душ|Душевые стойки и смесители":"66:Душевая стойка 176:Душевая стойка 179:Смеситель для ванны 235,237,238,239:Гигиенический душ","Сантехника|Умывальники и унитазы":"67:Умывальник с зеркалом и полкой 70:Умывальник с зеркалом и полкой 234,236:Унитаз 61:Мойка с краном 142,146:Унитаз с инсталляцией 143:Умывальник с зеркалом 147:Умывальник с зеркалом 172:Умывальник с зеркалом 177:Унитаз с инсталляцией","Кухня|Кухня":"87:Кухонный гарнитур 88:Кофейная зона 89:Кухонный остров 62:Фасад посудомойки","Подиум|Подиум":"171:Подиум под ванну","Молитва|Молитвенная комната":"182:Михраб с ковриками 183:Подставка для книги","Звук|Колонки":"190,191:Колонка 193:Сабвуфер","Спорт|Тренажёры":"195:Беговая дорожка 196:Беговая дорожка 197:Велотренажёр 198:Силовая рама 199:Скамья для жима 200:Стойка с гантелями 201:Блочный тренажёр 202:Коврик 203:Большой мяч 204:Мячи 219:Шведская стенка","Разное|Разное":"205:Вешалка 218:Электрощит","Перегородка|Перегородки":"300:Перегородка 301:Перегородка с дверью 302:Перегородка с окном","Дверь|Двери":"303:Дверь 304:Дверь двустворчатая","Окно|Окна":"305:Окно широкое 306:Окно","Лестница|Лестницы":"307:Лестница, один марш","Дерево|Деревья":"220,221,222,223,224:Дерево 276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299:Дерево 320:Дерево большое 321:Дерево высокое 322:Дерево раскидистое 323:Кипарис 324:Дерево низкое","Куст|Кусты":"325:Куст 326:Куст низкий 327:Куст лаванды 328:Куст розовый","Двор|Мебель двора":"330:Диван садовый 331:Кресло садовое 332:Столик садовый 333:Столик круглый 334:Стул садовый 335:Стол уличный 336:Диван уличный 337:Топчан со столиком 338:Шезлонг 339:Зонт от солнца 343:Стол с лавками","Мангал|Мангал и уличная кухня":"340:Очаг с мангалом 341:Столешница у мангала 342:Дровник 345:Мангал с вытяжкой 346:Тандыр 347:Казан на печи 348:Кухня с мойкой 349:Чаша с огнём","Фонарь|Фонари":"354:Фонарь у дорожки 344:Гирлянда на столбах","Навес|Перголы и навесы":"225:Навес для машины 350:Пергола с полотном 351:Пергола большая 352:Навес для машины","Уличное|Разное во дворе":"355:Ящик с цветами 356:Растение в кадке 357:Душ уличный 358:Секция забора 353:Машина","Человек|Фигура человека":"360:Человек, 175 см 361:Ребёнок, 120 см"},_d=[];for(let n in xd)for(let t of xd[n].matchAll(/([\d,]+):(.+?)(?=\s\d[\d,]*:|$)/g))for(let e of t[1].split(","))_d[+e]=[t[2],n.split("|")[0],n.split("|")[1]];var yd=(n,...t)=>{_d[n]=t};var ty=400;var Hi=[];var ey=new N;function ny(n,t,e,i){let s=n/2,r=t/2,o=e/2;i=Math.min(i,s*.95,r*.95,o*.95);let a=[],l=[],h=(f,d,p,x)=>{let g=[f*(x==0?s:s-i),d*(x==1?r:r-i),p*(x==2?o:o-i)],m=[0,0,0];return m[x]=[f,d,p][x],[g,m]},c=(f,d,p)=>{let x=d[0].map((_,b)=>_-f[0][b]),g=p[0].map((_,b)=>_-f[0][b]),m=[x[1]*g[2]-x[2]*g[1],x[2]*g[0]-x[0]*g[2],x[0]*g[1]-x[1]*g[0]],M=m[0]*f[0][0]+m[1]*f[0][1]+m[2]*f[0][2]>0;for(let _ of M?[f,d,p]:[f,p,d])a.push(..._[0]),l.push(..._[1])},u=(f,d,p,x)=>{c(f,d,p),c(f,p,x)};for(let f of[1,-1]){u(h(f,-1,-1,0),h(f,1,-1,0),h(f,1,1,0),h(f,-1,1,0)),u(h(-1,f,-1,1),h(1,f,-1,1),h(1,f,1,1),h(-1,f,1,1)),u(h(-1,-1,f,2),h(1,-1,f,2),h(1,1,f,2),h(-1,1,f,2));for(let d of[1,-1]){u(h(f,d,-1,0),h(f,d,1,0),h(f,d,1,1),h(f,d,-1,1)),u(h(f,-1,d,0),h(f,1,d,0),h(f,1,d,2),h(f,-1,d,2)),u(h(-1,f,d,1),h(1,f,d,1),h(1,f,d,2),h(-1,f,d,2));for(let p of[1,-1])c(h(f,d,p,0),h(f,d,p,1),h(f,d,p,2))}}return bd(a,l)}var bd=(n,t)=>{let e=new _e;return e.setAttribute("position",new qt(n,3)),e.setAttribute("normal",new qt(t,3)),e};function iy(n,t,e,i,s){let r=[n/2,t/2,e/2];i=Math.min(i,...r.map(u=>u*.98));let o=r.indexOf(Math.min(...r)),a=r.map((u,f)=>f==o?[-u,-u+i*.35,u-i*.35,u]:[-u,-u+i*.35,-u+i,0,u-i,u-i*.35,u]),l=[],h=[],c=u=>{let f=u.map((T,S)=>Math.max(-r[S]+i,Math.min(r[S]-i,T))),d=u.map((T,S)=>T-f[S]),p=Math.hypot(...d)||1,x=d.map(T=>T/p),g=f.map((T,S)=>T+x[S]*i),m=u.map((T,S)=>T/r[S]),M=[0,0,0];for(let T=0;T<3;T++){let S=(T+1)%3,C=(T+2)%3,A=(1-m[S]*m[S])*(1-m[C]*m[C])*s[T];g[T]+=x[T]*A,M[S]+=Math.abs(x[T])*2*m[S]/r[S]*(1-m[C]*m[C])*s[T],M[C]+=Math.abs(x[T])*2*m[C]/r[C]*(1-m[S]*m[S])*s[T]}let _=x.map((T,S)=>T+M[S]),b=Math.hypot(..._)||1;return[g,_.map(T=>T/b)]};for(let u=0;u<3;u++){let f=(u+1)%3,d=(u+2)%3;for(let p of[1,-1])for(let x=0;x+1<a[f].length;x++)for(let g=0;g+1<a[d].length;g++){let m=(S,C)=>{let A=[0,0,0];return A[u]=p*r[u],A[f]=a[f][S],A[d]=a[d][C],c(A)},M=m(x,g),_=m(x+1,g),b=m(x+1,g+1),T=m(x,g+1);for(let S of p>0?[M,_,b,M,b,T]:[M,b,_,M,T,b])l.push(...S[0]),h.push(...S[1])}}return bd(l,h)}var Bh=class{constructor(t){this.put=t,this.M=new ce,this.sol=[],this.n=0,this.bb=new nn}add(t,e,i=0,s=0,r=0,o){e.index&&(e=e.toNonIndexed());let a=t=="lamp"?sy:dn[t],l=e.attributes.position,h=e.attributes.normal,c=l.count,u=a.map?.rep||[1,1];if(!(a.map&&!a.map.rep)||!e.attributes.uv){e.computeBoundingBox();let d=e.boundingBox,p=[d.max.x-d.min.x,d.max.y-d.min.y,d.max.z-d.min.z],x=p.indexOf(Math.max(...p)),g=new Float32Array(c*2),m=this.n*.377%1,M=this.n*.619%1;for(let _=0;_<c;_++){let b=[l.getX(_),l.getY(_),l.getZ(_)],T=[Math.abs(h.getX(_)),Math.abs(h.getY(_)),Math.abs(h.getZ(_))],S=T.indexOf(Math.max(...T)),C=(S+1)%3,A=(S+2)%3;C==x&&([C,A]=[A,C]),g[_*2]=b[C]/u[0]+m,g[_*2+1]=b[A]/u[1]+M}e.setAttribute("uv",new Ve(g,2))}return this.n++,e.translate(i,s,r).applyMatrix4(this.M),e.computeBoundingBox(),this.bb.union(e.boundingBox),this.put(a,t,o||(t=="lamp"?"lamp":t=="mir"?"mir":a.transparent?"glass":"kit"),e),this}b(t,e,i,s,r,o,a,l=.006){return this.add(t,ny(e,i,s,l),r,o+i/2,a)}s(t,e,i,s,r,o,a,l=.06,h=.02){let c=Math.min(e,i,s);return this.add(t,iy(e,i,s,l,[e,i,s].map(u=>u==c?h:h*.35)),r,o+i/2,a)}c(t,e,i,s,r,o,a,l=14,h){return this.add(t,new er(e,i,s,l,1,!!h),r,o+s/2,a)}o(t,e,i,s,r,o=1,a=14){return this.add(t,new Qr(e,a,Math.round(a*.7)).scale(1,o,1),i,s,r)}l(t,e,i,s,r,o=20){return this.add(t,new Zn(e.map(a=>new it(...a)),o),i,s,r)}t(t,e,i,s=3,r=7,o=!1){return this.add(t,new Ia(new qr(e.map(a=>new N(...a)),o,"catmullrom",.5),(e.length-1+o)*s,i,r,o))}r(t,e,i,s,r=s,o=8){let a=ey.set(...e).clone(),l=new N(...i),h=a.distanceTo(l),c=new er(r,s,h,o);return c.applyQuaternion(new fn().setFromUnitVectors(new N(0,1,0),l.clone().sub(a).normalize())),this.add(t,c,(a.x+l.x)/2,(a.y+l.y)/2,(a.z+l.z)/2)}at(t,e,i,s,r=0,o=0,a=0){let l=this.M;return this.M=l.clone().multiply(new ce().makeRotationFromEuler(new En(o,r,a,"YXZ")).setPosition(t,e,i)),s(this),this.M=l,this}arc(t,e,i,s,r,o,a,l,h=16,c=0){let u=[],f=[];for(let m=0;m<=h;m++){let M=m/h,_=r+(o-r)*M,b=l(M),T=Math.cos(_),S=Math.sin(_);for(let[C,A]of[[-1,a],[-1,b-s*.5],[-.7,b-s*.14],[0,b],[.7,b-s*.14],[1,b-s*.5],[1,a],[0,a-.004]])u.push(T*(e+C*s/2),A,S*(i+C*s/2)+c);if(m<h)for(let C=0;C<8;C++){let A=m*8+C,y=m*8+(C+1)%8;f.push(A,A+8,y,y,A+8,y+8)}}for(let m of[0,h]){let M=u.length/3;for(let _=0;_<8;_++)u.push(...u.slice((m*8+_)*3,(m*8+_)*3+3));for(let _=1;_<7;_++)m?f.push(M,M+_+1,M+_):f.push(M,M+_,M+_+1)}let p=new _e;p.setAttribute("position",new qt(u,3)),p.setIndex(f),p.computeVertexNormals();let x=p.attributes.normal,g=0;for(let m=1;m<=h;m++){let M=m*8+3;g+=x.getY(M)}if(g<0){for(let m=0;m<f.length;m+=3)[f[m+1],f[m+2]]=[f[m+2],f[m+1]];p.setIndex(f),p.computeVertexNormals()}return this.add(t,p)}q4(t,e,i){for(let s of[-1,1])for(let r of[-1,1])i(s*t,r*e,s,r);return this}box(t,e,i,s,r,o,a){return this.sol.push({x:i,z:s,c:1,s:0,w:t/2,d:e/2,y0:r,y1:o,...a}),this}},sy=new An({color:"#ffe3b8"}),Xa=ty,ry={Диван:"Диваны и скамьи",Кресло:"Кресла и пуфы",Кровать:"Кровати",Стол:"Столы и столики",Стул:"Стулья, кресла, пуфы",Шкаф:"Шкафы и полки",Тумба:"Тумбы",Кухня:"Кухня",Техника:"Техника",Сантехника:"Умывальники и унитазы",Ванна:"Ванны и души",Люстра:"Люстры и подвесы",Торшер:"Торшеры и лампы",Бра:"Бра",Декор:"Декор",Мелочи:"Мелочи на стол и полку",Лампа:"Настольные лампы",Прибор:"Приборы на столешницу",ТВ:"ТВ-стенки и рабочие места",Картина:"Картины",Зеркало:"Зеркала",Ковёр:"Ковры",Растение:"Растения",Хозяйство:"Хозяйство",Человек:"Фигура человека",Двор:"Мебель двора",Мангал:"Мангал и уличная кухня",Игры:"Игры и спорт во дворе",Фонарь:"Фонари",Навес:"Перголы и навесы",Уличное:"Разное во дворе"},J=(n,t,e,i,s,r={})=>{let[o,a]=n.split("|");Hi[Xa]={t:o,g:t,k:e,z:a?.split("×").map(Number),v:i.length?[["Как на картинке",{}],...i]:[],f:s,...r},yd(Xa,o,t,ry[t]),Xa++},_n=n=>{Xa=n};function Md(n,t){let e=new Bh(t);if(Hi[n].f(e),Hi[n].hu&&!e.sol.length){let i=e.bb.min,s=e.bb.max;e.box(s.x-i.x,s.z-i.z,(i.x+s.x)/2,(i.z+s.z)/2,i.y,s.y)}return e.sol}_n(400);var wd=(n,t,e,i=.1,s=.2)=>{n.t("blk",[[t,.006,e],[t+i*.5,.005,e-s*.3],[t-i*.4,.005,e-s*.55],[t+i*.15,.005,e-s*.85],[t+i*.15,.012,e-s]],.0032,5,5),n.b("blk",.018,.02,.03,t+i*.15,.002,e-s,.004)},et=(n,...t)=>t.map(([e,i,s])=>[e,{[n]:i,...s}]);function qa(n,t,{w:e,d:i=.92,sh:s=.44,h:r=.84,a:o=.2,ah:a=.62,n:l=3,leg:h="blk",lh:c=.1,bd:u=.2,r:f=.05,back:d=l,cush:p=.2}){let x=e-o*2,g=-i/2;if(n.b(t,e-.02,s-.16-c,i-.02,0,c,0,.02),o)for(let m of[-1,1])n.s(t,o,a-c+.01,i,m*(e-o)/2,c-.005,0,f,.008);n.s(t,e-(o?.02:0),r-.12-c,u,0,c,g+u/2,f,.006);for(let m=0;m<l;m++)n.s(t,x/l-.006,.17,i-u+.01,-x/2+x/l*(m+.5),s-.165,u/2+.01,.05,.022);for(let m=0;m<d;m++)n.at(-x/2+x/d*(m+.5),s+.005,g+u+p*.42,()=>n.s(t,x/d-.02,r-s-.01,p,0,0,0,.075,.035),0,-.16);c>.03&&n.q4(e/2-.09,i/2-.09,(m,M)=>n.c(h,.022,.016,c+.01,m,0,M,10)),n.box(e,i,0,0,0,.6),n.box(e,u+.06,0,g+u/2+.03,.6,r)}J("Диван трёхместный|220×92×84","Диван","софа гостиная мягкая мебель",et("greige",["Серый","graf"],["Зелёный","sage"]),n=>qa(n,"greige",{w:2.2}));J("Диван двухместный|165×90×84","Диван","софа маленький гостиная",et("blue",["Бежевый","bcl"],["Горчичный","must"]),n=>qa(n,"blue",{w:1.65,d:.9,n:2,leg:"wood",lh:.14,sh:.45,a:.16}));J("Диван угловой|270×170×85","Диван","софа г-образный большой гостиная",et("bcl",["Серый","grey"],["Графит","graf"]),n=>{n.at(0,0,-.375,()=>{n.b("bcl",2.7-.02,.2,.95-.02,0,.08,0,.02),n.s("bcl",2.7-.02,.66,.2,0,.08,-.95/2+.1,.05,.006),n.s("bcl",.2,.55,.95,-2.7/2+.1,.075,0,.05,.008);for(let o=0;o<2;o++)n.s("bcl",.79,.17,.95-.19,-2.7/2+.2+.795*(o+.5),.28,.1,.05,.022),n.at(-2.7/2+.2+.795*(o+.5),.45,-.95/2+.29,()=>n.s("bcl",.77,.4,.2,0,0,0,.075,.035),0,-.16)}),n.b("bcl",.9,.2,1.7-.02,2.7/2-.46,.08,0,.02),n.s("bcl",.2,.66,1.7,2.7/2-.1,.08,0,.05,.006),n.s("bcl",.7,.17,1.7-.19,2.7/2-.555,.28,.095,.05,.022),n.at(2.7/2-.55,.45,-1.7/2+.29,()=>n.s("bcl",.66,.4,.2,0,0,0,.075,.035),0,-.16),n.at(2.7/2-.29,.45,.32,()=>n.s("bcl",.75,.4,.2,0,0,0,.075,.035),-Ft/2,-.16);for(let[o,a]of[[-1.26,-.76],[-1.26,.01],[.5,.01],[1.26,-.76],[1.26,.76],[.5,.76]])n.c("blk",.022,.018,.09,o,0,a,10);n.box(2.7,.95,0,-.375,0,.6).box(.92,1.7,2.7/2-.46,0,0,.6).box(2.7,.26,0,-1.7/2+.13,.6,.84)});J("Диван-кровать|200×98×88","Диван","раскладной софа спальное место гости",et("taupe",["Синий","blue"],["Песочный","sand"]),n=>{qa(n,"taupe",{w:2,d:.98,n:2,back:3,a:.14,ah:.58,h:.88,sh:.46,lh:.06,leg:"blk"}),n.b("blk",1.66,.012,.012,0,.24,.488,.004),n.t("taupe",[[-.1,.21,.49],[-.09,.17,.515],[.09,.17,.515],[.1,.21,.49]],.01,3,6)});J("Диван модульный с оттоманкой|300×160×78","Диван","софа низкий большой лаунж шезлонг",et("linen",["Серо-бежевый","greige"],["Терракотовый","clay"]),n=>{let t="linen";for(let s=0;s<3;s++){let r=s==2?1.6:1.02,o=-1+s;n.b("blk",.9,.04,r-.14,o,0,-1.6/2+r/2,.004),n.s(t,.995,.22,r,o,.035,-1.6/2+r/2,.05,.01),n.s(t,.985,.17,r-.24,o,.25,-1.6/2+r/2+.115,.07,.025),n.s(t,.99,.42,.25,o,.25,-1.6/2+.125,.09,.02),n.at(o+.02,.43,-1.6/2+.33,()=>n.s(t,.62-.08*(s%2),.36,.17,0,0,0,.08,.04),.08*(s-1),-.22)}n.s(t,.24,.34,1.02-.25,-1.38,.25,-1.6/2+.25+(1.02-.25)/2,.09,.015),n.box(3,1.02,0,-1.6/2+1.02/2,0,.45).box(1,1.6,1,0,0,.45).box(3,.25,0,-1.6/2+.125,.45,.68)});J("Диван классический стёганый|210×92×80","Диван","честерфилд кожаный капитоне кабинет",et("doorx",["Зелёный","sofa"],["Чёрный","blk"]),n=>{let t="doorx";n.b(t,2.15-.12,.24,.92-.08,0,.1,0,.02);for(let s=0;s<3;s++)n.s(t,.585,.15,.7,-.59+s*.59,.31,.1,.045,.018);n.s(t,2.15-.1,.52,.17,0,.2,-.92/2+.12,.06,.004);for(let s of[-1,1])n.s(t,.17,.52,.92-.06,s*(2.15/2-.14),.2,.02,.06,.004),n.at(s*(2.15/2-.13),.71,.02,()=>n.c(t,.095,.095,.92,0,-.92/2,0,16),0,Ft/2),n.at(s*(2.15/2-.13),.71,.482,()=>n.o("brass",.02,0,0,0,.5,8),0,Ft/2);n.at(0,.71,-.92/2+.11,()=>n.c(t,.095,.095,2.15-.26,0,-(2.15-.26)/2,0,16),0,0,Ft/2);for(let s=0;s<2;s++)for(let r=0;r<11-s;r++)n.o(t,.014,-.8+.16*(r+s*.5),.54+s*.09,-.92/2+.212,1,6);n.q4(2.15/2-.14,.92/2-.1,(s,r)=>n.l("wal",[[.018,0],[.032,.02],[.022,.05],[.034,.08],[.034,.105]],s,0,r,12)),n.box(2.15,.92,0,0,0,.6).box(2.15,.24,0,-.92/2+.12,.6,.8)});J("Диван на деревянных ножках|190×82×82","Диван","софа ретро скандинавский лёгкий",et("must",["Синий","blue"],["Светло-серый","grey"]),n=>{let t="must";n.b("wood",1.9-.16,.05,.82-.14,0,.2,0,.012);for(let s of[-1,1])n.s(t,.09,.34,.82-.06,s*(1.9/2-.05),.25,0,.035,.004);for(let s=0;s<2;s++)n.s(t,.855,.15,.82-.17,-.43+s*.86,.25,.07,.05,.02);n.at(0,.3,-.82/2+.12,()=>{n.s(t,1.9-.04,.52,.12,0,0,0,.05,.006);for(let s=0;s<9;s++)n.o("wood",.013,-.72+s*.18,.36,.062,.6,8)},0,-.14),n.q4(1.9/2-.2,.82/2-.14,(s,r,o,a)=>n.r("wood",[s+o*.06,0,r+a*.05],[s,.21,r],.013,.024,10)),n.box(1.9,.82,0,0,0,.55).box(1.9,.2,0,-.82/2+.1,.55,.8)});J("Кресло мягкое|90×88×84","Кресло","гостиная отдых",et("sage",["Бежевое","bcl"],["Терракотовое","clay"]),n=>qa(n,"sage",{w:.9,d:.88,n:1,a:.17,ah:.6,leg:"wood",lh:.13,sh:.45}));J("Кресло с ушами|78×82×108","Кресло","каминное высокая спинка читать",et("sofa",["Серое","grey"],["Горчичное","must"]),n=>{let t="sofa";n.b(t,.66,.16,.68,0,.2,.03,.03),n.s(t,.53,.15,.62,0,.34,.08,.05,.025),n.at(0,.38,-.27,()=>{n.s(t,.66,.72,.13,0,0,0,.055,.02);for(let e of[-1,1])n.at(e*.335,.2,.1,()=>n.s(t,.075,.5,.27,0,0,0,.035,.006),e*-.14)},0,-.13);for(let e of[-1,1])n.s(t,.1,.29,.62,e*.335,.33,.06,.045,.006);n.q4(.27,.27,(e,i,s,r)=>n.r("wal",[e+s*.02,0,i+r*.04],[e,.21,i],.013,.024,10)),n.box(.78,.82,0,0,0,.6).box(.74,.3,0,-.26,.6,1.08)});J("Кресло-качалка|62×95×105","Кресло","качалка дача терраса балкон",et("oakp",["Тёмный орех","wal",{linen:"taupe"}],["Белое","white",{linen:"grey"}]),n=>{let t="oakp";for(let e of[-1,1]){let i=e*.27;n.t(t,[[i,.1,-.52],[i,.035,-.3],[i,.017,0],[i,.035,.28],[i,.085,.46]],.017,4,8),n.r(t,[i,.03,.24],[i,.63,.27],.016),n.r(t,[i,.03,-.2],[i,.62,-.22],.016),n.b(t,.06,.026,.56,i,.62,.04,.011)}n.at(0,.4,.02,()=>{n.b(t,.52,.03,.5,0,0,0,.01),n.s("linen",.49,.06,.47,0,.03,0,.028,.012)},0,-.1),n.at(0,.42,-.22,()=>{for(let e of[-1,1])n.r(t,[e*.235,0,0],[e*.235,.68,0],.016);for(let e=0;e<6;e++)n.b(t,.035,.58,.012,-.17+e*.068,.03,0,.004);n.b(t,.5,.08,.025,0,.6,0,.011),n.s("linen",.4,.5,.05,0,.09,.035,.024,.012)},0,-.24),n.box(.62,.95,0,0,0,.6).box(.55,.3,0,-.32,.6,1.05)});J("Кресло круглое вращающееся|78×76×72","Кресло","бочонок поворотное",et("cream",["Серо-бежевое","greige"],["Синее","blue"]),n=>{let t="cream";n.c("metal",.24,.25,.03,0,0,0,24),n.c("metal",.05,.05,.1,0,.03,0,12),n.s(t,.7,.2,.7,0,.12,0,.099,0),n.s(t,.56,.15,.58,0,.3,.06,.07,.03);for(let e=0;e<9;e++){let i=Ft*(.02+e/8*.96)+Ft;n.at(Math.cos(i)*.315,.14,Math.sin(i)*.315,()=>n.s(t,.145,.54+.04*Math.sin(e/8*Ft),.12,0,0,0,.055,.008),-i+Ft/2)}n.box(.78,.76,0,0,0,.6)});J("Пуф круглый|50×50×42","Кресло","пуфик банкетка подставка для ног",et("clay",["Бежевый","bcl"],["Графит","graf"]),n=>{n.l("clay",[[0,.02],[.215,.02],[.245,.05],[.25,.2],[.25,.33],[.235,.385],[.19,.41],[.1,.42],[0,.422]],0,0,0,28);for(let t=0;t<2;t++)n.t("clay",Array.from({length:12},(e,i)=>[Math.cos(i/12*2*Ft)*.251,.06+t*.31,Math.sin(i/12*2*Ft)*.251]),.006,2,5,!0);for(let t=0;t<4;t++)n.c("wood",.02,.017,.03,Math.cos(t*Ft/2+.8)*.18,0,Math.sin(t*Ft/2+.8)*.18,8);n.box(.48,.48,0,0,0,.42)});_n(420);function cr(n,t,e,i,s,{sheet:r="white",cov:o="bcl",pl:a=2,thr:l,mh:h=.2}={}){n.s(r,t-.02,h,e,0,i,s+e/2,.05,.006);let c=i+h,u=s+e;n.s(o,t+.05,.07,e*.68,0,c-.028,u-e*.34+.015,.034,.012);for(let d of[-1,1])n.s(o,.035,h*.8,e*.67,d*(t/2+.012),c-h*.76,u-e*.335,.016,.004);n.s(o,t+.03,h*.8,.035,0,c-h*.76,u+.012,.016,.004),n.s(r,t+.05,.05,.24,0,c+.012,u-e*.68+.08,.024,.006);let f=a==1?Math.min(.68,t-.12):Math.min(.68,t/2-.05);for(let d=0;d<a;d++){let p=a==1?0:(d-.5)*t*.5;n.at(p,c-.005,s+.27,()=>n.s(r,f,.13,.46,0,0,0,.062,.035),0,-.2)}l&&n.s(l,t+.075,.03,.48,0,c+.034,u-.36,.014,.01)}J("Кровать двуспальная мягкая|176×215×110","Кровать","спальня 160 двухспальная изголовье",et("greige",["Синяя","blue"],["Графит","graf"]),n=>{let t="greige";n.s(t,1.76,1.02,.12,0,.08,.06,.045,.004);for(let e=0;e<4;e++)n.s(t,.425,.56,.05,-.645+e*.43,.5,.135,.022,.012);n.s(t,1.72,.26,2.03,0,.08,1.135,.04,.004),cr(n,1.6,2,.27,.13,{thr:t}),n.q4(.78,.9,(e,i)=>n.c("blk",.025,.02,.09,e,0,i+1.1,10)),n.box(1.76,2.15,0,1.075,0,.5).box(1.76,.16,0,.08,.5,1.1)});J("Кровать с деревянным каркасом|188×212×95","Кровать","спальня 180 двухспальная",et("oakp",["Орех","wal"],["Белая","white"]),n=>{let t="oakp";for(let e of[-1,1])n.b(t,.06,.95,.05,e*.91,0,.025,.012),n.b(t,.035,.2,2.02,e*.92,.16,1.06,.01),n.b(t,.06,.38,.06,e*.91,0,2.09,.012);for(let e=0;e<4;e++)n.b(t,1.77,.1,.024,0,.38+e*.14,.03,.008);n.b(t,1.78,.2,.035,0,.16,2.09,.01),cr(n,1.76,1.98,.28,.075,{cov:"sage",thr:"linen"}),n.box(1.88,2.12,0,1.06,0,.5).box(1.88,.08,0,.04,.5,.95)});J("Кровать с высоким изголовьем|200×220×130","Кровать","спальня 180 стёганая классика двухспальная большая",et("cream",["Изумрудная","sofa"],["Тауп","taupe"]),n=>{let t="cream";n.s(t,2,1.22,.13,0,.08,.065,.055,.004);for(let e=0;e<4;e++)for(let i=0;i<7-e%2;i++)n.at(-.84+.28*i+e%2*.14,.58+e*.17,.135,()=>n.b(t,.272,.163,.05,0,-.08,0,.022));n.s(t,1.92,.3,2.06,0,.06,1.17,.05,.004),cr(n,1.8,2,.29,.15,{cov:"linen",thr:t}),n.q4(.86,.92,(e,i)=>n.c("brass",.022,.016,.07,e,0,i+1.14,10)),n.box(2,2.2,0,1.1,0,.5).box(2,.18,0,.09,.5,1.3)});J("Кровать односпальная|96×208×85","Кровать","спальня 90 подростковая гостевая",et("wood",["Белая","white"],["Тёмная","oakd"]),n=>{let t="wood";n.b(t,.96,.85,.03,0,0,.015,.01);for(let e of[-1,1])n.b(t,.025,.22,2.03,e*.467,.14,1.045,.008);n.b(t,.96,.36,.03,0,0,2.065,.01),cr(n,.9,1.99,.26,.05,{cov:"blue",pl:1,mh:.18}),n.box(.96,2.08,0,1.04,0,.48).box(.96,.05,0,.025,.48,.85)});J("Кровать с ящиками|170×208×100","Кровать","спальня 160 хранение ящики двухспальная",et("white",["Дуб","oakp"],["Орех","wal"]),n=>{let t="white";n.b(t,1.7,1,.04,0,0,.02,.008),n.b(t,1.66,.3,2.02,0,.03,1.06,.006);for(let e of[-1,1])for(let i=0;i<2;i++)n.b(t,.018,.21,.94,e*.838,.07,.58+i*.97,.005),n.b("brass",.014,.014,.2,e*.856,.185,.58+i*.97,.004);cr(n,1.6,1.98,.3,.05,{cov:"taupe",thr:"must"}),n.box(1.7,2.08,0,1.04,0,.52).box(1.7,.06,0,.03,.52,1)});J("Кровать двухъярусная|98×208×165","Кровать","детская дети лестница второй ярус",et("wood",["Белая","white"],["Графит","graf"]),n=>{let t="wood";n.q4(.46,1.01,(e,i)=>n.b(t,.06,1.65,.06,e,0,i+1.04,.012));for(let e of[.22,1.06]){for(let i of[-1,1])n.b(t,.025,.14,1.98,i*.465,e,1.04,.007);for(let i of[.03,2.05])n.b(t,.88,.14,.025,0,e,i,.007);cr(n,.86,1.94,e+.05,.07,{cov:e<1?"sage":"must",pl:1,mh:.13})}for(let e of[.03,2.05])for(let i of[.55,.72,1.4,1.55])n.b(t,.88,.06,.02,0,i,e,.007);for(let e of[1.36,1.52])n.b(t,.02,.06,1.98,-.465,e,1.04,.007),n.b(t,.02,.06,1.42,.465,e,.76,.007);for(let e of[1.52,1.86])n.b(t,.03,1.6,.045,.475,0,e,.009);for(let e=0;e<5;e++)n.b(t,.028,.035,.34,.475,.24+e*.26,1.69,.009);n.box(.98,2.08,0,1.04,0,1.65)});J("Кроватка детская|66×126×90","Кровать","младенец малыш манеж люлька",et("white",["Дерево","wood"],["Серая","grey"]),n=>{let t="white";n.q4(.3,.6,(e,i)=>n.b(t,.045,.9,.045,e,0,i,.012));for(let e of[-1,1]){for(let i of[.2,.84])n.b(t,.03,.045,1.17,e*.3,i,0,.01);for(let i=0;i<14;i++)n.c(t,.0075,.0075,.6,e*.3,.24,-.53+i*.0815,6);for(let i of[.2,.84])n.b(t,.57,.045,.03,0,i,e*.6,.01);for(let i=0;i<6;i++)n.c(t,.0075,.0075,.6,-.22+i*.088,.24,e*.6,6)}n.s("white",.58,.11,1.17,0,.28,0,.04,.006),n.s("must",.57,.045,.7,0,.38,.2,.022,.012),n.s("white",.36,.05,.26,0,.38,-.43,.024,.014),n.box(.66,1.26,0,0,0,.9)});J("Кушетка|200×86×80","Кровать","тахта дневная кровать диван гостевая",et("linen",["Синяя","blue"],["Шалфей","sage"]),n=>{let t="linen";for(let e of[-1,1]){n.t("blk",[[e*.985,0,-.4],[e*.985,.6,-.4],[e*.985,.79,-.3],[e*.985,.79,.3],[e*.985,.6,.4],[e*.985,0,.4]],.014,4,8);for(let i=0;i<4;i++)n.c("blk",.008,.008,.46,e*.985,.32,-.24+i*.16,6)}for(let e of[-.4,.4])n.b("blk",1.97,.035,.03,0,.29,e,.006);n.r("blk",[-.985,.72,-.4],[.985,.72,-.4],.012),n.s(t,1.93,.18,.8,0,.32,0,.055,.02);for(let[e,i]of[[-.68,t],[-.2,"taupe"],[.28,t],[.74,"taupe"]])n.at(e,.5,-.27,()=>n.s(i,.45,.42,.15,0,0,0,.07,.045),e*.12,-.26);n.box(2,.86,0,0,0,.6)});_n(430);var oy=(n,t,e,i,s,r=.05,o=0)=>n.q4(e/2-r/2-o,i/2-r/2-o,(a,l)=>n.b(t,r,s,r,a,0,l,.006));J("Стол обеденный на 6 человек|160×90×75","Стол","кухня столовая прямоугольный",et("oakp",["Орех","wal"],["Белый","white"]),n=>{let t="oakp";n.b(t,1.6,.035,.9,0,.715,0,.012),n.b(t,1.42,.07,.022,0,.645,.35,.004).b(t,1.42,.07,.022,0,.645,-.35,.004),n.q4(.7,.36,(e,i,s,r)=>n.r(t,[e+s*.03,0,i+r*.02],[e,.715,i],.017,.03,10)),n.box(1.6,.9,0,0,.64,.75,{tb:1})});J("Стол обеденный на 10 человек|240×100×76","Стол","большой столовая прямоугольный гости",et("wal",["Дуб","oakp"],["Травертин","trav"]),n=>{n.b("wal",2.4,.05,1,0,.71,0,.015);for(let e of[-1,1])n.at(e*.82,0,0,()=>{for(let i of[-1,1])n.at(0,.36,0,()=>n.b("blk",.07,.92,.04,0,-.46,0,.006),0,i*.62);n.b("blk",.07,.03,.72,0,.68,0,.005)});n.b("blk",1.64,.035,.035,0,.34,0,.005),n.box(2.4,1,0,0,.66,.76,{tb:1}).box(1.75,.2,0,0,0,.7,{tb:1})});J("Стол круглый|110×110×75","Стол","обеденный кухня на 4 человека",et("white",["Мрамор","marb"],["Дуб","oakp"]),n=>{n.l("white",[[0,.72],[.53,.72],[.55,.735],[.55,.742],[.54,.75],[0,.75]],0,0,0,40),n.l("white",[[0,0],[.3,0],[.3,.012],[.12,.04],[.05,.14],[.038,.4],[.05,.62],[.14,.72]],0,0,0,28),n.box(1.02,1.02,0,0,.7,.75,{tb:1}).box(.3,.3,0,0,0,.7,{tb:1})});J("Стол раздвижной|140×80×76","Стол","раскладной кухня обеденный",et("cream",["Дуб","oakp"],["Графит","graf"]),n=>{n.b("cream",.69,.03,.8,-.352,.73,0,.008).b("cream",.69,.03,.8,.352,.73,0,.008),n.b("cream",1.22,.075,.64,0,.655,0,.005),oy(n,"oakp",1.3,.72,.73,.055),n.box(1.4,.8,0,0,.65,.76,{tb:1})});J("Стол письменный|120×60×75","Стол","рабочий компьютерный кабинет школьник уроки",et("wood",["Белый","white"],["Орех","wal"]),n=>{let t="wood";n.b(t,1.2,.025,.6,0,.725,0,.006),n.b(t,.4,.58,.54,.38,.12,-.01,.006);for(let e=0;e<3;e++)n.b("white",.38,.178,.018,.38,.13+e*.19,.265,.005),n.b("blk",.12,.012,.018,.38,.225+e*.19,.282,.004);for(let e of[-.25,.25])n.b("blk",.03,.725,.03,-.57,0,e,.004);n.b("blk",.03,.03,.5,-.57,.02,0,.004);for(let e of[-.22,.2])n.c("blk",.015,.015,.12,.24,0,e,8).c("blk",.015,.015,.12,.52,0,e,8);n.b(t,.72,.3,.016,-.2,.42,-.27,.004),n.box(1.2,.6,0,0,.7,.75,{tb:1}).box(.42,.56,.38,0,0,.7)});J("Стол компьютерный с подъёмом|140×70×74","Стол","рабочий регулируемый стоя офис кабинет",et("white",["Дуб","oakp"],["Чёрный","blk"]),n=>{n.b("white",1.4,.028,.7,0,.712,0,.01);for(let t of[-1,1])n.b("metal",.07,.03,.62,t*.52,0,0,.008),n.b("metal",.085,.4,.055,t*.52,.03,0,.005),n.b("metal",.07,.66,.042,t*.52,.05,0,.004),n.b("metal",.05,.022,.56,t*.52,.69,0,.004);n.b("metal",1,.05,.03,0,.655,0,.004),n.b("blk",.11,.02,.05,.56,.695,.32,.004),n.t("blk",[[.2,.7,-.2],[.28,.45,-.25],[.4,.35,-.22],[.52,.42,-.1]],.006,5,5),n.box(1.4,.7,0,0,.68,.74,{tb:1})});J("Столик журнальный круглый|80×80×42","Стол","кофейный гостиная",et("wal",["Мрамор","marb"],["Белый","white"]),n=>{n.l("wal",[[0,.385],[.38,.385],[.4,.4],[.4,.41],[.39,.42],[0,.42]],0,0,0,36);for(let t=0;t<3;t++){let e=t*2*Ft/3+.5;n.r("blk",[Math.cos(e)*.33,0,Math.sin(e)*.33],[Math.cos(e)*.24,.387,Math.sin(e)*.24],.011,.016,10)}n.l("wal",[[0,.14],[.24,.14],[.25,.15],[.24,.16],[0,.16]],0,0,0,28),n.box(.74,.74,0,0,.36,.42).box(.3,.3,0,0,0,.36)});J("Столики журнальные, пара|105×70×45","Стол","кофейный гостиная набор комплект мрамор",et("marb",["Тёмный камень","marbd"],["Дерево","oakp"]),n=>{for(let[t,e,i,s]of[[-.175,0,.35,.36],[.275,.09,.25,.45]]){n.l("marb",[[0,s-.02],[i-.008,s-.02],[i,s-.012],[i,s-.006],[i-.006,s],[0,s]],t,0,e,34),n.t("brass",Array.from({length:14},(r,o)=>[t+Math.cos(o/14*2*Ft)*(i-.05),.008,e+Math.sin(o/14*2*Ft)*(i-.05)]),.007,2,6,!0);for(let r=0;r<4;r++){let o=r*Ft/2+.6;n.r("brass",[t+Math.cos(o)*(i-.05),.008,e+Math.sin(o)*(i-.05)],[t+Math.cos(o)*(i-.05),s-.02,e+Math.sin(o)*(i-.05)],.007,.007,6)}}n.box(1.05,.7,0,0,0,.45)});J("Консоль узкая|110×32×80","Стол","прихожая столик у стены",et("oakd",["Дуб","oakp"],["Белая","white"]),n=>{let t="oakd";n.b(t,1.1,.028,.32,0,.772,.16,.007),n.b(t,1.02,.11,.28,0,.66,.155,.004);for(let e of[-1,1])n.b(t,.49,.09,.014,e*.255,.67,.3,.004),n.o("brass",.011,e*.255,.715,.315,1,8);n.q4(.51,.12,(e,i)=>n.r("blk",[e,0,i+.16],[e*.97,.66,i+.155],.009,.014,8)),n.b(t,.98,.02,.24,0,.2,.16,.005),n.box(1.1,.32,0,.16,0,.8)});J("Барная стойка|150×50×105","Стол","бар кухня высокий",et("stone2",["Дерево","oakp"],["Тёмный камень","marbd"]),n=>{n.b("stone2",1.5,.04,.5,0,1.01,0,.008),n.b("oakd",1.4,.96,.28,0,.05,-.07,.004),n.b("blk",1.36,.05,.24,0,0,-.07,.003);for(let t=0;t<23;t++)n.b("oakd",.032,.96,.018,-.66+t*.06,.05,.078,.004);n.r("brass",[-.68,.2,.2],[.68,.2,.2],.013,.013,10);for(let t of[-.6,0,.6])n.r("brass",[t,.2,.2],[t,.2,.07],.009,.009,6);n.box(1.5,.36,0,-.07,0,1.05)});_n(440);var ro=(n,t,e,i,s,r=.03,o=.012)=>n.q4(e/2-.03,i/2-.03,(a,l,h,c)=>n.r(t,[a+h*r,0,l+c*r],[a,s,l],o,o+.007,8));J("Стул мягкий|48×55×88","Стул","обеденный кухня столовая",et("greige",["Синий","blue"],["Горчичный","must"]),n=>{n.s("greige",.46,.09,.46,0,.4,.02,.035,.012),n.at(0,.46,-.19,()=>n.s("greige",.44,.44,.07,0,0,0,.03,.012),0,-.16),ro(n,"blk",.42,.42,.41),n.box(.48,.5,0,.02,0,.47)});J("Стул деревянный|45×50×85","Стул","кухня обеденный классический",et("wood",["Белый","white"],["Орех","wal"]),n=>{let t="wood";n.b(t,.44,.03,.42,0,.43,.02,.012),ro(n,t,.42,.4,.44,.015),n.at(0,.45,-.18,()=>{for(let e of[-1,1])n.r(t,[e*.19,0,0],[e*.19,.41,0],.014,.012);n.b(t,.42,.07,.02,0,.33,0,.009),n.b(t,.36,.045,.016,0,.18,0,.007);for(let e=0;e<4;e++)n.r(t,[-.12+e*.08,0,0],[-.12+e*.08,.34,0],.007,.007,6)},0,-.14),n.box(.45,.48,0,0,0,.46)});J("Стул пластиковый на буковых ножках|47×53×82","Стул","скандинавский кухня белый",et("white",["Чёрный","blk"],["Голубой","#a9bfca"]),n=>{let t="white";n.s(t,.45,.045,.42,0,.42,.03,.021,-.012),n.at(0,.44,-.16,()=>n.s(t,.44,.38,.035,0,0,0,.017,-.004),0,-.2);for(let e of[-1,1])n.at(e*.205,.45,-.06,()=>n.s(t,.03,.12,.26,0,0,0,.014,0),0,0,e*-.25);n.q4(.13,.13,(e,i,s,r)=>n.r("wood",[e+s*.07,0,i+r*.08],[e,.43,i],.011,.017,8));for(let e of[-1,1])n.r("blk",[-.15,.24,e*.15],[.15,.24,e*.15],.004,.004,6);n.box(.46,.5,0,0,0,.46)});J("Стул с подлокотниками|58×58×80","Стул","полукресло обеденный столовая",et("sage",["Бежевый","bcl"],["Терракотовый","clay"]),n=>{let t="sage";n.s(t,.5,.1,.48,0,.38,.04,.04,.015),n.arc(t,.255,.25,.06,Ft*.93,Ft*2.07,.4,e=>.63+.17*Math.sin(e*Ft)**1.5,18,.02),ro(n,"wal",.44,.42,.4,.035),n.box(.58,.56,0,0,0,.6)});J("Стул складной|45×48×80","Стул","запасной гости раскладной",et("wood",["Чёрный","blk"],["Белый","white"]),n=>{let t="wood";for(let e of[-1,1])n.at(e*.2,0,0,()=>{n.r(t,[0,0,.22],[0,.8,-.22],.012,.012,8),n.r(t,[e*-.03,0,-.2],[e*-.03,.45,.17],.012,.012,8)});for(let e=0;e<5;e++)n.b(t,.38,.016,.062,0,.44,-.14+e*.078,.006);n.at(0,.62,-.13,()=>{for(let e=0;e<2;e++)n.b(t,.39,.055,.014,0,e*.09,0,.005)},0,-.5),n.r(t,[-.2,.14,.143],[.2,.14,.143],.009),n.box(.45,.46,0,0,0,.46)});J("Стул барный|42×44×96","Стул","табурет высокий кухня остров бар",et("taupe",["Зелёный","sofa"],["Чёрный","graf"]),n=>{n.s("taupe",.4,.08,.38,0,.64,0,.036,.012),n.at(0,.7,-.165,()=>n.s("taupe",.38,.25,.05,0,0,0,.024,.008),0,-.14),ro(n,"blk",.36,.34,.65,.025,.009);for(let t of[-1,1])n.r("blk",[-.17,.24,t*.165],[.17,.24,t*.165],.007,.007,6),n.r("blk",[t*.17,.24,-.165],[t*.17,.24,.165],.007,.007,6);n.box(.42,.42,0,0,0,.7)});J("Табурет|34×34×45","Стул","табуретка кухня",et("wood",["Белый","white"],["Красный","clay"]),n=>{n.l("wood",[[0,.42],[.155,.42],[.17,.43],[.17,.442],[.16,.45],[0,.448]],0,0,0,26),n.q4(.1,.1,(t,e,i,s)=>n.r("wood",[t+i*.035,0,e+s*.035],[t,.425,e],.011,.016,8));for(let t of[-1,1])n.r("wood",[-.12,.17,t*.12],[.12,.17,t*.12],.007,.007,6);n.box(.34,.34,0,0,0,.45)});J("Кресло рабочее на колёсах|66×66×118","Стул","офисное компьютерное кабинет",et("graf",["Синее","blue"],["Бежевое","greige"]),n=>{for(let t=0;t<5;t++){let e=t*2*Ft/5+.3,i=Math.cos(e),s=Math.sin(e);n.r("blk",[0,.1,0],[i*.29,.075,s*.29],.024,.014,8),n.at(i*.295,.03,s*.295,()=>n.c("blk",.028,.028,.04,0,-.02,0,10),e,0,Ft/2)}n.c("chr",.022,.022,.3,0,.1,0,12),n.c("blk",.034,.034,.2,0,.09,0,12),n.s("graf",.5,.09,.49,0,.43,.02,.04,.012),n.at(0,.56,-.23,()=>{n.s("graf",.46,.5,.055,0,0,0,.026,.012),n.s("graf",.28,.14,.05,0,.5,.005,.024,.01),n.b("blk",.05,.5,.03,0,-.12,-.04,.01)},0,-.12);for(let t of[-1,1])n.b("blk",.03,.22,.05,t*.275,.45,0,.01),n.s("blk",.075,.03,.26,t*.275,.66,.02,.013,0);n.box(.6,.6,0,0,0,.6)});J("Стул детский|32×33×58","Стул","ребёнок малыш детская",et("must",["Голубой","#a9bfca"],["Белый","white"]),n=>{n.b("must",.3,.025,.28,0,.29,.01,.011),ro(n,"wood",.27,.25,.3,.018,.01),n.at(0,.31,-.115,()=>{for(let t of[-1,1])n.r("wood",[t*.115,0,0],[t*.115,.24,0],.01);n.b("must",.29,.13,.018,0,.14,0,.008)},0,-.12),n.box(.32,.32,0,0,0,.32)});J("Скамья обеденная|120×36×45","Стул","лавка кухня прихожая банкетка",et("oakp",["Орех","wal"],["Чёрная","blk"]),n=>{n.b("oakp",1.2,.035,.36,0,.415,0,.012);for(let t of[-1,1])n.b("oakp",.035,.42,.31,t*.5,0,0,.01);n.b("oakp",.97,.07,.022,0,.33,0,.006),n.box(1.2,.36,0,0,0,.45)});_n(460);var xn=(n,t,e,i,s,r=.16,o=1)=>{o?n.b(t,.01,r,.012,e,i-r/2,s+.022,.004):n.b(t,r,.01,.012,e,i-.005,s+.022,.004);for(let a of[-1,1])o?n.b(t,.007,.007,.02,e,i+a*(r/2-.02)-.0035,s+.009,.002):n.b(t,.007,.007,.02,e+a*(r/2-.02),i-.0035,s+.009,.002)},Sd=(n,t,e,i,s,r=0,o=.08)=>{o&&n.b("blk",e-.04,o,s-.06,0,r,s/2-.02,.003),n.b(t,e,i-o,s-.02,0,r+o,(s-.02)/2,.004)};J("Шкаф-купе|200×65×240","Шкаф","раздвижной гардероб спальня прихожая зеркало",et("white",["Дуб","oakp"],["Графит","graf"]),n=>{let t="white";n.b(t,2,2.4,.56,0,0,.28,.005);for(let e of[-1,1])n.b(t,.022,2.4,.65,e*.989,0,.325,.004);n.b(t,1.96,.05,.09,0,2.35,.6,.003).b(t,1.96,.06,.09,0,0,.6,.003),n.b("mir",.94,2.24,.01,-.485,.08,.606,.002),n.b(t,.98,2.28,.02,.48,.065,.622,.004);for(let[e,i]of[[-.965,.612],[-.005,.612],[-.005,.636],[.965,.636]])n.b("chr",.022,2.28,.014,e,.065,i,.004);n.box(2,.65,0,.325,0,2.4)});J("Шкаф двухдверный|90×55×200","Шкаф","платяной распашной спальня одежда",et("wood",["Белый","white"],["Шалфей","#a3ad92"]),n=>{let t="wood";n.b(t,.9,.03,.55,0,1.97,.275,.008),n.b(t,.86,1.8,.5,0,.17,.255,.004);for(let e of[-1,1])n.b(t,.424,1.5,.02,e*.215,.46,.514,.005),n.b(t,.3,1.36,.008,e*.215,.53,.526,.004),xn(n,"brass",e*.035,1.15,.524);n.b(t,.856,.27,.02,0,.175,.514,.005),xn(n,"brass",0,.31,.524,.22,0),n.q4(.39,.21,(e,i)=>n.r(t,[e,0,i+.27],[e,.18,i+.26],.014,.022,8)),n.box(.9,.55,0,.275,0,2)});J("Шкаф трёхдверный с зеркалом|150×58×220","Шкаф","платяной распашной спальня одежда",et("cream",["Орех","wal"],["Белый","white"]),n=>{let t="cream";Sd(n,t,1.5,2.18,.57),n.b(t,1.52,.04,.59,0,2.17,.29,.012);for(let e=0;e<3;e++){let i=-.5+e*.5;if(n.b(t,.492,1.62,.02,i,.52,.561,.005),e==1)n.b("mir",.4,1.52,.006,i,.57,.574,.002);else for(let s of[.57,1.35])n.b(t,.39,s<1?.72:.74,.008,i,s,.573,.004);xn(n,"chr",i+(e?-.21:.21),1.2,.571)}for(let e=0;e<3;e++)n.b(t,.492,.4,.02,-.5+e*.5,.1,.561,.005),xn(n,"chr",-.5+e*.5,.38,.571,.18,0);n.box(1.5,.58,0,.29,0,2.2)});var ay=["clay","blue","must","sage","linen","graf","taupe","sofa"],zh=(n,t,e,i,s,r,o=1)=>{let a=t,l=o*7;for(;a<e-.03;){l=(l*13+7)%97;let h=.018+l%5*.007,c=Math.min(r-.03,.18+l%7*.014);n.b(ay[l%8],h-.002,c,.15+l%3*.012,a+h/2,i,s,.002),a+=h,l%11==3&&(a+=.05)}};J("Стеллаж с книгами|80×30×190","Шкаф","книжный полки библиотека кабинет",et("oakp",["Белый","white"],["Чёрный","blk"]),n=>{let t="oakp";for(let e of[-1,1])n.b(t,.022,1.9,.3,e*.389,0,.15,.004);for(let e=0;e<6;e++)n.b(t,.758,.022,.29,0,.05+e*.363,.148,.003);n.b(t,.758,1.83,.006,0,.05,.004,.001);for(let e=0;e<5;e++)zh(n,e%2?-.12:-.37,e%2?.36:.18,.073+e*.363,.14,.34,e+2);n.l("cer",[[0,0],[.04,0],[.06,.06],[.03,.14],[.02,.17]],.28,.072,.14,14),n.l("pot",[[0,0],[.05,0],[.065,.07],[.05,.12],[.03,.15]],-.26,.436,.14,14),n.box(.8,.3,0,.15,0,1.9)});J("Стеллаж открытый лофт|100×35×180","Шкаф","полки металлический этажерка",et("wal",["Дуб","oakp"],["Белый","white"]),n=>{n.q4(.485,.16,(t,e)=>n.b("blk",.025,1.8,.025,t,0,e+.175,.003));for(let t of[.12,.55,.98,1.41,1.775])n.b("wal",.96,.025,.33,0,t,.175,.005);for(let t of[-1,1])for(let e of[.09,1.76])n.b("blk",.02,.02,.31,t*.485,e,.175,.002);n.r("blk",[-.48,.14,.02],[.48,1.75,.02],.004,.004,6).r("blk",[.48,.14,.02],[-.48,1.75,.02],.004,.004,6),zh(n,-.42,-.05,.576,.17,.38,3),zh(n,.05,.42,1.436,.17,.3,5),n.b("bcl",.36,.22,.27,-.22,.147,.175,.03).b("bcl",.36,.22,.27,.22,.147,.175,.03),n.box(1,.35,0,.175,0,1.8)});J("Комод с ящиками|100×48×85","Тумба","спальня бельё ящики",et("white",["Дуб","oakp"],["Орех","wal"]),n=>{let t="white";n.b(t,1,.025,.48,0,.825,.24,.008),n.b(t,.96,.72,.44,0,.105,.225,.004);for(let e=0;e<3;e++)for(let i of[-1,1])n.b(t,.474,.232,.018,i*.24,.108+e*.238,.454,.005),n.o("brass",.014,i*.24,.224+e*.238,.475,1,10);n.q4(.44,.17,(e,i,s,r)=>n.r("wood",[e+s*.02,0,i+.23+r*.01],[e,.11,i+.23],.013,.02,8)),n.box(1,.48,0,.24,0,.85)});J("Комод высокий|60×45×125","Тумба","спальня бельё ящики узкий",et("wal",["Белый","white"],["Серый","#b9ab98"]),n=>{n.b("wal",.6,.025,.45,0,1.225,.225,.007),Sd(n,"wal",.58,1.225,.43);for(let e=0;e<5;e++)n.b("wal",.57,.222,.018,0,.09+e*.227,.425,.005),n.b("blk",.2,.012,.016,0,.29+e*.227,.436,.004);n.box(.6,.45,0,.225,0,1.25)});J("Тумба прикроватная с ящиками|45×40×50","Тумба","спальня ночник ящик",et("oakp",["Белая","white"],["Синяя","#40586e"]),n=>{let t="oakp";n.b(t,.45,.022,.4,0,.478,.2,.008),n.b(t,.43,.33,.36,0,.15,.185,.004);for(let e=0;e<2;e++)n.b(t,.42,.158,.018,0,.153+e*.164,.375,.005),n.o("brass",.012,0,.232+e*.164,.396,1,10);n.q4(.18,.13,(e,i,s,r)=>n.r(t,[e+s*.02,0,i+.19+r*.015],[e,.155,i+.19],.01,.016,8)),n.box(.45,.4,0,.2,0,.5)});J("Тумба под телевизор|180×42×45","Тумба","тв гостиная длинная низкая",et("oakp",["Белая","white"],["Чёрная","blk"]),n=>{let t="oakp";n.b(t,1.8,.022,.42,0,.428,.21,.007),n.b(t,1.8,.022,.42,0,.13,.21,.007);for(let e of[-.889,-.3,.3,.889])n.b(t,.022,.28,.4,e,.15,.2,.003);n.b(t,1.76,.28,.008,0,.15,.006,.002);for(let e of[-1,1])for(let i=0;i<11;i++)n.b(t,.044,.27,.016,e*.594-.255+i*.051,.156,.402,.007);n.q4(.8,.15,(e,i)=>n.r("blk",[e,0,i+.21],[e,.13,i+.21],.011,.015,8)),n.box(1.8,.42,0,.21,0,.45)});J("Обувница|75×25×105","Шкаф","прихожая обувь узкая",et("white",["Дуб","oakp"],["Графит","graf"]),n=>{let t="white";n.b(t,.75,.022,.25,0,1.028,.125,.007),n.b(t,.73,1.02,.215,0,0,.112,.004);for(let e=0;e<3;e++)n.at(0,.045+e*.328,.222,()=>n.b(t,.715,.318,.018,0,0,0,.005),0,-.015),n.b("blk",.14,.012,.012,0,.32+e*.328,.236,.004);n.box(.75,.25,0,.125,0,1.05)});J("Вешалка с полкой в прихожую|110×38×200","Шкаф","одежда крючки прихожая банкетка",et("oakp",["Белая","white"],["Орех","wal"]),n=>{let t="oakp";for(let e=0;e<13;e++)n.b(t,.07,1.42,.018,-.5+e*.0833,.45,.012,.004);n.b(t,1.1,.025,.3,0,1.87,.15,.006),n.b(t,1.1,.1,.02,0,1.98-.1,.012,.004);for(let e=0;e<5;e++){let i=-.4+e*.2;n.t("blk",[[i,1.6,.02],[i,1.57,.07],[i,1.6,.1],[i,1.63,.1]],.007,3,6),n.t("blk",[[i,1.66,.02],[i,1.68,.08],[i,1.72,.1]],.007,3,6)}n.b(t,1.1,.03,.38,0,.4,.19,.007),n.b(t,1.1,.025,.36,0,.12,.18,.006);for(let e of[-1,1])n.b(t,.03,.42,.37,e*.535,0,.185,.006);n.s("greige",1.06,.05,.35,0,.43,.19,.023,.01),n.box(1.1,.38,0,.19,0,.48).box(1.1,.3,0,.15,1.85,2)});J("Витрина со стеклом|90×40×195","Шкаф","сервант посуда буфет гостиная",et("wal",["Белая","white"],["Дуб","oakp"]),n=>{for(let e of[-1,1])n.b("wal",.022,1.87,.38,e*.429,.08,.19,.004);for(let e of[.08,.62,1.04,1.44,1.925])n.b("wal",.88,.022,.38,0,e,.19,.004);n.b("wal",.86,1.85,.008,0,.09,.004,.001);for(let e of[-1,1]){n.b("wal",.424,.53,.018,e*.215,.09,.386,.005),n.b("glass",.36,1.24,.005,e*.215,.66,.387,.001);for(let i of[-1,1])n.b("wal",.032,1.3,.018,e*.215+i*.196,.632,.386,.004);for(let i of[.632,1.9])n.b("wal",.36,.032,.018,e*.215,i,.386,.004);xn(n,"brass",e*.03,1.2,.394,.14),xn(n,"brass",e*.03,.45,.394,.12)}for(let e=0;e<5;e++)n.l("cer",[[0,0],[.03,0],[.045,.05],[.04,.09]],-.3+e*.15,.642,.2,12),n.l("cer",[[0,0],[.05,.004],[.09,.015]],-.32+e*.16,1.062,.2,14);for(let e=0;e<6;e++)n.l("chr",[[0,0],[.03,.002],[.005,.01],[.004,.08],[.03,.12],[.028,.17]],-.33+e*.13,1.462,.2,10);n.b("blk",.84,.08,.34,0,0,.18,.003),n.box(.9,.4,0,.2,0,1.95)});_n(480);var Mi={hu:1},oo=(n,t,e="cream",i="stone2",s=.6)=>{n.b("blk",t-.01,.1,s-.08,0,0,(s-.08)/2,.002),n.b(e,t,.72,s-.05,0,.1,(s-.05)/2,.002),i&&n.b(i,t,.04,s+.02,0,.82,(s+.02)/2,.006)},ys=(n,t,e,i,s,r,o=.561)=>{n.b(t,e-.004,i-.004,.02,s,r+.002,o,.004)},ao=et("cream",["Белая","white"],["Дуб","oakp"]);J("Тумба кухонная с ящиками|60×62×86","Кухня","нижняя модуль гарнитур столешница",ao,n=>{oo(n,.6);for(let[t,e]of[[.1,.29],[.39,.25],[.64,.18]])ys(n,"cream",.6,e,0,t),xn(n,"blk",0,t+e-.04,.571,.2,0);n.box(.6,.62,0,.31,0,.86)});J("Тумба кухонная с дверцами|80×62×86","Кухня","нижняя модуль гарнитур столешница",ao,n=>{oo(n,.8);for(let t of[-1,1])ys(n,"cream",.4,.72,t*.2,.1),xn(n,"blk",t*.05,.76,.571,.2);n.box(.8,.62,0,.31,0,.86)});J("Тумба с мойкой и смесителем|80×62×112","Кухня","раковина кран нижняя модуль",ao,n=>{oo(n,.8,"cream",null);let t="stone2";n.b(t,.8,.04,.1,0,.82,.05,.004).b(t,.8,.04,.1,0,.82,.57,.004);for(let e of[-1,1])n.b(t,.13,.04,.43,e*.335,.82,.31,.004);n.b("chr",.54,.008,.42,0,.65,.31,.002);for(let e of[-1,1])n.b("chr",.008,.2,.42,e*.268,.655,.31,.002);for(let e of[.1,.52])n.b("chr",.54,.2,.008,0,.655,e,.002);n.c("blk",.04,.04,.004,0,.658,.31,14),n.c("chr",.024,.026,.03,0,.86,.06,14),n.t("chr",[[0,.88,.06],[0,1.06,.06],[0,1.115,.12],[0,1.09,.2],[0,1.02,.22]],.012,5,10),n.r("chr",[.02,.9,.06],[.085,.93,.06],.007);for(let e of[-1,1])ys(n,"cream",.4,.72,e*.2,.1),xn(n,"blk",e*.05,.76,.571,.2);n.box(.8,.62,0,.31,0,.86)});J("Шкаф навесной кухонный|80×35×72","Кухня","верхний модуль гарнитур",ao,n=>{n.b("cream",.8,.72,.33,0,1.45,.165,.003);for(let t of[-1,1])ys(n,"cream",.4,.72,t*.2,1.45,.34),xn(n,"blk",t*.05,1.67,.35,.16);n.b("lamp",.6,.006,.02,0,1.443,.3,.001)},Mi);J("Шкаф-пенал кухонный|60×60×215","Кухня","высокий колонка кладовая",ao,n=>{oo(n,.6,"cream",null,.62),n.b("cream",.6,1.33,.57,0,.82,.285,.002),ys(n,"cream",.6,1.2,0,.1,.58),ys(n,"cream",.6,.85,0,1.3,.58),xn(n,"blk",.25,1.24,.59,.3),xn(n,"blk",.25,1.66,.59,.3),n.box(.6,.6,0,.3,0,2.15)});J("Остров кухонный|160×90×90","Кухня","стол барный столешница",et("sage",["Белый","white"],["Синий","#40586e"]),n=>{n.b("blk",1.44,.08,.56,0,0,.08,.002),n.b("sage",1.52,.78,.62,0,.08,.08,.004),n.b("marb",1.6,.04,.9,0,.86,0,.008);for(let t=0;t<3;t++)ys(n,"sage",.5,.76,-.5+t*.5,.09,.396),xn(n,"brass",-.5+t*.5+(t==1?.19:t?-.19:.19),.78,.406,.18);for(let t=0;t<4;t++)n.b("sage",.34,.66,.012,-.55+t*.367,.14,-.235,.006);n.box(1.52,.65,0,.08,0,.86).box(1.6,.9,0,0,.8,.9,{tb:1})});J("Плита с духовкой|60×62×90","Кухня","варочная газовая духовой шкаф печь",et("chr",["Чёрная","blk"],["Белая","white"]),n=>{n.b("blk",.58,.08,.52,0,0,.28,.002),n.b("chr",.6,.8,.57,0,.08,.285,.004),n.b("scr",.6,.012,.6,0,.88,.3,.004),n.b("scr",.52,.42,.012,0,.24,.576,.004),n.r("chr",[-.24,.71,.612],[.24,.71,.612],.01);for(let t of[-1,1])n.r("chr",[t*.22,.71,.612],[t*.22,.71,.57],.006);for(let t=0;t<5;t++)n.at(-.22+t*.11,.8,.572,()=>n.c("blk",.019,.022,.03,0,0,0,14),0,Ft/2);for(let[t,e,i]of[[-.15,.17,.09],[.15,.17,.075],[-.15,.42,.075],[.15,.42,.1]]){n.c("blk",i*.42,i*.5,.012,t,.892,e,16);for(let s=0;s<2;s++)n.b("blk",s?.012:i*2.1,.01,s?i*2.1:.012,t,.905,e,.003)}n.b("chr",.52,.09,.01,0,.12,.574,.003),n.box(.6,.6,0,.3,0,.9)});J("Вытяжка каминная|60×48×90","Кухня","кухонная над плитой",et("chr",["Чёрная","blk"],["Белая","white"]),n=>{n.b("chr",.6,.05,.48,0,1.6,.24,.004);let e=new er(.19,.4,.2,4,1).rotateY(Ft/4).scale(1,1,.78);e.computeVertexNormals(),n.add("chr",e.toNonIndexed(),0,1.75,.21),n.b("chr",.26,.66,.24,0,1.84,.13,.003),n.b("lamp",.3,.004,.03,0,1.597,.38,.001);for(let i of[-1,1])n.b("metal",.26,.004,.3,i*.14,1.597,.2,.001);for(let i=0;i<4;i++)n.b("blk",.018,.008,.004,-.045+i*.03,1.621,.481,.001)},Mi);J("Холодильник двухкамерный|60×66×200","Кухня","техника морозильник",et("chr",["Белый","white"],["Чёрный","blk"]),n=>{n.b("blk",.56,.04,.56,0,0,.3,.002),n.b("metal",.595,1.96,.58,0,.04,.29,.006),n.b("chr",.6,.66,.065,0,.045,.62,.012),n.b("chr",.6,1.27,.065,0,.72,.62,.012),n.b("blk",.016,.4,.012,-.27,.28,.655,.004).b("blk",.016,.6,.012,-.27,.78,.655,.004),n.b("scr",.1,.04,.004,.18,1.75,.653,.002),n.box(.6,.66,0,.33,0,2)});J("Посудомоечная машина|60×62×86","Кухня","техника встроенная посудомойка",et("white",["Стальная","chr"],["Чёрная","blk"]),n=>{oo(n,.6,"white"),n.b("white",.595,.62,.022,0,.1,.562,.006),n.b("scr",.595,.09,.022,0,.725,.562,.004),n.r("chr",[-.24,.69,.6],[.24,.69,.6],.008);for(let t of[-1,1])n.r("chr",[t*.22,.69,.6],[t*.22,.69,.57],.005);n.b("lamp",.02,.006,.002,.2,.767,.574,.001),n.box(.6,.62,0,.31,0,.86)});_n(500);J("Телевизор 55 дюймов|123×6×71","ТВ","тв экран плоский на стену",[],n=>{n.b("blk",1.23,.71,.03,0,.95,.045,.006),n.b("scr",1.212,.69,.004,0,.963,.0605,.001),n.b("blk",.4,.4,.03,0,1.1,.015,.004),n.t("blk",[[.1,1.12,.02],[.12,.98,.012],[.1,.96,.012]],.005,3,5)},Mi);J("Стиральная машина|60×58×85","Техника","стиралка прачечная ванная",et("white",["Серебристая","chr"],["Графит","graf"]),n=>{let t="white";n.b(t,.6,.83,.54,0,.02,.27,.012),n.b("blk",.56,.02,.5,0,0,.27,.002),n.b("scr",.3,.07,.006,.12,.74,.541,.003),n.b(t,.17,.09,.008,-.19,.73,.541,.004),n.at(0,.775,.54,()=>n.c("chr",.03,.032,.02,-.055,0,0,20),0,Ft/2),n.at(0,.41,.54,()=>{n.l("chr",[[.145,0],[.19,0],[.2,.012],[.185,.03],[.15,.028],[.14,.01]],0,0,0,32),n.l("scr",[[.148,.012],[.1,-.03+.05],[0,.03]],0,0,0,28)},0,Ft/2),n.b("chr",.02,.08,.012,.178,.37,.575,.004),n.b(t,.13,.09,.008,.2,.05,.541,.003),n.box(.6,.58,0,.29,0,.85)});J("Кондиционер настенный|85×21×29","Техника","сплит система климат охлаждение",et("white",["Серый","#8d8c88"],["Чёрный","blk"]),n=>{n.b("white",.85,.29,.19,0,2.3,.095,.035),n.b("blk",.72,.012,.05,0,2.315,.172,.003),n.at(0,2.318,.18,()=>n.b("white",.74,.008,.07,0,0,0,.003),0,.5);for(let t=0;t<9;t++)n.b("blk",.7,.003,.008,0,2.588,.03+t*.014,.001);n.b("lamp",.014,.006,.002,.32,2.4,.191,.001)},Mi);J("Микроволновка|48×36×28","Прибор","печь свч кухня",et("blk",["Белая","white"],["Стальная","chr"]),n=>{n.b("blk",.48,.265,.34,0,.012,-.008,.008),n.b("scr",.34,.23,.008,-.06,.03,.165,.003),n.b("chr",.012,.2,.018,.12,.045,.177,.004),n.b("scr",.09,.035,.004,.18,.225,.164,.001);for(let t=0;t<4;t++)for(let e=0;e<3;e++)n.b("chr",.02,.016,.004,.152+e*.028,.09+t*.03,.164,.002);n.q4(.2,.13,(t,e)=>n.c("blk",.012,.012,.014,t,0,e-.01,8)),n.box(.48,.34,0,0,0,.28)});J("Чайник электрический|22×16×24","Прибор","кухня кипяток",et("chr",["Белый","white"],["Чёрный","blk"]),n=>{n.c("blk",.078,.08,.018,-.02,0,0,24),n.l("chr",[[0,.02],[.074,.02],[.078,.04],[.066,.14],[.058,.205],[.05,.215],[0,.217]],-.02,0,0,26),n.o("blk",.012,-.02,.226,0,1,10),n.t("blk",[[.035,.2,0],[.095,.2,0],[.105,.13,0],[.085,.07,0],[.055,.06,0]],.0095,5,8),n.at(-.075,.185,0,()=>n.b("chr",.035,.024,.03,0,0,0,.009),0,0,.5),n.box(.2,.16,0,0,0,.24)});J("Кофемашина|26×42×36","Прибор","кофе эспрессо капучино кухня",et("blk",["Стальная","chr"],["Белая","white"]),n=>{n.b("blk",.26,.33,.26,0,.03,-.08,.014),n.b("blk",.26,.14,.4,0,.22,-.01,.014),n.b("blk",.26,.035,.42,0,0,0,.008),n.b("chr",.2,.006,.13,0,.035,.12,.002);for(let t=0;t<7;t++)n.b("blk",.18,.003,.005,0,.04,.07+t*.016,.001);n.b("scr",.14,.05,.005,0,.29,.19,.002);for(let t of[-1,1])n.c("chr",.008,.007,.04,t*.02,.185,.12,10);n.b("chr",.07,.03,.06,0,.21,.12,.006),n.l("white",[[0,.042],[.02,.042],[.034,.075],[.036,.095],[.032,.095],[.02,.05]],0,0,.12,16),n.b("scr",.2,.02,.16,0,.36-.02,-.09,.004),n.box(.26,.42,0,0,0,.36)});J("Пылесос вертикальный|26×24×115","Техника","беспроводной уборка",et("graf",["Белый","white"],["Синий","blue"]),n=>{n.b("graf",.26,.05,.1,0,0,.06,.014),n.b("blk",.22,.018,.02,0,.006,.112,.004),n.at(0,.05,.03,()=>{n.r("chr",[0,0,0],[0,.68,0],.017,.017,12),n.c("graf",.04,.04,.15,0,.66,.02,18),n.c("glass",.048,.048,.13,0,.71,.062,18),n.b("graf",.06,.1,.1,0,.82,0,.02),n.t("blk",[[0,.9,-.03],[0,1.02,-.02],[0,1.06,.05],[0,.98,.1],[0,.88,.09]],.014,4,8)},0,-.05),n.box(.26,.2,0,0,0,1.1)});J("Монитор с клавиатурой|62×44×47","Прибор","компьютер экран рабочий стол",[],n=>{n.b("blk",.62,.36,.022,0,.11,-.1,.005),n.b("scr",.606,.338,.003,0,.125,-.088,.001),n.b("metal",.05,.24,.018,0,.01,-.13,.005),n.b("metal",.24,.012,.18,0,0,-.12,.005),n.b("blk",.43,.016,.13,-.06,0,.14,.006);for(let t=0;t<5;t++)n.b("graf",.41,.006,.02,-.06,.014,.09+t*.024,.002);n.s("blk",.06,.032,.1,.24,0,.14,.015,.004),n.box(.62,.42,0,0,0,.47)});_n(510);var $a=[["Чёрная","blk"],["Бежевая","cream"]],Vh=(n,t,e,i,s=1)=>{let r=[[0,0],[.1,0],[.13,.04],[.15,.14],[.182,.23],[.187,.25],[.18,.262],[.15,.262],[.14,.245],[.11,.13],[.05,.07],[0,.065]].map(([o,a])=>[o,a*s]);n.add(t,new Zn(r.map(o=>new it(...o)),28).scale(1,1,1.32),0,e,i)},Td=(n,t,e,i)=>n.add(t,new Zn([[0,.026],[.17,.026],[.186,.018],[.188,.006],[.18,0],[0,0]].reverse().map(s=>new it(...s)),28).scale(1,1,1.32),0,e,i);J("Унитаз напольный с бачком|37×66×80","Сантехника","туалет компакт санузел",et("cer",...$a),n=>{Vh(n,"cer",.14,.4),n.b("cer",.2,.2,.42,0,0,.32,.05),Td(n,"cer",.405,.4),n.b("cer",.34,.04,.12,0,.37,.12,.015),n.b("cer",.37,.36,.17,0,.41,.085,.028),n.b("cer",.38,.03,.18,0,.765,.09,.012),n.c("chr",.022,.022,.008,0,.794,.09,18),n.box(.37,.66,0,.33,0,.42).box(.37,.18,0,.09,.42,.8)});J("Унитаз подвесной|37×54×105","Сантехника","туалет инсталляция санузел",et("cer",...$a),n=>{Vh(n,"cer",.15,.29),n.b("cer",.3,.2,.2,0,.2,.1,.04),Td(n,"cer",.416,.29),n.b("white",.25,.16,.012,0,.89,.006,.004);for(let t of[-1,1])n.b("chr",.08,.09,.008,t*.05,.925,.013,.004);n.box(.37,.54,0,.27,.1,.45)});J("Биде подвесное|37×54×42","Сантехника","санузел гигиена",et("cer",...$a),n=>{Vh(n,"cer",.1,.29),n.b("cer",.33,.22,.2,0,.14,.1,.04),n.c("chr",.018,.02,.035,0,.355,.09,14),n.r("chr",[0,.385,.09],[0,.4,.19],.011,.01,10),n.r("chr",[0,.39,.09],[0,.42,.06],.006),n.box(.37,.54,0,.27,.1,.42)});var Ed=(n,t,e,i,s=.5,r=.38)=>{n.add("cer",new Zn([[0,.035],[.12,.04],[.2,.08],[.235,.125],[.245,.13],[.25,.12],[.22,.05],[.15,0],[0,0]].reverse().map(o=>new it(...o)),30).scale(s/.5,1,r/.5),t,e,i),n.c("chr",.02,.02,.004,t,e+.037,i,14),n.c("chr",.018,.02,.14,t,e-.005,i-r/2-.035,14),n.r("chr",[t,e+.125,i-r/2-.035],[t,e+.115,i-r/2+.1],.011,.009,10),n.r("chr",[t,e+.135,i-r/2-.035],[t,e+.17,i-r/2-.055],.006)},Ad=et("oakp",["Белая","white"],["Орех","wal"]);J("Умывальник с тумбой|80×48×100","Сантехника","раковина ванная мойдодыр",Ad,n=>{n.b("oakp",.78,.44,.45,0,.32,.225,.005),n.b("white",.8,.03,.48,0,.76,.24,.008),Ed(n,0,.79,.27,.5,.36);for(let t=0;t<2;t++)n.b("oakp",.774,.212,.018,0,.324+t*.218,.459,.005),n.b("blk",.2,.01,.014,0,.522+t*.218,.468,.003);n.box(.8,.48,0,.24,.3,.92)});J("Умывальник двойной с тумбой|120×50×100","Сантехника","раковина две ванная",Ad,n=>{n.b("oakp",1.18,.44,.47,0,.32,.235,.005),n.b("marb",1.2,.03,.5,0,.76,.25,.008);for(let t of[-1,1]){Ed(n,t*.3,.79,.29,.46,.36);for(let e=0;e<2;e++)n.b("oakp",.584,.212,.018,t*.295,.324+e*.218,.479,.005),n.b("brass",.16,.01,.014,t*.295,.522+e*.218,.488,.003)}n.box(1.2,.5,0,.25,.3,.92)});var ly=(n,t,e,i,s)=>n.add(t,new Zn([[0,0],[.36,0],[.42,.03],[.47,s*.6],[.495,s-.03],[.5,s-.012],[.49,s],[.46,s],[.45,s-.02],[.42,s*.55],[.36,.17],[.25,.13],[0,.125]].map(r=>new it(...r)),44).scale(e,1,i));J("Ванна отдельностоящая|170×78×58","Ванна","овальная ванная комната",et("cer",...$a),n=>{ly(n,"cer",1.7,.78,.58),n.c("chr",.03,.03,.004,0,.13,0,16),n.box(1.6,.7,0,0,0,.58)});J("Ванна встроенная с экраном|170×75×57","Ванна","акриловая прямоугольная ванная комната",et("white",["Плитка","stone"],["Дерево","oakp"]),n=>{n.b("white",1.68,.5,.02,0,.03,.725,.004);for(let e of[-1,1])n.b("white",.02,.5,.7,e*.83,.03,.37,.004);n.b("blk",1.64,.04,.68,0,0,.36,.002);for(let[e,i,s,r]of[[1.7,.07,0,.035],[1.7,.07,0,.715]])n.b("cer",e,.04,i,s,.57-.04,r,.012);for(let e of[-1,1])n.b("cer",.12,.04,.62,e*.79,.57-.04,.375,.012);n.b("cer",1.4,.02,.52,0,.12,.375,.008);for(let e of[-1,1])n.at(e*.72,.13,.375,()=>n.b("cer",.02,.44,.6,0,0,0,.006),0,0,-e*.05),n.at(0,.13,.375+e*.285,()=>n.b("cer",1.44,.42,.02,0,0,0,.006),0,e*.08);n.c("chr",.028,.028,.004,.5,.14,.375,14),n.box(1.7,.75,0,.375,0,.57)});J("Душевая кабина|90×90×205","Ванна","душ стекло поддон угловая",et("chr",["Чёрный профиль","blk"],["Золотистый профиль","brass"]),n=>{n.b("white",.9,.12,.9,0,0,.45,.02),n.c("chr",.045,.045,.004,0,.12,.45,18);for(let[t,e]of[[-.44,.01],[.44,.01],[-.44,.88],[.44,.88]])n.b("chr",.022,1.92,.022,t,.12,e,.004);for(let t of[.88])n.b("chr",.88,.025,.022,0,2.025,t,.004);for(let t of[-1,1])n.b("chr",.022,.025,.88,t*.44,2.025,.445,.004);n.b("glass",.006,1.88,.84,.44,.13,.445,.001),n.b("glass",.006,1.88,.84,-.44,.13,.445,.001),n.b("glass",.42,1.88,.006,-.215,.13,.88,.001).b("glass",.42,1.88,.006,.215,.13,.888,.001),n.b("chr",.012,.3,.02,.02,1,.905,.004),n.r("chr",[0,.95,.03],[0,1.95,.03],.01),n.t("chr",[[0,1.95,.03],[0,1.99,.08],[0,1.985,.3],[0,1.96,.34]],.01,4,8),n.c("chr",.11,.11,.012,0,1.94,.34,26),n.b("chr",.22,.04,.05,0,1.08,.04,.012),n.box(.9,.9,0,.45,0,2.05)});J("Полотенцесушитель лесенка|50×11×80","Сантехника","ванная батарея",et("chr",["Чёрный","blk"],["Белый","white"]),n=>{for(let t of[-1,1]){n.r("chr",[t*.235,1,.08],[t*.235,1.8,.08],.014,.014,10);for(let e of[1.08,1.72])n.r("chr",[t*.235,e,0],[t*.235,e,.08],.009)}for(let t of[1.06,1.13,1.2,1.38,1.45,1.52,1.68,1.75])n.r("chr",[-.235,t,.08],[.235,t,.08],.0095);n.s("linen",.3,.42,.034,0,1.13,.084,.014,.004)},Mi);J("Шкаф с зеркалом в ванную|80×16×70","Сантехника","зеркальный навесной полка подсветка",et("white",["Дуб","oakp"],["Чёрный","blk"]),n=>{n.b("white",.8,.7,.14,0,1.25,.07,.004);for(let t of[-1,1])n.b("mir",.394,.66,.012,t*.199,1.27,.147,.002);n.b("lamp",.76,.012,.012,0,1.944,.15,.002)},Mi);_n(530);var hr={up:1,hu:1},Rd=n=>et(n,...[["Чёрная","blk"],["Латунь","brass"],["Хром","chr"],["Белая","white"]].filter(t=>t[1]!=n).slice(0,2)),sn=3.1,Hh=(n,t,e=0,i=0,s=.06)=>n.c(t,s,s,.025,e,sn-.025,i,20);J("Люстра на шесть ламп|80×80×70","Люстра","потолок гостиная рожки классическая",Rd("brass"),n=>{Hh(n,"brass"),n.r("brass",[0,2.55,0],[0,sn,0],.008),n.o("brass",.05,0,2.55,0,1.2,16),n.o("brass",.022,0,2.47,0,1,12);for(let t=0;t<6;t++){let e=t*Ft/3,i=Math.cos(e),s=Math.sin(e);n.t("brass",[[i*.04,2.54,s*.04],[i*.16,2.46,s*.16],[i*.29,2.48,s*.29],[i*.335,2.58,s*.335]],.007,4,7),n.c("brass",.026,.018,.02,i*.335,2.575,s*.335,14),n.l("lamp",[[.018,0],[.035,.02],[.055,.07],[.06,.13]],i*.335,2.595,s*.335,16)}},hr);J("Подвес над столом|40×40×110","Люстра","потолок кухня обеденный колокол",et("blk",["Латунь","brass"],["Белый","white"]),n=>{Hh(n,"blk"),n.r("blk",[0,2.28,0],[0,sn,0],.004,.004,6),n.l("blk",[[.2,0],[.198,.02],[.16,.12],[.07,.2],[.03,.235],[.025,.27],[0,.272]],0,2,0,30),n.l("white",[[.03,.22],[.068,.19],[.155,.115],[.195,.018],[.2,0]],0,2,0,30),n.o("lamp",.05,0,2.09,0,1.1,16)},hr);J("Подвесы, три шара|90×22×100","Люстра","потолок кухня остров стекло",Rd("brass"),n=>{n.b("brass",.8,.025,.07,0,sn-.025,0,.006),[[-.34,.62],[0,.78],[.34,.52]].forEach(([t,e])=>{n.r("blk",[t,sn-e,0],[t,sn,0],.0035,.0035,6),n.c("brass",.022,.03,.05,t,sn-e-.01,0,14),n.o("lamp",.085,t,sn-e-.09,0,1,20)})},hr);J("Люстра-кольцо|80×80×90","Люстра","потолок светодиодная современная led гостиная",et("blk",["Латунь","brass"],["Белая","white"]),n=>{Hh(n,"blk",0,0,.08);for(let[t,e]of[[.39,2.25],[.26,2.5]]){n.at(0,e,0,()=>{n.l("blk",[[t-.008,0],[t+.008,0],[t+.008,.045],[t-.008,.045],[t-.008,0]],0,0,0,44),n.l("lamp",[[t-.009,.04],[t-.0095,.022],[t-.009,.005]],0,0,0,44)});for(let i=0;i<3;i++){let s=i*2*Ft/3+t;n.r("blk",[Math.cos(s)*t,e+.045,Math.sin(s)*t],[Math.cos(s)*.03,sn-.02,Math.sin(s)*.03],.0015,.0015,4)}}},hr);J("Светильник потолочный плоский|45×45×9","Люстра","плафон коридор спальня накладной",et("white",["Чёрный","blk"],["Дерево","oakp"]),n=>{n.c("white",.225,.225,.05,0,sn-.05,0,36),n.l("lamp",[[0,-.09],[.1,-.086],[.18,-.07],[.212,-.05]],0,sn,0,36)},hr);J("Трек с прожекторами|120×12×18","Люстра","потолок споты трековый галерея",et("blk",["Белый","white"]),n=>{n.b("blk",1.2,.03,.035,0,sn-.03,0,.003);for(let t=0;t<4;t++){let e=-.45+t*.3;n.b("blk",.06,.02,.03,e,sn-.05,0,.003),n.at(e,sn-.115,0,()=>{n.c("blk",.03,.03,.11,0,-.055,0,18),n.c("lamp",.025,.025,.002,0,-.057,0,16)},t%2?.6:-.5,t%2?.5:-.45)}},hr);J("Торшер с абажуром|45×45×160","Торшер","напольный лампа гостиная чтение",et("blk",["Латунь","brass"],["Дерево","wood"]),n=>{n.l("blk",[[0,0],[.14,0],[.14,.012],[.03,.028],[.012,.05]],0,0,0,28),n.r("blk",[0,.03,0],[0,1.33,0],.009,.009,10),n.l("linen",[[.225,1.3],[.17,1.6]],0,0,0,32),n.l("lamp",[[.168,1.598],[.222,1.302]],0,0,0,32),wd(n,0,-.12,.1,.085),n.o("lamp",.045,0,1.42,0,1.2,14),n.box(.3,.3,0,0,0,1.6)});J("Торшер дуга|120×40×200","Торшер","напольный лампа над диваном гостиная",et("chr",["Чёрный","blk"],["Латунь","brass"]),n=>{n.b("marbd",.3,.06,.3,.45,0,0,.008),n.t("chr",[[.45,.06,0],[.45,1.1,0],[.36,1.65,0],[.1,1.95,0],[-.2,1.93,0],[-.4,1.72,0]],.012,5,10),n.l("chr",[[.19,-.14],[.185,-.11],[.13,-.03],[.04,.01],[0,.012]],-.4,1.71,0,30),n.l("white",[[.04,0],[.128,-.035],[.183,-.115],[.19,-.14]],-.4,1.71,0,30),n.o("lamp",.045,-.4,1.63,0,1,14),n.box(.3,.3,.45,0,0,1.2)});J("Лампа настольная с абажуром|32×32×50","Лампа","ночник прикроватная тумба спальня",et("cer",["Терракота","clay"],["Синяя","blue"]),n=>{n.l("cer",[[0,0],[.06,0],[.065,.012],[.05,.03],[.085,.09],[.09,.14],[.055,.21],[.02,.24],[.016,.27]],0,0,0,24),n.r("brass",[0,.26,0],[0,.32,0],.008),n.l("linen",[[.16,.28],[.11,.5]],0,0,0,28),n.l("lamp",[[.108,.498],[.157,.282]],0,0,0,28),wd(n,0,-.06,.08,.08),n.o("lamp",.03,0,.37,0,1.2,12),n.box(.3,.3,0,0,0,.5)});J("Лампа рабочая на шарнире|45×18×55","Лампа","настольная письменный стол школьник",et("blk",["Белая","white"],["Горчичная","must"]),n=>{n.c("blk",.085,.09,.02,.13,0,0,24),n.r("blk",[.13,.02,0],[.19,.3,0],.007),n.o("blk",.013,.19,.3,0,1,10),n.r("blk",[.19,.3,0],[-.09,.5,0],.007),n.o("blk",.013,-.09,.5,0,1,10),n.at(-.13,.46,0,()=>{n.l("blk",[[.075,-.07],[.07,-.05],[.045,0],[.025,.05],[0,.055]],0,0,0,22),n.c("lamp",.062,.062,.003,0,-.062,0,18)},0,0,-.45),n.box(.42,.18,0,0,0,.5)});_n(550);var lo=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t;let s=7;e(i.getContext("2d"),n,t,()=>(s=s*16807%2147483647)/2147483647);let r=new tr(i);r.colorSpace=Ye,r.anisotropy=8;let o=new Cn({map:r,roughness:.9});return o.userData.own=1,o},vs=(n,t)=>(dn[n]||(dn[n]=t()),n),Cd=(n,t,e,i,s=26e3)=>{for(let r=0;r<s;r++)n.fillStyle=i()<.5?"rgba(40,30,20,.09)":"rgba(255,250,240,.10)",n.fillRect(i()*t,i()*e,1.5,3)},cy=()=>vs("rugA",()=>lo(768,512,(n,t,e,i)=>{n.fillStyle="#d9cdb8",n.fillRect(0,0,t,e);for(let[s,r]of[[22,"#7d5a44"],[34,"#d9cdb8"],[60,"#a9785a"],[66,"#e4dac7"]])n.fillStyle=r,n.fillRect(s,s,t-2*s,e-2*s);n.lineWidth=5;for(let s=0;s<8;s++)for(let r=0;r<5;r++){let o=118+s*76,a=104+r*76;n.strokeStyle="#a9785a",n.beginPath(),n.moveTo(o,a-30),n.lineTo(o+30,a),n.lineTo(o,a+30),n.lineTo(o-30,a),n.closePath(),n.stroke(),n.fillStyle=(s+r)%2?"#54707a":"#c49a55",n.fillRect(o-7,a-7,14,14)}Cd(n,t,e,i)})),hy=()=>vs("rugB",()=>lo(512,512,(n,t,e,i)=>{n.fillStyle="#8f8b80",n.fillRect(0,0,t,e);for(let s=256;s>0;s-=32)n.fillStyle=s/32%2?"#c9c2b2":"#8c9a8c",n.beginPath(),n.arc(256,256,s,0,7),n.fill();Cd(n,t,e,i)})),uy=()=>vs("artA",()=>lo(384,512,(n,t,e,i)=>{n.fillStyle="#e9e0d0",n.fillRect(0,0,t,e),[["#c98a5e",.62,.3,92],["#51707a",.36,.52,120],["#d9b778",.66,.7,104],["#2f3f45",.45,.82,64]].forEach(([s,r,o,a])=>{n.globalAlpha=.88,n.fillStyle=s,n.beginPath(),n.ellipse(t*r,e*o,a,a*.8,.4,0,7),n.fill()}),n.globalAlpha=1,n.strokeStyle="#2c2a27",n.lineWidth=3;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(40,e*.3+s*90),n.bezierCurveTo(t*.4,e*.1+s*110,t*.5,e*.6+s*40,t-40,e*.35+s*80),n.stroke();for(let s=0;s<5e3;s++)n.fillStyle=`rgba(90,70,50,${i()*.07})`,n.fillRect(i()*t,i()*e,2,2)})),fy=()=>vs("artB",()=>lo(768,512,(n,t,e,i)=>{let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#b7ccd6"),s.addColorStop(.5,"#efdcc0"),n.fillStyle=s,n.fillRect(0,0,t,e),[["#93a9ae",.5,60],["#6d8a86",.62,50],["#4c6b62",.74,44],["#33493f",.87,30]].forEach(([r,o,a],l)=>{n.fillStyle=r,n.beginPath(),n.moveTo(0,e);for(let h=0;h<=t;h+=8)n.lineTo(h,e*o-Math.sin(h*.009*(l+1)+l*2)*a*.6-Math.sin(h*.023+l)*a*.4);n.lineTo(t,e),n.fill()});for(let r=0;r<7e3;r++)n.fillStyle=`rgba(${i()<.5?"255,250,240":"40,50,50"},${i()*.07})`,n.fillRect(i()*t,i()*e,3,2)})),dy=()=>vs("dial",()=>lo(256,256,(n,t)=>{n.fillStyle="#f6f2ea",n.fillRect(0,0,t,t),n.translate(128,128),n.fillStyle="#24211e";for(let e=0;e<60;e++)n.save(),n.rotate(e*Ft/30),n.fillRect(e%5?-1:-3,-116,e%5?2:6,e%5?7:20),n.restore()})),Pd=(n,t,e,i,s,r,o)=>n.add(t,new Yn(e,i),s,r,o);J("Ковёр с рисунком|300×200×1","Ковёр","палас гостиная спальня",[],n=>{n.b("sand",3,.009,2,0,0,0,.003),n.add(cy(),new Yn(2.985,1.985).rotateX(-Ft/2),0,.0098,0);for(let t of[-1,1])for(let e=0;e<40;e++)n.add("linen",new Yn(.03,.014).rotateX(-Ft/2),t*1.512,.004,-.97+e*.0497)},{flat:1});J("Ковёр круглый|160×160×1","Ковёр","палас детская спальня",[],n=>{n.c("grey",.8,.8,.009,0,0,0,48),n.add(hy(),new $r(.795,48).rotateX(-Ft/2),0,.0098,0)},{flat:1});var Gh=(n,t,e,i,s,r,o=.025,a=0)=>{for(let l of[-1,1])n.b(t,o,i,.028,s+l*(e-o)/2,r,a+.014,.004),n.b(t,e-2*o,o,.028,s,l>0?r+i-o:r,a+.014,.004)},Ya=n=>et(n,...[["Дуб","oakp"],["Чёрная рама","blk"],["Латунь","brass"]].filter(t=>t[1]!=n));J("Картина абстракция|60×3×80","Картина","постер стена рама",Ya("blk"),n=>{Gh(n,"blk",.6,.8,0,1.2),Pd(n,uy(),.555,.755,0,1.6,.014)},Mi);J("Картина пейзаж|120×3×80","Картина","горы постер стена рама гостиная",Ya("oakp"),n=>{Gh(n,"oakp",1.2,.8,0,1.2),Pd(n,fy(),1.155,.755,0,1.6,.014)},Mi);J("Часы настенные|35×4×35","Декор","время стена кухня",Ya("blk"),n=>{n.at(0,1.7,0,()=>{n.l("blk",[[0,0],[.17,0],[.175,.008],[.175,.032],[.168,.038],[.16,.034],[.158,.02]],0,0,0,40),n.add(dy(),new $r(.159,40).rotateX(-Ft/2),0,.022,0),n.at(0,.026,0,()=>{n.b("blk",.01,.003,.085,0,0,-.035,.001)},-1),n.at(0,.029,0,()=>n.b("blk",.007,.003,.125,0,0,-.055,.001),1),n.c("brass",.009,.009,.008,0,.026,0,12)},0,Ft/2)},Mi);J("Зеркало напольное|60×32×170","Зеркало","в полный рост спальня прихожая",Ya("oakp"),n=>{n.at(0,0,.1,()=>{Gh(n,"oakp",.6,1.7,0,0,.03),n.b("mir",.545,1.645,.006,0,.027,.014,.001),n.b("blk",.56,1.66,.006,0,.02,.004,.001)},0,-.09);for(let t of[-1,1])n.r("oakp",[t*.24,0,-.2],[t*.24,1.25,-.02],.012);n.box(.6,.32,0,0,0,1.7)});J("Ваза с ветками|35×35×75","Мелочи","цветы сухоцветы стол полка",et("cer",["Терракота","clay"],["Чёрная","blk"]),n=>{n.l("cer",[[0,0],[.05,0],[.075,.05],[.085,.12],[.06,.2],[.03,.245],[.036,.27],[.03,.27],[.024,.245]],0,0,0,26);for(let t=0;t<9;t++){let e=t*2.4,i=.05+.1*(t%3)/2,s=.5+.2*(t*7%5)/5;n.t("oakd",[[0,.24,0],[Math.cos(e)*i*.4,.24+(s-.24)*.5,Math.sin(e)*i*.4],[Math.cos(e)*i,s,Math.sin(e)*i]],.0022,3,4);for(let r=0;r<4;r++){let o=.55+r*.14;n.o("linen",.013,Math.cos(e)*i*o+.012*Math.cos(r*2),.24+(s-.24)*o+.02,Math.sin(e)*i*o+.012*Math.sin(r*2),1.5,6)}}n.box(.18,.18,0,0,0,.3)});J("Подушки декоративные, пара|75×32×44","Мелочи","диван кровать подушка",et("must",["Синяя","blue"],["Терракотовая","clay"]),n=>{n.at(-.14,0,0,()=>n.s("must",.45,.43,.14,0,0,0,.068,.05),.08,-.2),n.at(.18,0,.06,()=>n.s("bcl",.4,.38,.13,0,0,0,.062,.045),-.14,-.32),n.box(.75,.3,0,0,0,.42)});J("Свечи на подносе|30×20×22","Мелочи","подсвечник стол уют",et("brass",["Чёрный поднос","blk"],["Дерево","oakp"]),n=>{n.add("brass",new Zn([[0,0],[.45,0],[.5,.012],[.49,.018],[.47,.008],[0,.007]].map(t=>new it(...t)),36).scale(.3,1,.2));for(let[t,e,i,s]of[[-.07,0,.034,.18],[.01,.03,.034,.12],[.075,-.015,.034,.08]])n.c("linen",i,i,s,t,.008,e,18),n.r("blk",[t,s+.006,e],[t,s+.018,e],.0012,.0012,4),n.o("lamp",.0065,t,s+.026,e,2,8);n.box(.3,.2,0,0,0,.2)});J("Фикус в кашпо|75×75×170","Растение","цветок дерево горшок зелень",et("pot",["Чёрное кашпо","blk"],["Терракота","clay"]),n=>{n.l("pot",[[0,0],[.13,0],[.155,.02],[.18,.32],[.175,.33],[.16,.33],[.155,.29],[0,.29]],0,0,0,28),n.c("oakd",.154,.154,.01,0,.285,0,20);let t=[],e=11,i=()=>(e=e*16807%2147483647)/2147483647;for(let c=0;c<3;c++){let u=c*2.1,f=[[0,.29,0],[Math.cos(u)*.05,.7,Math.sin(u)*.05],[Math.cos(u)*.13,1.15+c*.13,Math.sin(u)*.13]];n.t("oakd",f,.011-.002*c,4,6);for(let d=0;d<26;d++){let p=.35+i()*.65,x=i()*6.3,g=.1+i()*.17;t.push([f[2][0]*p+Math.cos(x)*g,.29+(f[2][1]-.29)*p+i()*.22,f[2][2]*p+Math.sin(x)*g,x,.3+i()*.7])}}let s=[],r=.2,o=.055,a=[[0,0,0],[o,.012,.35],[o*.75,0,.72],[0,-.02,1],[-o*.75,0,.72],[-o,.012,.35]],l=[0,-.008,.5];for(let[c,u,f,d,p]of t){let x=Math.cos(d),g=Math.sin(d),m=Math.cos(p*.9),M=Math.sin(p*.9),_=([b,T,S])=>{let C=S*r*m+T*M,A=T*m-S*r*M*.55+S*r*.25;return[c+x*C-g*b,u+A,f+g*C+x*b]};for(let b=0;b<6;b++)s.push(..._(l),..._(a[(b+1)%6]),..._(a[b]))}let h=new _e;h.setAttribute("position",new qt(s,3)),h.computeVertexNormals(),n.add("leaf",h),n.box(.36,.36,0,0,0,1.2)});_n(570);var rn={yd:1},vd=(n,t,e=12)=>Array.from({length:e},(i,s)=>[Math.cos(s/e*2*Ft)*n,t,Math.sin(s/e*2*Ft)*n]),Oh=(n,t,e,i,s,r,o,a=0,l=Math.round(i/.045))=>n.at(s,r,o,()=>{n.b(t,e-.01,i,.016,0,0,0,.004);for(let h=0;h<l;h++)n.b(t,e,i/l*.72,.03,0,h*i/l,0,.012)},a),Id=et("taupe",["Тёмное","graf"],["Светлое","linen"]),Ld=(n,t,e)=>{let i="taupe";Oh(n,i,t-.06,.24,0,.08,.78/2-.02),Oh(n,i,t-.06,.58,0,.08,-.78/2+.03);for(let o of[-1,1])Oh(n,i,.78-.04,.5,o*(t/2-.03),.08,0,Ft/2),n.b(i,.09,.03,.78,o*(t/2-.045),.57,0,.012);n.b(i,t-.1,.03,.78-.08,0,.26,0,.004);let r=t-.14;for(let o=0;o<e;o++){let a=-r/2+r/e*(o+.5);n.s("bcl",r/e-.01,.14,.64,a,.29,.03,.045,.016),n.at(a,.42,-.25,()=>n.s("bcl",r/e-.03,.38,.14,0,0,0,.055,.025),0,-.17)}n.q4(t/2-.05,.78/2-.05,(o,a)=>n.c("blk",.018,.015,.09,o,0,a,8)),n.box(t,.78,0,0,0,.6)};J("Диван садовый плетёный|180×78×82","Диван","ротанг терраса веранда мебель улица",Id,n=>Ld(n,1.8,2),rn);J("Кресло садовое плетёное|85×78×82","Кресло","ротанг терраса веранда мебель улица",Id,n=>Ld(n,.85,1),rn);J("Стол садовый из досок|180×85×75","Стол","терраса обеденный дача улица деревянный",et("wood",["Тёмный","oakd"],["Серый","grey"]),n=>{for(let t=0;t<6;t++)n.b("wood",1.8,.035,.134,0,.715,-.355+t*.142,.007);for(let t of[-1,1]){for(let e of[-1,1])n.r("wood",[t*.68,0,e*.36],[t*.68,.7,e*.13],.035,.035,4);n.b("wood",.05,.07,.72,t*.68,.645,0,.007),n.b("wood",.05,.07,.6,t*.68,.3,0,.007)}n.b("wood",1.36,.07,.04,0,.31,0,.007),n.box(1.8,.85,0,0,.62,.75,{tb:1}).box(1.45,.3,0,0,0,.62,{tb:1})},rn);J("Стул садовый металлический|52×56×84","Стул","терраса кафе улица",et("blk",["Белый","white"],["Зелёный","sofa"]),n=>{n.q4(.2,.2,(t,e,i,s)=>n.r("blk",[t+i*.03,0,e+s*.04],[t,.44,e],.011,.011,8));for(let t=0;t<8;t++)n.b("blk",.44,.012,.038,0,.44,-.19+t*.055,.004);n.at(0,.44,-.2,()=>{n.t("blk",[[-.21,0,0],[-.21,.3,0],[-.14,.4,0],[.14,.4,0],[.21,.3,0],[.21,0,0]],.011,3,8);for(let t=0;t<6;t++)n.r("blk",[-.14+t*.056,.02,0],[-.14+t*.056,.39,0],.005,.005,6)},0,-.18);for(let t of[-1,1])n.t("blk",[[t*.22,.44,.17],[t*.24,.63,.15],[t*.24,.65,-.05],[t*.21,.65,-.24]],.01,3,7);n.box(.5,.5,0,0,0,.5)},rn);J("Лежак с матрасом|70×195×90","Кресло","шезлонг бассейн загорать улица",et("white",["Бежевый матрас","bcl"],["Синий матрас","blue"]),n=>{for(let t of[-1,1])n.b("wood",.05,.07,1.9,t*.32,.24,0,.01);for(let t=0;t<8;t++)n.b("wood",.6,.02,.09,0,.3,-.18+t*.15,.005);n.q4(.31,.8,(t,e)=>n.b("wood",.05,.26,.06,t,0,e,.01)),n.s("white",.62,.08,1.2,0,.32,.36,.034,.006),n.at(0,.33,-.25,()=>{n.b("wood",.6,.02,.74,0,-.02,-.37,.005),n.s("white",.62,.08,.74,0,0,-.37,.034,.006),n.s("white",.4,.08,.22,0,.075,-.6,.036,.012)},0,.74),n.r("wood",[-.28,.27,-.62],[-.28,.62,-.6],.014).r("wood",[.28,.27,-.62],[.28,.62,-.6],.014),n.box(.7,1.95,0,0,0,.45)},rn);J("Зонт от солнца|280×280×250","Навес","тень терраса пляжный улица",et("linen",["Зелёный","sofa"],["Терракотовый","clay"]),n=>{n.c("stone",.26,.28,.08,0,0,0,24),n.c("wood",.024,.024,2.42,0,.06,0,12);let t=8,e=1.4,i=[],s=(o,a,l)=>[Math.cos((o+.5)/t*2*Ft)*a,l,Math.sin((o+.5)/t*2*Ft)*a];for(let o=0;o<t;o++){let a=[0,2.48,0],l=s(o,.72,2.3),h=s(o+1,.72,2.3),c=s(o,e,2.02),u=s(o+1,e,2.02),f=s(o,e,1.88),d=s(o+1,e,1.88);for(let p of[[a,h,l],[l,h,u],[l,u,c],[c,u,d],[c,d,f]])i.push(...p[0],...p[1],...p[2],...[p[0],p[2],p[1]].flatMap(x=>[x[0]*.995,x[1]-.006,x[2]*.995]));n.r("wood",[0,2.4,0],[c[0]*.99,1.99,c[2]*.99],.008,.007,5),n.r("wood",[0,1.95,0],[l[0],2.27,l[2]],.007,.007,5)}let r=new _e;r.setAttribute("position",new qt(i,3)),r.computeVertexNormals(),n.add("linen",r),n.o("wood",.03,0,2.48,0,1,10),n.box(.5,.5,0,0,0,2)},rn);J("Качели садовые с навесом|210×130×170","Игры","диван качалка дача улица",et("sage",["Бежевые","bcl"],["Терракотовые","clay"]),n=>{for(let t of[-1,1]){n.r("blk",[t*.98,0,-.6],[t*.92,1.6,0],.022,.022,10),n.r("blk",[t*.98,0,.6],[t*.92,1.6,0],.022,.022,10),n.r("blk",[t*.955,.55,-.4],[t*.955,.55,.4],.014);for(let e of[-.24,.2])n.r("metal",[t*.8,1.58,0],[t*.8,.52,e],.006,.006,6)}n.r("blk",[-.94,1.6,0],[.94,1.6,0],.024,.024,10),n.b("blk",1.64,.03,.54,0,.4,0,.008),n.s("sage",1.56,.11,.5,0,.42,.02,.045,.012),n.at(0,.5,-.24,()=>{n.s("sage",1.56,.46,.11,0,0,0,.045,.012),n.b("blk",1.6,.03,.02,0,.45,-.03,.006)},0,-.22),n.at(0,1.63,0,()=>{n.s("sage",2.08,.035,1.16,0,0,0,.014,.004);for(let t of[-1,1])n.b("sage",2.08,.13,.012,0,-.11,t*.575,.004)}),n.box(2,1.2,0,0,0,1.7)},rn);J("Скамейка парковая|150×62×82","Диван","лавка сад улица",et("wood",["Тёмная","oakd"],["Белая","white"]),n=>{for(let t of[-1,1])n.at(t*.62,0,0,()=>{n.t("blk",[[0,0,.26],[0,.2,.22],[0,.41,.24],[0,.43,0],[0,.42,-.18],[0,.6,-.23],[0,.81,-.3]],.017,3,8),n.t("blk",[[0,.42,-.16],[0,.2,-.2],[0,0,-.29]],.017,3,8),n.t("blk",[[0,.42,.22],[0,.62,.24],[0,.64,.05],[0,.62,-.22]],.013,3,8)});for(let t=0;t<5;t++)n.b("wood",1.5,.028,.075,0,.44,-.14+t*.09,.009);for(let t=0;t<4;t++)n.at(0,.51+t*.082,-.2-t*.022,()=>n.b("wood",1.5,.068,.026,0,0,0,.009),0,-.24);n.box(1.5,.6,0,0,0,.6)},rn);J("Беседка деревянная|300×300×280","Навес","навес сад отдых барбекю улица",et("wood",["Тёмная","oakd"],["Белая","white"]),n=>{let t="wood";n.b("deck",2.9,.1,2.9,0,0,0,.01),n.q4(1.32,1.32,(l,h)=>{n.b(t,.12,2.05,.12,l,.1,h,.012);for(let[c,u]of[[1,0],[0,1]])n.r(t,[l,1.8,h],[l-Math.sign(l)*c*.35,2.12,h-Math.sign(h)*u*.35],.03,.03,4)});for(let l of[-1,1])n.b(t,2.8,.14,.08,0,2.1,l*1.32,.01),n.b(t,.08,.14,2.8,l*1.32,2.1,0,.01);for(let[l,h]of[[0,1],[Ft/2,0],[Ft,0],[-Ft/2,0]])n.at(0,.1,0,()=>{for(let c of h?[-1,1]:[0]){let u=h?.75:2.52,f=c*.885;for(let p of[.12,.84])n.b(t,u,.06,.05,f,p,1.32,.01);let d=h?5:17;for(let p=0;p<d;p++)n.b(t,.04,.68,.024,f-u/2+u/d*(p+.5),.17,1.32,.006)}},l);let e=[],i=2.2,s=2.8,r=1.5,o=[[-r,-r],[r,-r],[r,r],[-r,r]];for(let l=0;l<4;l++){let[h,c]=o[l],[u,f]=o[(l+1)%4];e.push(0,s,0,u,i,f,h,i,c,0,s-.05,0,h,i-.05,c,u,i-.05,f,h,i,c,u,i,f,u,i-.05,f,h,i,c,u,i-.05,f,h,i-.05,c),n.r(t,[h*.99,i+.01,c*.99],[0,s,0],.025,.025,4)}let a=new _e;a.setAttribute("position",new qt(e,3)),a.computeVertexNormals(),n.add("graf",a);for(let[l,h,c,u]of[[0,-1.36,2.7,.1],[1.36,0,.1,2.7],[-1.36,0,.1,2.7],[-.89,1.36,.8,.1],[.89,1.36,.8,.1]])n.box(c,u,l,h,0,1)},rn);J("Гриль-барбекю с крышкой|62×62×100","Мангал","уголь мясо шашлык улица",et("blk",["Красный","clay"],["Зелёный","sofa"]),n=>{n.l("blk",[[.05,.5],[.16,.52],[.245,.6],[.275,.7],[.278,.715],[.27,.715]],0,0,0,30),n.l("blk",[[.282,.725],[.272,.8],[.21,.9],[.11,.95],[0,.96]],0,0,0,30),n.l("chr",[[.28,.713],[.286,.72],[.28,.727]],0,0,0,30),n.t("wood",[[-.07,.95,0],[-.06,.99,0],[.06,.99,0],[.07,.95,0]],.011,3,7);for(let t=0;t<3;t++){let e=t*2*Ft/3+.5;n.r("chr",[Math.cos(e)*.29,.02,Math.sin(e)*.29],[Math.cos(e)*.17,.56,Math.sin(e)*.17],.011,.011,8),t&&n.at(Math.cos(e)*.29,.075,Math.sin(e)*.29,()=>n.c("blk",.075,.075,.035,0,-.018,0,18),-e,0,Ft/2)}n.c("chr",.17,.17,.008,0,.22,0,24),n.box(.6,.6,0,0,0,.95)},rn);J("Костровая чаша|80×80×40","Мангал","очаг костёр огонь сад улица",et("doorx",["Чёрная","blk"],["Стальная","chr"]),n=>{n.l("doorx",[[.06,.13],[.24,.17],[.36,.27],[.4,.385],[.4,.4],[.385,.4],[.35,.285],[.23,.19],[0,.15]],0,0,0,34);for(let t=0;t<4;t++){let e=t*Ft/2+.6;n.r("doorx",[Math.cos(e)*.3,0,Math.sin(e)*.3],[Math.cos(e)*.25,.2,Math.sin(e)*.25],.013)}for(let t=0;t<6;t++){let e=t*1.05,i=Math.cos(e),s=Math.sin(e);n.r("oakd",[i*.24,.24,s*.24],[i*-.03+.02,.37,s*-.03],.032,.026,8)}n.box(.8,.8,0,0,0,.4)},rn);J("Вазон с кустом|60×60×110","Растение","кашпо самшит шар сад вход улица",et("stone",["Чёрный","blk"],["Терракота","clay"]),n=>{n.l("stone",[[0,0],[.17,0],[.18,.02],[.24,.42],[.26,.43],[.26,.47],[.225,.47],[.215,.42],[0,.42]],0,0,0,30),n.c("oakd",.21,.21,.01,0,.42,0,20),n.c("oakd",.02,.025,.15,0,.42,0,8);let t=[],e=5,i=()=>(e=e*16807%2147483647)/2147483647;for(let o=0;o<620;o++){let a=i()*2-1,l=i()*2*Ft,h=Math.sqrt(1-a*a),c=.23+i()*.06,u=[h*Math.cos(l),a,h*Math.sin(l)],f=u.map((M,_)=>M*c+(_==1?.81:0)),d=[i()-.5,i()-.5,i()-.5],p=Math.hypot(...d),x=d.map(M=>M/p*.035),g=[u[1]*x[2]-u[2]*x[1],u[2]*x[0]-u[0]*x[2],u[0]*x[1]-u[1]*x[0]].map(M=>M*.7),m=(M,_)=>f.map((b,T)=>b+x[T]*M+g[T]*_+u[T]*.012*M);t.push(...m(-1,0),...m(0,-1),...m(1,0),...m(-1,0),...m(1,0),...m(0,1))}let s=new _e;s.setAttribute("position",new qt(t,3));let r=new Float32Array(t.length);for(let o=0;o<t.length;o+=3){let a=[t[o],t[o+1]-.81,t[o+2]],l=Math.hypot(...a)||1;a.forEach((h,c)=>r[o+c]=h/l)}s.setAttribute("normal",new Ve(r,3)),n.add("leaf",s),n.o("leaf",.225,0,.81,0,1,16),n.box(.52,.52,0,0,0,1)},rn);J("Фонарь садовый столбик|16×16×80","Фонарь","светильник дорожка освещение улица",et("blk",["Латунь","brass"],["Сталь","chr"]),n=>{n.c("blk",.08,.08,.015,0,0,0,22),n.c("blk",.045,.045,.6,0,.01,0,18),n.c("lamp",.04,.04,.12,0,.61,0,18);for(let t=0;t<4;t++){let e=t*Ft/2+.4;n.r("blk",[Math.cos(e)*.045,.6,Math.sin(e)*.045],[Math.cos(e)*.045,.74,Math.sin(e)*.045],.004,.004,5)}n.l("blk",[[0,.73],[.075,.73],[.08,.74],[.075,.765],[.03,.795],[0,.8]],0,0,0,22),n.box(.16,.16,0,0,0,.8)},rn);J("Песочница с лавочками|150×150×30","Игры","дети детская площадка улица",et("wood",["Тёмная","oakd"],["Белая","white"]),n=>{for(let t of[0,1,2,3])n.at(0,0,0,()=>{n.b("wood",1.44,.26,.035,0,0,.7,.008),n.b("wood",1.46,.03,.19,0,.265,.655,.008)},t*Ft/2);n.b("sand",1.36,.17,1.36,0,0,0,.01),n.at(.2,.17,-.1,()=>n.o("sand",.24,0,-.05,0,.5,16)),n.l("clay",[[.045,0],[.06,.1],[.056,.1],[.042,.01]],-.3,.17,.2,14),n.t("blk",[[-.36,.265,.2],[-.3,.32,.2],[-.24,.265,.2]],.003,4,5),n.box(1.5,1.5,0,0,0,.3)},rn);_n(590);J("Сушилка для белья|180×55×105","Хозяйство","бельё стирка раскладная",et("white",["Чёрная","blk"],["Хром","chr"]),n=>{let t="white";for(let e of[-1,1])n.r(t,[e*.45,0,-.27],[e*.45,.9,.24],.009),n.r(t,[e*.43,0,.27],[e*.43,.9,-.24],.009),n.at(e*.46,.9,0,()=>{n.t(t,[[0,0,-.27],[e*.43,.15,-.27],[e*.43,.15,.27],[0,0,.27]],.008,3,6)});for(let e of[-.27,.27])n.r(t,[-.46,.9,e],[.46,.9,e],.009);for(let e of[-1,1])n.r(t,[-.45,.02,e*.27],[.45,.02,e*.27],.009);for(let e=0;e<9;e++)n.r(t,[-.46,.9,-.22+e*.055],[.46,.9,-.22+e*.055],.003,.003,5);for(let e of[-1,1])for(let i=0;i<5;i++)n.r(t,[e*(.52+i*.075),.92+i*.026,-.26],[e*(.52+i*.075),.92+i*.026,.26],.003,.003,5);for(let[e,i,s]of[["blue",-.2,.34],["linen",.2,.3]]){n.s(e,s,.02,.09,i,.895,0,.009,0);for(let r of[-1,1])n.s(e,s,.42,.014,i,.49,r*.045,.006,.004)}n.box(1.1,.55,0,0,0,1)});J("Гладильная доска с утюгом|125×38×100","Хозяйство","утюг глажка бельё",et("blue",["Серая","grey"],["Горчичная","must"]),n=>{let t=new Yr;t.moveTo(-.62,-.17),t.lineTo(.2,-.17),t.quadraticCurveTo(.5,-.15,.62,0),t.quadraticCurveTo(.5,.15,.2,.17),t.lineTo(-.62,.17),t.closePath();let e=new Pa(t,{depth:.02,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:8});e.deleteAttribute("uv"),n.add("blue",e.rotateX(-Ft/2),0,.84,0);for(let[i,s]of[[-.42,.36],[.36,-.42]]){for(let r of[-1,1])n.r("chr",[i,.02,r*.12],[s,.835,r*.1],.01);n.r("chr",[i,.015,-.17],[i,.015,.17],.012)}n.at(-.38,.87,0,()=>{n.s("white",.25,.05,.1,0,.012,0,.024,0),n.b("chr",.25,.012,.1,0,0,0,.005),n.t("sofa",[[-.09,.055,0],[-.08,.115,0],[.05,.115,0],[.085,.055,0]],.013,3,8)}),n.box(1.2,.36,0,0,0,.95)});J("Ведро мусорное с педалью|29×33×62","Хозяйство","мусор урна кухня бак",et("chr",["Чёрное","blk"],["Белое","white"]),n=>{n.c("blk",.137,.14,.03,0,0,0,28),n.c("chr",.135,.135,.52,0,.03,0,32),n.c("blk",.14,.14,.02,0,.55,0,30),n.l("chr",[[.139,.57],[.13,.595],[.08,.615],[0,.62]],0,0,0,30),n.b("blk",.07,.014,.06,0,.012,.155,.005),n.box(.29,.3,0,0,0,.62)});J("Стремянка|45×85×150","Хозяйство","лестница ступени алюминиевая ремонт",et("metal",["Дерево","wood"],["Чёрная","blk"]),n=>{for(let t of[-1,1])n.at(t*.2,0,0,()=>{n.r("metal",[t*.015,0,.41],[0,1.2,.06],.017,.015,8),n.r("metal",[t*.015,0,-.41],[0,1.2,-.03],.014,.013,8),n.r("metal",[0,1.17,.06],[0,1.49,0],.012),n.c("blk",.022,.022,.03,t*.015,0,.405,10).c("blk",.022,.022,.03,t*.015,0,-.405,10)});for(let t=0;t<4;t++)n.b("metal",.4,.025,.08,0,.24+t*.24,.34-t*.07,.006);n.b("blk",.42,.03,.24,0,1.18,.02,.01),n.r("metal",[-.2,1.49,0],[.2,1.49,0],.012),n.r("metal",[-.21,.35,-.3],[.21,.35,-.3],.009),n.box(.45,.85,0,0,0,1.2)});J("Корзина для белья|42×42×58","Хозяйство","стирка ванная плетёная",et("linen",["Коричневая","taupe"],["Серая","grey"]),n=>{n.l("linen",Array.from({length:23},(t,e)=>[.17+.035*e/22+(e%2?.006:0),e*.0245]),0,0,0,28),n.l("white",[[.19,.5],[.213,.535],[.213,.56],[.2,.565],[.19,.54]],0,0,0,28),n.c("white",.19,.19,.01,0,.44,0,24),n.s("white",.22,.09,.2,.02,.44,-.03,.044,.02),n.s("blue",.18,.09,.16,-.06,.465,.05,.044,.02);for(let t of[-1,1])n.t("oakd",[[t*.2,.47,-.06],[t*.218,.52,-.05],[t*.218,.52,.05],[t*.2,.47,.06]],.009,3,6);n.box(.42,.42,0,0,0,.56)});J("Велосипед|175×58×105","Хозяйство","гараж велик спорт",et("clay",["Синий","blue"],["Чёрный","blk"]),n=>{let t="clay",e=[-.52,.34,0],i=[.53,.34,0],s=[-.08,.3,0],r=[-.22,.78,0],o=[.35,.8,0],a=[.38,.68,0];for(let l of[e,i])n.at(l[0],l[1],0,()=>{n.at(0,0,0,()=>{n.t("blk",vd(.322,0,16),.019,2,7,!0),n.t("chr",vd(.298,0,16),.007,2,5,!0)},0,Ft/2);for(let h=0;h<10;h++){let c=h*Ft/5;n.r("chr",[0,0,.02*(h%2?1:-1)],[Math.cos(c)*.298,Math.sin(c)*.298,0],.0014,.0014,3)}n.at(0,0,0,()=>n.c("chr",.02,.02,.07,0,-.035,0,10),0,Ft/2)});for(let[l,h,c]of[[s,r,.016],[r,o,.015],[s,a,.018],[o,a,.02]])n.r(t,l,h,c,c,10);for(let l of[-1,1])n.r(t,[s[0],s[1],l*.03],[e[0],e[1],l*.045],.009),n.r(t,[r[0],r[1],l*.012],[e[0],e[1],l*.045],.008),n.r(t,[a[0],a[1],l*.03],[i[0],i[1],l*.045],.011);n.r("chr",r,[-.25,.9,0],.012),n.at(-.25,.9,0,()=>{n.s("blk",.26,.05,.15,-.01,0,0,.024,.004)}),n.r("chr",o,[.34,.98,0],.012),n.t("chr",[[.34,.98,0],[.35,1,.1],[.33,1.03,.2],[.24,1.035,.28]],.01,3,7),n.t("chr",[[.34,.98,0],[.35,1,-.1],[.33,1.03,-.2],[.24,1.035,-.28]],.01,3,7);for(let l of[-1,1])n.r("blk",[.3,1.035,l*.245],[.22,1.035,l*.285],.016);n.at(s[0],s[1],.045,()=>{n.at(0,0,0,()=>n.l("chr",[[.075,-.003],[.09,0],[.075,.003]],0,0,0,24),0,Ft/2),n.r("chr",[0,0,.02],[.11,-.13,.03],.009),n.b("blk",.09,.02,.07,.11,-.145,.065,.005)}),n.at(s[0],s[1],-.045,()=>{n.r("chr",[0,0,0],[-.11,.13,-.01],.009),n.b("blk",.09,.02,.07,-.11,.125,-.045,.005)}),n.t("blk",[[-.08,.385,.045],[-.52,.38,.045],[-.555,.34,.045],[-.52,.3,.045],[-.08,.215,.045]],.004,4,4),n.r("blk",[-.12,.28,-.04],[-.2,.005,-.2],.008),n.box(1.75,.45,0,0,0,1)});_n(600);var Za={ov:1},py=()=>vs("skin",()=>new Cn({color:"#d3a585",roughness:.75})),Ja=(n,t)=>vs("hair"+n,()=>new Cn({color:t,roughness:.85}));function ja(n,t,{top:e,bot:i,hr:s,hd:r=1,fem:o,sit:a}){let l=n.M,h=t/1.75;n.M=l.clone().multiply(new ce().makeScale(h,h,h));let c=py(),u=o?.92:1,f=(x,g,m,M,_=1)=>n.add(x,new Zn(g.map(b=>new it(...b)),18).scale(_,1,.64),0,m,M),d=a?-.42:0,p=x=>x+d;for(let x of[-1,1]){let g=x*.088*u;a?(n.r(i,[g,.5,.02],[g*1.15,.5,.44],.082*u,.06,12),n.o(i,.062,g*1.15,.5,.45,1,12),n.r(i,[g*1.15,.5,.45],[g*1.15,.08,.47],.056,.043,12),n.s("blk",.09,.075,.25,g*1.15,0,.52,.034,.004)):(n.r(i,[g*1.12,.07,0],[g*1.06,.48,.015],.044*u,.058*u,12),n.o(i,.058*u,g*1.06,.48,.015,1,12),n.r(i,[g*1.06,.48,.015],[g,.92,0],.058*u,.086*u,12),n.s("blk",.09*u,.075,.25,g*1.12,0,.045,.034,.004));let m=x*.163*u,M=m+x*.05,_=[m,p(1.385),0],b=[M,p(1.12),a?.03:-.015],T=a?[M-x*.06,p(1),.26]:[M+x*.004,p(.87),.045];n.o(e,.052*u,..._,1,12),n.r(e,_,b,.05*u,.04*u,10),n.o(e,.04*u,...b,1,10),n.r(o?c:e,b,T,.036*u,.027*u,10),n.o(c,.036*u,T[0],T[1]-(a?0:.045),T[2]+(a?.05:.008),a?.8:1.5,10)}f(o?e:i,[[0,-.03],[.12*u,0],[o?.178:.165,.06],[o?.15:.158,.16]],p(.86),0),f(e,o?[[.17,0],[.132,.13],[.155,.3],[.165,.4],[.14,.49],[.06,.53]]:[[.17,0],[.158,.12],[.185,.32],[.19,.42],[.15,.5],[.06,.54]],p(.95),0),o&&!a&&f(e,[[.225,-.06],[.232,-.06],[.212,.12],[.19,.26],[.17,.36]],.62,0,1),n.c(c,.05,.055,.12,0,p(1.44),0,12),n.at(0,p(1.525),.01,()=>{let x=(g,m,M,_,b,T,S=1)=>n.add(g,new Qr(m*r,18,14).scale(S,T,1),M,_*r,b*r);x(c,.094,0,.108,.004,1.24,.86),x(c,.013,0,.098,.098,1.3),x(s,.099,0,.133,-.016,1.06,.9),o&&x(s,.082,0,.04,-.045,1.5,.95);for(let g of[-1,1])x("blk",.008,g*.031*r,.118,.088,1)}),n.M=l,n.box(.4*h,(a?.7:.26)*h,0,a?.2*h:0,0,(a?1.3:1.7)*h,{hm:1})}J("Мужчина, 180 см|50×31×180","Человек","фигура человек масштаб рост",[["Синяя рубашка",{sage:"blue"}],["Светлая рубашка",{sage:"linen"}]],n=>ja(n,1.8,{top:"sage",bot:"graf",hr:Ja(1,"#3a2a20")}),Za);J("Женщина, 165 см|46×31×165","Человек","фигура человек масштаб рост",[["Синее платье",{clay:"blue"}],["Горчичное платье",{clay:"must"}]],n=>ja(n,1.65,{top:"clay",bot:"taupe",hr:Ja(2,"#5a3a26"),fem:1}),Za);J("Дошкольник, 110 см|36×23×110","Человек","фигура ребёнок масштаб дети",[["Зелёная футболка",{must:"sage"}],["Синяя футболка",{must:"sofa"}]],n=>ja(n,1.1,{top:"must",bot:"blue",hr:Ja(3,"#7a5533"),hd:1.32}),Za);J("Человек сидит|50×78×133","Человек","фигура масштаб сидя стул диван",[["Зелёная рубашка",{blue:"sage"}],["Светлая рубашка",{blue:"linen"}]],n=>ja(n,1.75,{top:"blue",bot:"graf",hr:Ja(1,"#3a2a20"),sit:1}),Za);var Wh=new Map,Dd=[["Гостиная",/^(Диван|Кресло|ТВ)$/],["Столы и стулья",/^(Стол|Стул)$/],["Спальня",/^Кровать$/],["Хранение",/^(Шкаф|Тумба|Зеркало)$/],["Кухня",/^(Кухня|Прибор)$/],["Ванная",/^(Сантехника|Ванна)$/],["Техника",/^(Техника|Хозяйство)$/],["Свет",/^(Люстра|Торшер|Лампа|Бра|Фонарь)$/],["Декор",/^(Ковёр|Картина|Декор|Мелочи|Растение)$/],["Улица",null],["Люди",/^Человек$/]],$h=Hi.map((n,t)=>n&&{i:t,t:n.t,g:n.g,k:n.k,size:n.z,vars:n.v,tab:n.yd?"Улица":Dd.find(([,e])=>e?.test(n.g))?.[0]||"Декор"}).filter(Boolean),Yh=Dd.map(n=>n[0]),Jn=n=>!!Hi[n],fr=n=>Hi[n]?.t||"Вещь";function yn(n,t=0){let e=n+"_"+t;if(Wh.has(e))return Wh.get(e);let i=Hi[n];if(!i)return null;let s=i.v[t]?.[1]||{},r=new Map,o=Md(n,(c,u,f,d)=>{let p=s[u]&&dn[s[u]]||c;for(let x of Object.keys(d.attributes))/^(position|normal|uv)$/.test(x)||d.deleteAttribute(x);d.attributes.uv||d.setAttribute("uv",new qt(new Float32Array(d.attributes.position.count*2),2)),r.has(p)||r.set(p,[]),r.get(p).push(d)}),a=[...r].map(([c,u])=>[c,gd(u)]),l=new nn;for(let[,c]of a)c.computeBoundingBox(),l.union(c.boundingBox);let h={parts:a,bb:l,sol:o.map(c=>({...c})),up:!!i.up,wall:!i.up&&Math.abs(l.min.z)<.08,hung:!i.up&&l.min.y>.25,small:/^(Мелочи|Прибор|Лампа)$/.test(i.g),flat:i.g=="Ковёр",yard:!!i.yd};return Wh.set(e,h),h}function Zh(n,t){let e=yn(n,t),i=new Bn;if(!e)return i;for(let[s,r]of e.parts){let o=new re(r,s);o.castShadow=!s.transparent&&!e.flat,o.receiveShadow=!0,i.add(o)}return i}var bs,ur,Gi,Qa=new Map,Xh=[],qh=!1;function my(n,t,e){if(!bs){bs=new Ks({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),bs.toneMapping=eo,bs.toneMappingExposure=1.15,ur=new Bi,ur.add(new ir("#fff","#c9bfae",2.2));let u=new sr("#fff",2.2);u.position.set(2,5,4),ur.add(u)}let i=yn(n,t),s=i.bb,r=s.getSize(new N),o=s.getCenter(new N),a=Zh(n,t);ur.add(a);let l=150,h=150;if(e){let u=Math.min(220,256/Math.max(r.x,r.z));l=Math.max(8,Math.round(r.x*u)),h=Math.max(8,Math.round(r.z*u)),Gi=new vi(-r.x/2,r.x/2,r.z/2,-r.z/2,.01,50),Gi.up.set(0,0,-1),Gi.position.set(o.x,s.max.y+5,o.z),Gi.lookAt(o.x,0,o.z)}else{let u=r.length()/2;Gi=new Be(28,1,.01,60),Gi.position.copy(o).add(new N(.75,.5,1).normalize().multiplyScalar(u/Math.sin(14*Math.PI/180)*.98)),Gi.lookAt(o)}bs.setSize(l,h,!1),bs.render(ur,Gi),ur.remove(a);let c=document.createElement("canvas");return c.width=l,c.height=h,c.getContext("2d").drawImage(bs.domElement,0,0),c}function Ka(n,t,e,i){let s=n+"_"+t+(e?"t":"");if(Qa.has(s))return Qa.get(s);if(!Jn(n))return null;let r=Xh.find(o=>o.k==s);if(r)return i&&r.L.push(i),null;if(Xh.push({k:s,i:n,v:t,top:e,L:i?[i]:[]}),!qh){qh=!0;let o=()=>{let a=Xh.shift();if(!a){qh=!1;return}try{Qa.set(a.k,my(a.i,a.v,a.top));for(let l of new Set(a.L))l(Qa.get(a.k))}catch(l){console.warn("Картинка не нарисовалась: "+l.message)}setTimeout(o)};setTimeout(o)}return null}var jn=Math.PI,He=n=>+n.toFixed(4),Qn=n=>n.map(He);var tl='"Golos Text",system-ui,sans-serif',vn=n=>(Math.round(n*100)/100).toLocaleString("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2}),gy=n=>n.filter((t,e)=>{let i=n[(e-1+n.length)%n.length],s=n[(e+1)%n.length],r=Ot(i,s);return r<1e-6||Math.abs((s[0]-i[0])*(t[1]-i[1])-(s[1]-i[1])*(t[0]-i[0]))/r>.002}),wi=n=>{let t=yn(n.s,n.v)?.bb;return t?{x0:t.min.x*n.k[0],x1:t.max.x*n.k[0],z0:t.min.z*n.k[2],z1:t.max.z*n.k[2],y0:t.min.y*n.k[1],y1:t.max.y*n.k[1]}:null},co=(n,t,e)=>{let i=Math.cos(n.r),s=Math.sin(n.r);return[n.x+i*t+s*e,n.z-s*t+i*e]},el=n=>{let t=wi(n);return t?[[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]].map(e=>co(n,...e)):[]},nl=class{constructor(t,e){this.cv=t,this.a=e,this.g=t.getContext("2d"),this.v={x:0,z:0,k:60},this.pt=new Map,this.draft=null,this.cur=null,this.drag=null,this.meas=null,t.addEventListener("pointerdown",i=>this.down(i)),t.addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])t.addEventListener(i,s=>this.up(s,i=="pointercancel"));t.addEventListener("pointerleave",()=>{!this.pt.size&&!this.draft&&(this.cur=null,this.draw())}),t.addEventListener("dblclick",()=>this.finish()),t.addEventListener("contextmenu",i=>{i.preventDefault(),this.finish()}),t.addEventListener("wheel",i=>{i.preventDefault(),this.zoom(Math.exp(-i.deltaY*(i.ctrlKey?.01:.0015)),i.offsetX,i.offsetY)},{passive:!1})}get F(){return this.a.F}size(){let t=this.cv.clientWidth,e=this.cv.clientHeight,i=Math.min(devicePixelRatio||1,2);t&&(this.cv.width=t*i,this.cv.height=e*i,this.d=i,this.w=t,this.h=e,this.draw())}show(t){let e=document.getElementById("pan");if(this.w>760||e.hidden)return;let i=this.px(t)[1],s=this.h-e.offsetHeight-50;i>s&&(this.v.z+=(i-s)/this.v.k,this.draw())}to(t,e){return[(t-this.w/2)/this.v.k+this.v.x,(e-this.h/2)/this.v.k+this.v.z]}px(t){return[(t[0]-this.v.x)*this.v.k+this.w/2,(t[1]-this.v.z)*this.v.k+this.h/2]}zoom(t,e=this.w/2,i=this.h/2){let s=this.to(e,i);this.v.k=Math.max(4,Math.min(600,this.v.k*t));let r=this.to(e,i);this.v.x+=s[0]-r[0],this.v.z+=s[1]-r[1],this.draw()}fit(){let t=this.F.walls.flatMap(u=>[u.a,u.b]);if(!t.length&&this.F.under){let u=this.F.under;t=[[u.x,u.z],[u.x+u.w*u.m,u.z+u.h*u.m]]}t.length||(t=this.a.P.floors.flatMap(u=>u.walls.flatMap(f=>[f.a,f.b]))),t.length||(t=[[-1,-1],[11,9]]);let e=t.map(u=>u[0]),i=t.map(u=>u[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...i),a=Math.max(...i),l=this.w<700?46:90,h=this.w<760&&!document.getElementById("pan").hidden?document.getElementById("pan").offsetHeight:0,c=Math.max(120,this.h-h);this.v.k=Math.max(4,Math.min(200,Math.min((this.w-l*2)/(r-s+.5),(c-l*2)/(a-o+.5)))),this.v.x=(s+r)/2,this.v.z=(o+a)/2+h/2/this.v.k,this.draw()}tol(){return(this.touch?18:10)/this.v.k}snap(t,e){let i=this.F,s=this.tol(),r=[...i.walls.flatMap(f=>[f.a,f.b]),...this.chain||[]],o=[...i.walls.flatMap(f=>[f.t/2,f.t/2]),...(this.chain||[]).map(()=>0)];this.guide=[];let a=null,l=s*1.15;if(r.forEach((f,d)=>{if(e&&Ke(f,e))return;let p=Math.max(0,Ot(f,t)-o[d]*1.1);p<l&&(l=p,a=f)}),a)return Qn(a);if(e){let f=Math.atan2(t[1]-e[1],t[0]-e[0]),d=Math.round(f/(jn/4))*jn/4,p=!this.free&&Math.abs(f-d)<.1;p&&(f=d);let x=Math.abs(Math.cos(f))<1e-9?0:Math.cos(f),g=Math.abs(Math.sin(f))<1e-9?0:Math.sin(f),m=(t[0]-e[0])*x+(t[1]-e[1])*g,M=null,_=s,b=(T,S,C=0)=>{let A=Math.max(0,Math.abs(T-m)-C);T>.05&&A<_&&(_=A,M=T,this.guide=S?[S]:[])};if(p){for(let T of i.walls){let S=T.b[0]-T.a[0],C=T.b[1]-T.a[1],A=x*C-g*S;if(Math.abs(A)<1e-6)continue;let y=((T.a[0]-e[0])*C-(T.a[1]-e[1])*S)/A,v=[e[0]+x*y,e[1]+g*y];Fe(v,T.a,T.b).d<.001&&b(y,null,T.t/2/Math.abs(A)*Ot(T.a,T.b))}for(let T of r)g?x||b((T[1]-e[1])/g,[T,1]):b((T[0]-e[0])/x,[T,0])}return M==null&&(M=p?Math.max(.05,Un(m,.05)):m),Qn([e[0]+x*M,e[1]+g*M])}let h=null,c=s;for(let f of i.walls){let d=Fe(t,f.a,f.b),p=Math.max(0,d.d-f.t/2);p<c&&(c=p,h=d.c)}if(h){let f=[Un(h[0],.05),Un(h[1],.05)];for(let d of i.walls){let p=Fe(f,d.a,d.b);if(p.d<.001)return Qn(p.c)}return Qn(h)}let u=[Un(t[0],.05),Un(t[1],.05)];for(let f of[0,1]){let d=s;for(let p of r)Math.abs(p[f]-t[f])<d&&(d=Math.abs(p[f]-t[f]),u[f]=p[f],this.guide[f]=[p,f])}return this.guide=this.guide.filter(Boolean),Qn(u)}wallNear(t,e=.35){let i=null,s=Math.max(e,this.tol()*1.4);for(let r of this.F.walls){let o=Fe(t,r.a,r.b),a=Math.max(0,o.d-r.t/2);a<s&&(s=a,i={w:r,s:o.k*Ot(r.a,r.b)})}return i}settle(t,e){let i=yn(t.s,t.v),s=wi(t);if(!i)return t;if(i.up&&(t.y=He(this.F.h-s.y1)),i.wall&&!e){let r=null,o=Math.max(.45,this.tol()*1.5),a=[t.x,t.z];for(let l of te(this.F).edges)for(let h of[1,-1]){let[c,u]=h>0?[l.P[0],l.P[1]]:[l.P[2],l.P[3]],f=h>0?l.f.n:l.g.n,d=Ot(c,u);if(d<.1)continue;let p=Fe(a,c,u),x=(a[0]-c[0])*f[0]+(a[1]-c[1])*f[1];x<-l.t/2||Math.abs(x)>o||Ot(a,p.c)>Math.abs(x)+.02||(!r||Math.abs(x)<Math.abs(r.h))&&(r={h:x,c:p.c,n:f,A:c,B:u,l:d})}if(r){let{n:l,A:h,B:c,l:u}=r,f=Math.atan2(l[0],l[1]),d=[Math.cos(f),-Math.sin(f)],p=(t.x-h[0])*d[0]+(t.z-h[1])*d[1],x=(c[0]-h[0])*d[0]+(c[1]-h[1])*d[1],g=Math.min(0,x)-s.x0,m=Math.max(0,x)-s.x1;m>=g&&(p-g<.12?p=g:m-p<.12&&(p=m)),t.r=f,t.x=h[0]+d[0]*p+l[0]*(.004-s.z0),t.z=h[1]+d[1]*p+l[1]*(.004-s.z0)}}if(i.small){let r=0;for(let o of this.F.items){if(o===t||o.id==t.id)continue;let a=Jn(o.s)&&yn(o.s,o.v);if(!(!a||a.small||a.up||a.flat||a.hung)&&pe(el(o),t.x,t.z)){let l=wi(o);o.y+l.y1<1.35&&(r=Math.max(r,o.y+l.y1))}}t.y=He(r)}return t.x=He(t.x),t.z=He(t.z),t.r=He(t.r),t}hit(t){let e=this.F,i=(this.touch?14:7)/this.v.k,s=e.items.map(l=>({q:l,P:el(l),M:yn(l.s,l.v)})).filter(l=>l.P.length&&pe(l.P,...t)).sort((l,h)=>l.M.flat-h.M.flat||h.M.up-l.M.up||Math.abs(Ce(l.P))-Math.abs(Ce(h.P)));for(let l of e.ops){let h=wn(e,l);if(!h)continue;let c=t[0]-h.p[0],u=t[1]-h.p[1];if(Math.abs(c*h.d[0]+u*h.d[1])<l.W/2+i*.3&&Math.abs(c*h.n[0]+u*h.n[1])<h.w.t/2+i)return{k:"op",id:l.id}}if(s.length&&!s[0].M.flat)return{k:"item",id:s[0].q.id};for(let l of e.stairs)if(pe(ws(l),...t))return{k:"stair",id:l.id};for(let l of[...e.blocks].reverse())if(pe(wr(l),...t))return{k:"block",id:l.id};let r=null,o=i;for(let l of e.walls){let h=Fe(t,l.a,l.b).d-l.t/2;h<o&&(o=h,r=l)}if(r)return{k:"wall",id:r.id};if(s.length)return{k:"item",id:s[0].q.id};let a=te(e).rooms.findIndex(l=>pe(l.P,...t)&&!l.H.some(h=>pe(h,...t)));return a<0?null:{k:"room",p:te(e).rooms[a].c}}grips(){let t=this.a.sel,e=this.F;if(t?.k=="wall"){let i=Gn(e,t.id);return i?[{k:"node",p:i.a},{k:"node",p:i.b}]:[]}if(t?.k=="item"){let i=e.items.find(r=>r.id==t.id),s=i&&wi(i);return s?[{k:"turn",o:i,p:co(i,(s.x0+s.x1)/2,s.z1+26/this.v.k),c:co(i,(s.x0+s.x1)/2,(s.z0+s.z1)/2)}]:[]}if(t?.k=="stair"){let i=e.stairs.find(s=>s.id==t.id);return i?[{k:"turn",o:i,p:Ge(i,0,i.l+26/this.v.k),c:Ge(i,0,i.l/2)}]:[]}if(t?.k=="block"){let i=e.blocks.find(s=>s.id==t.id);return i?[{k:"turn",o:i,p:Ge(i,0,i.d/2+26/this.v.k),c:[i.x,i.z]}]:[]}return[]}at(t){return[t.offsetX,t.offsetY]}down(t){this.touch=t.pointerType=="touch";try{this.cv.setPointerCapture(t.pointerId)}catch{}let e=this.at(t);if(this.pt.set(t.pointerId,e),this.free=t.altKey,document.activeElement?.blur?.(),this.pt.size==2){this.cancelDrag();let[h,c]=[...this.pt.values()];this.pinch={d:Math.hypot(h[0]-c[0],h[1]-c[1]),m:[(h[0]+c[0])/2,(h[1]+c[1])/2]};return}if(this.pt.size>2)return;let i=this.to(...e),s=this.a.tool;if(this.start=e,this.moved=!1,t.button==1||t.button==2){this.drag={k:"pan",v:{...this.v},pan:t.button};return}if(s=="wall"){this.draft||(this.draft={a:this.snap(i)},this.fresh=!0),this.cur=this.snap(i,this.fresh?null:this.draft.a),this.drag={k:"wall"},this.a.panel(),this.draw();return}if(s=="room"||s=="block"){this.draft={a:this.snap(i)},this.cur=this.draft.a,this.drag={k:"room"};return}if(s=="calib"||s=="meas"){let h=s=="meas"?this.snap(i):i;(!this.meas||this.meas.b)&&(this.meas={a:h}),this.cur=h,this.drag={k:s},this.draw();return}if(s=="door"||s=="win"||s=="put"||s=="stair"){this.cur=i,this.drag={k:"ghost"},this.draw();return}if(s=="under"&&this.F.under){let h=this.F.under;this.a.begin(),this.drag={k:"under",x:h.x,z:h.z,p:i};return}let r=this.grips().find(h=>Ot(h.p,i)*this.v.k<(this.touch?24:12));if(r){this.a.begin(),this.drag=r.k=="node"?{k:"node",L:this.ends(r.p),ops:this.opSpots()}:{k:"turn",o:r.o,c:r.c,q:{...r.o}};return}let o=this.hit(i),a=this.a.sel,l=o&&a&&o.k==a.k&&o.id&&o.id==a.id;o&&o.k!="room"&&(l||!this.touch)?(this.a.select(o),this.a.begin(),this.drag=this.grab(o,i)):this.drag={k:"pan",v:{...this.v},h:o}}grab(t,e){let i=this.F;if(t.k=="item"){let l=i.items.find(h=>h.id==t.id);return{k:"item",o:l,dx:l.x-e[0],dz:l.z-e[1]}}if(t.k=="stair"){let l=i.stairs.find(h=>h.id==t.id);return{k:"item",o:l,dx:l.x-e[0],dz:l.z-e[1],st:1}}if(t.k=="block"){let l=i.blocks.find(h=>h.id==t.id);return{k:"item",o:l,dx:l.x-e[0],dz:l.z-e[1],st:1}}if(t.k=="op")return{k:"op",o:i.ops.find(l=>l.id==t.id)};let s=Gn(i,t.id),r=Ot(s.a,s.b),o=[-(s.b[1]-s.a[1])/r,(s.b[0]-s.a[0])/r],a=[];for(let l of i.walls)for(let h of["a","b"])Fe(l[h],s.a,s.b).d<.003&&a.push([l,h,[...l[h]]]);return{k:"wallmove",w:s,n:o,p:e,E:a,ops:this.opSpots()}}ends(t){return this.F.walls.flatMap(e=>["a","b"].filter(i=>Ke(e[i],t)).map(i=>[e,i]))}opSpots(){return this.F.ops.map(t=>[t,wn(this.F,t)?.p]).filter(t=>t[1])}keep(t){for(let[e,i]of t){let s=Gn(this.F,e.w);s&&(e.s=He(Fe(i,s.a,s.b).k*Ot(s.a,s.b)))}}move(t){let e=this.at(t);this.pt.has(t.pointerId)&&this.pt.set(t.pointerId,e),this.free=t.altKey;let i=this.to(...e),s=this.a.tool;if(this.pinch&&this.pt.size>=2){let[a,l]=[...this.pt.values()],h=Math.hypot(a[0]-l[0],a[1]-l[1]),c=[(a[0]+l[0])/2,(a[1]+l[1])/2];this.v.x-=(c[0]-this.pinch.m[0])/this.v.k,this.v.z-=(c[1]-this.pinch.m[1])/this.v.k,this.zoom(h/this.pinch.d,...c),this.pinch={d:h,m:c};return}if(!this.pt.size){if(this.touch=t.pointerType=="touch",s=="wall")this.cur=this.snap(i,this.draft?.a);else if(s=="room"||s=="block"||s=="meas")this.cur=this.snap(i);else if(s=="select"||s=="under"){let a=this.hit(i),l=this.grips().some(h=>Ot(h.p,i)*this.v.k<12);this.cv.style.cursor=l?"grab":a&&a.k!="room"?"move":"default";return}else this.cur=i;this.draw();return}let r=this.drag;if(!r||!this.moved&&Math.hypot(e[0]-this.start[0],e[1]-this.start[1])<(this.touch?9:4))return;this.moved=!0;let o=this.F;if(r.k=="pan")this.v.x=r.v.x-(e[0]-this.start[0])/this.v.k,this.v.z=r.v.z-(e[1]-this.start[1])/this.v.k;else if(r.k=="wall")this.cur=this.snap(i,this.draft.a);else if(r.k=="room")this.cur=this.snap(i);else if(r.k=="meas"||r.k=="calib")this.cur=r.k=="meas"?this.snap(i):i;else if(r.k=="ghost")this.cur=i;else if(r.k=="under")o.under.x=He(r.x+i[0]-r.p[0]),o.under.z=He(r.z+i[1]-r.p[1]);else if(r.k=="item")r.o.x=i[0]+r.dx,r.o.z=i[1]+r.dz,r.st?(r.o.x=Un(r.o.x,.01),r.o.z=Un(r.o.z,.01)):this.settle(r.o,this.free),this.a.live();else if(r.k=="turn"){let a=Math.atan2(i[0]-r.c[0],i[1]-r.c[1]);this.free||(a=Math.round(a/(jn/12))*jn/12),this.turn(r.o,a),this.a.live()}else if(r.k=="op"){let a=this.wallNear(i,.6);if(a){let l={...r.o,w:a.w.id},h=Ai(o,l,a.s);h!=null&&(r.o.w=a.w.id,r.o.s=He(h))}this.a.live()}else if(r.k=="node"){let a=r.L[0]?.[0],l=r.L[0]?.[1];if(a){let h=o.walls;o.walls=o.walls.filter(u=>!r.L.some(f=>f[0]===u));let c=this.snap(i,null);o.walls=h;for(let[u,f]of r.L)u[f]=[...c];this.keep(r.ops),this.a.live()}}else if(r.k=="wallmove"){let a=(i[0]-r.p[0])*r.n[0]+(i[1]-r.p[1])*r.n[1],l=Math.abs(r.n[0])>.999?0:Math.abs(r.n[1])>.999?1:-1,h=r.E.find(c=>c[0]===r.w&&c[1]=="a")[2];if(a=Un(a,.05),this.guide=[],l>=0){let c=this.tol();for(let u of o.walls)for(let f of["a","b"]){if(r.E.some(x=>x[0]===u&&x[1]==f))continue;let d=(u[f][l]-h[l])/r.n[l],p=(i[0]-r.p[0])*r.n[0]+(i[1]-r.p[1])*r.n[1];Math.abs(d-p)<c&&(c=Math.abs(d-p),a=d,this.guide=[[u[f],l]])}}for(let[c,u,f]of r.E)c[u]=Qn([f[0]+r.n[0]*a,f[1]+r.n[1]*a]);this.keep(r.ops),this.a.live()}this.draw()}turn(t,e){let i=t.l?{x0:0,x1:0,z0:0,z1:t.l}:t.d?{x0:0,x1:0,z0:0,z1:0}:wi(t),s=[(i.x0+i.x1)/2,(i.z0+i.z1)/2],r=co(t,...s);t.r=He(e);let o=co(t,...s);t.x=He(t.x+r[0]-o[0]),t.z=He(t.z+r[1]-o[1])}cancelDrag(){let t=this.drag;t&&/^(item|turn|op|node|wallmove|under)$/.test(t.k)&&this.a.revert(),(t?.k=="wall"&&this.fresh||t?.k=="room")&&(this.draft=null),this.fresh=!1,this.drag=null,this.guide=[]}up(t,e){if(this.pt.delete(t.pointerId),this.pinch){this.pt.size<2&&(this.pinch=null),this.pt.size||(this.drag=null);return}let i=this.drag;if(this.drag=null,!i)return;if(e){this.drag=i,this.cancelDrag(),this.draw();return}let s=this.F,r=this.to(...this.at(t));if(this.guide=[],i.k=="wall"){if(this.fresh&&!this.moved){this.fresh=!1,this.cur=this.draft.a,this.draw(),this.a.panel();return}this.fresh=!1;let o=this.cur;o&&Ot(this.draft.a,o)>.08&&this.addWall(o)}else if(i.k=="room"){let o=this.draft.a,a=this.cur;if(this.draft=null,this.a.tool=="block")if(Math.abs(o[0]-a[0])>.04&&Math.abs(o[1]-a[1])>.04){this.a.begin();let l={id:me(),x:He((o[0]+a[0])/2),z:He((o[1]+a[1])/2),r:0,w:He(Math.abs(o[0]-a[0])),d:He(Math.abs(o[1]-a[1])),h:1,y:0};s.blocks.push(l),this.a.end(),this.a.sel={k:"block",id:l.id},this.a.setTool("select")}else this.a.toast("Потяни по диагонали: получится основание блока");else if(Math.abs(o[0]-a[0])>.3&&Math.abs(o[1]-a[1])>.3){this.a.begin();let l=[o,[a[0],o[1]],a,[o[0],a[1]]];l.forEach((h,c)=>this.putWall(h,l[(c+1)%4])),this.a.end()}else this.moved||this.a.toast("Потяни по диагонали: получится комната")}else if(i.k=="meas"||i.k=="calib")this.moved||this.meas.w?Ot(this.meas.a,this.cur)>.01&&(this.meas={a:this.meas.a,b:this.cur},this.a.panel()):this.meas.w=1;else if(i.k=="ghost"){let o=this.ghost(r);o?.ok?(this.a.begin(),o.put(),this.a.end()):(this.a.tool=="door"||this.a.tool=="win")&&this.a.toast(o?"Сюда не помещается: мешает угол или соседний проём":"Коснись стены"),this.cur=null}else i.k=="pan"?this.moved||(i.pan?this.finish():this.a.select(i.h||null)):((i.k=="wallmove"||i.k=="node")&&this.merge(),this.a.end());this.draw(),this.a.panel()}addWall(t){let e=this.draft.a,i=this.F,s=i.walls.some(r=>Ke(r.a,t)||Ke(r.b,t)||Fe(t,r.a,r.b).d<.003)||(this.chain||[]).some(r=>Ke(r,t));this.a.begin(),this.putWall(e,t),this.a.end(),(this.chain??=[]).push(e),s?(this.draft=null,this.chain=null):this.draft={a:t},this.a.panel()}putWall(t,e){let i=this.F;Ot(t,e)<.05||i.walls.some(s=>Fe(t,s.a,s.b).d<.003&&Fe(e,s.a,s.b).d<.003)||i.walls.push({id:me(),a:Qn(t),b:Qn(e),t:this.a.opt.t})}typed(t){if(!this.draft||!this.cur||this.a.tool!="wall")return;let e=this.draft.a,i=Ot(e,this.cur)||1,s=i>.01?[(this.cur[0]-e[0])/i,(this.cur[1]-e[1])/i]:[1,0];this.cur=Qn([e[0]+s[0]*t,e[1]+s[1]*t]),this.addWall(this.cur),this.draw()}merge(){let t=this.F;t.walls=t.walls.filter((i,s)=>Ot(i.a,i.b)>.05&&!t.walls.some((r,o)=>o<s&&(Ke(r.a,i.a)&&Ke(r.b,i.b)||Ke(r.a,i.b)&&Ke(r.b,i.a))));let e=Sr(t);e&&this.a.toast("Проёмов без места на стене убрано: "+e)}finish(){return this.a.tool=="wall"&&this.draft?(this.draft=null,this.chain=null,this.fresh=!1,this.guide=[],this.draw(),this.a.panel(),!0):this.meas?(this.meas=null,this.draw(),this.a.panel(),!0):!1}reset(){this.draft=null,this.chain=null,this.meas=null,this.cur=null,this.drag=null,this.guide=[],this.draw()}stretch(t,e){let i=Ot(t.a,t.b),s=[(t.b[0]-t.a[0])/i,(t.b[1]-t.a[1])/i],r=this.opSpots(),o=[],a=(c,u)=>{o.some(f=>f[0]===c&&f[1]==u)||o.push([c,u])},l=this.F,h=c=>{let u=Ot(c.a,c.b);return Math.abs(((c.b[0]-c.a[0])*s[0]+(c.b[1]-c.a[1])*s[1])/u)<.35};for(let c of l.walls)for(let u of["a","b"])Ke(c[u],t.b)&&a(c,u);for(let c=0;c<o.length;c++){let[u]=o[c];if(!(u===t||!h(u))){a(u,"a"),a(u,"b");for(let f of l.walls)for(let d of["a","b"])Fe(f[d],u.a,u.b).d<.003&&a(f,d)}}for(let[c,u]of o)c[u]=Qn([c[u][0]+s[0]*e,c[u][1]+s[1]*e]);this.keep(r),this.merge()}ghost(t){let e=this.F,i=this.a,s=i.tool;if(s=="door"||s=="win"){let r=Pe[i.opt[s]],o=this.wallNear(t);if(!o)return null;let a={id:"new",w:o.w.id,k:i.opt[s],W:r.W,H:Math.min(r.H,e.h-r.y-.05),y:r.y,s:o.s,...i.opt.c[s]?{c:i.opt.c[s]}:{}},l=Ai(e,a);return l==null?{o:a,ok:!1}:(a.s=He(l),{o:a,ok:!0,put:()=>{a.id=me(),e.ops.push(a),i.sel={k:"op",id:a.id}}})}if(s=="put"){let r=this.settle({id:"new",s:i.opt.s,v:i.opt.v||0,x:t[0],z:t[1],r:i.opt.r||0,y:0,k:[1,1,1]},this.free);return{i:r,ok:!0,put:()=>{r.id=me(),e.items.push(r),i.opt.r=r.r,i.sel={k:"item",id:r.id}}}}if(s=="stair"){let r={id:"new",k:i.opt.st,x:Un(t[0],.05),z:Un(t[1],.05),r:i.opt.sr||0,w:1,l:i.opt.st=="u"?3:3.6};return{s:r,ok:!0,put:()=>{r.id=me(),e.stairs.push(r),i.sel={k:"stair",id:r.id},i.setTool("select")}}}return null}draw(){!this.w||this.raf||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.paint()}))}paint(){if(!this.a.P)return;let t=this.g,e=this.d;t.setTransform(e,0,0,e,0,0),this.view(t,this.w,this.h);let i=this.touch&&this.pt.size==1&&this.drag&&/^(wall|room|meas|calib|node)$/.test(this.drag.k)&&[...this.pt.values()][0];if(i){let s=this.drag.k=="node"?this.F.walls.length&&this.drag.L[0]?.[0][this.drag.L[0][1]]:this.cur;if(!s)return;let r=58,o=Math.max(r+8,Math.min(this.w-r-8,i[0])),a=i[1]>170?i[1]-105:i[1]+120,l={...this.v},h=[this.w,this.h];t.save(),t.beginPath(),t.arc(o,a,r,0,7),t.clip(),this.v={x:s[0],z:s[1],k:l.k*2.2},this.w=r*2,this.h=r*2,t.translate(o-r,a-r),this.view(t,r*2,r*2,!0),t.restore(),this.v=l,[this.w,this.h]=h,t.strokeStyle="#5a4330",t.lineWidth=2,t.beginPath(),t.arc(o,a,r,0,7),t.stroke(),t.beginPath(),t.moveTo(o-9,a),t.lineTo(o+9,a),t.moveTo(o,a-9),t.lineTo(o,a+9),t.stroke()}}path(t,e){e.forEach((i,s)=>{let r=this.px(i);s?t.lineTo(...r):t.moveTo(...r)}),t.closePath()}view(t,e,i,s){let r=this.F,o=this.v.k,a=te(r),l=this.a.sel,h=_=>this.px(_);t.fillStyle="#faf8f4",t.fillRect(0,0,e,i);let c=[.1,.5,1,5,10].find(_=>_*o>=14)||10,u=this.to(0,0),f=this.to(e,i);for(let[_,b]of[[c,"#ece7de"],[c<1?1:c*5,"#ddd5c8"]]){t.strokeStyle=b,t.lineWidth=1,t.beginPath();for(let T=Math.ceil(u[0]/_)*_;T<f[0];T+=_){let S=Math.round((T-this.v.x)*o+e/2)+.5;t.moveTo(S,0),t.lineTo(S,i)}for(let T=Math.ceil(u[1]/_)*_;T<f[1];T+=_){let S=Math.round((T-this.v.z)*o+i/2)+.5;t.moveTo(0,S),t.lineTo(e,S)}t.stroke()}let d=r.under,p=d&&this.a.pic(d.id);if(p){let _=h([d.x,d.z]);t.globalAlpha=d.o,t.drawImage(p,_[0],_[1],d.w*d.m*o,d.h*d.m*o),t.globalAlpha=1}a.rooms.forEach((_,b)=>{let T=mn[Sn(r,_)?.fl]||mn.oak;t.beginPath(),this.path(t,_.P);for(let S of _.H)this.path(t,S);t.globalAlpha=p?.18:.34,t.fillStyle=T.sw,t.fill("evenodd"),t.globalAlpha=1,l?.k=="room"&&pe(_.P,...l.p)&&!_.H.some(S=>pe(S,...l.p))&&(t.fillStyle="#ff9a1f2b",t.fill("evenodd"))});let x=this.a.fi;if(x>0){t.setLineDash([6,5]),t.strokeStyle="#9d9384",t.lineWidth=1.2;for(let _ of te(this.a.P.floors[x-1]).edges){let[b,T]=[h(_.f.left),h(_.g.right)],[S,C]=[h(_.g.left),h(_.f.right)];t.beginPath(),t.moveTo(...b),t.lineTo(...T),t.moveTo(...S),t.lineTo(...C),t.stroke()}t.setLineDash([]);for(let _ of Wn(this.a.P,x)){t.beginPath(),this.path(t,_),t.fillStyle="#fff",t.fill(),t.strokeStyle="#b3541e",t.lineWidth=1.5,t.stroke();let b=h(_[0]),T=h(_[2]),S=h(_[1]),C=h(_[3]);t.beginPath(),t.moveTo(...b),t.lineTo(...T),t.moveTo(...S),t.lineTo(...C),t.globalAlpha=.4,t.stroke(),t.globalAlpha=1}}for(let _ of r.blocks)t.beginPath(),this.path(t,wr(_)),t.fillStyle=l?.id==_.id?"#ff8a0040":"#b9b4aa88",t.fill(),t.strokeStyle=l?.id==_.id?"#ff8a00":"#6a5d4e",t.lineWidth=l?.id==_.id?2.4:1.2,t.stroke();for(let _ of r.stairs)this.stair(t,_,l?.id==_.id);let g=[...r.items].sort((_,b)=>{let T=S=>Jn(S.s)?yn(S.s,S.v):{};return(T(b).flat|0)-(T(_).flat|0)||(T(_).up|0)-(T(b).up|0)||_.y-b.y});for(let _ of g)this.item(t,_,l?.id==_.id);t.fillStyle="#4a4038",t.strokeStyle="#4a4038",t.lineWidth=.6;for(let _ of a.edges){let b=[_.P[0],_.P[1],a.nodes[_.b].p,_.P[2],_.P[3],a.nodes[_.a].p];t.beginPath(),this.path(t,b),t.fill(),t.stroke()}if(l?.k=="wall")for(let _ of a.edges)_.w.id==l.id&&(t.fillStyle="#ff8a00",t.beginPath(),this.path(t,_.P),t.fill());for(let _ of r.ops)this.op(t,_,l?.id==_.id);s||this.labels(t,a,r,o);let m=this.cur,M=this.a.tool;if(this.draft&&m){if(M=="wall"&&this.ghostWall(t,this.draft.a,m),M=="block"){let _=this.draft.a;t.fillStyle="#ff8a0055",t.strokeStyle="#ff8a00",t.lineWidth=2,t.beginPath(),this.path(t,[_,[m[0],_[1]],m,[_[0],m[1]]]),t.fill(),t.stroke();let b=h(_),T=h(m);this.tag(t,vn(Math.abs(m[0]-_[0]))+" × "+vn(Math.abs(m[1]-_[1])),(b[0]+T[0])/2,(b[1]+T[1])/2)}if(M=="room"){let _=this.draft.a,b=[_,[m[0],_[1]],m,[_[0],m[1]]];b.forEach((T,S)=>this.ghostWall(t,T,b[(S+1)%4],S>1))}}else if(m&&(M=="wall"||M=="room"||M=="block")&&!s){let _=h(m);t.fillStyle="#ff8a00",t.beginPath(),t.arc(..._,5,0,7),t.fill()}if(this.draft&&M=="wall"&&(t.fillStyle="#ff8a00",t.beginPath(),t.arc(...h(this.draft.a),6,0,7),t.fill()),m&&(M=="door"||M=="win"||M=="put"||M=="stair")){let _=this.ghost(m);t.globalAlpha=.75,_?.o&&this.op(t,_.o,!0,!_.ok),_?.i&&this.item(t,_.i,!0),_?.s&&this.stair(t,_.s,!0),t.globalAlpha=1}if(this.meas){let _=this.meas.b||m;if(_){let b=h(this.meas.a),T=h(_);t.strokeStyle="#c2410c",t.lineWidth=2,t.beginPath(),t.moveTo(...b),t.lineTo(...T),t.stroke();for(let S of[b,T])t.beginPath(),t.arc(...S,4,0,7),t.fillStyle="#c2410c",t.fill();this.tag(t,vn(Ot(this.meas.a,_))+" м",(b[0]+T[0])/2,(b[1]+T[1])/2,"#c2410c")}}t.setLineDash([4,4]),t.strokeStyle="#ff8a00",t.lineWidth=1;for(let[_,b]of this.guide||[]){let T=h(_);t.beginPath(),b==0?(t.moveTo(T[0],0),t.lineTo(T[0],i)):(t.moveTo(0,T[1]),t.lineTo(e,T[1])),t.stroke()}if(t.setLineDash([]),!s)for(let _ of this.grips()){let b=h(_.p);if(_.k=="turn"){let T=h(_.c);t.strokeStyle="#ff8a00",t.lineWidth=1.5,t.beginPath(),t.moveTo(...T),t.lineTo(...b),t.stroke()}t.fillStyle="#fff",t.strokeStyle="#ff8a00",t.lineWidth=2.5,t.beginPath(),t.arc(...b,this.touch?10:7,0,7),t.fill(),t.stroke()}}tag(t,e,i,s,r="#5a4330"){t.font="600 13px "+tl,t.textAlign="center",t.textBaseline="middle";let o=t.measureText(e).width+12;t.fillStyle="#fffdfa",t.strokeStyle=r,t.lineWidth=1,t.beginPath(),t.roundRect(i-o/2,s-11,o,22,6),t.fill(),t.stroke(),t.fillStyle=r,t.fillText(e,i,s+.5)}ghostWall(t,e,i,s){let r=Ot(e,i),o=this.a.opt.t;if(r<.01)return;let a=[-(i[1]-e[1])/r*o/2,(i[0]-e[0])/r*o/2],l=[[e[0]+a[0],e[1]+a[1]],[i[0]+a[0],i[1]+a[1]],[i[0]-a[0],i[1]-a[1]],[e[0]-a[0],e[1]-a[1]]];if(t.fillStyle="#ff8a00aa",t.beginPath(),this.path(t,l),t.fill(),s)return;let h=this.px(Dn(e,i)),c=[-(i[1]-e[1])/r,(i[0]-e[0])/r],u=c[1]>0||c[1]==0&&c[0]>0?-1:1;this.tag(t,vn(r)+" м",h[0]+c[0]*u*(o*this.v.k/2+20),h[1]+c[1]*u*(o*this.v.k/2+20))}labels(t,e,i,s){if(t.textAlign="center",t.textBaseline="middle",e.rooms.forEach((x,g)=>{let m=this.px(x.c),M=Math.sqrt(x.S)*s;if(M>54){let _=ri(i,x,g);t.font=`600 ${M>120?14:12}px ${tl}`,t.lineJoin="round",t.strokeStyle="#fffdfad0",t.lineWidth=4,t.fillStyle="#2d251d",t.strokeText(_,m[0],m[1]-8),t.fillText(_,m[0],m[1]-8),t.font=`500 ${M>120?13:11}px ${tl}`;let b=vn(x.S)+" м²";t.strokeText(b,m[0],m[1]+9),t.fillStyle="#6a5d4e",t.fillText(b,m[0],m[1]+9)}if(this.a.dims)for(let _ of[x.P,...x.H]){let b=gy(_),T=Math.sign(Ce(b));b.forEach((S,C)=>{let A=b[(C+1)%b.length],y=Ot(S,A);if(y*s<50)return;let v=this.px(Dn(S,A)),w=[-(A[1]-S[1])/y*T,(A[0]-S[0])/y*T],P=_===x.P?1:-1,U=Math.atan2(A[1]-S[1],A[0]-S[0]);(U>jn/2+.01||U<=-jn/2+.01)&&(U+=jn),t.save(),t.translate(v[0]+w[0]*P*10,v[1]+w[1]*P*10),t.rotate(U),t.font="500 11px "+tl,t.fillStyle="#8a5a2b",t.strokeStyle="#fffdfad0",t.lineWidth=3;let L=vn(y);t.strokeText(L,0,0),t.fillText(L,0,0),t.restore()})}}),!this.a.dims||!e.outer.length)return;let r=e.outer.flat(),o=r.map(x=>x[0]),a=r.map(x=>x[1]),l=Math.min(...o),h=Math.max(...o),c=Math.min(...a),u=Math.max(...a),f=this.px([l,c]),d=this.px([h,u]),p=26;t.strokeStyle="#8c7f70",t.lineWidth=1,t.beginPath(),t.moveTo(f[0],f[1]-p),t.lineTo(d[0],f[1]-p),t.moveTo(f[0]-p,f[1]),t.lineTo(f[0]-p,d[1]);for(let x of[f[0],d[0]])t.moveTo(x,f[1]-p-5),t.lineTo(x,f[1]-6);for(let x of[f[1],d[1]])t.moveTo(f[0]-p-5,x),t.lineTo(f[0]-6,x);t.stroke(),this.tag(t,vn(h-l),(f[0]+d[0])/2,f[1]-p,"#6a5d4e"),t.save(),t.translate(f[0]-p,(f[1]+d[1])/2),t.rotate(-jn/2),this.tag(t,vn(u-c),0,0,"#6a5d4e"),t.restore()}op(t,e,i,s){let r=wn(this.F,e);if(!r)return;let o=this.v.k,a=Pe[e.k],l=this.px(r.p),h=r.w.t*o,c=e.W*o,u=s?"#d42a1c":i?"#ff8a00":"#4a4038";if(t.save(),t.translate(...l),t.rotate(Math.atan2(r.d[1],r.d[0])),t.fillStyle=a.g=="win"?"#dcebf2":"#fffdfa",t.fillRect(-c/2,-h/2-1,c,h+2),t.strokeStyle=u,t.lineWidth=i?2:1.2,a.g=="win"){t.strokeRect(-c/2,-h/2,c,h),t.beginPath(),t.moveTo(-c/2,0),t.lineTo(c/2,0);for(let f=1;f<a.n;f++)t.moveTo(-c/2+c*f/a.n,-h/2),t.lineTo(-c/2+c*f/a.n,h/2);t.stroke()}else{t.beginPath();for(let p of[-1,1])t.moveTo(p*c/2,-h/2),t.lineTo(p*c/2,h/2);let f=e.fz?1:-1,d=(p,x,g)=>{t.moveTo(p,0),t.lineTo(p,f*x),t.arc(p,0,x,f*jn/2,g>0?0:jn,f*g>0)};e.k=="door2"?(d(-c/2,c/2,1),d(c/2,c/2,-1)):e.k=="slide"?(t.moveTo(-c/2,-3),t.lineTo(c*.04,-3),t.moveTo(-c*.04,3),t.lineTo(c/2,3)):e.k=="gate"?(t.setLineDash([5,4]),t.strokeRect(-c/2,e.fz?-h/2-c*.5:h/2,c,c*.5),t.moveTo(-c/2,0),t.lineTo(c/2,0)):e.k!="hole"&&d(e.fx?c/2:-c/2,c,e.fx?-1:1),t.stroke(),t.setLineDash([])}t.restore()}stair(t,e,i){t.beginPath(),this.path(t,ws(e)),t.fillStyle="#fffdfa",t.fill(),t.strokeStyle=i?"#ff8a00":"#6a5d4e",t.lineWidth=i?2.4:1.2,t.stroke(),t.lineWidth=1;let s=Yi(e,this.F.h+ni);t.beginPath();for(let c of s){let u=this.px(Ge(e,c.x-c.w/2,c.z-c.d/2)),f=this.px(Ge(e,c.x+c.w/2,c.z-c.d/2));t.moveTo(...u),t.lineTo(...f)}t.stroke();let r=e.k=="u"?-e.w/2:0,o=this.px(Ge(e,r,.1)),a=this.px(Ge(e,r,e.l*.6)),l=Math.hypot(a[0]-o[0],a[1]-o[1])||1,h=[(a[0]-o[0])/l,(a[1]-o[1])/l];t.strokeStyle="#b3541e",t.lineWidth=1.8,t.beginPath(),t.moveTo(...o),t.lineTo(...a),t.moveTo(a[0]-h[0]*8-h[1]*5,a[1]-h[1]*8+h[0]*5),t.lineTo(...a),t.lineTo(a[0]-h[0]*8+h[1]*5,a[1]-h[1]*8-h[0]*5),t.stroke()}item(t,e,i){let s=wi(e);if(!s)return;let r=this.v.k,o=yn(e.s,e.v),a=Ka(e.s,e.v,!0,()=>this.draw());t.save();let l=this.px([e.x,e.z]);t.translate(...l),t.rotate(-e.r);let h=(s.x1-s.x0)*r,c=(s.z1-s.z0)*r,u=s.x0*r,f=s.z0*r;o.up&&(t.globalAlpha*=.55),a?t.drawImage(a,u,f,h,c):(t.fillStyle="#e8dfd0",t.fillRect(u,f,h,c)),(i||!a)&&(t.strokeStyle=i?"#ff8a00":"#8c7f70",t.lineWidth=i?2.2:1,t.strokeRect(u,f,h,c)),t.restore()}thumb(){let t=document.createElement("canvas");t.width=360,t.height=240;let e={v:this.v,w:this.w,h:this.h,g:this.guide,cur:this.cur,dr:this.draft,me:this.meas,sel:this.a.sel,fi:this.a.fi,dm:this.a.dims};this.a.fi=0,this.w=360,this.h=240,this.guide=[],this.cur=this.draft=this.meas=null,this.a.sel=null,this.a.dims=!1;let i=this.F.walls.flatMap(o=>[o.a,o.b]),s=i.map(o=>o[0]),r=i.map(o=>o[1]);if(i.length){let o=Math.min(...s),a=Math.max(...s),l=Math.min(...r),h=Math.max(...r);this.v={x:(o+a)/2,z:(l+h)/2,k:Math.max(1,Math.min(310/(a-o+.6),195/(h-l+.6)))}}try{this.view(t.getContext("2d"),360,240,!0)}finally{Object.assign(this,{v:e.v,w:e.w,h:e.h,guide:e.g,cur:e.cur,draft:e.dr,meas:e.me}),Object.assign(this.a,{sel:e.sel,fi:e.fi,dims:e.dm})}return t.toDataURL("image/webp",.8)}};var Ud={type:"change"},jh={type:"start"},kd={type:"end"},il=new hs,Nd=new en,xy=Math.cos(70*ed.DEG2RAD),ke=new N,on=2*Math.PI,de={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jh=1e-6,sl=class extends Fa{constructor(t,e=null){super(t,e),this.state=de.NONE,this.enabled=!0,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ms.ROTATE,MIDDLE:ms.DOLLY,RIGHT:ms.PAN},this.touches={ONE:gs.ROTATE,TWO:gs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new fn,this._lastTargetPosition=new N,this._quat=new fn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new to,this._sphericalDelta=new to,this._scale=1,this._panOffset=new N,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new N,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=yy.bind(this),this._onPointerDown=_y.bind(this),this._onPointerUp=vy.bind(this),this._onContextMenu=Ay.bind(this),this._onMouseWheel=wy.bind(this),this._onKeyDown=Sy.bind(this),this._onTouchStart=Ty.bind(this),this._onTouchMove=Ey.bind(this),this._onMouseDown=by.bind(this),this._onMouseMove=My.bind(this),this._interceptControlDown=Ry.bind(this),this._interceptControlUp=Cy.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ud),this.update(),this.state=de.NONE}update(t=null){let e=this.object.position;ke.copy(e).sub(this.target),ke.applyQuaternion(this._quat),this._spherical.setFromVector3(ke),this.autoRotate&&this.state===de.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=on:i>Math.PI&&(i-=on),s<-Math.PI?s+=on:s>Math.PI&&(s-=on),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(ke.setFromSpherical(this._spherical),ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=ke.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new N(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(il.origin.copy(this.object.position),il.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(il.direction))<xy?this.object.lookAt(this.target):(Nd.setFromNormalAndCoplanarPoint(this.object.up,this.target),il.intersectPlane(Nd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Jh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jh||this._lastTargetPosition.distanceToSquared(this.target)>Jh?(this.dispatchEvent(Ud),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?on/60*this.autoRotateSpeed*t:on/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ke.setFromMatrixColumn(e,0),ke.multiplyScalar(-t),this._panOffset.add(ke)}_panUp(t,e){this.screenSpacePanning===!0?ke.setFromMatrixColumn(e,1):(ke.setFromMatrixColumn(e,0),ke.crossVectors(this.object.up,ke)),ke.multiplyScalar(t),this._panOffset.add(ke)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;ke.copy(s).sub(this.target);let r=ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(on*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-on*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(on*this._rotateDelta.x/e.clientHeight),this._rotateUp(on*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function _y(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function yy(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function vy(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(kd),this.state=de.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function by(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ms.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=de.DOLLY;break;case ms.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}break;case ms.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=de.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=de.PAN}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(jh)}function My(n){switch(this.state){case de.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case de.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case de.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function wy(n){this.enabled===!1||this.enableZoom===!1||this.state!==de.NONE||(n.preventDefault(),this.dispatchEvent(jh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(kd))}function Sy(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Ty(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case gs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=de.TOUCH_ROTATE;break;case gs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=de.TOUCH_PAN;break;default:this.state=de.NONE}break;case 2:switch(this.touches.TWO){case gs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=de.TOUCH_DOLLY_PAN;break;case gs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=de.TOUCH_DOLLY_ROTATE;break;default:this.state=de.NONE}break;default:this.state=de.NONE}this.state!==de.NONE&&this.dispatchEvent(jh)}function Ey(n){switch(this._trackPointer(n),this.state){case de.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case de.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case de.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case de.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=de.NONE}}function Ay(n){this.enabled!==!1&&n.preventDefault()}function Ry(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cy(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var rl=class extends Bi{constructor(){super();let t=new us;t.deleteAttribute("uv");let e=new Cn({side:ze}),i=new Cn,s=new Ua(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new re(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new re(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new re(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new re(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new re(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new re(t,i);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let u=new re(t,i);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new re(t,dr(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let d=new re(t,dr(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let p=new re(t,dr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new re(t,dr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new re(t,dr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let m=new re(t,dr(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function dr(n){let t=new An;return t.color.setScalar(n),t}var Fd=new An({color:"#5b5047",side:ze}),Od=n=>new it(n[0],n[1]),ol=Math.PI,al=class{constructor(){this.M=new Map}get(t){let e=this.M.get(t);return e||this.M.set(t,e={P:[],N:[],U:[],R:[]}),e}tri(t,e,i,s,r){let o=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],a=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],l=(o[1]*a[2]-o[2]*a[1])*r[0]+(o[2]*a[0]-o[0]*a[2])*r[1]+(o[0]*a[1]-o[1]*a[0])*r[2];for(let h of l>0?[e,i,s]:[e,s,i]){t.P.push(...h),t.N.push(...r);let c=Math.abs(r[1])>.7?[h[0],h[2]]:[h[0]*-r[2]+h[2]*r[0],h[1]];t.U.push(c[0]/t.r[0],c[1]/t.r[1])}}start(t,e){let i=this.get(t);return i.r=t.map?.rep||[1,1],i.R.push([i.P.length/3,e]),i}quad(t,e,i,s,r,o,a){let l=this.start(t,a);this.tri(l,e,i,s,o),this.tri(l,e,s,r,o)}poly(t,e,i,s,r,o){let a=this.start(t,o),l=[...e,...i.flat()];for(let h of ls.triangulateShape(e.map(Od),i.map(c=>c.map(Od))))this.tri(a,...h.map(c=>[l[c][0],s,l[c][1]]),[0,r?1:-1,0])}box(t,e,i,s,r,o,a){let l=[-o[1],o[0]],h=(c,u,f)=>[e[0]+o[0]*c*i/2+l[0]*f*r/2,e[1]+u*s/2,e[2]+o[1]*c*i/2+l[1]*f*r/2];for(let c of[-1,1])this.quad(t,h(-1,-1,c),h(1,-1,c),h(1,1,c),h(-1,1,c),[l[0]*c,0,l[1]*c],a),this.quad(t,h(c,-1,-1),h(c,-1,1),h(c,1,1),h(c,1,-1),[o[0]*c,0,o[1]*c],a),this.quad(t,h(-1,c,-1),h(1,c,-1),h(1,c,1),h(-1,c,1),[0,c,0],a)}out(){let t=[];for(let[e,i]of this.M){let s=new _e;for(let[o,a,l]of[["position",i.P,3],["normal",i.N,3],["uv",i.U,2]])s.setAttribute(o,new qt(a,l));let r=new re(s,e);r.castShadow=!e.transparent&&e!==Ee.ceil,r.receiveShadow=!0,r.userData.R=i.R,t.push(r)}return t}},Bd=(n,t,e,i)=>e<0?(gn[i.fac]||gn.fac).mat:(Pn[Sn(n,t.rooms[e])?.wl]||Pn.white).mat,zd=(n,t)=>(mn[Sn(n,t)?.fl]||mn.oak).mat;function Py(n,t,e,i,s,r,o){let a=te(e),l=e.h,h=(c,u)=>[c[0],s+u,c[1]];for(let c of a.edges){let u=a.nodes[c.a].p,f=c.d,d=[-f[1],f[0]],p=y=>(y[0]-u[0])*f[0]+(y[1]-u[1])*f[1],[x,g,m,M]=c.P,_=e.ops.filter(y=>y.w==c.w.id&&y.s>c.s0&&y.s<c.s1).map(y=>({o:y,a:y.s-y.W/2-c.s0,b:y.s+y.W/2-c.s0,y0:y.y,y1:Math.min(l,y.y+y.H)})),b=[Bd(e,a,c.L,t),Bd(e,a,c.R,t)];[[x,g,1,c.L],[M,m,-1,c.R]].forEach(([y,v,w,P],U)=>{let L=p(y),O=p(v),F=c.t/2*w,V=[d[0]*w,0,d[1]*w],B=(ht,yt)=>[u[0]+f[0]*ht+d[0]*F,s+yt,u[1]+f[1]*ht+d[1]*F],j={k:"wall",f:i,room:P,w:c.w.id},ot=[L,O];for(let ht of _)for(let yt of[ht.a,ht.b])yt>L&&yt<O&&ot.push(yt);ot.sort((ht,yt)=>ht-yt);for(let ht=0;ht+1<ot.length;ht++){let yt=ot[ht],Bt=ot[ht+1],Y=(yt+Bt)/2;if(Bt-yt<1e-5)continue;let rt=0;for(let bt of _.filter(lt=>Y>lt.a&&Y<lt.b).sort((lt,Dt)=>lt.y0-Dt.y0))bt.y0>rt+1e-4&&n.quad(b[U],B(yt,rt),B(Bt,rt),B(Bt,bt.y0),B(yt,bt.y0),V,j),rt=Math.max(rt,bt.y1);rt<l-1e-4&&n.quad(b[U],B(yt,rt),B(Bt,rt),B(Bt,l),B(yt,l),V,j)}});let T=[x,g,a.nodes[c.b].p,m,M,u],S={k:"wall",f:i,room:c.L,w:c.w.id};n.poly(Ee.slab,Ce(T)?T:[x,g,m,M],[],s+l,!0,S),c.f.end&&n.quad(b[0],h(x,0),h(M,0),h(M,l),h(x,l),[-f[0],0,-f[1]],S),c.g.end&&n.quad(b[0],h(g,0),h(m,0),h(m,l),h(g,l),[f[0],0,f[1]],S);for(let y of _){let v=(L,O)=>[u[0]+f[0]*L+d[0]*O*c.t/2,u[1]+f[1]*L+d[1]*O*c.t/2],w={k:"op",f:i,id:y.o.id},P=Pn.white.mat;n.quad(P,h(v(y.a,-1),y.y0),h(v(y.a,1),y.y0),h(v(y.a,1),y.y1),h(v(y.a,-1),y.y1),[f[0],0,f[1]],w),n.quad(P,h(v(y.b,-1),y.y0),h(v(y.b,1),y.y0),h(v(y.b,1),y.y1),h(v(y.b,-1),y.y1),[-f[0],0,-f[1]],w),y.y1<l-1e-4&&n.quad(P,h(v(y.a,-1),y.y1),h(v(y.b,-1),y.y1),h(v(y.b,1),y.y1),h(v(y.a,1),y.y1),[0,-1,0],w);let U=a.rooms[c.L]||a.rooms[c.R];n.quad(y.y0<.02&&U?zd(e,U):P,h(v(y.a,-1),y.y0+.001),h(v(y.b,-1),y.y0+.001),h(v(y.b,1),y.y0+.001),h(v(y.a,1),y.y0+.001),[0,1,0],w),Iy(n,y.o,h(v((y.a+y.b)/2,0),0),f,d,y.o.W,y.y1-y.y0,c.t,w,r,i,s)}let C=0,A=(y,v)=>{v-y>.01&&o.push({x:u[0]+f[0]*(y+v)/2,z:u[1]+f[1]*(y+v)/2,c:f[0],s:-f[1],w:(v-y)/2,d:c.t/2,y0:s,y1:s+l})};for(let y of _.filter(v=>ii(v.o)&&v.y0<.3).sort((v,w)=>v.a-w.a))A(C,y.a),C=y.b;A(C,c.len)}}function Iy(n,t,e,i,s,r,o,a,l,h,c,u){let f=Pe[t.k],d=e[1]+t.y,p=pd(t.c||(f.g=="win"?"white":"oak")),x=(y,v,w=0)=>[e[0]+i[0]*y+s[0]*w,d+v,e[2]+i[1]*y+s[1]*w];if(t.k=="hole")return;let g=.05,m=Math.min(.09,a);if(t.k!="gate"){for(let y of[-1,1])n.box(p,x(y*(r/2-g/2),o/2),g,o,m,i,l);n.box(p,x(0,o-g/2),r-2*g,g,m,i,l),f.g=="win"&&n.box(p,x(0,g/2),r-2*g,g,m,i,l)}if(f.g=="win"){let y=f.n;for(let v=1;v<y;v++)n.box(p,x(-r/2+r*v/y,o/2),g*.8,o-2*g,m*.8,i,l);if(n.box(dn.glass,x(0,o/2),r-2*g,o-2*g,.008,i,l),t.y>.3){let v=(t.fz?-1:1)*(a/2+.06);n.box(Ee.ceil,x(0,-.015,v),r+.06,.03,.16,i,l)}return}let M=(y,v,w,P)=>{let U=new Bn,L=o-(P=="gate"?0:g),O=new al;if(P=="glass"){for(let V of[.035,y-.035])O.box(p,[V*w,L/2,0],.07,L,.04,[1,0],l);for(let V of[.05,L-.035])O.box(p,[y/2*w,V,0],y-.14,.07+(V<.1?.03:0),.04,[1,0],l);O.box(dn.glass,[y/2*w,L/2,0],y-.14,L-.14,.01,[1,0],l)}else{if(O.box(p,[y/2*w,L/2,0],y-.004,L-.006,.042,[1,0],l),P!="gate")for(let V of[-1,1])O.box(p,[y/2*w,L/2,V*.023],y*.62,L*.8,.008,[1,0],l);if(P=="gate")for(let V=.5;V<L;V+=.5)for(let B of[-1,1])O.box(Ee.slab,[y/2*w,V,B*.024],y-.01,.015,.006,[1,0],l)}if(P!="gate")for(let V of[-1,1])O.box(dn.chr,[(y-.07)*w,1,V*.045],.02,.02,.05,[1,0],l),O.box(dn.chr,[(y-.12)*w,1,V*.068],.12,.018,.016,[1,0],l);for(let V of O.out())U.add(V);let F=x(v,0);return U.position.set(...F),U.rotation.y=-Math.atan2(i[1],i[0]),U},_={x:e[0],z:e[2],y:u,t:0,W:r,L:[]},b=t.fz?-1:1,T=(y,v,w,P,U)=>{let L=M(y,v,w,P);_.L.push({g:L,r:L.rotation.y,p:L.position.clone(),...U(w,y)}),h.push(L)},S=y=>({a:-y*b*1.45}),C=(y,v)=>({m:[-y*i[0]*v*.94,0,-y*i[1]*v*.94]}),A=r-2*g;if(t.k=="gate")T(r,-r/2,1,"gate",()=>({m:[0,o*.96,0]}));else if(t.k=="door2")T(A/2,-A/2,1,"",S),T(A/2,A/2,-1,"",S);else if(t.k=="slide")T(A/2,-A/2,1,"glass",()=>({})),T(A/2,A/2,-1,"glass",()=>({m:[-i[0]*A*.47,0,-i[1]*A*.47]})),_.L[0].p.addScaledVector(new N(s[0],0,s[1]),.045),_.L[0].g.position.copy(_.L[0].p);else{let y=t.fx?-1:1;T(A,-y*A/2,y,t.k=="glass"?"glass":"",S)}h.list.push(_)}function Ly(n,t,e){let i=te(t.floors.at(-1));if(t.roof=="none"||!i.outer.length)return;let s={k:"roof"};for(let r of i.outer){if(t.roof=="flat"){n.poly(Ee.slab,r,[],e+.35,!0,s),n.poly(Ee.ceil,r,[],e,!1,s),r.forEach((P,U)=>{let L=r[(U+1)%r.length],O=Ot(P,L);if(O>1e-4){let F=Math.sign(Ce(r));n.quad((gn[t.fac]||gn.fac).mat,[P[0],e,P[1]],[L[0],e,L[1]],[L[0],e+.35,L[1]],[P[0],e+.35,P[1]],[(L[1]-P[1])/O*F,0,-(L[0]-P[0])/O*F],s)}});continue}let o=0,a=[1,0];r.forEach((w,P)=>{let U=r[(P+1)%r.length],L=Ot(w,U);L>o&&(o=L,a=[(U[0]-w[0])/L,(U[1]-w[1])/L])});let l=[-a[1],a[0]],h=(w,P)=>w[0]*P[0]+w[1]*P[1],c=r.map(w=>h(w,a)),u=r.map(w=>h(w,l)),f=Math.min(...c),d=Math.max(...c),p=Math.min(...u),x=Math.max(...u);x-p>d-f&&([a,l]=[l,[-a[0],-a[1]]],c=r.map(w=>h(w,a)),u=r.map(w=>h(w,l)),f=Math.min(...c),d=Math.max(...c),p=Math.min(...u),x=Math.max(...u));let g=.45,m=(p+x)/2,M=(x-p)/2,_=Math.tan((M>5?16:28)*ol/180),b=e+M*_,T=e-g*_,S=t.roof=="hip"?Math.min(M,(d-f)/2-.01):-g,C=(w,P,U)=>[a[0]*w+l[0]*P,U,a[1]*w+l[1]*P],A=[Math.sin(Math.atan(_)),Math.cos(Math.atan(_))],y=C(f+S,m,b),v=C(d-S,m,b);for(let w of[-1,1]){let P=C(f-g,m+w*(M+g),T),U=C(d+g,m+w*(M+g),T),L=[l[0]*w*A[0],A[1],l[1]*w*A[0]];for(let[V,B]of[[.12,1],[0,-1]])n.quad(B>0?Ee.roof:Ee.ceil,...[P,U,v,y].map(j=>[j[0],j[1]+V,j[2]]),L.map(j=>j*B),s);let O=[P,U],F=V=>[V[0],V[1]+.12,V[2]];if(n.quad(Ee.roof,P,U,F(U),F(P),[l[0]*w,0,l[1]*w],s),t.roof=="gable")for(let[V,B,j]of[[P,y,-1],[U,v,1]])n.quad(Ee.roof,V,B,F(B),F(V),[a[0]*j,0,a[1]*j],s)}for(let[w,P]of[[f,-1],[d,1]])if(t.roof=="gable"){let U=n.start((gn[t.fac]||gn.fac).mat,s);n.tri(U,C(w,p,e),C(w,x,e),C(w,m,b),[a[0]*P,0,a[1]*P]);let L=w-P*Math.min(.2,(d-f)/4),O=n.start(Ee.ceil,s);n.tri(O,C(L,p,e),C(L,x,e),C(L,m,b-.01),[-a[0]*P,0,-a[1]*P])}else for(let[U,L]of[[.12,1],[0,-1]]){let O=n.start(L>0?Ee.roof:Ee.ceil,s),F=V=>[V[0],V[1]+U,V[2]];n.tri(O,F(C(w+P*g,p-g,T)),F(C(w+P*g,x+g,T)),F(P<0?y:v),[a[0]*P*A[0]*L,A[1]*L,a[1]*P*A[0]*L])}}}var pr=class{constructor(t){this.cv=t,this.R=new Ks({canvas:t,antialias:!0,preserveDrawingBuffer:!1});let e=this.R;e.shadowMap.enabled=!0,e.shadowMap.type=Th,e.shadowMap.autoUpdate=!1,e.toneMapping=eo,e.localClippingEnabled=!0,e.toneMappingExposure=.82,e.setPixelRatio(Math.min(devicePixelRatio||1,2));let i=this.S=new Bi;i.background=new Qt("#cfe0e8"),i.fog=this.fog=new ya("#cfe0e8",90,260);let s=new Qs(e);i.environment=s.fromScene(new rl,.04).texture,s.dispose(),i.environmentIntensity=.32,i.add(this.hemi=new ir("#eef4ff","#a8977a",1));let r=this.sun=new sr("#fff0d6",3);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-4e-4,r.shadow.normalBias=.03,i.add(r,r.target);let o=new Yn(600,600).rotateX(-ol/2),a=o.attributes.uv;for(let h=0;h<a.count;h++)a.setXY(h,a.getX(h)*375,a.getY(h)*375);let l=new re(o,Ee.ground);l.position.y=-.16,l.receiveShadow=!0,i.add(l),this.gr=l,this.cam=new Be(50,1,.05,400),this.orb=new sl(this.cam,t),Object.assign(this.orb,{maxPolarAngle:ol*.495,minDistance:1.5,maxDistance:140,enableDamping:!1,screenSpacePanning:!1}),this.orb.addEventListener("change",()=>this.dirty=!0),this.G=new Bn,i.add(this.G),this.doors=[],this.cols=[],this.items=new Map,this.mode="3d",this.W={x:0,y:0,z:0,yaw:0,pit:0,vy:0},this.keys=new Set,this.J={x:0,y:0},this.ray=new Na,this.mark=new ka(new nn,"#ff8a00"),this.mark.material.depthTest=!1,this.mark.visible=!1,i.add(this.mark),t.addEventListener("webglcontextlost",h=>{h.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.R.shadowMap.needsUpdate=!0,this.dirty=!0}),this.last=0,this.loop=h=>{this.id=requestAnimationFrame(this.loop),this.tick(h)}}side(t){let e=this.bb,i=e.getCenter(new N),s=e.getSize(new N),r={f:[0,0,1],b:[0,0,-1],l:[-1,0,0],r:[1,0,0],t:[0,1,1e-4]}[t],o=t=="l"||t=="r"?s.z:s.x,a=t=="t"?s.z:s.y,l=this.cam.aspect,h=Math.max(a*1.25,o*1.15/l)/2,c=this.ortho=new vi(-h*l,h*l,h,-h,.1,500);c.position.copy(i).add(new N(...r).multiplyScalar(150)),c.lookAt(i),this.orb.enabled=!1,this.H=h,this.S.fog=null,this.dirty=!0}still({side:t,cut:e,x0:i,x1:s,y0:r,y1:o,w:a,h:l}){let h=this.S,c=h.background,u=document.createElement("canvas"),f=this.bb,d;if(t){let x=s-i,g=o-r,m=Math.min(3200/x,3200/g,150);a=Math.round(x*m),l=Math.round(g*m);let M={f:[0,1],b:[0,-1],l:[-1,0],r:[1,0]}[t],_=(i+s)/2,b=t=="f"||t=="b"?[_,(f.min.z+f.max.z)/2]:[(f.min.x+f.max.x)/2,_];d=new vi(-x/2,x/2,g/2,-g/2,.1,600),d.position.set(b[0]+M[0]*200,(r+o)/2,b[1]+M[1]*200),d.lookAt(b[0],(r+o)/2,b[1]),this.gr.visible=!1,h.fog=null,h.background=new Qt("#fff");let T=this.sun,S=T.position.distanceTo(T.target.position);T.position.copy(T.target.position).add(new N(M[0]*.8+M[1]*.45,.9,M[1]*.8-M[0]*.45).normalize().multiplyScalar(S)),this.cut(e?.ax||null,e?(e.v-f.min[e.ax])/(f.max[e.ax]-f.min[e.ax]):0)}else this.cam.aspect=a/l,this.cam.fov=50,this.cam.updateProjectionMatrix(),this.frameAll(),d=this.cam,this.cut(null);let p=this.R;return p.setPixelRatio(1),p.setSize(a,l,!1),p.shadowMap.needsUpdate=!0,p.render(h,d),u.width=a,u.height=l,u.getContext("2d").drawImage(this.cv,0,0),h.background=c,h.fog=this.fog,this.gr.visible=!0,u}free(){this.stop(),this.cut(null),this.orb.dispose(),this.S.environment?.dispose(),this.R.dispose(),this.R.forceContextLoss()}persp(){this.ortho=null,this.S.fog=this.fog,this.orb.enabled=this.mode=="3d",this.dirty=!0}cut(t,e){let i=this.bb;for(let a of this.caps||[])this.G.remove(a);this.caps=[];let s=null;if(t){let a=t=="x"?new N(-1,0,0):new N(0,0,-1),l=i.min[t]+(i.max[t]-i.min[t])*e;s=[new en(a,l)]}let r=new Set,o=new Set([Ee.ceil,...Object.values(mn).map(a=>a.mat)]);this.G.traverse(a=>{a.isMesh&&r.add(a.material)});for(let a of r)a.clippingPlanes=s;if(s){Fd.clippingPlanes=s;for(let a of[...this.G.children])if(a.isMesh&&a.userData.R&&!o.has(a.material)&&!a.material.transparent){let l=new re(a.geometry,Fd);this.caps.push(l),this.G.add(l)}}this.R.shadowMap.needsUpdate=!0,this.dirty=!0}start(){this.id||(this.id=requestAnimationFrame(this.loop)),this.size()}stop(){cancelAnimationFrame(this.id),this.id=0,this.keys.clear()}size(){let t=this.cv.clientWidth,e=this.cv.clientHeight;if(!(!t||!e)){if(this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=this.mode=="walk"?t<e?74:64:50,this.cam.updateProjectionMatrix(),this.ortho){let i=this.ortho,s=this.H;i.left=-s*t/e,i.right=s*t/e,i.updateProjectionMatrix()}this.dirty=!0}}build(t,e,i){this.P=t,this.fi=e,this.all=i;for(let f of[...this.G.children])f.traverse(d=>{d.isMesh&&d.userData.R&&d.geometry.dispose()}),this.G.remove(f);this.items.clear();let s=new al,r=[];r.list=[],this.cols=[],this.levels=[];let o=i?t.floors.length-1:e,a=!1;for(let f=0;f<=o;f++){let d=t.floors[f],p=si(t,f),x=te(d),g=Wn(t,f);Py(s,t,d,f,p,r,this.cols),a||=x.edges.length>0,this.levels.push({Y:p,h:d.h,outer:x.outer,holes:g});for(let M of x.outer){let _=f?ni:.15,b=To(M,g),T=(gn[t.fac]||gn.fac).mat,S=Math.sign(Ce(M));s.poly(Ee.slab,M,b,p-.004,!0,{k:"slab",f}),M.forEach((C,A)=>{let y=M[(A+1)%M.length],v=Ot(C,y);v>1e-4&&s.quad(f?T:Ee.slab,[C[0],p-_,C[1]],[y[0],p-_,y[1]],[y[0],p,y[1]],[C[0],p,C[1]],[(y[1]-C[1])/v*S,0,-(y[0]-C[0])/v*S],{k:"fac"})});for(let C of b)C.forEach((A,y)=>{let v=C[(y+1)%C.length],w=Ot(A,v),P=-Math.sign(Ce(C));w>1e-4&&s.quad(Ee.ceil,[A[0],p-_,A[1]],[v[0],p-_,v[1]],[v[0],p,v[1]],[A[0],p,A[1]],[(v[1]-A[1])/w*P,0,-(v[0]-A[0])/w*P],{k:"slab",f})})}x.rooms.forEach((M,_)=>{let b=f<t.floors.length-1?To(M.P,d.stairs.map(T=>Wn(t,f+1)[d.stairs.indexOf(T)])):[];s.poly(zd(d,M),M.P,[...M.H,...To(M.P,g)],p,!0,{k:"floor",f,room:_}),s.poly(Ee.ceil,M.P,[...M.H,...b],p+d.h-.002,!1,{k:"ceil",f,room:_})});let m=d.h+ni;for(let M of d.stairs){let _=Yi(M,m),b=[Math.cos(M.r),-Math.sin(M.r)],T=_[0].y;for(let S of _){let C=Ge(M,S.x,S.z);s.box(Ee.step,[C[0],p+S.y-.02,C[1]],S.w,.04,S.d+.02,b,{k:"stair",f,id:M.id}),s.box(Ee.ceil,[C[0],p+S.y-.04-T/2,C[1]],S.w-.02,T,S.d,b,{k:"stair",f,id:M.id})}}for(let M of d.blocks)s.box((gn[M.c]||Pn[M.c]||mn[M.c]||Pn.white).mat,[M.x,p+M.y+M.h/2,M.z],M.w,M.h,M.d,[Math.cos(M.r),-Math.sin(M.r)],{k:"block",f,id:M.id});for(let M of d.items){if(!Jn(M.s))continue;let _=Zh(M.s,M.v);_.position.set(M.x,p+M.y,M.z),_.rotation.y=M.r,_.scale.set(...M.k),_.userData.it={f,id:M.id},this.G.add(_),this.items.set(M.id,_)}}i&&Ly(s,t,si(t,o)+t.floors[o].h);for(let f of s.out())this.G.add(f);for(let f of r)this.G.add(f);this.doors=r.list,this.any=a,this.solid();let l=new nn().setFromObject(this.G);l.isEmpty()&&l.set(new N(-5,0,-5),new N(5,3,5)),this.bb=l;let h=l.getCenter(new N),c=Math.max(6,l.getSize(new N).length()/2+1),u=this.sun;u.target.position.copy(h),u.position.copy(h).add(new N(.55,.95,.5).normalize().multiplyScalar(c*2)),Object.assign(u.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:.1,far:c*4}),u.shadow.camera.updateProjectionMatrix(),this.ceil(),this.R.shadowMap.needsUpdate=!0,this.dirty=!0}ceil(){this.G.traverse(t=>{t.material===Ee.ceil&&(t.castShadow=this.mode=="walk"||this.all)})}solid(){let t=this.P;this.sol=[...this.cols];for(let e=0;e<this.levels.length;e++)for(let i of t.floors[e].blocks)this.sol.push({x:i.x,z:i.z,c:Math.cos(i.r),s:Math.sin(i.r),w:i.w/2,d:i.d/2,y0:this.levels[e].Y+i.y,y1:this.levels[e].Y+i.y+i.h});for(let e=0;e<this.levels.length;e++)for(let i of t.floors[e].items){let s=Jn(i.s)&&yn(i.s,i.v);if(!s||s.flat)continue;let r=Math.cos(i.r),o=Math.sin(i.r),a=this.levels[e].Y+i.y;for(let l of s.sol){let h=l.x*i.k[0],c=l.z*i.k[2],u=i.r+Math.atan2(l.s,l.c);this.sol.push({x:i.x+r*h+o*c,z:i.z-o*h+r*c,c:Math.cos(u),s:Math.sin(u),w:l.w*i.k[0],d:l.d*i.k[2],y0:a+l.y0*i.k[1],y1:a+l.y1*i.k[1]})}}this.st=t.floors.slice(0,this.levels.length).flatMap((e,i)=>e.stairs.flatMap(s=>Yi(s,e.h+ni).map(r=>({s,q:r,Y:this.levels[i].Y}))))}frameAll(){let t=this.bb,e=t.getCenter(new N),i=t.getSize(new N).length()/2,s=Math.min(1,this.cam.aspect);this.orb.target.set(e.x,t.min.y+(t.max.y-t.min.y)*.3,e.z),this.cam.position.copy(this.orb.target).add(new N(.55,.85,.9).normalize().multiplyScalar(Math.max(6,i/Math.sin(25*ol/180)/s*.92))),this.orb.update(),this.dirty=!0}setMode(t,e){this.mode=t;let i=t=="walk";if(this.R.toneMappingExposure=i?1.02:.82,this.hemi.intensity=i?1.9:1,this.orb.enabled=t=="3d",this.ceil(),this.R.shadowMap.needsUpdate=!0,t=="walk"){let s=this.W;Object.assign(s,e,{vy:0,pit:0}),s.y=this.ground(s.x,s.z,e.y+.3)}else{this.cam.rotation.order="XYZ";for(let s of this.doors)s.t=0,this.swing(s)}this.size(),this.dirty=!0}ground(t,e,i){let s=-.16;for(let r of this.levels)r.Y<=i+.42&&r.Y>s&&r.outer.some(o=>pe(o,t,e))&&!r.holes.some(o=>pe(o,t,e))&&(s=r.Y);for(let{s:r,q:o,Y:a}of this.st){let l=a+o.y;if(l>i+.42||l<=s)continue;let h=Math.cos(r.r),c=Math.sin(r.r),u=t-r.x,f=e-r.z,d=h*u-c*f,p=c*u+h*f;Math.abs(d-o.x)<o.w/2+.03&&Math.abs(p-o.z)<o.d/2+.03&&(s=l)}return s}swing(t){for(let e of t.L){let i=t.t*t.t*(3-2*t.t);e.a&&(e.g.rotation.y=e.r+e.a*i),e.m&&e.g.position.set(e.p.x+e.m[0]*i,e.p.y+e.m[1]*i,e.p.z+e.m[2]*i)}}step(t){let e=this.W,i=this.keys,s=(...M)=>M.some(_=>i.has(_)),r=s("KeyW","ArrowUp")-s("KeyS","ArrowDown")-this.J.y,o=s("KeyD","ArrowRight")-s("KeyA","ArrowLeft")+this.J.x,a=Math.hypot(r,o);a>1&&(r/=a,o/=a);let l=s("ShiftLeft","ShiftRight")?4:2.2,h=Math.sin(e.yaw),c=Math.cos(e.yaw),u=(-h*r+c*o)*l*t,f=(-c*r-h*o)*l*t,d=Math.max(1,Math.ceil(Math.hypot(u,f)/.06)),p=e.x,x=e.z,g=e.y;for(let M=0;M<d;M++){let _=e.x,b=e.z;e.x+=u/d,e.z+=f/d;for(let S=0;S<4;S++){let C=!1;for(let A of this.sol){if(A.y0>e.y+1.7||A.y1<e.y+.42)continue;let y=e.x-A.x,v=e.z-A.z,w=y*A.c-v*A.s,P=y*A.s+v*A.c,U=Math.max(-A.w,Math.min(A.w,w)),L=Math.max(-A.d,Math.min(A.d,P)),O=w-U,F=P-L,V=Math.hypot(O,F);if(V>=.24)continue;if(V<1e-6){let j=A.w-Math.abs(w),ot=A.d-Math.abs(P);j<ot?(O=Math.sign(w)||1,F=0,V=-j):(O=0,F=Math.sign(P)||1,V=-ot)}else O/=V,F/=V;let B=.24-V;e.x+=(O*A.c+F*A.s)*B,e.z+=(-O*A.s+F*A.c)*B,C=!0}if(!C)break}Math.hypot(e.x-_,e.z-b)>.5&&(e.x=_,e.z=b);let T=this.ground(e.x,e.z,e.y);e.y>T+.42?(e.vy-=9.8*t/d,e.y=Math.max(T,e.y+e.vy*t/d)):(e.y=T,e.vy=0)}let m=Math.hypot(e.x-p,e.z-x)>1e-5||e.y!=g;for(let M of this.doors){let _=Math.abs(M.y-e.y)<1.5&&Math.hypot(M.x-e.x,M.z-e.z)<Math.max(1.5,M.W*.7+.9),b=Math.max(0,Math.min(1,M.t+(_?1:-1)*t*2.2));b!=M.t&&(M.t=b,this.swing(M),m=!0)}this.ey=this.ey==null||Math.abs(this.ey-e.y)>.8?e.y:this.ey+(e.y-this.ey)*(1-Math.exp(-t*12)),Math.abs(this.ey-e.y)>.002&&(m=!0),m&&(this.dirty=!0)}tick(t){let e=Math.min(.05,(t-this.last)/1e3||.016);if(this.last=t,!this.lost){if(this.mode=="walk"){this.step(e);let i=this.W;this.cam.rotation.order="YXZ",this.cam.position.set(i.x,this.ey+1.62,i.z),this.cam.rotation.set(i.pit,i.yaw,0)}this.dirty&&(this.dirty=!1,this.R.render(this.S,this.ortho||this.cam))}}pick(t,e){let i=this.cv.getBoundingClientRect();this.ray.setFromCamera(new it((t-i.x)/i.width*2-1,1-(e-i.y)/i.height*2),this.ortho||this.cam);for(let s of this.ray.intersectObject(this.G,!0)){if(s.object.material.transparent&&!s.object.userData.R)continue;let r=s.object;for(;r&&!r.userData.it&&r!==this.G;)r=r.parent;if(r?.userData.it)return{k:"item",...r.userData.it,p:s.point};let o=s.object.userData.R;if(o){let a=s.faceIndex*3,l=null;for(let h of o){if(h[0]>a)break;l=h[1]}if(l)return{...l,p:s.point,n:s.face.normal.clone()}}}return null}onPlane(t,e,i){let s=this.cv.getBoundingClientRect();return this.ray.setFromCamera(new it((t-s.x)/s.width*2-1,1-(e-s.y)/s.height*2),this.ortho||this.cam),this.ray.ray.intersectPlane(new en(new N(0,1,0),-i),new N)}select(t){let e=t&&this.items.get(t);this.mark.visible=!!e,e&&(e.updateMatrixWorld(!0),this.mark.box.setFromObject(e)),this.dirty=!0}shot(){return this.R.render(this.S,this.ortho||this.cam),new Promise(t=>this.cv.toBlob(t,"image/png"))}};var Dy={"f:wood":[45e4,7e4],"f:lam":[9e4,5e4],"f:tile":[8e4,12e4],"f:own":[null,null],"w:paint":[0,205e3],"w:tile":[8e4,205e3],"w:own":[null,null],c:[0,159e3],b:[8e4,0]},ll={"f:wood":"паркет и укладка","f:lam":"ламинат и укладка","f:tile":"плитка и укладка","w:paint":"штукатурка, шпаклёвка, покраска","w:tile":"штукатурка, плитка, укладка",c:"шпаклёвка и покраска",b:"плинтус"},mr=(n,t,e)=>n.est.p[t+":"+e]??Dy[t]?.[e]??null;function fo(n){let t=[],e=(r,o,a,l,h,c="",u=0)=>a>.004&&t.push({g:r,t:o,q:a,u:l,k:h,note:c,r:u});n.floors.forEach((r,o)=>{let a=te(r),l=Wn(n,o),h=o<n.floors.length-1?Wn(n,o+1):[];a.rooms.forEach((u,f)=>{let d=Sn(r,u),p=mn[d?.fl]||mn.oak,x=Pn[d?.wl]||Pn.white,g=r.name+", "+ri(r,u,f),m=pl(u.P)+u.H.reduce((S,C)=>S+pl(C),0),M=m*r.h,_=0,b=new Set;for(let S of[...u.h,...u.isle||[]])for(let C of r.ops)C.w!=S.e.w.id||C.s<S.e.s0||C.s>S.e.s1||b.has(C.id+(S===S.e.f))||(b.add(C.id+(S===S.e.f)),M-=C.W*Math.min(C.H,r.h-C.y),(ii(C)||C.y<.1)&&(_+=C.W));let T=S=>S.reduce((C,A)=>C+_l(u.P,A),0);e(g,"Пол: "+p.t,u.S-T(l),"м²","f:"+p.k,ll["f:"+p.k],1),e(g,"Стены: "+x.t,M,"м²","w:"+x.k,ll["w:"+x.k],x.k=="tile"?1:0),e(g,"Потолок",u.S-T(h),"м²","c",ll.c),e(g,"Плинтус",Math.max(0,m-_),"м","b",ll.b,1)});let c=new Map;for(let u of a.edges){let f=Math.round(u.t*1e3),d=Math.abs(Ce(u.P))*r.h;for(let p of r.ops)p.w==u.w.id&&p.s>=u.s0&&p.s<=u.s1&&(d-=p.W*Math.min(p.H,r.h-p.y)*u.t);c.set(f,(c.get(f)||0)+d)}for(let[u,f]of[...c].sort((d,p)=>p[0]-d[0]))e("Коробка",`Стены ${u/10} см, ${r.name}`,f,"м³","k:"+u);o&&e("Коробка","Перекрытие, "+r.name,a.outer.reduce((u,f)=>u+Math.abs(Ce(f))-l.reduce((d,p)=>d+_l(f,p),0),0),"м²","slab")});let i=new Map,s=(r,o,a)=>{let l=i.get(a);l?l.q++:i.set(a,{g:r,t:o,k:a,q:1,u:"шт",note:"",r:0})};for(let r of n.floors){for(let o of r.ops)o.k!="hole"&&s("Окна и двери",`${Pe[o.k].t} ${Math.round(o.W*100)}×${Math.round(o.H*100)} см`,`o:${o.k}:${Math.round(o.W*100)}x${Math.round(o.H*100)}`);for(let o of r.blocks)e("Коробка",`Блок ${[o.w,o.d,o.h].map(a=>Math.round(a*100)).join("×")} см`,o.w*o.d*o.h,"м³","bl");for(let o of r.stairs)s("Коробка",o.k=="u"?"Лестница с поворотом":"Лестница прямая","st:"+o.k);for(let o of r.items)s("Мебель и вещи",fr(o.s),"i:"+o.s)}return[...t,...i.values()]}var uo=(n,t)=>{let e=mr(n,t.k,0),i=mr(n,t.k,1);return e==null&&i==null?null:t.q*((e||0)*(t.r?1+n.est.res/100:1)+(i||0))};function cl(n,t=fo(n)){let e=0,i=0;for(let s of t){let r=uo(n,s);r==null?i++:e+=r}return{s:e,no:i}}var Uy=n=>(n=String(n),/^[=+\-@\t]/.test(n)&&(n="'"+n),/[;"\n\r]/.test(n)?'"'+n.replace(/"/g,'""')+'"':n),ho=n=>n==null?"":String(Math.round(n*100)/100).replace(".",",");function Vd(n){let t=fo(n),e=cl(n,t);return"\uFEFF"+[["Раздел","Что","Количество","Единица","Материал, сум","Работа, сум","Сумма, сум"],...t.map(i=>[i.g,i.t,ho(i.q),i.u,ho(mr(n,i.k,0)),ho(mr(n,i.k,1)),ho(uo(n,i)&&Math.round(uo(n,i)))]),[],["Итого по строкам с ценой","","","","","",ho(Math.round(e.s))],["Строк без цены: "+e.no],["Запас материала на подрезку, %",n.est.res]].map(i=>i.map(Uy).join(";")).join(`\r
`)+`\r
`}var Le=n=>+n.toFixed(3),Ny={қ:"к",Қ:"К",ғ:"г",Ғ:"Г",ҳ:"х",Ҳ:"Х"},eu=class{constructor(t,e){this.buf=new Uint8Array(t),this.name=e;let i=new DataView(t),s={};for(let h=0;h<i.getUint16(4);h++){let c=12+h*16;s[String.fromCharCode(...this.buf.subarray(c,c+4))]=i.getUint32(c+8)}this.em=i.getUint16(s.head+18),this.box=[0,1,2,3].map(h=>Math.round(i.getInt16(s.head+36+h*2)*1e3/this.em)),this.asc=Math.round(i.getInt16(s.hhea+4)*1e3/this.em),this.desc=Math.round(i.getInt16(s.hhea+6)*1e3/this.em);let r=i.getUint16(s.hhea+34);this.w=h=>i.getUint16(s.hmtx+Math.min(h,r-1)*4)*1e3/this.em;let o=0;for(let h=0;h<i.getUint16(s.cmap+2);h++){let c=s.cmap+i.getUint32(s.cmap+8+h*8);i.getUint16(c)==4&&(o=c)}let a=i.getUint16(o+6)/2,l=new Map;this.g=h=>{if(l.has(h))return l.get(h);let c=0;for(let u=0;u<a;u++)if(h<=i.getUint16(o+14+u*2)){let f=i.getUint16(o+16+a*2+u*2);if(h>=f){let d=i.getInt16(o+16+a*4+u*2),p=o+16+a*6+u*2,x=i.getUint16(p);c=x?i.getUint16(p+x+(h-f)*2):h,(c||!x)&&(c=c+d&65535)}break}return l.set(h,c),c}}fix(t){return[...String(t).normalize("NFC")].map(e=>(e=Ny[e]||e,e.length==1&&this.g(e.charCodeAt(0))?e:e==" "?" ":"?")).join("")}width(t,e){let i=0;for(let s of t)i+=this.w(this.g(s.charCodeAt(0)));return i*e/1e3}},Hd,Gd=n=>Hd??=(async()=>await Promise.all([["LiberationSans-Regular.ttf","LSR"],["LiberationSans-Bold.ttf","LSB"]].map(async([e,i])=>{let s=await fetch(new URL(e,n));if(!s.ok)throw new Error("шрифт не загрузился");let r=await s.arrayBuffer(),o=new eu(r,i);return document.fonts.add(await new FontFace(i,r).load()),o})))().catch(t=>{throw Hd=null,t}),hl=class{constructor(t,e,i){Object.assign(this,{W:t,H:e,F:i,L:[]})}line(t,e,i,s,r=.18,o="#000",a){return this.L.push({k:"p",P:[[t,e],[i,s]],w:r,c:o,dash:a}),this}poly(t,{w:e=0,c:i="#000",fill:s,close:r=!0,dash:o}={}){return t.length>1&&this.L.push({k:"p",P:t,w:e,c:i,fill:s,close:r,dash:o}),this}rect(t,e,i,s,r){return this.poly([[t,e],[t+i,e],[t+i,e+s],[t,e+s]],r)}arc(t,e,i,s,r,o={}){let a=Math.max(6,Math.ceil(Math.abs(r-s)*8)),l=[];for(let h=0;h<=a;h++){let c=s+(r-s)*h/a;l.push([t+Math.cos(c)*i,e+Math.sin(c)*i])}return this.poly(l,{w:.13,close:!1,...o})}circle(t,e,i,s={}){return this.arc(t,e,i,0,Math.PI*2,{close:!0,...s})}width(t,e=3.2,i=0){let s=this.F[i?1:0];return s.width(s.fix(t),e)}text(t,e,i,s=3.2,{al:r=0,b:o=0,rot:a=0,c:l="#000",bg:h}={}){let c=this.F[o?1:0];i=c.fix(i);let u=c.width(i,s);if(h){let f=Math.cos(a),d=Math.sin(a),p=(m,M)=>[t+f*m-d*M,e+d*m+f*M],x=-u*r-.4,g=u*(1-r)+.4;this.poly([p(x,-s*.8),p(g,-s*.8),p(g,s*.12),p(x,s*.12)],{fill:"#fff"})}return this.L.push({k:"t",x:t,y:e,s:i,h:s,al:r,b:o,rot:a,c:l,w:u}),this}para(t,e,i,s,r=3.2,o){let a=this.wrap(i,s,r,o?.b);return a.forEach((l,h)=>this.text(t,e+h*r*1.25,l,r,o)),a.length*r*1.25}wrap(t,e,i,s){let r=[],o="";for(let a of String(t).split(/\s+/)){for(;this.width(a,i,s)>e&&a.length>1;){let h=a.length;for(;h>1&&this.width(a.slice(0,h),i,s)>e;)h--;o&&(r.push(o),o=""),r.push(a.slice(0,h)),a=a.slice(h)}let l=o?o+" "+a:a;o&&this.width(l,i,s)>e?(r.push(o),o=a):o=l}return o&&r.push(o),r.length?r:[""]}img(t,e,i,s,r){return this.L.push({k:"i",cv:t,x:e,y:i,w:s,h:r}),this}paint(t,e){t.save(),t.scale(e,e),t.fillStyle="#fff",t.fillRect(0,0,this.W,this.H),t.lineCap="butt",t.lineJoin="miter";for(let i of this.L){if(i.k=="i"){t.drawImage(i.cv,i.x,i.y,i.w,i.h);continue}if(i.k=="t"){t.save(),t.translate(i.x,i.y),t.rotate(i.rot),t.font=`${i.h}px ${i.b?"LSB":"LSR"}`,t.fillStyle=i.c,t.textBaseline="alphabetic",t.fillText(i.s,-i.w*i.al,0),t.restore();continue}t.beginPath(),i.P.forEach((s,r)=>r?t.lineTo(...s):t.moveTo(...s)),i.close&&t.closePath(),i.fill&&(t.fillStyle=i.fill,t.fill()),i.w&&(t.lineWidth=Math.max(i.w,.6/e),t.strokeStyle=i.c,t.setLineDash(i.dash||[]),t.stroke())}t.restore()}},Qh=new TextEncoder,ky=async n=>typeof CompressionStream>"u"?null:new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(new CompressionStream("deflate"))).arrayBuffer()),Kh=n=>[...n].map(t=>t.charCodeAt(0).toString(16).padStart(4,"0")).join("").toUpperCase(),tu=n=>{let t=n.length==4?n.replace(/[^#]/g,"$&$&"):n;return[1,3,5].map(e=>Le(parseInt(t.slice(e,e+2),16)/255)).join(" ")},po=72/25.4;async function Wd(n,t,e){let i=[],s=[],r=0,o=0,a=_=>{typeof _=="string"&&(_=Qh.encode(_)),i.push(_),r+=_.length},l=()=>++o,h=(_,b,T)=>{s[_]=r,a(_+` 0 obj
`+b),T&&(a(`
stream
`),a(T),a(`
endstream`)),a(`
endobj
`)},c=async(_,b,T="")=>{let S=await ky(b);h(_,`<<${T}/Length ${(S||b).length}${S?"/Filter/FlateDecode":""}>>`,S||b)};a(`%PDF-1.7
%`),a(new Uint8Array([226,227,207,211,10]));let u=l(),f=l(),d=l(),p=t.map(()=>l()),x=t.map(()=>new Map),g=new Map,m=[];for(let _ of n){let b=[];b.push(`${Le(po)} 0 0 ${Le(-po)} 0 ${Le(_.H*po)} cm`);let T=new Map;for(let A of _.L){if(A.k=="i"){let v=g.get(A.cv);if(!v){v=l(),g.set(A.cv,v);let w=await new Promise(U=>A.cv.toBlob(U,"image/jpeg",.92)),P=new Uint8Array(await w.arrayBuffer());h(v,`<</Type/XObject/Subtype/Image/Width ${A.cv.width}/Height ${A.cv.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${P.length}>>`,P)}T.set("I"+v,v),b.push(`q ${Le(A.w)} 0 0 ${Le(-A.h)} ${Le(A.x)} ${Le(A.y+A.h)} cm /I${v} Do Q`);continue}if(A.k=="t"){let v=t[A.b?1:0],w=x[A.b?1:0],P=[...A.s].map(V=>{let B=v.g(V.charCodeAt(0));return w.set(B,V),B.toString(16).padStart(4,"0")}).join(""),U=Math.cos(A.rot),L=Math.sin(A.rot),O=A.x-U*A.w*A.al,F=A.y-L*A.w*A.al;b.push(`BT ${tu(A.c)} rg /F${A.b?1:0} ${Le(A.h)} Tf ${Le(U)} ${Le(L)} ${Le(L)} ${Le(-U)} ${Le(O)} ${Le(F)} Tm <${P}> Tj ET`);continue}let y=A.P.map((v,w)=>`${Le(v[0])} ${Le(v[1])} ${w?"l":"m"}`).join(" ");b.push((A.fill?tu(A.fill)+" rg ":"")+(A.w?`${tu(A.c)} RG ${Le(A.w)} w [${(A.dash||[]).join(" ")}] 0 d `:"")+y+(A.close?" h ":" ")+(A.fill&&A.w?"B":A.fill?"f":"S"))}let S=l(),C=l();await c(S,Qh.encode(b.join(`
`))),h(C,`<</Type/Page/Parent ${f} 0 R/MediaBox[0 0 ${Le(_.W*po)} ${Le(_.H*po)}]/Contents ${S} 0 R/Resources<</Font<<${p.map((A,y)=>`/F${y} ${A} 0 R`).join("")}>>/XObject<<${[...T].map(([A,y])=>`/${A} ${y} 0 R`).join("")}>>>>>>`),m.push(C)}for(let _=0;_<t.length;_++){let b=t[_],T=[...x[_]].sort((w,P)=>w[0]-P[0]),S=l(),C=l(),A=l(),y=l();h(p[_],`<</Type/Font/Subtype/Type0/BaseFont/${b.name}/Encoding/Identity-H/DescendantFonts[${S} 0 R]/ToUnicode ${y} 0 R>>`),h(S,`<</Type/Font/Subtype/CIDFontType2/BaseFont/${b.name}/CIDSystemInfo<</Registry(Adobe)/Ordering(Identity)/Supplement 0>>/FontDescriptor ${C} 0 R/CIDToGIDMap/Identity/DW 500/W[${T.map(([w])=>`${w}[${Math.round(b.w(w))}]`).join("")}]>>`),h(C,`<</Type/FontDescriptor/FontName/${b.name}/Flags 4/FontBBox[${b.box.join(" ")}]/ItalicAngle 0/Ascent ${b.asc}/Descent ${b.desc}/CapHeight 720/StemV ${_?140:80}/FontFile2 ${A} 0 R>>`),await c(A,b.buf,`/Length1 ${b.buf.length}`);let v=[];for(let w=0;w<T.length;w+=100){let P=T.slice(w,w+100);v.push(`${P.length} beginbfchar
${P.map(([U,L])=>`<${U.toString(16).padStart(4,"0")}> <${Kh(L)}>`).join(`
`)}
endbfchar`)}await c(y,Qh.encode(`/CIDInit /ProcSet findresource begin 12 dict begin begincmap /CMapName /U def /CMapType 2 def 1 begincodespacerange <0000> <FFFF> endcodespacerange
${v.join(`
`)}
endcmap CMapName currentdict /CMap defineresource pop end end`))}h(f,`<</Type/Pages/Count ${m.length}/Kids[${m.map(_=>_+" 0 R").join(" ")}]>>`),h(u,`<</Type/Catalog/Pages ${f} 0 R/ViewerPreferences<</PrintScaling/None/DisplayDocTitle true>>>>`),h(d,`<</Title<FEFF${Kh(e)}>/Producer<FEFF${Kh("Проектирование домов")}>>>`);let M=r;return a(`xref
0 ${o+1}
0000000000 65535 f 
${Array.from({length:o},(_,b)=>String(s[b+1]).padStart(10,"0")+` 00000 n 
`).join("")}trailer
<</Size ${o+1}/Root ${u} 0 R/Info ${d} 0 R>>
startxref
${M}
%%EOF
`),new Blob(i,{type:"application/pdf"})}var mo=Math.PI,Xd=[25,50,75,100,200,400,500,1e3],Kn=n=>String(Math.round(n*1e3)),gr=n=>n.toLocaleString("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2}),Fy=n=>(Math.abs(n)<5e-4?"±":n>0?"+":"−")+Math.abs(n).toFixed(3).replace(".",","),Oy={a3:{t:"A3",W:420,H:297,col:104,f:3.4},a4:{t:"A4",W:297,H:210,col:80,f:2.7}},iu=n=>n.filter((t,e)=>{let i=n[(e-1+n.length)%n.length],s=n[(e+1)%n.length],r=Ot(i,s);return r<1e-6||Math.abs((s[0]-i[0])*(t[1]-i[1])-(s[1]-i[1])*(t[0]-i[0]))/r>.002});function By(n){let t=new Map,e={Д:0,ОК:0,В:0,П:0};for(let[r,o]of n.floors.entries())for(let a of o.ops){let l=[a.k,Kn(a.W),Kn(a.H),Kn(a.y),a.k=="hole"?"":a.c||""].join("_"),h=t.get(l);if(!h){let c=a.k=="gate"?"В":a.k=="hole"?"П":ii(a)?"Д":"ОК";t.set(l,h={m:c+"-"+ ++e[c],o:a,t:c,n:n.floors.map(()=>0)})}h.n[r]++,(h.ids??=new Set).add(a.id)}let i=new Map;for(let r of t.values())for(let o of r.ids)i.set(o,r.m);let s=["Д","В","П","ОК"];return{list:[...t.values()].sort((r,o)=>s.indexOf(r.t)-s.indexOf(o.t)||parseInt(r.m.split("-")[1])-parseInt(o.m.split("-")[1])),of:r=>i.get(r)}}function go(n,t,e,i,s=2.6){let r=t[0],o=t[t.length-1],a=Ot(r,o);if(a<1)return;let l=[(o[0]-r[0])/a,(o[1]-r[1])/a];n.line(r[0]-l[0]*1.6,r[1]-l[1]*1.6,o[0]+l[0]*1.6,o[1]+l[1]*1.6,.13);let h=Math.atan2(l[1],l[0]);(h>mo/2-.01||h<-mo/2-.01)&&(h+=h>0?-mo:mo);let c=[Math.sin(h),-Math.cos(h)],u=i?c[0]*i[0]+c[1]*i[1]>=0?1:-1:1,f=0;for(let d of t)n.line(d[0]-l[0]*1-l[1]*-1,d[1]-l[1]*1-l[0]*1,d[0]+l[0]*1+l[1]*-1,d[1]+l[1]*1+l[0]*1,.3);for(let d=0;d+1<t.length;d++){let p=Kn(e[d]),x=n.width(p,s),g=Ot(t[d],t[d+1]),m=Dn(t[d],t[d+1]),M=x<g-1.2,_=u>0?.8:s*.72+.8;M?f=0:(f^=1,_+=f?s*.95:s*1.9),n.text(m[0]+c[0]*u*_,m[1]+c[1]*u*_,p,s,{al:.5,rot:h,bg:!M})}}var Zd=n=>[...n].sort((t,e)=>t-e).filter((t,e,i)=>!e||t-i[e-1]>.004);function Jd(n){let t=te(n),e=[];if(!t.outer.length)return e;let i=t.outer.flat(),s=i.map(a=>a[0]),r=i.map(a=>a[1]),o={x0:Math.min(...s),x1:Math.max(...s),z0:Math.min(...r),z1:Math.max(...r)};for(let[a,l,h]of[["t",[0,-1],0],["b",[0,1],0],["l",[-1,0],1],["r",[1,0],1]]){let c=new Set;for(let d of t.edges)for(let[p,x,g,m]of[[d.L,d.f.n,d.P[0],d.P[1]],[d.R,d.g.n,d.P[2],d.P[3]]])if(!(p>=0||x[0]*l[0]+x[1]*l[1]<.98)){c.add(g[h]),c.add(m[h]);for(let M of n.ops){if(M.w!=d.w.id||M.s<d.s0||M.s>d.s1)continue;let _=wn(n,M);c.add(_.p[h]-M.W/2*Math.abs(_.d[h])),c.add(_.p[h]+M.W/2*Math.abs(_.d[h]))}}let u=h?o.z0:o.x0,f=h?o.z1:o.x1;e.push({k:a,ax:h,N:l,all:[u,f],c:zy(Zd([...c,u,f]),n,t,l,h)})}return Object.assign(e,{B:o})}function zy(n,t,e,i,s){let r=o=>{for(let a of e.outer)for(let l of iu(a))if(Math.abs(l[s]-o)<.004)return!0;for(let a of t.ops){let l=wn(t,a);if(!(Math.abs(l.d[s])<.9)&&Math.abs(Math.abs(l.p[s]-o)-a.W/2*Math.abs(l.d[s]))<.004)return!0}return!1};return n.filter((o,a)=>!a||a==n.length-1||r(o))}function _o(n,t,e){let{fmt:i,F:s,P:r}=n,o=new hl(i.W,i.H,s),a=i.W,l=i.H,h=i.col,c=a-5-h,u=l-5-30,f=i.f;o.rect(20,5,a-25,l-10,{w:.5}),o.rect(c,u,h,30,{w:.5,fill:"#fff"}),o.line(c,u+11,c+h,u+11,.25),o.line(c,u+22,c+h,u+22,.25);let d=h/4;for(let g of[1,2,3])o.line(c+d*g,u+22,c+d*g,u+30,.25);let p=o.wrap(r.name,h-4,f,1).slice(0,2);p.forEach((g,m)=>o.text(c+2,u+(p.length>1?4.3:6.8)+m*f*1.25,g,f,{b:1}));let x=o.wrap(t,h-4,f).slice(0,2);return x.forEach((g,m)=>o.text(c+2,u+11+(x.length>1?4.3:6.8)+m*f*1.25,g,f)),[["Масштаб",e?"1:"+e:"–"],["Лист",""],["Формат",i.t],["Дата",new Date().toLocaleDateString("ru-RU")]].forEach(([g,m],M)=>{o.text(c+d*M+1.2,u+24.6,g,1.9,{c:"#555"}),o.text(c+d*M+1.2,u+28.6,m,f*.82)}),o.no=[c+d+1.2,u+28.6,f*.82],o.title=t,o.scale=e,o.text(22,l-6.6,"Эскиз. Размеры в миллиметрах. Перед строительством проверить на месте и согласовать с проектировщиком.",2.1,{c:"#555"}),o}function xo(n,t,e,i,s,r,o,a=2.7,l){l&&(n.text(t,e+a,l,a*1.12,{b:1}),e+=a*1.9);let h=s.reduce((d,p)=>d+p[1],0),c=s.map(d=>d[1]/h*i),u=(d,p)=>{let x=d.map((_,b)=>n.wrap(_,c[b]-2,a,p)),g=Math.max(...x.map(_=>_.length)),m=g*a*1.2+a*.75;if(e+m>o)return!1;let M=t;return x.forEach((_,b)=>{n.rect(M,e,c[b],m,{w:.18,...p?{fill:"#efebe4"}:{}});let T=s[b][2]||0;_.forEach((S,C)=>n.text(M+1+T*(c[b]-2),e+a*1.15+C*a*1.2,S,a,{al:T,b:p})),M+=c[b]}),e+=m,!0};u(s.map(d=>d[0]),1);let f=0;for(;f<r.length&&u(r[f],0);f++);return{n:f,y:e}}function qd(n,t,e,i){let s=[];for(;i.length;){let r=_o(n,t),o=n.fmt.W-25-10,a=xo(r,25,12,o,e,i,n.fmt.H-42,n.fmt.f*.9);if(!a.n)break;s.push(r),i=i.slice(a.n)}return s}function $d(n,t,e){let{P:i,fmt:s,F:r,sc:o,M:a}=n,l=i.floors[t],h=te(l),c=Jd(l),u=c.B,f=1e3/o,d=_o(n,(e?"Расстановка мебели, ":"План, ")+l.name,o),p=s.W-25-s.col-4,x=s.H-14,g=20+p/2,m=5+x/2,M=y=>[g+(y[0]-(u.x0+u.x1)/2)*f,m+(y[1]-(u.z0+u.z1)/2)*f],_=y=>y.map(M),b=s.f;for(let y of l.blocks)d.poly(_(wr(y)),{w:.18,fill:"#eee"});for(let y of Wn(i,t)){let v=_(y);d.poly(v,{w:.18,dash:[2,1]}),d.line(...v[0],...v[2],.1),d.line(...v[1],...v[3],.1)}for(let y of l.stairs){d.poly(_(ws(y)),{w:.25});for(let O of Yi(y,l.h+ni))d.line(...M(Ge(y,O.x-O.w/2,O.z-O.d/2)),...M(Ge(y,O.x+O.w/2,O.z-O.d/2)),.13);let v=y.k=="u"?-y.w/2:0,w=M(Ge(y,v,.12)),P=M(Ge(y,v,y.l*.62)),U=Ot(w,P),L=[(P[0]-w[0])/U,(P[1]-w[1])/U];d.line(...w,...P,.18),d.poly([[P[0]-L[0]*2-L[1]*.7,P[1]-L[1]*2+L[0]*.7],P,[P[0]-L[0]*2+L[1]*.7,P[1]-L[1]*2-L[0]*.7]],{fill:"#000"})}let T=[];if(e){let y=new Map;for(let v of l.items){if(!Jn(v.s))continue;let w=_(el(v)),P=yn(v.s,v.v).up,U=y.get(v.s);U||y.set(v.s,U={i:y.size+1,t:fr(v.s),n:0}),U.n++,d.poly(w,{w:.18,dash:P?[1.2,.8]:void 0,fill:P?void 0:"#fff"});let L=Dn(w[0],w[2]);d.text(L[0],L[1]+.8,U.i,2.3,{al:.5,b:1})}T=[...y.values()]}for(let y of h.edges)d.poly(_([y.P[0],y.P[1],h.nodes[y.b].p,y.P[2],y.P[3],h.nodes[y.a].p]),{fill:"#c4bdb2",w:.12,c:"#c4bdb2"});for(let y of h.edges)d.line(...M(y.P[0]),...M(y.P[1]),.4),d.line(...M(y.P[2]),...M(y.P[3]),.4),y.f.end&&d.line(...M(y.P[0]),...M(y.P[3]),.4),y.g.end&&d.line(...M(y.P[1]),...M(y.P[2]),.4);for(let y of l.ops){let v=wn(l,y),w=v.w.t/2,P=(O,F)=>M([v.p[0]+v.d[0]*O+v.n[0]*F,v.p[1]+v.d[1]*O+v.n[1]*F]),U=y.W/2;d.poly([P(-U,-w),P(U,-w),P(U,w),P(-U,w)],{fill:"#fff"});for(let O of[-U,U])d.line(...P(O,-w),...P(O,w),.4);let L=y.fz?1:-1;if(Pe[y.k].g=="win")for(let O of[-w,0,w])d.line(...P(-U,O),...P(U,O),.18);else{let O=(F,V,B)=>{let j=[];for(let ot=0;ot<=10;ot++){let ht=mo/2*ot/10;j.push(P(F+B*Math.cos(ht)*V,L*Math.sin(ht)*V))}d.poly(j,{w:.1,close:!1}),d.line(...P(F,0),...P(F,L*V),.3)};y.k=="door2"?(O(-U,U,1),O(U,U,-1)):y.k=="slide"?(d.line(...P(-U,-.03),...P(U*.05,-.03),.3),d.line(...P(-U*.05,.03),...P(U,.03),.3)):y.k=="gate"?d.line(...P(-U,0),...P(U,0),.3,"#000",[2,1]):y.k!="hole"&&O(y.fx?U:-U,y.W,y.fx?-1:1)}if(!e){let O=-L*(w+2.7/f),F=P(0,O),V=a.of(y.id),B=d.width(V,2.3,1);d.rect(F[0]-B/2-.7,F[1]-1.6,B+1.4,3.2,{w:.13,fill:"#fff"}),d.text(F[0],F[1]+.82,V,2.3,{al:.5,b:1})}}if(h.rooms.forEach((y,v)=>{let w=M(y.c),P=(t+1)*100+v+1,U=ri(l,y,v),L=Math.sqrt(y.S)*f;if(!(e&&l.items.length)&&(d.circle(w[0],w[1]-4.2,2.9,{w:.18,fill:"#fff"}),d.text(w[0],w[1]-3.4,P,2.3,{al:.5,b:1}),L>14&&d.width(U,2.7)<L*1.15&&d.text(w[0],w[1]+1.6,U,2.7,{al:.5,bg:1}),L>10)){let O=gr(y.S);d.text(w[0],w[1]+5.2,O,2.7,{al:.5,bg:1});let F=d.width(O,2.7)/2;d.line(w[0]-F,w[1]+5.8,w[0]+F,w[1]+5.8,.18)}}),!e){for(let y of h.rooms){let v=iu(y.P),w=Math.sign(Ce(v)),P=[],U=v.map((L,O)=>{let F=v[(O+1)%v.length],V=Ot(L,F),B=[(F[0]-L[0])/V,(F[1]-L[1])/V],j=[0,V],ot=!1;for(let ht of y.h)for(let yt of l.ops){if(yt.w!=ht.e.w.id||yt.s<ht.e.s0||yt.s>ht.e.s1)continue;let Bt=wn(l,yt),Y=(Bt.p[0]-L[0])*B[0]+(Bt.p[1]-L[1])*B[1],rt=Math.abs((Bt.p[0]-L[0])*-B[1]+(Bt.p[1]-L[1])*B[0]);Math.abs(Bt.d[0]*B[1]-Bt.d[1]*B[0])>.01||Math.abs(rt-Bt.w.t/2)>.01||Y<0||Y>V||ht.e.L>=0&&ht.e.R>=0&&(ot=!0,j.push(Y-yt.W/2,Y+yt.W/2))}return{a:L,l:V,d:B,c:Zd(j),door:ot}}).sort((L,O)=>O.door-L.door||O.l-L.l);for(let L of U){if(L.l*f<9||!L.door&&P.some(V=>Math.abs(V.d[0]*L.d[1]-V.d[1]*L.d[0])<.02&&Math.abs(V.l-L.l)<.004))continue;P.push(L);let O=[-L.d[1]*w,L.d[0]*w],F=(L.door?7:5)/f;go(d,L.c.map(V=>M([L.a[0]+L.d[0]*V+O[0]*F,L.a[1]+L.d[1]*V+O[1]*F])),L.c.slice(1).map((V,B)=>V-L.c[B]),[O[0],O[1]],2.3)}}for(let y of c){let v=(P,U)=>{let L=y.ax?M([y.N[0]<0?u.x0:u.x1,P]):M([P,y.N[1]<0?u.z0:u.z1]);return[L[0]+y.N[0]*U,L[1]+y.N[1]*U]},w=y.c.length>2;for(let P of y.c)d.line(...v(P,1.5),...v(P,w&&(P==y.all[0]||P==y.all[1])?19.5:10.5),.1);w&&go(d,y.c.map(P=>v(P,9.5)),y.c.slice(1).map((P,U)=>P-y.c[U])),go(d,y.all.map(P=>v(P,w?18.5:9.5)),[y.all[1]-y.all[0]])}for(let y of h.outer){let v=iu(y),w=Math.sign(Ce(v));v.forEach((P,U)=>{let L=v[(U+1)%v.length],O=Ot(P,L),F=[(L[0]-P[0])/O,(L[1]-P[1])/O];if(Math.min(Math.abs(F[0]),Math.abs(F[1]))<.2||O*f<8)return;let V=[F[1]*-w*-1,-F[0]*-w*-1],B=6/f,j=pe(y,(P[0]+L[0])/2+V[0]*.02,(P[1]+L[1])/2+V[1]*.02)?-1:1;go(d,[P,L].map(ot=>M([ot[0]+V[0]*B*j,ot[1]+V[1]*B*j])),[O],[V[0]*j,V[1]*j])})}for(let y of n.cuts||[]){let[v,w]=y.ax=="z"?[1,y.v]:[0,y.v],P=M(v?[u.x0,w]:[w,u.z0]),U=M(v?[u.x1,w]:[w,u.z1]),L=23.5;for(let[O,F]of[[P,-1],[U,1]]){let V=v?[O[0]+F*L,O[1]]:[O[0],O[1]+F*L],B=v?[0,-1]:[-1,0];d.line(V[0]-(v?F*4:0),V[1]-(v?0:F*4),V[0],V[1],.6),d.line(...V,V[0]+B[0]*5,V[1]+B[1]*5,.18),d.poly([[V[0]+B[0]*5,V[1]+B[1]*5],[V[0]+B[0]*3-B[1]*.7,V[1]+B[1]*3-B[0]*.7],[V[0]+B[0]*3+B[1]*.7,V[1]+B[1]*3+B[0]*.7]],{fill:"#000"}),d.text(V[0]+(v?1.4:-3.2),V[1]+(v?-1.4:F>0?-1.2:3.2),y.no,3.2,{b:1})}}}let S=s.W-5-s.col,C=s.H-38,A=[d];if(e){let y=[["№",1],["Вещь",6],["Шт",1,1]],v=T.map(P=>[P.i,P.t,P.n]),w=xo(d,S,8,s.col-3,y,v,C,b*.8,"Мебель и вещи");w.n<v.length&&A.push(...qd(n,"Мебель и вещи, "+l.name+", продолжение",y,v.slice(w.n)))}else{let y=[["№",1.3],["Помещение",5],["Площадь, м²",2.4,1]],v=h.rooms.map((U,L)=>[(t+1)*100+L+1,ri(l,U,L),gr(U.S)]),w=["","Итого",gr(h.rooms.reduce((U,L)=>U+L.S,0))],P=xo(d,S,8,s.col-3,y,[...v,w],C,b*.8,"Помещения");if(P.n<v.length+1)A.push(...qd(n,"Помещения, "+l.name+", продолжение",y,[...v,w].slice(P.n)));else{let U=P.y+4,L=["Высота этажа "+Kn(l.h)+" мм","Стены: "+[...new Set(l.walls.map(F=>Kn(F.t)))].sort((F,V)=>V-F).join(", ")+" мм","Д дверь, В ворота, П проём, ОК окно","Размеры комнат указаны между стенами, без отделки"],O=U;for(let F of L)O+b<C&&(O+=d.para(S,O+b*.8,F,s.col-4,b*.76))}}return A}function Vy(n,t){let e=[[-.15,"земля"],[0,"пол 1 этажа"]];n.floors.forEach((s,r)=>{r&&e.push([si(n,r),"пол, "+s.name])});let i=si(n,n.floors.length-1)+n.floors.at(-1).h;return e.push([i,"верх стен"]),t.max.y-i>.1&&n.roof!="none"&&e.push([Hy(n,t),"верх крыши"]),e}var Hy=(n,t)=>t.max.y;function Gy(n,t,e,i){let{P:s,fmt:r}=n,o=_o(n,t,i),a=1e3/i,l=(r.H-10-32)/e.length;return e.forEach((h,c)=>{let u=h.w*a,f=h.h*a,d=20+(r.W-25-34)/2,p=5+l*c+9+(l-12-f)/2,x=d-u/2;o.text(d,5+l*c+6,h.t,r.f*1.1,{al:.5,b:1}),o.img(h.cv,x,p,u,f);let g=M=>p+(h.y1-M)*a;o.line(x-6,g(-.15),x+u+6,g(-.15),.5);let m=1e9;for(let[M,_]of Vy(s,n.bb)){let b=g(M);o.line(x+u+1,b,x+u+20,b,.13);let T=b-.8;M<0?T=b+2.7:(m-T<2.7&&(T=m-2.7),m=T);{let S=M<0?-1:1;o.poly([[x+u+6,b],[x+u+4.8,b-1.6*S],[x+u+7.2,b-1.6*S]],{w:.13})}o.text(x+u+8.5,T,Fy(M),2.5),o.text(x+u+21,M<0?b+1.9:Math.min(b+.7,T+.8),_,2)}h.dim&&go(o,[[x+h.dim[0]*a,g(-.15)+5],[x+h.dim[1]*a,g(-.15)+5]],[h.dim[1]-h.dim[0]],[0,1])}),o}function Yd(n,t,e,i){let s=t=="x"?0:1,r=u=>n.floors.some(f=>te(f).edges.some(d=>Math.abs(d.d[s])<.02&&Math.abs(d.f.left[s]+(d.f.right[s]-d.f.left[s])/2-u)<d.t/2+.05)),o=n.floors.flatMap(u=>u.stairs.map(f=>Ge(f,f.k=="u"?-f.w/2:0,f.l/2)[s])),a=(e+i)/2,l=u=>n.floors.reduce((f,d)=>f+d.ops.filter(p=>{let x=wn(d,p);return Math.abs(x.p[s]-u)<p.W/2*Math.abs(x.d[s])-.05}).length,0),h=null,c=-1e9;for(let u=.12;u<=.88;u+=.01){let f=e+(i-e)*u;if(r(f))continue;let d=l(f)*1.2-Math.abs(u-.5)*3+(o.some(p=>Math.abs(p-f)<.3)?3:0);d>c&&(c=d,h=f)}return h??a}function Wy(n,t,e,i,s,r){let o=Pe[i.k],a=Math.min(s/i.W,r/i.H),l=i.W*a,h=i.H*a,c=t+(s-l)/2,u=e+(r-h)/2;if(n.rect(c,u,l,h,{w:.3,fill:o.g=="win"||/glass|slide/.test(i.k)?"#eef4f7":"#fff"}),o.g=="win")for(let f=1;f<o.n;f++)n.line(c+l*f/o.n,u,c+l*f/o.n,u+h,.2);else if(/door2|slide/.test(i.k))n.line(c+l/2,u,c+l/2,u+h,.2);else if(i.k=="gate")for(let f=1;f<6;f++)n.line(c,u+h*f/6,c+l,u+h*f/6,.13);else i.k=="glass"&&n.rect(c+l*.14,u+h*.06,l*.72,h*.86,{w:.13});o.g=="door"&&!/hole|gate/.test(i.k)&&n.circle(c+l*(i.k=="door2"||i.k=="slide"?.46:i.fx?.12:.88),u+h*.53,.45,{fill:"#000"})}function Xy(n){let{P:t,fmt:e,M:i}=n,s=[],r=e.f*.85,o=e.t=="A3"?17:14,a=e.W-25-10,l=[["Марка",1.1],["Вид",2],["Название",3.4],["Ширина",1.3],["Высота",1.3],["От пола",1.3],["Цвет",1.8],...t.floors.map(p=>[p.name,1.2]),["Всего",1.1]],h=l.reduce((p,x)=>p+x[1],0),c=l.map(p=>p[1]/h*a),u=null,f=0,d=()=>{u=_o(n,"Ведомость окон и дверей"+(s.length?", продолжение":"")),s.push(u),f=12;let p=25;l.forEach((x,g)=>{u.rect(p,f,c[g],8,{w:.18,fill:"#efebe4"}),u.text(p+c[g]/2,f+5.2,u.wrap(x[0],c[g]-1,r*.9,1)[0],r*.9,{al:.5,b:1}),p+=c[g]}),f+=8};d();for(let p of i.list){f+o>e.H-40&&d();let x=25;[p.m,null,Pe[p.o.k].t,Kn(p.o.W),Kn(p.o.H),Kn(p.o.y),p.o.k=="hole"?"–":(zi[p.o.c||(ii(p.o)?"oak":"white")]||zi.white)[0],...p.n.map(m=>m||"–"),p.n.reduce((m,M)=>m+M,0)].forEach((m,M)=>{if(u.rect(x,f,c[M],o,{w:.18}),m==null)Wy(u,x+1.5,f+1.5,p.o,c[M]-3,o-3);else{let _=u.wrap(m,c[M]-2,r,!M);_.forEach((b,T)=>u.text(x+c[M]/2,f+o/2+r*.35+(T-(_.length-1)/2)*r*1.2,b,r,{al:.5,b:!M}))}x+=c[M]}),f+=o}return s}var nu=()=>new Promise(n=>setTimeout(n));async function jd(n,t,{format:e="a3",scale:i=0}={}){let s=Oy[e],r=By(n),o=[],a=n.floors.map((v,w)=>w).filter(v=>te(n.floors[v]).outer.length);if(!a.length)throw new Error("Сначала нарисуй стены: печатать пока нечего");let l=s.W-25-s.col-4,h=s.H-14,c=Math.max(...a.map(v=>{let w=Jd(n.floors[v]).B;return Math.max((w.x1-w.x0)*1e3/(l-54),(w.z1-w.z0)*1e3/(h-54))})),u=Xd.find(v=>v>=c-1e-6)||Math.ceil(c/500)*500,f=i&&i>=c-1e-6?i:u,d={P:n,F:t,fmt:s,sc:f,M:r,small:!!i&&f!=i},p=null,x=null;try{p=new pr(document.createElement("canvas")),p.build(n,n.floors.length-1,!0);let v=p.bb,w=a.flatMap(j=>te(n.floors[j]).outer.flat()),P=w.map(j=>j[0]),U=w.map(j=>j[1]),L={x0:Math.min(...P),x1:Math.max(...P),z0:Math.min(...U),z1:Math.max(...U)};d.bb=v,d.B=L,d.cuts=[{ax:"z",no:"1",v:Yd(n,"z",L.z0,L.z1)},{ax:"x",no:"2",v:Yd(n,"x",L.x0,L.x1)}],x={cover:p.still({w:1500,h:1e3})};let O=v.max.y+.3,F=-.6,V=O-F,B=(j,ot,ht)=>{let yt=j=="f"||j=="b",Bt=yt?v.min.x:v.min.z,Y=yt?v.max.x:v.max.z,rt=Y-Bt+.6,bt=p.still({side:j,cut:ht,x0:Bt-.3,x1:Y+.3,y0:F,y1:O}),lt=yt?L.x0:L.z0,Dt=yt?L.x1:L.z1,Gt=j=="b"||j=="r";return{t:ot,cv:bt,w:rt,h:V,y1:O,dim:Gt?[Y+.3-Dt,Y+.3-lt]:[lt-Bt+.3,Dt-Bt+.3]}};x.fac=[];for(let[j,ot]of[["f","Фасад спереди"],["b","Фасад сзади"],["l","Фасад слева"],["r","Фасад справа"]])x.fac.push(B(j,ot)),await nu();x.cut=[];for(let[j,ot]of[[d.cuts[0],"f"],[d.cuts[1],"r"]])x.cut.push(B(ot,`Разрез ${j.no}–${j.no}`,j)),await nu()}catch(v){console.warn("Фасады не нарисовались: "+v.message),d.noView=!0,d.cuts=null}finally{p?.free()}for(let v of a)o.push(...$d(d,v,!1)),n.floors[v].items.some(w=>Jn(w.s))&&o.push(...$d(d,v,!0)),await nu();if(x?.cut){let v=(w,P)=>{let U=(s.H-42)/P-15,L=s.W-25-46;return Xd.find(O=>w.every(F=>F.w*1e3/O<=L&&F.h*1e3/O<=U))||1e3};for(let[w,P]of[["Фасады спереди и сзади",x.fac.slice(0,2)],["Фасады слева и справа",x.fac.slice(2)],["Разрезы",x.cut]])o.push(Gy(d,w,P,v(P,2)))}r.list.length&&o.push(...Xy(d));let g=_o(d,"Общие данные"),m=s.f,M=s.W-5-s.col,_=26,b=M-_-6,T=18;if(g.text(_,T,ln[n.kind].t,m*1.1,{c:"#555"}),T+=m*2.2,T+=g.para(_,T,n.name,b,m*2,{b:1}),x){let v=Math.min(b/1.5,s.H-T-72);g.img(x.cover,_,T,v*1.5,v),T+=v+6}else T+=4;let S=n.floors.map(v=>te(v).rooms.reduce((w,P)=>w+P.S,0)),C=[...n.floors.map((v,w)=>[`${v.name}: площадь комнат`,gr(S[w])+" м²"]),["Площадь комнат всего",gr(S.reduce((v,w)=>v+w,0))+" м²"],["Площадь застройки по стенам",gr(te(n.floors[a[0]]).outer.reduce((v,w)=>v+Math.abs(Ce(w)),0))+" м²"],["Высота этажей",n.floors.map(v=>Kn(v.h)).join(", ")+" мм"],["Окон и дверей",r.list.filter(v=>v.t!="П").reduce((v,w)=>v+w.n.reduce((P,U)=>P+U,0),0)+" шт."]];xo(g,_,T,b,[["Показатель",3],["Значение",2]],C,s.H-12,m*.85),o.unshift(g);let A=o.map((v,w)=>[w+1,v.title,v.scale?"1:"+v.scale:"–"]),y=xo(g,M,8,s.col-3,[["№",1],["Лист",6],["Масштаб",2,1]],A,s.H-38,m*.8,"Листы");return y.n<A.length&&g.text(M,y.y+3,"и ещё "+(A.length-y.n),2.4),o.forEach((v,w)=>v.text(v.no[0],v.no[1],`${w+1} из ${o.length}`,v.no[2])),Object.assign(o,{sc:f,small:d.small,noView:!!d.noView})}var We=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";");var X=n=>document.getElementById(n),qy=window.DOM_HOUSE||"../index.html",su=n=>Math.round(n).toLocaleString("ru-RU"),we=n=>+(n*100).toFixed(1),Wi=()=>innerWidth<=760||innerHeight<=520,$y=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n.split("|").map(t=>`<path d="${t}"/>`).join("")}</svg>`,Yy={select:"M5 3l14 8-6 1.5L10 19z",wall:"M3 7h18v10H3z|M9 7v5M15 12v5M3 12h18",room:"M4 4h16v16H4z|M4 9h5M15 4v5",door:"M6 21V3h10v18|M4 21h16|M13 12v1",win:"M4 4h16v16H4z|M12 4v16M4 12h16",stair:"M3 20h5v-4h4v-4h4V8h5",goods:"M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4|M2 12h4v4h12v-4h4v7H2z",finish:"M4 4h13v6H4z|M17 7h3v5h-9v3|M9 15h4v6H9z",block:"M12 3l8 4v10l-8 4-8-4V7z|M4 7l8 4 8-4M12 11v10",under:"M4 3h11l5 5v13H4z|M15 3v5h5|M8 13h8M8 17h5",meas:"M3 16L16 3l5 5L8 21z|M8 11l2 2M11 8l2 2M14 5l2 2",more:"M5 12h.01M12 12h.01M19 12h.01"},Zy=[["select","Выбрать"],["wall","Стена"],["room","Комната"],["door","Двери"],["win","Окна"],["goods","Мебель"],["finish","Отделка"],["stair","Лестница"],["block","Блок"],["under","Чертёж"],["meas","Размер"]],D={P:null,fi:0,tool:"select",sel:null,mode:"2d",dims:!0,opt:{t:.12,door:"door",win:"win2",c:{},st:"i",s:0,v:0,r:0,sr:0,tab:Yh[0],q:""},hist:[],redo:[],pics:new Map,get F(){return this.P.floors[this.fi]},toast(n,t=3200){let e=X("toast");e.textContent=n,e.hidden=!1,clearTimeout(this.tt),this.tt=setTimeout(()=>e.hidden=!0,t)},begin(){this.was=JSON.stringify(this.P)},end(){let n=JSON.stringify(this.P);return this.was==null||n==this.was?(this.was=null,!1):(this.hist.push(this.was),this.hist.length>150&&this.hist.shift(),this.redo=[],this.was=null,this.changed(),!0)},revert(){this.was!=null&&(this.P=JSON.parse(this.was),this.was=null,Rt.draw())},edit(n){if(this.begin(),n()===!1){this.revert();return}this.end(),this.panel()},live(){},step(n){let t=n<0?this.hist:this.redo,e=n<0?this.redo:this.hist,i=t.pop();i&&(e.push(JSON.stringify(this.P)),Rt.reset(),this.P=JSON.parse(i),this.fi=Math.min(this.fi,this.P.floors.length-1),this.sel&&!this.alive()&&(this.sel=null),this.changed(),this.panel())},alive(){let n=this.sel,t=this.F;return n?n.k=="room"?te(t).rooms.some(e=>pe(e.P,...n.p)):{wall:t.walls,op:t.ops,item:t.items,stair:t.stairs,block:t.blocks}[n.k]?.some(e=>e.id==n.id):!1},changed(){Rt.draw(),this.stale=!0,this.mode!="2d"&&this.build(),this.head(),clearTimeout(this.st),this.st=setTimeout(()=>this.save(),500)},async save(){if(clearTimeout(this.st),!!this.P)try{await Er(this.P,Rt.thumb()),X("saved").textContent="Сохранено"}catch(n){X("saved").textContent="Не сохранено",this.toast("Не удалось сохранить: "+n.message+". Скачай проект файлом",9e3)}},pic(n){let t=this.pics.get(n);return t!==void 0?t:(this.pics.set(n,null),Ro(n).then(e=>e&&createImageBitmap(e)).then(e=>{e&&(this.pics.set(n,e),Rt.draw())}).catch(()=>this.toast("Чертёж не открылся")),null)},select(n){this.shut=!1,n?.k=="wall"||n?.k=="op"||n?.k=="item"||n?.k=="stair"||n?.k=="block"||n?.k=="room"?this.sel=n:this.sel=null,Rt.draw(),kt?.select(this.sel?.k=="item"?this.sel.id:null),this.panel()},setTool(n){n!="select"&&n!="finish"&&this.mode!="2d"&&this.setMode("2d"),Rt.reset(),Rt.used=!1,this.tool=n=="finish"?"select":n,this.view_=n,n!="select"&&(this.sel=n=="finish"&&this.sel?.k=="room"?this.sel:null),Rt.cv.style.cursor=/select|under/.test(this.tool)?"default":"crosshair",this.shut=!1,this.rail(),this.panel(),Rt.draw()},rail(){for(let n of X("rail").children)n.setAttribute("aria-pressed",n.dataset.t==(this.tool=="put"?"goods":this.tool=="calib"?"under":this.view_||this.tool))},head(){X("pn").textContent=this.P.name,X("undo").disabled=!this.hist.length,X("redo").disabled=!this.redo.length,X("fl").innerHTML=this.P.floors.map((n,t)=>`<option value="${t}"${t==this.fi?" selected":""}>${We(n.name)}</option>`).join("")+'<option value="+">+ Добавить этаж</option>';for(let n of X("modes").children)n.setAttribute("aria-pressed",n.dataset.m==this.mode);X("saved").textContent="Сохраняю…"},build(){kt&&(kt.build(this.P,this.fi,this.all||this.mode=="walk"),kt.cut(X("cut").value||null,X("cutV").value/100),kt.select(this.sel?.k=="item"?this.sel.id:null),this.stale=!1)},setMode(n){if(n=="walk"&&!this.P.floors.some(e=>te(e).rooms.length)){this.toast("Сначала нарисуй хотя бы одну комнату");return}if(n!="2d"&&!kt)try{kt=new pr(X("gl")),Ky()}catch(e){this.toast("Браузер не даёт видеокарту, 3D не откроется: "+e.message,8e3);return}X("toast").hidden=!0,Rt.reset();let t=this.mode;if(this.mode=n,document.body.dataset.mode=n,X("plan").hidden=n!="2d",X("gl").hidden=n=="2d",X("bar3").hidden=n!="3d",X("joy").hidden=n!="walk"||!matchMedia("(pointer:coarse)").matches,X("wlk").hidden=n!="walk",n=="2d")kt?.stop(),Rt.size();else if(this.tool="select",this.view_="select",this.rail(),kt.mode=n,kt.persp(),kt.cut(null),X("cut").value="",X("cutV").hidden=!0,X("sideV").value="",kt.start(),this.build(),n=="walk"){let e=this.fi,i=te(this.F).rooms;i.length||(e=this.P.floors.findIndex(r=>te(r).rooms.length),i=te(this.P.floors[e]).rooms);let s=this.sel?.k=="room"&&i.find(r=>pe(r.P,...this.sel.p))||[...i].sort((r,o)=>o.S-r.S)[0];kt.setMode("walk",{x:s.c[0],z:s.c[1],y:si(this.P,e),yaw:0}),kt.ey=null,this.toast(matchMedia("(pointer:coarse)").matches?"Слева ходить, справа смотреть":"Ходить: W A S D или стрелки. Смотреть: тяни мышью",4500)}else kt.setMode("3d"),(t!="3d"||!this.seen3)&&kt.frameAll(),this.seen3=!0;this.head(),this.panel(),this.savedNow()},savedNow(){X("saved").textContent="Сохранено"},panel(){Jy()}},kt=null,Rt=new nl(X("plan"),D);window.__studio={A:D,plan:Rt,get view(){return kt},get sheets(){return _r?.L},store:Ml,netOf:te,rows:fo,total:cl};var Ae=(n,t,e,i="")=>`<label class="n"><span>${t}</span><input type="text" inputmode="decimal" id="${n}" value="${String(e).replace(".",",")}" ${i}></label>`,Si=n=>{let t=parseFloat(String(n.value).replace(/\s/g,"").replace(",","."));return Number.isFinite(t)?t:null},xr=(n,t,e)=>`<div class="sw">${Object.entries(n).map(([i,s])=>`<button data-${e}="${i}" aria-pressed="${i==t}" title="${s.t||s[0]}"><i style="background:${s.sw||s[1]}"></i><span>${s.t||s[0]}</span></button>`).join("")}</div>`,bn=(...n)=>`<div class="acts">${n.map(([t,e,i=""])=>`<button data-a="${t}" class="${i}">${e}</button>`).join("")}</div>`,Qd=n=>{let t=Pe[n],e=34,i=20-e/2;return t.g=="win"?`<svg viewBox="0 0 40 30"><rect x="${i}" y="4" width="${e}" height="22"/>${Array.from({length:t.n-1},(s,r)=>`<path d="M${i+e*(r+1)/t.n} 4v22"/>`).join("")}</svg>`:`<svg viewBox="0 0 40 30">${{hole:'<path d="M11 28V3h18v25"/>',door2:'<path d="M8 28V3h24v25M20 3v25"/>',slide:'<path d="M5 28V3h18v25M17 6h18v22"/>',gate:'<path d="M4 28V3h32v25M4 9h32M4 15h32M4 21h32"/>',glass:'<path d="M12 28V3h16v25M15 6h10v19H15z"/>'}[n]||'<path d="M12 28V3h16v25M24 16v1"/>'}</svg>`};function Jy(){let n=X("pan");if(!D.P){n.hidden=!0;return}let t="",e="",i=D.sel,s=D.F,r=D.view_||D.tool,o=D.opt;if(D.mode=="walk"){n.hidden=!0;return}if(i&&D.alive()&&(D.tool=="select"||D.tool=="put"||D.tool=="door"||D.tool=="win")){if(i.k=="wall"){let l=Gn(s,i.id),h=Ot(l.a,l.b);e="Стена",t=Ae("wL","Длина по оси, см",we(h))+Ae("wT","Толщина, см",we(l.t))+`<p class="hint">Длина внутри комнаты: ${Qy(l)} м. Потяни стену, чтобы сдвинуть, или кружок на конце.</p>`+bn(["split","Разделить пополам"],["del","Удалить","bad"])}if(i.k=="op"){let l=s.ops.find(c=>c.id==i.id),h=ii(l);e=Pe[l.k].t,t=`<div class="kinds">${Object.entries(Pe).filter(([,c])=>c.g==Pe[l.k].g).map(([c,u])=>`<button data-k="${c}" aria-pressed="${c==l.k}">${Qd(c)}<span>${u.t}</span></button>`).join("")}</div><div class="row">`+Ae("oW","Ширина, см",we(l.W))+Ae("oH","Высота, см",we(l.H))+Ae("oY","От пола, см",we(l.y))+"</div>"+Ae("oS","От угла слева, см",we(tp(l)))+(l.k=="hole"?"":"<h4>"+(h?"Цвет двери":"Цвет рамы")+"</h4>"+xr(zi,l.c||(h?"oak":"white"),"fr"))+bn(...h&&l.k!="hole"?[["fx","Петли с другой стороны"],["fz","Открывать в другую сторону"]]:[],["dup","Копия"],["del","Удалить","bad"])}if(i.k=="item"){let l=s.items.find(u=>u.id==i.id),h=wi(l),c=$h.find(u=>u.i==l.s);e=fr(l.s),t='<div class="row">'+Ae("iW","Ширина, см",we(h.x1-h.x0))+Ae("iD","Глубина, см",we(h.z1-h.z0))+Ae("iH","Высота, см",we(h.y1-h.y0))+'</div><div class="row">'+Ae("iR","Поворот, °",Math.round((l.r*180/Math.PI%360+360)%360))+Ae("iY","Над полом, см",we(l.y))+"</div>"+(c?.vars.length?'<h4>Вариант</h4><div class="chips">'+c.vars.map(([u],f)=>`<button data-v="${f}" aria-pressed="${f==l.v}">${u}</button>`).join("")+"</div>":"")+bn(["r90","Повернуть на 90°"],["dup","Копия"],["del","Удалить","bad"])}if(i.k=="stair"){let l=s.stairs.find(c=>c.id==i.id),h=jy(l);e="Лестница",t=`<div class="chips"><button data-st="i" aria-pressed="${l.k=="i"}">Прямая</button><button data-st="u" aria-pressed="${l.k=="u"}">С поворотом</button></div><div class="row">`+Ae("sW","Ширина марша, см",we(l.w))+Ae("sL","Длина, см",we(l.l))+Ae("sR","Поворот, °",Math.round((l.r*180/Math.PI%360+360)%360))+`</div><p class="hint">Ступеней: ${h.n}, высота ступени ${h.h} см, глубина ${h.d} см.${h.d<25?" Глубина маловата: удобно от 25 до 32 см, сделай лестницу длиннее.":""} Проём в полу верхнего этажа делается сам.</p>`+bn(["r90","Повернуть на 90°"],["del","Удалить","bad"])}if(i.k=="block"){let l=s.blocks.find(h=>h.id==i.id);e="Блок",t='<div class="row">'+Ae("bW","Ширина, см",we(l.w))+Ae("bD","Глубина, см",we(l.d))+Ae("bH","Высота, см",we(l.h))+'</div><div class="row">'+Ae("bY","Над полом, см",we(l.y))+Ae("bR","Поворот, °",Math.round((l.r*180/Math.PI%360+360)%360))+`</div><p class="hint">Колонна, подиум, бортик, навес. ${D.mode=="3d"?"Потяни любую грань, чтобы вытянуть.":"В 3D его можно вытягивать за грани."}</p><h4>Материал</h4>`+xr({...Pn,...gn},l.c||"white","bc")+bn(["dup","Копия"],["del","Удалить","bad"])}if(i.k=="room"){let l=te(s),h=l.rooms.findIndex(f=>pe(f.P,...i.p)&&!f.H.some(d=>pe(d,...i.p))),c=l.rooms[h],u=Sn(s,c);e=ri(s,c,h),t=`<label class="n wide"><span>Название</span><input id="rN" maxlength="40" value="${We(u?.t||"")}" placeholder="${We(e)}" list="rl"></label><datalist id="rl">${(D.P.kind=="office"?["Кабинет","Переговорная","Приёмная","Коридор","Кухня","Серверная","Санузел"]:D.P.kind=="ware"?["Склад","Погрузка","Офис","Раздевалка","Санузел"]:["Кухня","Гостиная","Спальня","Детская","Прихожая","Коридор","Ванная","Санузел","Гардероб","Кладовая"]).map(f=>`<option value="${f}">`).join("")}</datalist><p class="hint">Площадь ${vn(c.S)} м²</p><h4>Пол</h4>`+xr(mn,u?.fl||"oak","flr")+"<h4>Стены</h4>"+xr(Pn,u?.wl||"white","wl")+bn(["same","Так же во всех комнатах этажа"])}}else if(r=="wall"||r=="room"){let l=ln[D.P.kind];e=r=="wall"?"Стена":"Комната",t=`<div class="chips"><button data-t="${l.out}" aria-pressed="${o.t==l.out}">Наружная ${we(l.out)} см</button><button data-t="${l.inn}" aria-pressed="${o.t==l.inn}">Внутренняя ${we(l.inn)} см</button></div>`+Ae("tT","Толщина, см",we(o.t))+(r=="wall"&&Rt.draft?Ae("dL","Точная длина, см","",'placeholder="введи и нажми Enter"')+bn(["fin","Закончить"]):`<p class="hint">${r=="wall"?"Нажми, где стена начинается, потом где кончается. Или просто проведи. Замкни стены, и получится комната.":"Потяни по диагонали: четыре стены появятся сразу."}</p>`)}else if(r=="door"||r=="win")e=r=="door"?"Двери и проёмы":"Окна",t=`<div class="kinds">${Object.entries(Pe).filter(([,l])=>l.g==r).map(([l,h])=>`<button data-k="${l}" aria-pressed="${l==o[r]}">${Qd(l)}<span>${h.t}</span></button>`).join("")}</div><h4>${r=="door"?"Цвет двери":"Цвет рамы"}</h4>`+xr(zi,o.c[r]||(r=="door"?"oak":"white"),"fr")+'<p class="hint">Выбери вид и коснись стены. Размеры можно поправить потом.</p>';else if(r=="goods")e="Мебель и вещи",t=`<input id="gQ" type="search" placeholder="Найти: диван, стол, лампа" value="${We(o.q)}" autocomplete="off"><div class="tabs">${Yh.map(l=>`<button data-g="${l}" aria-pressed="${l==o.tab&&!o.q}">${l}</button>`).join("")}</div><div class="goods" id="gL"></div>`;else if(r=="finish")e="Отделка",t='<p class="hint">Коснись комнаты: выберешь ей пол и стены. Ниже отделка здания снаружи.</p><h4>Фасад</h4>'+xr(gn,D.P.fac,"fac")+`<h4>Крыша</h4><div class="chips">${Object.entries(xl).map(([l,h])=>`<button data-roof="${l}" aria-pressed="${l==D.P.roof}">${h}</button>`).join("")}</div>`;else if(r=="stair")e="Лестница",t=`<div class="chips"><button data-st="i" aria-pressed="${o.st=="i"}">Прямая</button><button data-st="u" aria-pressed="${o.st=="u"}">С поворотом</button></div><p class="hint">Коснись плана: лестница поднимется на этаж выше, проём в полу появится сам. Стрелка показывает подъём.</p>`;else if(r=="block")e="Блок",t='<p class="hint">Нарисуй прямоугольник: это основание объёма. Потом задай высоту числом или вытяни грань в 3D. Так делают колонны, подиумы, парапеты и навесы.</p>';else if(r=="under"){let l=s.under;e="Чертёж под планом",t=l?`<label class="n wide"><span>Видимость</span><input type="range" id="uO" min="10" max="100" value="${Math.round(l.o*100)}"></label>`+(D.tool=="calib"?Rt.meas?.b?Ae("uL","Сколько здесь на самом деле, см","",'placeholder="например, 400"')+bn(["cal","Задать масштаб"],["calx","Отмена"]):'<p class="hint">Отметь на чертеже два конца отрезка, длину которого знаешь. Например, стену с подписанным размером.</p>'+bn(["calx","Отмена"]):'<p class="hint">Потяни чертёж, чтобы сдвинуть. Потом выбери «Стена» и обводи поверх.</p>'+bn(["calb","Задать масштаб","main"],["ufile","Другой чертёж"],["udel","Убрать","bad"])):'<p class="hint">Загрузи фото, скан или PDF плана, задай масштаб по известному размеру и обводи стены поверх.</p>'+bn(["ufile","Загрузить чертёж","main"])}else if(r=="meas")e="Размер",t=`<p class="hint">${Rt.meas?.b?"Расстояние: <b>"+vn(Ot(Rt.meas.a,Rt.meas.b))+" м</b>. Нажми ещё раз, чтобы измерить другое.":"Отметь две точки или проведи линию."}</p><label class="chk"><input type="checkbox" id="dm"${D.dims?" checked":""}> Размеры комнат на плане</label>`;else{e="Этаж";let l=te(s),h=l.rooms.reduce((c,u)=>c+u.S,0);t=l.rooms.length||s.walls.length?`<label class="n wide"><span>Название этажа</span><input id="fN" maxlength="40" value="${We(s.name)}"></label>`+Ae("fH","Высота этажа, см",we(s.h))+`<p class="hint">Комнат: ${l.rooms.length}, площадь ${vn(h)} м². Коснись стены, комнаты или вещи, чтобы изменить.</p>`+bn(...D.fi==0||D.P.floors[D.fi-1]?[]:[],...D.P.floors.length>1?[["fdel","Удалить этаж","bad"]]:[]):'<p class="hint"><b>Этаж пустой.</b> Начни со стен или с готовой комнаты.</p>'+bn(["t:wall","Рисовать стены","main"],["t:room","Поставить комнату"],...D.fi?[["below","Взять стены с этажа ниже"]]:[["t:under","Обвести чертёж"]])}n.innerHTML=`<header><b>${We(e)}</b><button data-a="shut" aria-label="Свернуть">×</button></header><div class="pb">${t}</div>`;let a=/^(door|win|put|room|block)$/.test(D.tool);if(n.classList.toggle("low",!i&&/^(wall|room|door|win|stair|block|meas)$/.test(r)),n.classList.toggle("mini",Wi()&&r=="wall"&&!!Rt.draft),n.hidden=D.shut&&!(Wi()&&r=="wall"&&Rt.draft)||D.mode!="2d"&&!i||Wi()&&a&&!!Rt.used,i&&!n.hidden&&D.mode=="2d"){let l=Se();(l||i.p)&&Rt.show(i.k=="op"?wn(s,l).p:i.k=="wall"?[(l.a[0]+l.b[0])/2,(l.a[1]+l.b[1])/2]:i.p||[l.x,l.z])}r=="goods"&&!i&&lu()}var jy=n=>{let t=D.F.h+.3,e=Math.max(2,Math.round(t/.17)),i=Math.ceil((e-1)/2);return{n:e,h:we(t/e),d:we(n.k=="u"?(n.l-n.w)/i:n.l/(e-1))}},Qy=n=>{let t=te(D.F).edges.filter(i=>i.w.id==n.id),e=t.map(i=>i.L>=0?Ot(i.P[0],i.P[1]):i.R>=0?Ot(i.P[2],i.P[3]):i.len);return vn(e.reduce((i,s)=>i+s,0))};function tp(n){let t=Gn(D.F,n.w),e=te(D.F).edges.find(s=>s.w.id==t.id&&n.s>=s.s0&&n.s<=s.s1);if(!e)return n.s-n.W/2;let i=s=>(s[0]-t.a[0])*e.d[0]+(s[1]-t.a[1])*e.d[1];return Math.max(0,n.s-n.W/2-Math.max(i(e.P[0]),i(e.P[3])))}function lu(){let n=X("gL");if(!n)return;let t=D.opt.q.trim().toLowerCase().replace(/ё/g,"е"),e=$h.filter(i=>t?t.split(/\s+/).every(s=>(i.t+" "+i.k+" "+i.g).toLowerCase().replace(/ё/g,"е").includes(s)):i.tab==D.opt.tab);n.innerHTML=e.map(i=>`<button data-i="${i.i}" aria-pressed="${D.tool=="put"&&i.i==D.opt.s}"><span class="im"></span><b>${i.t}</b><small>${i.size.join("×")} см</small></button>`).join("")||'<p class="hint">Ничего не нашлось</p>';for(let i of n.querySelectorAll("[data-i]")){let s=o=>{let a=document.createElement("canvas");a.width=o.width,a.height=o.height,a.getContext("2d").drawImage(o,0,0),i.firstChild.replaceChildren(a)},r=Ka(+i.dataset.i,0,!1,s);r&&s(r)}}var Se=()=>{let n=D.sel,t=D.F;return n&&{op:t.ops,item:t.items,stair:t.stairs,block:t.blocks,wall:t.walls}[n.k]?.find(e=>e.id==n.id)},yo=(n,t)=>{let e={...n,...t},i=Ai(D.F,e);if(e.H+e.y>D.F.h-.02||i==null||e.W<.2||e.H<.2||e.y<0)return D.toast(e.H+e.y>D.F.h-.02?"Выше потолка: этаж "+we(D.F.h)+" см":"Не помещается на стене"),!1;Object.assign(n,e,{s:+i.toFixed(4)})},Kd={wL:n=>{let t=Se(),e=n/100-Ot(t.a,t.b);if(n<10||n>2e4)return!1;Rt.stretch(t,e)},wT:n=>{if(n<3||n>200)return!1;Se().t=n/100,Sr(D.F)},oW:n=>yo(Se(),{W:n/100}),oH:n=>yo(Se(),{H:n/100}),oY:n=>yo(Se(),{y:n/100}),oS:n=>{let t=Se();return yo(t,{s:t.s+n/100-tp(t)})},iW:n=>ru(0,n),iH:n=>ru(1,n),iD:n=>ru(2,n),iR:n=>Rt.turn(Se(),n*Math.PI/180),iY:n=>{if(n<0||n>3e3)return!1;Se().y=n/100},sW:n=>{if(n<50||n>600)return!1;Se().w=n/100},sL:n=>{if(n<100||n>2e3)return!1;Se().l=n/100},sR:n=>Rt.turn(Se(),n*Math.PI/180),bW:n=>{if(n<2)return!1;Se().w=n/100},bD:n=>{if(n<2)return!1;Se().d=n/100},bH:n=>{if(n<2)return!1;Se().h=n/100},bY:n=>{if(n<0)return!1;Se().y=n/100},bR:n=>{Se().r=n*Math.PI/180},fH:n=>{if(n<180||n>3e3)return!1;D.F.h=n/100,Sr(D.F)}};function ru(n,t){let e=Se(),i=wi(e),s=[i.x1-i.x0,i.y1-i.y0,i.z1-i.z0][n],r=t/100/s*e.k[n];if(!(r>.2&&r<5))return D.toast("Слишком большое изменение размера"),!1;e.k[n]=+r.toFixed(4),Rt.settle(e,!0)}X("pan").addEventListener("change",n=>{let t=n.target.id;if(Kd[t]){let e=Si(n.target);if(e==null){D.panel();return}D.edit(()=>Kd[t](e))}else if(t=="rN")D.edit(()=>{let e=ou(),i=So(D.F,e),s=n.target.value.trim();s?i.t=s:delete i.t});else if(t=="fN")D.edit(()=>{D.F.name=n.target.value.trim()||"Этаж"});else if(t=="tT"){let e=Si(n.target);e>=3&&e<=200&&(D.opt.t=e/100),D.panel()}else t=="uO"?D.edit(()=>{D.F.under.o=n.target.value/100}):t=="dm"&&(D.dims=n.target.checked,Rt.draw())});X("pan").addEventListener("input",n=>{n.target.id=="gQ"&&(D.opt.q=n.target.value,lu()),n.target.id=="uO"&&(D.F.under.o=n.target.value/100,Rt.draw())});X("pan").addEventListener("pointerdown",n=>{n.target.id=="uO"&&D.begin()},!0);X("pan").addEventListener("keydown",n=>{if(n.key=="Enter")if(n.target.id=="dL"){let t=Si(n.target);t>=5&&t<=2e4&&(Rt.typed(t/100),setTimeout(()=>X("dL")?.focus()))}else n.target.id=="uL"?ip():n.target.blur()});var ou=()=>te(D.F).rooms.find(n=>pe(n.P,...D.sel.p)&&!n.H.some(t=>pe(t,...D.sel.p)));function ep(){let n=D.sel,t=D.F;!n||n.k=="room"||(D.edit(()=>{let e={wall:"walls",op:"ops",item:"items",stair:"stairs",block:"blocks"}[n.k];t[e]=t[e].filter(i=>i.id!=n.id),n.k=="wall"&&(t.ops=t.ops.filter(i=>i.w!=n.id)),D.sel=null}),kt?.select(null))}function np(){let n=Se(),t=D.sel?.k,e=D.F;!n||t=="wall"||D.edit(()=>{let i=JSON.parse(JSON.stringify(n));if(i.id=me(),t=="op"){i.id="";let s=Ai(e,i,n.s+n.W+.1);if(s==null)return D.toast("На этой стене больше нет места"),!1;i.id=me(),i.s=+s.toFixed(4),e.ops.push(i)}else i.x+=.4,i.z+=.4,(t=="item"?e.items:t=="block"?e.blocks:e.stairs).push(i);D.sel={k:t,id:i.id}})}function ip(){let n=Si(X("uL")),t=Rt.meas;if(!(n>=1)||!t?.b){D.toast("Впиши настоящую длину в сантиметрах");return}D.edit(()=>{let e=D.F.under,i=n/100/Ot(t.a,t.b);e.x=t.a[0]-(t.a[0]-e.x)*i,e.z=t.a[1]-(t.a[1]-e.z)*i,e.m*=i}),D.tool="under",Rt.reset(),Rt.fit(),D.panel(),D.toast("Масштаб задан. Теперь обводи стены")}X("pan").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset,i=Se(),s=D.F,r=D.opt;if(e.a?.startsWith("t:"))return D.setTool(e.a.slice(2));if(e.a=="shut"){D.sel?D.select(null):(D.shut=!0,X("pan").hidden=!0);return}if(e.a=="del")return ep();if(e.a=="dup")return np();if(e.a=="fin"){Rt.finish();return}if(e.a=="split")return D.edit(()=>{let o=[(i.a[0]+i.b[0])/2,(i.a[1]+i.b[1])/2],a=Ot(i.a,i.b)/2,l={id:me(),a:o,b:i.b,t:i.t};i.b=[...o],s.walls.push(l);for(let h of s.ops)h.w==i.id&&h.s>a&&(h.w=l.id,h.s-=a);Rt.merge()});if(e.a=="r90")return D.edit(()=>Rt.turn(i,i.r+Math.PI/2));if(e.a=="fx"||e.a=="fz")return D.edit(()=>{i[e.a]?delete i[e.a]:i[e.a]=1});if(e.a=="same")return D.edit(()=>{let o=Sn(s,ou())||{};for(let a of te(s).rooms){let l=So(s,a);l.fl=o.fl||"oak",l.wl=o.wl||"white"}});if(e.a=="below")return D.edit(()=>{let o=D.P.floors[D.fi-1];s.walls=o.walls.map(a=>({...JSON.parse(JSON.stringify(a)),id:me()}))});if(e.a=="fdel"){t.dataset.sure?(D.edit(()=>{D.P.floors.splice(D.fi,1),D.fi=Math.max(0,D.fi-1),D.sel=null}),Rt.fit()):(t.dataset.sure=1,t.textContent="Точно удалить этаж?");return}if(e.a=="ufile")return X("uF").click();if(e.a=="udel")return D.edit(()=>{delete s.under});if(e.a=="calb")return D.tool="calib",Rt.reset(),D.panel();if(e.a=="calx")return D.tool="under",Rt.reset(),D.panel();if(e.a=="cal")return ip();if(e.k){i?D.edit(()=>{let o=Pe[e.k];return yo(i,{k:e.k,W:o.W,H:Math.min(o.H,s.h-o.y-.05),y:o.y})}):(r[Pe[e.k].g]=e.k,D.panel(),Wi()&&(D.shut=!0,X("pan").hidden=!0));return}if(e.fr){i?D.edit(()=>{i.c=e.fr}):(r.c[D.tool]=e.fr,D.panel());return}if(e.v)return D.edit(()=>{i.v=+e.v});if(e.bc)return D.edit(()=>{i.c=e.bc});if(e.st){i?D.edit(()=>{i.k!=e.st&&(i.k=e.st,i.l=e.st=="u"?3:3.6)}):(r.st=e.st,D.panel());return}if(e.t){r.t=+e.t,D.panel();return}if(e.fac)return D.edit(()=>{D.P.fac=e.fac});if(e.roof)return D.edit(()=>{D.P.roof=e.roof});if(e.flr||e.wl)return D.edit(()=>{let o=So(s,ou());e.flr?o.fl=e.flr:o.wl=e.wl});if(e.g){r.tab=e.g,r.q="",D.panel();return}e.i&&(D.mode!="2d"&&D.setMode("2d"),D.sel=null,r.s=+e.i,r.v=0,r.r=0,D.tool="put",D.view_="goods",Rt.cv.style.cursor="crosshair",Wi()?(D.shut=!0,X("pan").hidden=!0):lu(),D.toast("Коснись места на плане"),Rt.draw())});X("uF").onchange=async n=>{let t=n.target.files[0];if(n.target.value="",!!t)try{D.toast("Открываю чертёж…",9e3);let e;if(t.type=="application/pdf"||/\.pdf$/i.test(t.name)){let r=new URL(window.DOM_PDF||"../assets/pdf/",document.baseURI).href,o=await import(r+"pdf.min.mjs");o.GlobalWorkerOptions.workerSrc=r+"pdf.worker.min.mjs";let a=await o.getDocument({data:await t.arrayBuffer()}).promise,l=1;if(a.numPages>1&&(l=parseInt(prompt(`В файле страниц: ${a.numPages}. Какую взять?`,"1")),!(l>=1&&l<=a.numPages))){D.toast("Такой страницы нет");return}let h=await a.getPage(l),c=h.getViewport({scale:1}),u=Math.min(4,3e3/Math.max(c.width,c.height)),f=h.getViewport({scale:u});e=document.createElement("canvas"),e.width=f.width,e.height=f.height,await h.render({canvasContext:e.getContext("2d"),viewport:f}).promise}else{let r=await createImageBitmap(t),o=Math.min(1,3e3/Math.max(r.width,r.height));e=document.createElement("canvas"),e.width=r.width*o,e.height=r.height*o;let a=e.getContext("2d");a.fillStyle="#fff",a.fillRect(0,0,e.width,e.height),a.drawImage(r,0,0,e.width,e.height)}let i=await new Promise(r=>e.toBlob(r,"image/webp",.9)),s=me();await Co(s,i),D.edit(()=>{let r=12/Math.max(e.width,e.height);D.F.under={id:s,x:0,z:0,m:r,w:e.width,h:e.height,o:.5}}),D.view_="under",D.tool="calib",Rt.reset(),Rt.v.x=D.F.under.w*D.F.under.m/2,Rt.v.z=D.F.under.h*D.F.under.m/2,Rt.v.k=Math.min(Rt.w/13,Rt.h/(D.F.under.h*D.F.under.m+1)),Rt.draw(),D.rail(),D.panel(),D.toast("Теперь отметь два конца известного размера",5e3)}catch(e){D.toast("Не удалось открыть: "+e.message,7e3)}};function Ky(){let n=X("gl"),t=null,e=new Map,i=(c,u)=>{let f=kt.R.domElement.getBoundingClientRect(),d=u.p.constructor,p=kt.ortho||kt.cam,x=T=>{let S=T.clone().project(p);return[(S.x+1)/2*f.width,(1-S.y)/2*f.height]},g=x(u.p),m=x(u.p.clone().add(u.n)),M=m[0]-g[0],_=m[1]-g[1],b=M*M+_*_;return b<4?0:((c.clientX-u.x)*M+(c.clientY-u.y)*_)/b};n.addEventListener("pointerdown",c=>{if(e.set(c.pointerId,[c.clientX,c.clientY]),document.activeElement?.blur?.(),D.mode=="walk"){try{n.setPointerCapture(c.pointerId)}catch{}return}if(e.size>1){t?.k&&D.revert(),t=null;return}let u=kt.pick(c.clientX,c.clientY);t={x:c.clientX,y:c.clientY,h:u};let f=u&&u.f==D.fi&&D.sel&&u.k==D.sel.k&&u.id==D.sel.id;if(f&&u.k=="item"){let d=Se();t.k="move",t.o=d,t.Y=u.p.y,t.dx=d.x-u.p.x,t.dz=d.z-u.p.z}if(f&&u.k=="block"&&(t.k="pull",t.o=Se(),t.q={...t.o},t.p=u.p,t.n=u.n),t.k){kt.orb.enabled=!1,D.begin(),c.stopImmediatePropagation();try{n.setPointerCapture(c.pointerId)}catch{}}},!0),n.addEventListener("pointermove",c=>{let u=e.get(c.pointerId);if(u){if(D.mode=="walk"){let f=c.pointerType=="touch"?.0055:.004,d=kt.W;d.yaw+=(c.clientX-u[0])*f,d.pit=Math.max(-1.4,Math.min(1.4,d.pit+(c.clientY-u[1])*f)),e.set(c.pointerId,[c.clientX,c.clientY]),kt.dirty=!0;return}if(t&&(Math.hypot(c.clientX-t.x,c.clientY-t.y)>6&&(t.mv=!0),!(!t.mv||!t.k)))if(t.k=="move"){let f=kt.onPlane(c.clientX,c.clientY,t.Y);if(f){t.o.x=f.x+t.dx,t.o.z=f.z+t.dz,Rt.settle(t.o,c.altKey);let d=kt.items.get(t.o.id);d.position.set(t.o.x,si(D.P,D.fi)+t.o.y,t.o.z),d.rotation.y=t.o.r,kt.R.shadowMap.needsUpdate=!0,kt.select(t.o.id)}}else{let f=Math.round(i(c,t)*20)/20,d=t.o,p=t.q,x=Math.cos(p.r),g=Math.sin(p.r),m=t.n;if(Object.assign(d,p),Math.abs(m.y)>.5)m.y>0?d.h=Math.max(.05,p.h+f):(d.y=Math.max(0,p.y-f),d.h=Math.max(.05,p.h+p.y-d.y));else{let M=m.x*x-m.z*g,_=Math.abs(M)>.7?"w":"d",b=Math.max(.05,p[_]+f),T=(b-p[_])/2;d[_]=b,d.x=p.x+m.x*T,d.z=p.z+m.z*T}for(let M of["x","z","w","d","h","y"])d[M]=+d[M].toFixed(4);D.build();for(let[M,_]of[["bW","w"],["bD","d"],["bH","h"],["bY","y"]])X(M)&&(X(M).value=String(we(d[_])).replace(".",","))}}});let s=c=>{e.delete(c.pointerId);let u=t;if(t=null,!(D.mode=="walk"||!u)&&(kt.orb.enabled=!kt.ortho,u.k&&(D.end(),D.panel()),!u.mv)){let f=u.h;if(!f||/^(slab|fac|roof|ceil)$/.test(f.k)){D.select(null);return}f.f!=null&&f.f!=D.fi&&(D.fi=f.f,D.head());let d=te(D.F).rooms;f.k=="floor"?D.select({k:"room",p:d[f.room]?.c}):f.k=="wall"?D.select(f.room>=0?{k:"room",p:d[f.room]?.c}:{k:"wall",id:f.w}):D.select({k:f.k,id:f.id})}};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",c=>{e.delete(c.pointerId),t?.k&&D.revert(),t=null,kt.orb.enabled=D.mode=="3d"&&!kt.ortho}),n.addEventListener("wheel",c=>{kt.ortho&&(c.preventDefault(),kt.H*=Math.exp(c.deltaY*.001),kt.ortho.top=kt.H,kt.ortho.bottom=-kt.H,kt.size())},{passive:!1});let r=X("joy"),o=r.firstElementChild,a=null,l=c=>{let u=r.getBoundingClientRect(),f=u.width/2,d=(c.clientX-u.x-f)/f,p=(c.clientY-u.y-f)/f,x=Math.hypot(d,p);x>1&&(d/=x,p/=x),kt.J={x:d,y:p},o.style.transform=`translate(${d*f*.6}px,${p*f*.6}px)`},h=c=>{c.pointerId==a&&(a=null,kt.J={x:0,y:0},o.style.transform="")};r.onpointerdown=c=>{a=c.pointerId,r.setPointerCapture(a),l(c)},r.onpointermove=c=>c.pointerId==a&&l(c),r.onpointerup=r.onpointercancel=h}X("sideV").onchange=n=>{n.target.value?kt.side(n.target.value):kt.persp(),n.target.value||kt.frameAll()};X("all").onclick=()=>{D.all=!D.all,X("all").setAttribute("aria-pressed",!!D.all),D.build()};X("cut").onchange=()=>{let n=X("cut").value;X("cutV").hidden=!n,kt.cut(n||null,X("cutV").value/100)};X("cutV").oninput=()=>kt.cut(X("cut").value,X("cutV").value/100);X("shot").onclick=async()=>{let n=await kt.shot();Zi(n,yr("png"))};X("wlk").onclick=()=>D.setMode("3d");var yr=n=>(D.P.name.replace(/[\\/:*?"<>|]/g," ").trim()||"proekt")+"."+n;X("rail").innerHTML=Zy.map(([n,t])=>`<button data-t="${n}">${$y(Yy[n])}<span>${t}</span></button>`).join("");X("rail").onclick=n=>{let t=n.target.closest("button");if(t){let e=(D.view_||D.tool)==t.dataset.t&&D.shut;D.setTool(t.dataset.t),t.scrollIntoView({inline:"nearest",block:"nearest"})}};X("modes").onclick=n=>{let t=n.target.closest("button")?.dataset.m;t&&t!=D.mode&&D.setMode(t)};X("plan").addEventListener("pointerdown",()=>{Wi()&&D.tool!="select"&&!X("pan").hidden&&!X("pan").classList.contains("mini")&&(D.shut=!0,X("pan").hidden=!0),Rt.used=!0},!0);X("undo").onclick=()=>D.step(-1);X("redo").onclick=()=>D.step(1);X("fl").onchange=n=>{let t=n.target.value;t=="+"?(D.edit(()=>{let e=Mr(D.P.floors.length+1+" этаж",D.F.h);D.P.floors.push(e)}),D.fi=D.P.floors.length-1,D.toast("Этаж добавлен. Пунктиром видно стены этажа ниже",4500)):D.fi=+t,D.sel=null,Rt.reset(),D.head(),D.savedNow(),D.mode!="2d"&&(D.build(),D.mode=="walk"&&D.setMode("walk")),D.shut=!1,D.panel(),Rt.draw()};X("fit").onclick=()=>D.mode=="2d"?Rt.fit():kt.frameAll();X("zi").onclick=()=>Rt.zoom(1.3);X("zo").onclick=()=>Rt.zoom(1/1.3);X("back").onclick=async()=>{await D.save(),ul()};X("pn").onclick=()=>{let n=prompt("Название проекта",D.P.name)?.trim();n&&D.edit(()=>{D.P.name=n.slice(0,60)})};X("save").onclick=async()=>{Zi(await Po(D.P),yr("dom3d")),D.toast("Файл проекта скачан: его можно открыть на другом устройстве",5e3)};var cu=()=>{let n=D.P,t=fo(n),e=cl(n,t),i="";X("mS").innerHTML=`<b>${su(e.s)} сум</b><span>по строкам с ценой${e.no?`. Без цены: ${e.no}, они в сумму не вошли`:""}</span>`,X("mB").innerHTML=t.map(s=>{let r=uo(n,s),o=l=>{let h=mr(n,s.k,l);return`<td><input inputmode="decimal" data-p="${We(s.k)}:${l}" value="${h==null?"":su(h)}" placeholder="цена" aria-label="${l?"Работа":"Материал"}: ${We(s.t)}"></td>`};return(s.g==i?"":`<tr class="g"><th colspan="5">${We(i=s.g)}</th></tr>`)+`<tr><th>${We(s.t)}${s.note?`<small>${s.note}</small>`:""}</th><td class="r">${s.u=="шт"?s.q:s.q.toLocaleString("ru-RU",{maximumFractionDigits:1,minimumFractionDigits:1})} ${s.u}</td>${o(0)}${o(1)}<td class="r">${r==null?"":su(r)}</td></tr>`}).join("")||"<tr><td>Пока нечего считать: нарисуй комнату</td></tr>",X("mR").value=n.est.res};X("est").onclick=()=>{X("toast").hidden=!0,cu(),X("money").hidden=!1};X("mX").onclick=()=>X("money").hidden=!0;X("mC").onclick=()=>Zi(new Blob([Vd(D.P)],{type:"text/csv;charset=utf-8"}),yr("csv"));X("mB").addEventListener("change",n=>{let t=n.target.dataset.p;if(!t)return;let e=Si(n.target),i=X("mBox").scrollTop;D.edit(()=>{e==null||e<0?delete D.P.est.p[t]:D.P.est.p[t]=e}),cu(),X("mBox").scrollTop=i});X("mR").onchange=n=>{let t=Si(n.target);t>=0&&t<=100&&D.edit(()=>{D.P.est.res=t}),cu()};var _r=null,vo=0;async function sp(){let n=++vo;_r=null,X("pD").disabled=X("pM").disabled=!0,X("pL").innerHTML="",X("pI").textContent="Черчу листы…",await new Promise(t=>setTimeout(t,30));try{let t=await Gd(new URL(window.DOM_FONT||"../assets/print/",document.baseURI)),e=await jd(D.P,t,{format:X("pF").value,scale:+X("pS").value});if(n!=vo||!D.P)return;_r={L:e,F:t,name:D.P.name},X("pI").textContent=`Листов: ${e.length}, планы в масштабе 1:${e.sc}.`+(e.small?" Крупнее на эту бумагу не помещается.":"")+(e.noView?" Фасады и разрезы не получились: браузер не даёт видеокарту.":"")+" Убери галочку с листов, которые не нужны. При печати выбери «Реальный размер», иначе масштаб собьётся.";for(let[i,s]of e.entries()){let r=document.createElement("figure"),o=document.createElement("canvas"),a=Math.min(devicePixelRatio||1,2)*(Wi()?1.1:1.35);if(o.width=s.W*a,o.height=s.H*a,s.paint(o.getContext("2d"),a),r.innerHTML=`<label class="chk"><input type="checkbox" data-i="${i}" checked> ${i+1}. ${We(s.title)}</label>`,o.onclick=()=>tv(i),r.prepend(o),X("pL").append(r),await new Promise(l=>setTimeout(l)),n!=vo)return}X("pD").disabled=X("pM").disabled=!1}catch(t){n==vo&&(X("pI").textContent=t.message)}}function tv(n){let t=document.createElement("div"),e=document.createElement("canvas"),i=_r?.L[n];if(!i)return;let s=Math.min(8,Math.sqrt(16e6/(i.W*i.H)));e.width=i.W*s,e.height=i.H*s,i.paint(e.getContext("2d"),s),t.id="pB",t.innerHTML='<button aria-label="Закрыть лист">×</button>',t.append(e),e.style.width=Math.max(innerWidth*1.6,1500)+"px",t.querySelector("button").onclick=()=>t.remove(),document.body.append(t)}var rp=async()=>{let n=_r;if(!n)return null;let t=n.L.filter((e,i)=>X("pL").querySelector(`[data-i="${i}"]`)?.checked);return t.length?new Blob([await Wd(t,n.F,n.name)],{type:"application/pdf"}):(D.toast("Отметь хотя бы один лист"),null)};X("prn").onclick=()=>{X("toast").hidden=!0,X("print").hidden=!1,sp()};X("pX").onclick=()=>{vo++,_r=null,X("pL").innerHTML="",X("print").hidden=!0};X("pF").onchange=X("pS").onchange=sp;X("pD").onclick=async()=>{X("pD").disabled=!0;try{let n=await rp();n&&(Zi(n,yr("pdf")),D.toast("Чертежи скачаны"))}catch(n){D.toast("PDF не получился: "+n.message,6e3)}X("pD").disabled=!1};try{X("pM").hidden=!navigator.canShare?.({files:[new File(["x"],"x.pdf",{type:"application/pdf"})]})}catch{}X("pM").onclick=async()=>{let n=await rp();if(n)try{await navigator.share({files:[new File([n],yr("pdf"),{type:"application/pdf"})],title:D.P.name})}catch(t){t.name!="AbortError"&&D.toast("Не отправилось. Нажми «Скачать PDF»")}};addEventListener("keydown",n=>{if(!D.P||n.target.matches?.("input,select,textarea"))return;let t=n.ctrlKey||n.metaKey;if(D.mode=="walk"){if(n.code=="Escape")return D.setMode("3d");kt.keys.add(n.code),/^Arrow|Space/.test(n.code)&&n.preventDefault();return}if(t&&n.code=="KeyZ")n.preventDefault(),D.step(n.shiftKey?1:-1);else if(t&&n.code=="KeyY")n.preventDefault(),D.step(1);else if(t&&n.code=="KeyD")n.preventDefault(),np();else if(t&&n.code=="KeyS")n.preventDefault(),D.save();else{if(t)return;if(n.code=="Delete"||n.code=="Backspace")ep();else if(n.code=="Escape")X("pB")?X("pB").remove():X("print").hidden?X("money").hidden?Rt.finish()||(D.tool!="select"?D.setTool("select"):D.select(null)):X("money").hidden=!0:X("pX").click();else if(Rt.draft&&D.tool=="wall"&&/^[0-9]$/.test(n.key)){D.shut=!1,D.panel();let e=X("dL");e&&(e.focus(),e.value=n.key,n.preventDefault())}else if(n.code=="KeyR"&&D.sel&&/item|stair|block/.test(D.sel.k))D.edit(()=>Rt.turn(Se(),Se().r+Math.PI/2));else{let e={KeyV:"select",KeyL:"wall",KeyK:"room",KeyT:"meas"}[n.code];e&&D.setTool(e)}}});addEventListener("keyup",n=>kt?.keys.delete(n.code));addEventListener("blur",()=>kt?.keys.clear());addEventListener("resize",()=>{Rt.size(),D.mode!="2d"&&kt?.size()});addEventListener("pagehide",()=>D.P&&D.save());document.addEventListener("visibilitychange",()=>{document.hidden&&D.P&&D.save()});async function ul(){D.P=null,clearTimeout(D.st),kt?.stop(),document.body.dataset.page="home",X("home").hidden=!1,X("ed").hidden=!0,X("money").hidden=!0,X("print").hidden||X("pX").click(),history.replaceState(null,"",location.pathname+location.search);let n=[];try{n=await Ao()}catch(t){X("hE").textContent="Браузер не даёт хранить проекты: "+t.message+". Скачивай их файлом."}X("hL").innerHTML='<button class="card new" id="new"><i>+</i><b>Создать новый проект</b><small>Дом, квартира, офис, склад</small></button>'+n.map(t=>`<article class="card" data-id="${We(t.id)}"><button class="go"><span class="im">${t.img?`<img src="${We(t.img)}" alt="">`:""}</span><b>${We(t.name)}</b><small>${ln[t.kind]?.t||"Проект"}, изменён ${new Date(t.at).toLocaleDateString("ru-RU")}</small></button><div class="ca"><button data-h="copy">Копия</button><button data-h="file">Скачать</button><button data-h="del" class="bad">Удалить</button></div></article>`).join("")+`<a class="card demo" href="${We(qy)}"><span class="im"><img src="${We(window.DOM_HOUSE_IMG||"../og.jpg")}" alt=""></span><b>Дом Рустама</b><small>Готовый пример: можно пройтись</small></a>`,X("new").onclick=()=>{X("mk").hidden=!1,X("mkN").value="",op("house"),X("mkN").focus()}}X("hL").addEventListener("click",async n=>{let t=n.target.closest("article");if(!t)return;let e=t.dataset.id,i=n.target.closest("[data-h]");try{if(n.target.closest(".go"))return fl(await Tr(e));if(i?.dataset.h=="copy"&&(await vl(e),ul()),i?.dataset.h=="file"){let s=await Tr(e);D.P=s,Zi(await Po(s),yr("dom3d")),D.P=null}i?.dataset.h=="del"&&(i.dataset.sure?(await yl(e),ul()):(i.dataset.sure=1,i.textContent="Точно удалить?",setTimeout(()=>{i.isConnected&&(delete i.dataset.sure,i.textContent="Удалить")},4e3)))}catch(s){D.toast(s.message,6e3)}});X("hO").onclick=()=>X("hF").click();X("hF").onchange=async n=>{let t=n.target.files[0];if(n.target.value="",t)try{fl(await bl(t))}catch(e){D.toast(e.message,6e3)}};var au="house",op=n=>{au=n;for(let e of X("mkK").children)e.setAttribute("aria-pressed",e.dataset.k==n);let t=ln[n];X("mkW").value=String(t.w).replace(".",","),X("mkD").value=String(t.d).replace(".",","),X("mkH").value=String(t.h).replace(".",",")};X("mkK").innerHTML=Object.entries(ln).map(([n,t])=>`<button type="button" data-k="${n}">${t.t}</button>`).join("");X("mkK").onclick=n=>{let t=n.target.dataset.k;t&&op(t)};X("mkX").onclick=()=>X("mk").hidden=!0;for(let n of document.querySelectorAll("[name=from]"))n.onchange=()=>X("mkS").hidden=document.querySelector("[name=from]:checked").value!="box";X("mkF").onsubmit=n=>{n.preventDefault();let t=ln[au],e=document.querySelector("[name=from]:checked").value,i=Si(X("mkW")),s=Si(X("mkD")),r=Si(X("mkH"));if(!(r>=1.8&&r<=30))return D.toast("Высота этажа: от 1,8 до 30 м");if(e=="box"&&!(i>=1&&s>=1&&i<=500&&s<=500))return D.toast("Размеры коробки: от 1 до 500 м");let o=bu(X("mkN").value.trim()||"Новый проект",au);o.floors[0].h=r,o.roof=t.roof,e=="box"&&Mu(o.floors[0],i,s,t.out),X("mk").hidden=!0,fl(o,e)};function fl(n,t){if(!n){D.toast("Проект не открылся");return}Object.assign(D,{P:n,fi:0,sel:null,hist:[],redo:[],was:null,all:!1,seen3:!1,shut:!1}),D.opt.t=n.floors[0].walls.length?ln[n.kind].inn:ln[n.kind].out,X("all").setAttribute("aria-pressed",!1),document.body.dataset.page="ed",X("home").hidden=!0,X("ed").hidden=!1,history.replaceState(null,"","#p="+n.id),D.mode="2d",D.setMode("2d"),D.setTool(t=="draw"?"under":n.floors[0].walls.length?"select":"wall"),Wi()&&D.tool=="select"&&(D.shut=!0,X("pan").hidden=!0),Rt.size(),Rt.fit(),D.save()}(async()=>{let n=/^#p=([\w-]{1,40})$/.exec(location.hash);if(n)try{let t=await Tr(n[1]);if(t){fl(t),window.__ready=1;return}}catch(t){console.warn("Проект не открылся: "+t.message)}await ul(),window.__ready=1})();window.DOM_SW&&isSecureContext&&"serviceWorker"in navigator&&(async()=>{try{let n=await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}),t=()=>{n.waiting&&navigator.serviceWorker.controller&&(X("upd").hidden=!1)};t(),n.addEventListener("updatefound",()=>{n.installing?.addEventListener("statechange",t)});let e=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>e&&location.reload()),X("upd").onclick=async()=>{D.P&&await D.save(),e=!0,n.waiting?.postMessage("go")}}catch(n){console.info("Без интернета работать не будет: "+n.message)}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
