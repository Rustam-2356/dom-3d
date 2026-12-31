"use strict";(()=>{var Nd=Object.defineProperty;var kd=(n,t)=>{for(var e in t)Nd(n,e,{get:t[e],enumerable:!0})};var Wt=(n,t)=>Math.hypot(t[0]-n[0],t[1]-n[1]),je=(n,t,e=.002)=>Math.abs(n[0]-t[0])<e&&Math.abs(n[1]-t[1])<e,gi=(n,t,e=.5)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e],Rn=(n,t=.001)=>Math.round(n/t)*t,Ue=n=>{let t=0;for(let e=0;e<n.length;e++){let i=n[e],s=n[(e+1)%n.length];t+=i[0]*s[1]-s[0]*i[1]}return t/2},ve=(n,t,e)=>{let i=!1;for(let s=0,r=n.length-1;s<n.length;r=s++){let o=n[s],a=n[r];o[1]>e!=a[1]>e&&t<(a[0]-o[0])*(e-o[1])/(a[1]-o[1])+o[0]&&(i=!i)}return i};function Ne(n,t,e){let i=e[0]-t[0],s=e[1]-t[1],r=i*i+s*s,o=r?Math.max(0,Math.min(1,((n[0]-t[0])*i+(n[1]-t[1])*s)/r)):0,a=[t[0]+i*o,t[1]+s*o];return{k:o,c:a,d:Wt(n,a)}}var el=n=>n.reduce((t,e,i)=>t+Wt(e,n[(i+1)%n.length]),0);function tu(n,t,e,i){let s=t[0]*i[1]-t[1]*i[0];if(Math.abs(s)<1e-6)return null;let r=((e[0]-n[0])*i[1]-(e[1]-n[1])*i[0])/s;return[n[0]+t[0]*r,n[1]+t[1]*r]}function Fd(n,t=[]){let e=1e9,i=-1e9,s=1e9,r=-1e9;for(let[d,m]of n)e=Math.min(e,d),i=Math.max(i,d),s=Math.min(s,m),r=Math.max(r,m);let o=[n,...t],a=d=>{let m=1e9;for(let _ of o)for(let g=0;g<_.length;g++)m=Math.min(m,Ne(d,_[g],_[(g+1)%_.length]).d);return m},l=null,h=-1,c=(e+i)/2,f=(s+r)/2,u=12;for(let d=0;d<=u;d++)for(let m=0;m<=u;m++){let _=[e+(i-e)*(d+.5)/(u+1),s+(r-s)*(m+.5)/(u+1)];if(!ve(n,..._)||t.some(p=>ve(p,..._)))continue;let g=a(_)-Math.hypot(_[0]-c,_[1]-f)*.05;g>h&&(h=g,l=_)}return l||[c,f]}function nl(n,t){let e=n,i=Math.sign(Ue(t));for(let s=0;s<t.length&&e.length;s++){let r=t[s],o=t[(s+1)%t.length],a=h=>((o[0]-r[0])*(h[1]-r[1])-(o[1]-r[1])*(h[0]-r[0]))*i,l=[];for(let h=0;h<e.length;h++){let c=e[h],f=e[(h+1)%e.length],u=a(c),d=a(f);if(u>=0&&l.push(c),u*d<0){let m=u/(u-d);l.push([c[0]+(f[0]-c[0])*m,c[1]+(f[1]-c[1])*m])}}e=l}return e}function eu(n){let t=[],e=c=>{let f=t.findIndex(u=>je(u.p,c));return f<0&&(f=t.push({p:[...c],out:[]})-1),f},i=[],s=new Set,r=n.filter(c=>Wt(c.a,c.b)>.02);for(let c of r){let f=Wt(c.a,c.b),u=[0,f];for(let m of r){if(m===c)continue;for(let g of[m.a,m.b]){let p=Ne(g,c.a,c.b);p.d<.003&&u.push(p.k*f)}let _=tu(c.a,[c.b[0]-c.a[0],c.b[1]-c.a[1]],m.a,[m.b[0]-m.a[0],m.b[1]-m.a[1]]);_&&Ne(_,c.a,c.b).d<.001&&Ne(_,m.a,m.b).d<.001&&u.push(Ne(_,c.a,c.b).k*f)}u.sort((m,_)=>m-_);let d=0;for(let m of u){if(m-d<.004)continue;let _=e(gi(c.a,c.b,d/f)),g=e(gi(c.a,c.b,m/f)),p=Math.min(_,g)+"_"+Math.max(_,g);_!=g&&!s.has(p)&&(s.add(p),i.push({w:c,s0:d,s1:m,a:_,b:g,t:c.t})),d=m}}let o=[];i.forEach((c,f)=>{let u=t[c.a].p,d=t[c.b].p,m=Wt(u,d),_=[(d[0]-u[0])/m,(d[1]-u[1])/m],g={e:c,i:f,from:c.a,to:c.b,d:_},p={e:c,i:f,from:c.b,to:c.a,d:[-_[0],-_[1]]};g.twin=p,p.twin=g,c.f=g,c.g=p,c.d=_,c.len=m,o.push(g,p)});for(let c of o)c.n=[-c.d[1],c.d[0]],c.an=Math.atan2(c.d[1],c.d[0]),t[c.from].out.push(c);for(let c of t){let f=c.out.sort((u,d)=>u.an-d.an);f.forEach((u,d)=>{let m=f[(d+1)%f.length];u.nx=m,m.pv=u;let _=c.p,g=[_[0]+u.n[0]*u.e.t/2,_[1]+u.n[1]*u.e.t/2],p=[_[0]-m.n[0]*m.e.t/2,_[1]-m.n[1]*m.e.t/2];if(u===m){u.left=g,u.right=p,u.end=!0;return}let b=Math.abs(u.d[0]*m.d[1]-u.d[1]*m.d[0])>.03?tu(g,u.d,p,m.d):null;b&&Wt(b,_)<4*Math.max(u.e.t,m.e.t)?(u.left=b,m.right=b):(u.left=g,m.right=p)})}for(let c of i)c.P=[c.f.left,c.g.right,c.g.left,c.f.right];let a=[];for(let c of o){if(c.face)continue;let f={h:[]},u=c;do u.face=f,f.h.push(u),u=u.twin.pv;while(u!==c&&f.h.length<9999);let d=f.h.map(_=>t[_.from].p);f.A=Ue(d);let m=[];for(let _ of f.h)for(let g of[_.left,_.twin.right])(!m.length||!je(m[m.length-1],g))&&m.push(g);m.length>1&&je(m[0],m[m.length-1])&&m.pop(),f.P=m,f.ax=d,a.push(f)}let l=a.filter(c=>c.A>.05&&Ue(c.P)>.04).map(c=>({P:c.P,ax:c.ax,h:c.h,H:[],S:Ue(c.P)}));l.sort((c,f)=>c.S-f.S);let h=[];for(let c of a){if(c.A>.05)continue;let f=c.ax[0],u=new Set(c.h.map(m=>m.e)),d=l.find(m=>!m.h.some(_=>u.has(_.e))&&ve(m.ax,...f));d&&Math.abs(Ue(c.P))>.001?(d.H.push(c.P),d.S-=Math.abs(Ue(c.P)),d.isle=(d.isle||[]).concat(c.h)):c.P.length>2&&h.push(c.P)}l.forEach((c,f)=>{c.S=Math.max(0,c.S);for(let u of[...c.h,...c.isle||[]])u.room=f;c.c=Fd(c.P,c.H)});for(let c of i)c.L=c.f.room??-1,c.R=c.g.room??-1;return{nodes:t,edges:i,rooms:l,outer:h}}var il=1,Oi=.3,Od=0,de=()=>Date.now().toString(36)+(Od++).toString(36)+Math.random().toString(36).slice(2,5),Cn={house:{t:"Дом",h:2.8,out:.4,inn:.12,w:10,d:8,roof:"gable"},flat:{t:"Квартира",h:2.7,out:.25,inn:.1,w:9,d:7,roof:"none"},office:{t:"Офис",h:3,out:.3,inn:.12,w:18,d:12,roof:"flat"},ware:{t:"Склад",h:6,out:.25,inn:.15,w:24,d:15,roof:"gable"},other:{t:"Другое",h:3,out:.3,inn:.12,w:10,d:10,roof:"none"}},sl={none:"Без крыши",flat:"Плоская",gable:"Двускатная",hip:"Вальмовая"},Ve={door:{t:"Дверь",g:"door",W:.9,H:2.1,y:0},door2:{t:"Дверь двойная",g:"door",W:1.4,H:2.1,y:0},glass:{t:"Дверь стеклянная",g:"door",W:.9,H:2.1,y:0},slide:{t:"Раздвижная",g:"door",W:1.8,H:2.2,y:0},entry:{t:"Входная",g:"door",W:1,H:2.1,y:0},gate:{t:"Ворота",g:"door",W:3.5,H:3.5,y:0},hole:{t:"Проём без двери",g:"door",W:1,H:2.1,y:0},win1:{t:"Окно",g:"win",W:.8,H:1.4,y:.9,n:1},win2:{t:"Окно, две створки",g:"win",W:1.4,H:1.4,y:.9,n:2},win3:{t:"Окно, три створки",g:"win",W:2.1,H:1.4,y:.9,n:3},pano:{t:"Окно в пол",g:"win",W:2,H:2.3,y:.05,n:2},small:{t:"Окно под потолком",g:"win",W:.9,H:.5,y:1.7,n:1},strip:{t:"Ленточное окно",g:"win",W:4,H:1,y:1.2,n:5}},rl=n=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,e])=>{let i=Math.cos(n.r),s=Math.sin(n.r),r=t*n.w/2,o=e*n.d/2;return[n.x+i*r+s*o,n.z-s*r+i*o]}),ps=n=>Ve[n.k].g=="door";var fr=(n,t)=>({id:de(),name:n,h:t,walls:[],ops:[],rooms:[],items:[],stairs:[],blocks:[]}),iu=(n,t="house")=>({v:il,id:de(),name:n,kind:t,at:Date.now(),fac:"fac",roof:"none",floors:[fr("1 этаж",Cn[t].h)],est:{res:10,p:{}}}),su=(n,t,e,i)=>{let s=[[0,0],[t,0],[t,e],[0,e]].map(([r,o])=>[+(r+(r?i/2:-i/2)).toFixed(3),+(o+(o?i/2:-i/2)).toFixed(3)]);s.forEach((r,o)=>n.walls.push({id:de(),a:r,b:s[(o+1)%4],t:i}))},zn=(n,t)=>n.walls.find(e=>e.id==t),ms=(n,t)=>n.floors.slice(0,t).reduce((e,i)=>e+i.h+Oi,0);function gs(n,t){let e=zn(n,t.w);if(!e)return null;let i=Wt(e.a,e.b),s=[(e.b[0]-e.a[0])/i,(e.b[1]-e.a[1])/i];return{w:e,L:i,d:s,n:[-s[1],s[0]],p:gi(e.a,e.b,t.s/i)}}var nu=new WeakMap;function pe(n){let t=JSON.stringify(n.walls),e=nu.get(n);return e?.k!==t&&(e={k:t,n:eu(n.walls)},nu.set(n,e)),e.n}function yn(n,t){return n.rooms.find(e=>ve(t.P,...e.p)&&!t.H.some(i=>ve(i,...e.p)))||null}function lo(n,t){let e=yn(n,t);return e||(e={id:de(),p:t.c.map(i=>+i.toFixed(3))},n.rooms.push(e)),e}var _s=(n,t,e)=>yn(n,t)?.t||"Комната "+(e+1);function dr(n,t){let e=Math.max(2,Math.round(t/.17)),i=t/e,s=[];if(n.k=="u"){let r=Math.ceil((e-1)/2),o=(n.l-n.w)/r,a=n.w;for(let l=0;l<r;l++)s.push({x:-a/2,z:o*(l+.5),w:a,d:o,y:i*(l+1)});s.push({x:0,z:n.l-n.w/2,w:a*2,d:n.w,y:i*(r+1)});for(let l=0;l<e-r-2;l++){let h=(n.l-n.w)/(e-r-2);s.push({x:a/2,z:n.l-n.w-h*(l+.5),w:a,d:h,y:i*(r+2+l)})}}else{let r=n.l/(e-1);for(let o=0;o<e-1;o++)s.push({x:0,z:r*(o+.5),w:n.w,d:r,y:i*(o+1)})}return s}var Bd=n=>n.k=="u"?n.w*2:n.w,Pn=(n,t,e)=>{let i=Math.cos(n.r),s=Math.sin(n.r);return[n.x+i*t+s*e,n.z-s*t+i*e]},co=n=>{let t=Bd(n)/2;return[[-t,0],[t,0],[t,n.l],[-t,n.l]].map(e=>Pn(n,...e))},xi=(n,t)=>t>0?n.floors[t-1].stairs.map(co):[],ho=(n,t)=>t.map(e=>nl(n,e)).filter(e=>e.length>2).map(e=>{let i=e.reduce((s,r)=>[s[0]+r[0]/e.length,s[1]+r[1]/e.length],[0,0]);return e.map(s=>gi(i,s,.9985))});function _i(n,t,e=t.s,i=t.id){let s=zn(n,t.w);if(!s)return null;let r=pe(n).edges.filter(l=>l.w.id==s.id||l.w===s),o=[];for(let l of r){let h=s.a,c=[l.d[0],l.d[1]],f=_=>(_[0]-h[0])*c[0]+(_[1]-h[1])*c[1],u=Math.max(f(l.P[0]),f(l.P[3]))+.03,d=Math.min(f(l.P[1]),f(l.P[2]))-.03,m=n.ops.filter(_=>_.w==t.w&&_.id!=i&&_.y<t.y+t.H&&_.y+_.H>t.y).map(_=>[_.s-_.W/2-.05,_.s+_.W/2+.05]).filter(_=>_[1]>u&&_[0]<d).sort((_,g)=>_[0]-g[0]);for(let[_,g]of m)_-u>=t.W-1e-6&&o.push([u,_]),u=Math.max(u,g);d-u>=t.W-1e-6&&o.push([u,d])}let a=null;for(let[l,h]of o){let c=Math.max(l+t.W/2,Math.min(h-t.W/2,e));(a==null||Math.abs(c-e)<Math.abs(a-e))&&(a=c)}return a}function pr(n){let t=0;n.walls=n.walls.filter(e=>Wt(e.a,e.b)>.05);for(let e of[...n.ops]){e.H+e.y>n.h-.02&&(e.H=Math.max(.3,n.h-.02-e.y));let i=_i(n,e);if(i==null){let s=e.W;for(;i==null&&e.W>.5;)e.W=+(e.W-.05).toFixed(3),i=_i(n,e);i==null&&(e.W=s)}i==null?(n.ops.splice(n.ops.indexOf(e),1),t++):e.s=+i.toFixed(4)}return t}var be=(n,t,e,i)=>Number.isFinite(+n)&&n!==null&&n!==""?Math.max(t,Math.min(e,+n)):i,ao=(n,t=60)=>String(n??"").replace(/[\u0000-\u001f]/g,"").trim().slice(0,t),ki=n=>Array.isArray(n)&&n.length==2&&n.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3)?[n[0],n[1]]:null,Qe=n=>/^[\w-]{1,40}$/.test(n)?n:null,Fi=(n,t)=>Array.isArray(n)?n.slice(0,t).filter(e=>e&&typeof e=="object"):[];function uo(n){if(!n||typeof n!="object"||!Array.isArray(n.floors)||!(n.v<=il))return null;let t=Cn[n.kind]?n.kind:"other",e={v:il,id:Qe(n.id)||de(),name:ao(n.name)||"Без названия",kind:t,at:be(n.at,0,8e15,Date.now()),fac:Qe(n.fac)||"fac",roof:sl[n.roof]?n.roof:"none",floors:[],est:{res:be(n.est?.res,0,100,10),p:{}}};for(let i in n.est?.p||{})Number.isFinite(n.est.p[i])&&n.est.p[i]>=0&&n.est.p[i]<1e10&&(e.est.p[i.slice(0,80)]=n.est.p[i]);for(let i of Fi(n.floors,30)){let s=fr(ao(i.name)||"Этаж",be(i.h,1.8,30,2.8));s.id=Qe(i.id)||s.id;for(let r of Fi(i.walls,2e3)){let o=ki(r.a),a=ki(r.b);o&&a&&Wt(o,a)>.02&&s.walls.push({id:Qe(r.id)||de(),a:o,b:a,t:be(r.t,.03,2,.12)})}for(let r of Fi(i.ops,2e3))Ve[r.k]&&zn(s,r.w)&&s.ops.push({id:Qe(r.id)||de(),w:r.w,k:r.k,s:be(r.s,0,2e3,0),W:be(r.W,.2,30,.9),H:be(r.H,.2,20,2.1),y:be(r.y,0,20,0),...r.fx?{fx:1}:{},...r.fz?{fz:1}:{},...Qe(r.c)?{c:r.c}:{}});for(let r of Fi(i.rooms,500)){let o=ki(r.p);o&&s.rooms.push({id:Qe(r.id)||de(),p:o,...ao(r.t)?{t:ao(r.t)}:{},...Qe(r.fl)?{fl:r.fl}:{},...Qe(r.wl)?{wl:r.wl}:{}})}for(let r of Fi(i.items,3e3))Number.isInteger(r.s)&&ki([r.x,r.z])&&s.items.push({id:Qe(r.id)||de(),s:r.s,x:r.x,z:r.z,r:be(r.r,-1e3,1e3,0),y:be(r.y,-5,30,0),v:be(r.v,0,20,0)|0,k:Array.isArray(r.k)&&r.k.length==3?r.k.map(o=>be(o,.1,10,1)):[1,1,1]});for(let r of Fi(i.stairs,50))ki([r.x,r.z])&&s.stairs.push({id:Qe(r.id)||de(),k:r.k=="u"?"u":"i",x:r.x,z:r.z,r:be(r.r,-1e3,1e3,0),w:be(r.w,.5,6,1),l:be(r.l,1,20,3.6)});for(let r of Fi(i.blocks,500))ki([r.x,r.z])&&s.blocks.push({id:Qe(r.id)||de(),x:r.x,z:r.z,r:be(r.r,-1e3,1e3,0),w:be(r.w,.02,200,1),d:be(r.d,.02,200,1),h:be(r.h,.02,60,1),y:be(r.y,-5,60,0),...Qe(r.c)?{c:r.c}:{}});i.under&&Qe(i.under.id)&&ki([i.under.x,i.under.z])&&(s.under={id:i.under.id,x:i.under.x,z:i.under.z,m:be(i.under.m,1e-5,10,.01),w:be(i.under.w,1,1e5,1e3),h:be(i.under.h,1,1e5,1e3),o:be(i.under.o,.05,1,.5)}),e.floors.push(s)}return e.floors.length||e.floors.push(fr("1 этаж",Cn[t].h)),e}var ol=(n,t)=>{let e=nl(n,t),i=0;return e.forEach((s,r)=>{let o=e[(r+1)%e.length];i+=s[0]*o[1]-o[0]*s[1]}),Math.abs(i/2)};var hl={};kd(hl,{blob:()=>po,copy:()=>ll,download:()=>xs,drop:()=>al,fromFile:()=>cl,list:()=>fo,load:()=>mr,putBlob:()=>mo,save:()=>gr,toFile:()=>go});var zd="dom3d-studio",ru,Vd=()=>ru??=new Promise((n,t)=>{let e=indexedDB.open(zd,1);e.onupgradeneeded=()=>{e.result.createObjectStore("p",{keyPath:"id"}),e.result.createObjectStore("b")},e.onsuccess=()=>n(e.result),e.onerror=()=>{ru=null,t(e.error)},e.onblocked=()=>t(new Error("Закрой другие вкладки с программой"))}),Jn=async(n,t,e)=>{let i=await Vd();return new Promise((s,r)=>{let o=i.transaction(n,t),a=e(o.objectStore(n));o.oncomplete=()=>s(a?.result),o.onerror=o.onabort=()=>r(o.error||new Error("Не удалось сохранить"))})},fo=async()=>(await Jn("p","readonly",n=>n.getAll())).filter(n=>n?.d&&n.id).sort((n,t)=>t.at-n.at),mr=async n=>{let t=await Jn("p","readonly",e=>e.get(n));return t?uo(JSON.parse(t.d)):null},gr=(n,t)=>(n.at=Date.now(),Jn("p","readwrite",e=>e.put({id:n.id,name:n.name,kind:n.kind,at:n.at,img:t||"",d:JSON.stringify(n)}))),po=n=>Jn("b","readonly",t=>t.get(n)),mo=(n,t)=>Jn("b","readwrite",e=>e.put(t,n)),ou=n=>n.floors.map(t=>t.under?.id).filter(Boolean);async function al(n){await Jn("p","readwrite",i=>i.delete(n));let t=new Set((await fo()).flatMap(i=>ou(JSON.parse(i.d)))),e=await Jn("b","readonly",i=>i.getAllKeys());for(let i of e)t.has(i)||await Jn("b","readwrite",s=>s.delete(i))}async function ll(n){let t=await Jn("p","readonly",i=>i.get(n)),e=uo(JSON.parse(t.d));return e.id=de(),e.name=(e.name+" (копия)").slice(0,60),await gr(e,t.img),e}var Hd=n=>new Promise((t,e)=>{let i=new FileReader;i.onload=()=>t(i.result),i.onerror=()=>e(i.error),i.readAsDataURL(n)});async function go(n){let t={};for(let e of ou(n)){let i=await po(e);i&&(t[e]=await Hd(i))}return new Blob([JSON.stringify({type:"dom3d-project",project:n,pics:t})],{type:"application/json"})}async function cl(n){if(n.size>2e8)throw new Error("Файл слишком большой");let t;try{t=JSON.parse(await n.text())}catch{throw new Error("Это не файл проекта")}if(t?.type!="dom3d-project")throw new Error("Это не файл проекта");let e=uo(t.project);if(!e)throw new Error("Файл проекта повреждён или сделан более новой программой");e.id=de();for(let i of e.floors)if(i.under){let s=t.pics?.[i.under.id];if(typeof s=="string"&&/^data:image\/(png|jpeg|webp);base64,/.test(s)){let r=de();await mo(r,await(await fetch(s)).blob()),i.under.id=r}else delete i.under}return await gr(e),e}function xs(n,t){let e=document.createElement("a");e.href=URL.createObjectURL(n),e.download=t,document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3)}var ss={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},rs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Gd=0,au=1,Wd=2;var Mf=1,dh=2,ni=3,Ri=0,Oe=1,ii=2,Ei=0,ks=1,lu=2,cu=3,hu=4,Xd=5,qi=100,qd=101,Yd=102,$d=103,Zd=104,Jd=200,jd=201,Qd=202,Kd=203,Xl=204,ql=205,tp=206,ep=207,np=208,ip=209,sp=210,rp=211,op=212,ap=213,lp=214,Yl=0,$l=1,Zl=2,zs=3,Jl=4,jl=5,Ql=6,Kl=7,wf=0,cp=1,hp=2,Ai=0,up=1,fp=2,dp=3,Xr=4,pp=5,mp=6,gp=7;var Sf=300,Vs=301,Hs=302,tc=303,ec=304,Sa=306,Pr=1e3,Zi=1001,nc=1002,kn=1003,_p=1004;var _o=1005;var Hn=1006,ul=1007;var Ji=1008;var ai=1009,Tf=1010,Ef=1011,Ir=1012,ph=1013,Qi=1014,si=1015,qr=1016,mh=1017,gh=1018,Gs=1020,Af=35902,Rf=1021,Cf=1022,Un=1023,Pf=1024,If=1025,Fs=1026,Ws=1027,Lf=1028,_h=1029,Df=1030,xh=1031;var yh=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,ic=35840,sc=35841,rc=35842,oc=35843,ac=36196,lc=37492,cc=37496,hc=37808,uc=37809,fc=37810,dc=37811,pc=37812,mc=37813,gc=37814,_c=37815,xc=37816,yc=37817,vc=37818,bc=37819,Mc=37820,wc=37821,$o=36492,Sc=36494,Tc=36495,Uf=36283,Ec=36284,Ac=36285,Rc=36286;var Zo=2300,Cc=2301,fl=2302,uu=2400,fu=2401,du=2402;var xp=3200,yp=3201;var Nf=0,vp=1,Ti="",Xe="srgb",tr="srgb-linear",Ta="linear",ce="srgb";var ys=7680;var pu=519,bp=512,Mp=513,wp=514,kf=515,Sp=516,Tp=517,Ep=518,Ap=519,mu=35044;var gu="300 es",ri=2e3,Jo=2001,li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_u=1234567,Tr=Math.PI/180,Lr=180/Math.PI;function os(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function Pe(n,t,e){return Math.max(t,Math.min(e,n))}function vh(n,t){return(n%t+t)%t}function Rp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Cp(n,t,e){return n!==t?(e-n)/(t-n):0}function Er(n,t,e){return(1-e)*n+e*t}function Pp(n,t,e,i){return Er(n,t,1-Math.exp(-e*i))}function Ip(n,t=1){return t-Math.abs(vh(n,t*2)-t)}function Lp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Dp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Up(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Np(n,t){return n+Math.random()*(t-n)}function kp(n){return n*(.5-Math.random())}function Fp(n){n!==void 0&&(_u=n);let t=_u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Op(n){return n*Tr}function Bp(n){return n*Lr}function zp(n){return(n&n-1)===0&&n!==0}function Vp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Hp(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Gp(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+i)/2),c=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*c,l*f,l*u,a*h);break;case"YZY":n.set(l*u,a*c,l*f,a*h);break;case"ZXZ":n.set(l*f,l*u,a*c,a*h);break;case"XZX":n.set(a*c,l*m,l*d,a*h);break;case"YXY":n.set(l*d,a*c,l*m,a*h);break;case"ZYZ":n.set(l*m,l*d,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ds(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $e(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Ff={DEG2RAD:Tr,RAD2DEG:Lr,generateUUID:os,clamp:Pe,euclideanModulo:vh,mapLinear:Rp,inverseLerp:Cp,lerp:Er,damp:Pp,pingpong:Ip,smoothstep:Lp,smootherstep:Dp,randInt:Up,randFloat:Np,randFloatSpread:kp,seededRandom:Fp,degToRad:Op,radToDeg:Bp,isPowerOfTwo:zp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Hp,setQuaternionFromProperEuler:Gp,normalize:$e,denormalize:Ds},nt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class n{constructor(t,e,i,s,r,o,a,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h)}set(t,e,i,s,r,o,a,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],h=i[1],c=i[4],f=i[7],u=i[2],d=i[5],m=i[8],_=s[0],g=s[3],p=s[6],b=s[1],x=s[4],y=s[7],E=s[2],S=s[5],A=s[8];return r[0]=o*_+a*b+l*E,r[3]=o*g+a*x+l*S,r[6]=o*p+a*y+l*A,r[1]=h*_+c*b+f*E,r[4]=h*g+c*x+f*S,r[7]=h*p+c*y+f*A,r[2]=u*_+d*b+m*E,r[5]=u*g+d*x+m*S,r[8]=u*p+d*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-i*r*c+i*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=c*o-a*h,u=a*l-c*r,d=h*r-o*l,m=e*f+i*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*h-c*i)*_,t[2]=(a*i-s*o)*_,t[3]=u*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(i*l-h*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(dl.makeScale(t,e)),this}rotate(t){return this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new $t;function Of(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function jo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Wp(){let n=jo("canvas");return n.style.display="block",n}var xu={};function wr(n){n in xu||(xu[n]=!0,console.warn(n))}function Xp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function qp(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yp(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ce&&(n.r=oi(n.r),n.g=oi(n.g),n.b=oi(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ce&&(n.r=Os(n.r),n.g=Os(n.g),n.b=Os(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ti?Ta:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function oi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yu=[.64,.33,.3,.6,.15,.06],vu=[.2126,.7152,.0722],bu=[.3127,.329],Mu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[tr]:{primaries:yu,whitePoint:bu,transfer:Ta,toXYZ:Mu,fromXYZ:wu,luminanceCoefficients:vu,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:yu,whitePoint:bu,transfer:ce,toXYZ:Mu,fromXYZ:wu,luminanceCoefficients:vu,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});var vs,Pc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{vs===void 0&&(vs=jo("canvas")),vs.width=t.width,vs.height=t.height;let i=vs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=vs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=oi(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(oi(e[i]/255)*255):e[i]=oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$p=0,Qo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pl(s[o].image)):r.push(pl(s[o]))}else r=pl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function pl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Pc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Zp=0,ln=class n extends li{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Zi,s=Zi,r=Hn,o=Ji,a=Un,l=ai,h=n.DEFAULT_ANISOTROPY,c=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=os(),this.name="",this.source=new Qo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case nc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case nc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Sf;ln.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],c=l[4],f=l[8],u=l[1],d=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(c-u)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(c+u)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(h+1)/2,y=(d+1)/2,E=(p+1)/2,S=(c+u)/4,A=(f+_)/4,P=(m+g)/4;return x>y&&x>E?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=A/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=S/s,r=P/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=A/r,s=P/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(u-c)*(u-c));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(f-_)/b,this.z=(u-c)/b,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ic=class extends li{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new ln(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Ic{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ko=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Lc=class extends ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],h=i[s+1],c=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(f!==_||l!==u||h!==d||c!==m){let g=1-a,p=l*u+h*d+c*m+f*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let E=Math.sqrt(x),S=Math.atan2(E,p*b);g=Math.sin(g*S)/E,a=Math.sin(a*S)/E}let y=a*b;if(l=l*g+u*y,h=h*g+d*y,c=c*g+m*y,f=f*g+_*y,g===1-a){let E=1/Math.sqrt(l*l+h*h+c*c+f*f);l*=E,h*=E,c*=E,f*=E}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],h=i[s+2],c=i[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+c*f+l*d-h*u,t[e+1]=l*m+c*u+h*f-a*d,t[e+2]=h*m+c*d+a*u-l*f,t[e+3]=c*m-a*f-l*u-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(i/2),c=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"YXZ":this._x=u*c*f+h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"ZXY":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f-u*d*m;break;case"ZYX":this._x=u*c*f-h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f+u*d*m;break;case"YZX":this._x=u*c*f+h*d*m,this._y=h*d*f+u*c*m,this._z=h*c*m-u*d*f,this._w=h*c*f-u*d*m;break;case"XZY":this._x=u*c*f-h*d*m,this._y=h*d*f-u*c*m,this._z=h*c*m+u*d*f,this._w=h*c*f+u*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+h)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-h)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-i*h,this._z=r*c+o*h+i*l-s*a,this._w=o*c-i*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,a),f=Math.sin((1-e)*c)/h,u=Math.sin(e*c)/h;return this._w=o*f+this._w*u,this._x=i*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*i),c=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*h+o*f-a*c,this.y=i+l*c+a*h-r*f,this.z=s+l*f+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new L,Su=new cn,tn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,In):In.fromBufferAttribute(r,o),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xo.copy(i.boundingBox)),xo.applyMatrix4(t.matrixWorld),this.union(xo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),yo.subVectors(this.max,_r),bs.subVectors(t.a,_r),Ms.subVectors(t.b,_r),ws.subVectors(t.c,_r),yi.subVectors(Ms,bs),vi.subVectors(ws,Ms),Bi.subVectors(bs,ws);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-Bi.z,Bi.y,yi.z,0,-yi.x,vi.z,0,-vi.x,Bi.z,0,-Bi.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-Bi.y,Bi.x,0];return!gl(e,bs,Ms,ws,yo)||(e=[1,0,0,0,1,0,0,0,1],!gl(e,bs,Ms,ws,yo))?!1:(vo.crossVectors(yi,vi),e=[vo.x,vo.y,vo.z],gl(e,bs,Ms,ws,yo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},jn=[new L,new L,new L,new L,new L,new L,new L,new L],In=new L,xo=new tn,bs=new L,Ms=new L,ws=new L,yi=new L,vi=new L,Bi=new L,_r=new L,yo=new L,vo=new L,zi=new L;function gl(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){zi.fromArray(n,r);let a=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),h=e.dot(zi),c=i.dot(zi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}var Jp=new tn,xr=new L,_l=new L,Xs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Jp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(xr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(_l)),this.expandByPoint(xr.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Qn=new L,xl=new L,bo=new L,bi=new L,yl=new L,Mo=new L,vl=new L,Ki=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xl.copy(t).add(e).multiplyScalar(.5),bo.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(xl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bo),a=bi.dot(this.direction),l=-bi.dot(bo),h=bi.lengthSq(),c=Math.abs(1-o*o),f,u,d,m;if(c>0)if(f=o*l-a,u=o*a-l,m=r*c,f>=0)if(u>=-m)if(u<=m){let _=1/c;f*=_,u*=_,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+h}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+h):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+h);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xl).addScaledVector(bo,u),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);let i=Qn.dot(this.direction),s=Qn.dot(Qn)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,h=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,u=this.origin;return h>=0?(i=(t.min.x-u.x)*h,s=(t.max.x-u.x)*h):(i=(t.max.x-u.x)*h,s=(t.min.x-u.x)*h),c>=0?(r=(t.min.y-u.y)*c,o=(t.max.y-u.y)*c):(r=(t.max.y-u.y)*c,o=(t.min.y-u.y)*c),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,i,s,r){yl.subVectors(e,t),Mo.subVectors(i,t),vl.crossVectors(yl,Mo);let o=this.direction.dot(vl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;bi.subVectors(this.origin,t);let l=a*this.direction.dot(Mo.crossVectors(bi,Mo));if(l<0)return null;let h=a*this.direction.dot(yl.cross(bi));if(h<0||l+h>o)return null;let c=-a*bi.dot(vl);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class n{constructor(t,e,i,s,r,o,a,l,h,c,f,u,d,m,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,h,c,f,u,d,m,_,g)}set(t,e,i,s,r,o,a,l,h,c,f,u,d,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=h,p[6]=c,p[10]=f,p[14]=u,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ss.setFromMatrixColumn(t,0).length(),r=1/Ss.setFromMatrixColumn(t,1).length(),o=1/Ss.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*c,d=o*f,m=a*c,_=a*f;e[0]=l*c,e[4]=-l*f,e[8]=h,e[1]=d+m*h,e[5]=u-_*h,e[9]=-a*l,e[2]=_-u*h,e[6]=m+d*h,e[10]=o*l}else if(t.order==="YXZ"){let u=l*c,d=l*f,m=h*c,_=h*f;e[0]=u+_*a,e[4]=m*a-d,e[8]=o*h,e[1]=o*f,e[5]=o*c,e[9]=-a,e[2]=d*a-m,e[6]=_+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*c,d=l*f,m=h*c,_=h*f;e[0]=u-_*a,e[4]=-o*f,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*c,e[9]=_-u*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*c,d=o*f,m=a*c,_=a*f;e[0]=l*c,e[4]=m*h-d,e[8]=u*h+_,e[1]=l*f,e[5]=_*h+u,e[9]=d*h-m,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*h,m=a*l,_=a*h;e[0]=l*c,e[4]=_-u*f,e[8]=m*f+d,e[1]=f,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=d*f+m,e[10]=u-_*f}else if(t.order==="XZY"){let u=o*l,d=o*h,m=a*l,_=a*h;e[0]=l*c,e[4]=-f,e[8]=h*c,e[1]=u*f+_,e[5]=o*c,e[9]=d*f-m,e[2]=m*f-d,e[6]=a*c,e[10]=_*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jp,t,Qp)}lookAt(t,e,i){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Mi.crossVectors(i,on),Mi.lengthSq()===0&&(Math.abs(i.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Mi.crossVectors(i,on)),Mi.normalize(),wo.crossVectors(on,Mi),s[0]=Mi.x,s[4]=wo.x,s[8]=on.x,s[1]=Mi.y,s[5]=wo.y,s[9]=on.y,s[2]=Mi.z,s[6]=wo.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],h=i[12],c=i[1],f=i[5],u=i[9],d=i[13],m=i[2],_=i[6],g=i[10],p=i[14],b=i[3],x=i[7],y=i[11],E=i[15],S=s[0],A=s[4],P=s[8],v=s[12],M=s[1],C=s[5],U=s[9],N=s[13],F=s[2],X=s[6],z=s[10],q=s[14],H=s[3],ot=s[7],ft=s[11],dt=s[15];return r[0]=o*S+a*M+l*F+h*H,r[4]=o*A+a*C+l*X+h*ot,r[8]=o*P+a*U+l*z+h*ft,r[12]=o*v+a*N+l*q+h*dt,r[1]=c*S+f*M+u*F+d*H,r[5]=c*A+f*C+u*X+d*ot,r[9]=c*P+f*U+u*z+d*ft,r[13]=c*v+f*N+u*q+d*dt,r[2]=m*S+_*M+g*F+p*H,r[6]=m*A+_*C+g*X+p*ot,r[10]=m*P+_*U+g*z+p*ft,r[14]=m*v+_*N+g*q+p*dt,r[3]=b*S+x*M+y*F+E*H,r[7]=b*A+x*C+y*X+E*ot,r[11]=b*P+x*U+y*z+E*ft,r[15]=b*v+x*N+y*q+E*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],f=t[6],u=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*h*f-r*a*u+i*h*u+s*a*d-i*l*d)+_*(+e*l*d-e*h*u+r*o*u-s*o*d+s*h*c-r*l*c)+g*(+e*h*f-e*a*d-r*o*f+i*o*d+r*a*c-i*h*c)+p*(-s*a*c-e*l*f+e*a*u+s*o*f-i*o*u+i*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],f=t[9],u=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],b=f*g*h-_*u*h+_*l*d-a*g*d-f*l*p+a*u*p,x=m*u*h-c*g*h-m*l*d+o*g*d+c*l*p-o*u*p,y=c*_*h-m*f*h+m*a*d-o*_*d-c*a*p+o*f*p,E=m*f*l-c*_*l-m*a*u+o*_*u+c*a*g-o*f*g,S=e*b+i*x+s*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return t[0]=b*A,t[1]=(_*u*r-f*g*r-_*s*d+i*g*d+f*s*p-i*u*p)*A,t[2]=(a*g*r-_*l*r+_*s*h-i*g*h-a*s*p+i*l*p)*A,t[3]=(f*l*r-a*u*r-f*s*h+i*u*h+a*s*d-i*l*d)*A,t[4]=x*A,t[5]=(c*g*r-m*u*r+m*s*d-e*g*d-c*s*p+e*u*p)*A,t[6]=(m*l*r-o*g*r-m*s*h+e*g*h+o*s*p-e*l*p)*A,t[7]=(o*u*r-c*l*r+c*s*h-e*u*h-o*s*d+e*l*d)*A,t[8]=y*A,t[9]=(m*f*r-c*_*r-m*i*d+e*_*d+c*i*p-e*f*p)*A,t[10]=(o*_*r-m*a*r+m*i*h-e*_*h-o*i*p+e*a*p)*A,t[11]=(c*a*r-o*f*r-c*i*h+e*f*h+o*i*d-e*a*d)*A,t[12]=E*A,t[13]=(c*_*s-m*f*s+m*i*u-e*_*u-c*i*g+e*f*g)*A,t[14]=(m*a*s-o*_*s-m*i*l+e*_*l+o*i*g-e*a*g)*A,t[15]=(o*f*s-c*a*s+c*i*l-e*f*l-o*i*u+e*a*u)*A,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+i,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+i,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,f=a+a,u=r*h,d=r*c,m=r*f,_=o*c,g=o*f,p=a*f,b=l*h,x=l*c,y=l*f,E=i.x,S=i.y,A=i.z;return s[0]=(1-(_+p))*E,s[1]=(d+y)*E,s[2]=(m-x)*E,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(u+p))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+x)*A,s[9]=(g-b)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ss.set(s[0],s[1],s[2]).length(),o=Ss.set(s[4],s[5],s[6]).length(),a=Ss.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ln.copy(this);let h=1/r,c=1/o,f=1/a;return Ln.elements[0]*=h,Ln.elements[1]*=h,Ln.elements[2]*=h,Ln.elements[4]*=c,Ln.elements[5]*=c,Ln.elements[6]*=c,Ln.elements[8]*=f,Ln.elements[9]*=f,Ln.elements[10]*=f,e.setFromRotationMatrix(Ln),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=ri){let l=this.elements,h=2*r/(e-t),c=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),d,m;if(a===ri)d=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Jo)d=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=c,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ri){let l=this.elements,h=1/(e-t),c=1/(i-s),f=1/(o-r),u=(e+t)*h,d=(i+s)*c,m,_;if(a===ri)m=(o+r)*f,_=-2*f;else if(a===Jo)m=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ss=new L,Ln=new le,jp=new L(0,0,0),Qp=new L(1,1,1),Mi=new L,wo=new L,on=new L,Tu=new le,Eu=new cn,bn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kp=0,Au=new L,Ts=new cn,Kn=new le,So=new L,yr=new L,t0=new L,e0=new cn,Ru=new L(1,0,0),Cu=new L(0,1,0),Pu=new L(0,0,1),Iu={type:"added"},n0={type:"removed"},Es={type:"childadded",child:null},bl={type:"childremoved",child:null},qe=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new bn,i=new cn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new $t}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(t,e){return Ts.setFromAxisAngle(t,e),this.quaternion.premultiply(Ts),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?So.copy(t):So.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(yr,So,this.up):Kn.lookAt(So,yr,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(Kn),this.quaternion.premultiply(Ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Es.child=t,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(n0),bl.child=t,this.dispatchEvent(bl),bl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Es.child=t,this.dispatchEvent(Es),Es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,t,t0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let h in a){let c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};qe.DEFAULT_UP=new L(0,1,0);qe.DEFAULT_MATRIX_AUTO_UPDATE=!0;qe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new L,ti=new L,Ml=new L,ei=new L,As=new L,Rs=new L,Lu=new L,wl=new L,Sl=new L,Tl=new L,El=new he,Al=new he,Rl=new he,Yi=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),ti.subVectors(i,e),Ml.subVectors(t,e);let o=Dn.dot(Dn),a=Dn.dot(ti),l=Dn.dot(Ml),h=ti.dot(ti),c=ti.dot(Ml),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(h*l-a*c)*u,m=(o*c-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ei)===null?!1:ei.x>=0&&ei.y>=0&&ei.x+ei.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ei.x),l.addScaledVector(o,ei.y),l.addScaledVector(a,ei.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return El.setScalar(0),Al.setScalar(0),Rl.setScalar(0),El.fromBufferAttribute(t,e),Al.fromBufferAttribute(t,i),Rl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(El,r.x),o.addScaledVector(Al,r.y),o.addScaledVector(Rl,r.z),o}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),ti.subVectors(t,e),Dn.cross(ti).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),ti.subVectors(this.a,this.b),Dn.cross(ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;As.subVectors(s,i),Rs.subVectors(r,i),wl.subVectors(t,i);let l=As.dot(wl),h=Rs.dot(wl);if(l<=0&&h<=0)return e.copy(i);Sl.subVectors(t,s);let c=As.dot(Sl),f=Rs.dot(Sl);if(c>=0&&f<=c)return e.copy(s);let u=l*f-c*h;if(u<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(i).addScaledVector(As,o);Tl.subVectors(t,r);let d=As.dot(Tl),m=Rs.dot(Tl);if(m>=0&&d<=m)return e.copy(r);let _=d*h-l*m;if(_<=0&&h>=0&&m<=0)return a=h/(h-m),e.copy(i).addScaledVector(Rs,a);let g=c*m-d*f;if(g<=0&&f-c>=0&&d-m>=0)return Lu.subVectors(r,s),a=(f-c)/(f-c+(d-m)),e.copy(s).addScaledVector(Lu,a);let p=1/(g+_+u);return o=_*p,a=u*p,e.copy(i).addScaledVector(As,o).addScaledVector(Rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},To={h:0,s:0,l:0};function Cl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=ne.workingColorSpace){if(t=vh(t,1),e=Pe(e,0,1),i=Pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Cl(o,r,t+1/3),this.g=Cl(o,r,t),this.b=Cl(o,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=Bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=oi(t.r),this.g=oi(t.g),this.b=oi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ne.fromWorkingColorSpace(We.copy(this),t),Math.round(Pe(We.r*255,0,255))*65536+Math.round(Pe(We.g*255,0,255))*256+Math.round(Pe(We.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(We.copy(this),e);let i=We.r,s=We.g,r=We.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,h,c=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=c<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=Xe){ne.fromWorkingColorSpace(We.copy(this),t);let e=We.r,i=We.g,s=We.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(To);let i=Er(wi.h,To.h,e),s=Er(wi.s,To.s,e),r=Er(wi.l,To.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new jt;jt.NAMES=Bf;var i0=0,Ci=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=os(),this.name="",this.blending=ks,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ys,this.stencilZFail=ys,this.stencilZPass=ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ks&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==ql&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==zs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ys&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ys&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ys&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends Ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=wf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new L,Eo=new nt,Be=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=mu,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Eo.fromBufferAttribute(this,e),Eo.applyMatrix3(t),this.setXY(e,Eo.x,Eo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Ds(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=$e(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),i=$e(i,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mu&&(t.usage=this.usage),t}};var ta=class extends Be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ea=class extends Be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Xt=class extends Be{constructor(t,e,i){super(new Float32Array(t),e,i)}},s0=0,vn=new le,Pl=new qe,Cs=new L,an=new tn,vr=new tn,ke=new L,_e=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Of(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $t().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,i){return vn.makeTranslation(t,e,i),this.applyMatrix4(vn),this}scale(t,e,i){return vn.makeScale(t,e,i),this.applyMatrix4(vn),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];an.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(an.min,vr.min),an.expandByPoint(ke),ke.addVectors(an.max,vr.max),an.expandByPoint(ke)):(an.expandByPoint(vr.min),an.expandByPoint(vr.max))}an.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)ke.fromBufferAttribute(a,h),l&&(Cs.fromBufferAttribute(t,h),ke.add(Cs)),s=Math.max(s,i.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Be(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new L,l[P]=new L;let h=new L,c=new L,f=new L,u=new nt,d=new nt,m=new nt,_=new L,g=new L;function p(P,v,M){h.fromBufferAttribute(i,P),c.fromBufferAttribute(i,v),f.fromBufferAttribute(i,M),u.fromBufferAttribute(r,P),d.fromBufferAttribute(r,v),m.fromBufferAttribute(r,M),c.sub(h),f.sub(h),d.sub(u),m.sub(u);let C=1/(d.x*m.y-m.x*d.y);isFinite(C)&&(_.copy(c).multiplyScalar(m.y).addScaledVector(f,-d.y).multiplyScalar(C),g.copy(f).multiplyScalar(d.x).addScaledVector(c,-m.x).multiplyScalar(C),a[P].add(_),a[v].add(_),a[M].add(_),l[P].add(g),l[v].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let P=0,v=b.length;P<v;++P){let M=b[P],C=M.start,U=M.count;for(let N=C,F=C+U;N<F;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let x=new L,y=new L,E=new L,S=new L;function A(P){E.fromBufferAttribute(s,P),S.copy(E);let v=a[P];x.copy(v),x.sub(E.multiplyScalar(E.dot(v))).normalize(),y.crossVectors(S,v);let C=y.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,C)}for(let P=0,v=b.length;P<v;++P){let M=b[P],C=M.start,U=M.count;for(let N=C,F=C+U;N<F;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new L,r=new L,o=new L,a=new L,l=new L,h=new L,c=new L,f=new L;if(t)for(let u=0,d=t.count;u<d;u+=3){let m=t.getX(u+0),_=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,g),a.add(c),l.add(c),h.add(c),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),c.subVectors(o,r),f.subVectors(s,r),c.cross(f),i.setXYZ(u+0,c.x,c.y,c.z),i.setXYZ(u+1,c.x,c.y,c.z),i.setXYZ(u+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,l){let h=a.array,c=a.itemSize,f=a.normalized,u=new h.constructor(l.length*c),d=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*c;for(let p=0;p<c;p++)u[m++]=h[d++]}return new Be(u,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,i);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let c=0,f=h.length;c<f;c++){let u=h[c],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let f=0,u=h.length;f<u;f++){let d=h[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],f=r[h];for(let u=0,d=f.length;u<d;u++)c.push(f[u].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,c=o.length;h<c;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Du=new le,Vi=new Ki,Ao=new Xs,Uu=new L,Ro=new L,Co=new L,Po=new L,Il=new L,Io=new L,Nu=new L,Lo=new L,se=class extends qe{constructor(t=new _e,e=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=a[l],f=r[l];c!==0&&(Il.fromBufferAttribute(f,t),o?Io.addScaledVector(Il,c):Io.addScaledVector(Il.sub(e),c))}e.add(Io)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ao.copy(i.boundingSphere),Ao.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Ao.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Ao,Uu)===null||Vi.origin.distanceToSquared(Uu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),x=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,E=x;y<E;y+=3){let S=a.getX(y),A=a.getX(y+1),P=a.getX(y+2);s=Do(this,p,t,i,h,c,f,S,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let b=a.getX(g),x=a.getX(g+1),y=a.getX(g+2);s=Do(this,o,t,i,h,c,f,b,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){let g=u[m],p=o[g.materialIndex],b=Math.max(g.start,d.start),x=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=b,E=x;y<E;y+=3){let S=y,A=y+1,P=y+2;s=Do(this,p,t,i,h,c,f,S,A,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){let b=g,x=g+1,y=g+2;s=Do(this,o,t,i,h,c,f,b,x,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function r0(n,t,e,i,s,r,o,a){let l;if(t.side===Oe?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;Lo.copy(a),Lo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Lo);return h<e.near||h>e.far?null:{distance:h,point:Lo.clone(),object:n}}function Do(n,t,e,i,s,r,o,a,l,h){n.getVertexPosition(a,Ro),n.getVertexPosition(l,Co),n.getVertexPosition(h,Po);let c=r0(n,t,e,i,Ro,Co,Po,Nu);if(c){let f=new L;Yi.getBarycoord(Nu,Ro,Co,Po,f),s&&(c.uv=Yi.getInterpolatedAttribute(s,a,l,h,f,new nt)),r&&(c.uv1=Yi.getInterpolatedAttribute(r,a,l,h,f,new nt)),o&&(c.normal=Yi.getInterpolatedAttribute(o,a,l,h,f,new L),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let u={a,b:l,c:h,normal:new L,materialIndex:0};Yi.getNormal(Ro,Co,Po,u.normal),c.face=u,c.barycoord=f}return c}var ts=class n extends _e{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],c=[],f=[],u=0,d=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(f,2));function m(_,g,p,b,x,y,E,S,A,P,v){let M=y/A,C=E/P,U=y/2,N=E/2,F=S/2,X=A+1,z=P+1,q=0,H=0,ot=new L;for(let ft=0;ft<z;ft++){let dt=ft*C-N;for(let Lt=0;Lt<X;Lt++){let Qt=Lt*M-U;ot[_]=Qt*b,ot[g]=dt*x,ot[p]=F,h.push(ot.x,ot.y,ot.z),ot[_]=0,ot[g]=0,ot[p]=S>0?1:-1,c.push(ot.x,ot.y,ot.z),f.push(Lt/A),f.push(1-ft/P),q+=1}}for(let ft=0;ft<P;ft++)for(let dt=0;dt<A;dt++){let Lt=u+dt+X*ft,Qt=u+dt+X*(ft+1),J=u+(dt+1)+X*(ft+1),st=u+(dt+1)+X*ft;l.push(Lt,Qt,st),l.push(Qt,J,st),H+=6}a.addGroup(d,H,v),d+=H,u+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){let t={};for(let e=0;e<n.length;e++){let i=qs(n[e]);for(let s in i)t[s]=i[s]}return t}function o0(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var a0={clone:qs,merge:Ze},l0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends Ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l0,this.fragmentShader=c0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=o0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},na=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Si=new L,ku=new nt,Fu=new nt,Fe=class extends na{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Fu),e.subVectors(Fu,ku)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Tr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/h,s*=o.width/l,i*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ps=-90,Is=1,Dc=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Fe(Ps,Is,t,e);s.layers=this.layers,this.add(s);let r=new Fe(Ps,Is,t,e);r.layers=this.layers,this.add(r);let o=new Fe(Ps,Is,t,e);o.layers=this.layers,this.add(o);let a=new Fe(Ps,Is,t,e);a.layers=this.layers,this.add(a);let l=new Fe(Ps,Is,t,e);l.layers=this.layers,this.add(l);let h=new Fe(Ps,Is,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,c]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,c),t.setRenderTarget(f,u,d),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ia=class extends ln{constructor(t,e,i,s,r,o,a,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Vs,super(t,e,i,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Uc=class extends ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ia(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Oe,blending:Ei});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Hn),new Dc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Ll=new L,h0=new L,u0=new $t,Ke=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ll.subVectors(i,e).cross(h0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ll),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||u0.getNormalMatrix(t),s=this.coplanarPoint(Ll).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Hi=new Xs,Uo=new L,Ur=class{constructor(t=new Ke,e=new Ke,i=new Ke,s=new Ke,r=new Ke,o=new Ke){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri){let i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],f=s[6],u=s[7],d=s[8],m=s[9],_=s[10],g=s[11],p=s[12],b=s[13],x=s[14],y=s[15];if(i[0].setComponents(l-r,u-h,g-d,y-p).normalize(),i[1].setComponents(l+r,u+h,g+d,y+p).normalize(),i[2].setComponents(l+o,u+c,g+m,y+b).normalize(),i[3].setComponents(l-o,u-c,g-m,y-b).normalize(),i[4].setComponents(l-a,u-f,g-_,y-x).normalize(),e===ri)i[5].setComponents(l+a,u+f,g+_,y+x).normalize();else if(e===Jo)i[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Vf(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function f0(n){let t=new WeakMap;function e(a,l){let h=a.array,c=a.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,h,c),a.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,h){let c=l.array,f=l.updateRanges;if(n.bindBuffer(h,a),f.length===0)n.bufferSubData(h,0,c);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],_=f[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,f[u]=_)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let _=f[d];n.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var Wn=class n extends _e{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),h=a+1,c=l+1,f=t/a,u=e/l,d=[],m=[],_=[],g=[];for(let p=0;p<c;p++){let b=p*u-o;for(let x=0;x<h;x++){let y=x*f-r;m.push(y,-b,0),_.push(0,0,1),g.push(x/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let x=b+h*p,y=b+h*(p+1),E=b+1+h*(p+1),S=b+1+h*p;d.push(x,y,S),d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},d0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p0=`#ifdef USE_ALPHAHASH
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
#endif`,m0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b0=`#ifdef USE_BATCHING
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
#endif`,M0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E0=`#ifdef USE_IRIDESCENCE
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
#endif`,A0=`#ifdef USE_BUMPMAP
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
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,P0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k0=`#define PI 3.141592653589793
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
} // validated`,F0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O0=`vec3 transformedNormal = objectNormal;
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
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",W0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X0=`#ifdef USE_ENVMAP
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
#endif`,q0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,$0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tm=`#ifdef USE_GRADIENTMAP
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
}`,em=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sm=`uniform bool receiveShadow;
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
#endif`,rm=`#ifdef USE_ENVMAP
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
#endif`,om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hm=`PhysicalMaterial material;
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
#endif`,um=`struct PhysicalMaterial {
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
}`,fm=`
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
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
#endif`,pm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mm=`#if defined( USE_POINTS_UV )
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
#endif`,wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Im=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Nm=`#ifdef USE_NORMALMAP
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
#endif`,km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ym=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jm=`float getShadowMask() {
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
}`,Qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Km=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,yg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,Tg=`uniform vec3 diffuse;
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
}`,Eg=`#include <common>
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define PHONG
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
}`,kg=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define TOON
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
}`,Bg=`#define TOON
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
}`,zg=`uniform float size;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:d0,alphahash_pars_fragment:p0,alphamap_fragment:m0,alphamap_pars_fragment:g0,alphatest_fragment:_0,alphatest_pars_fragment:x0,aomap_fragment:y0,aomap_pars_fragment:v0,batching_pars_vertex:b0,batching_vertex:M0,begin_vertex:w0,beginnormal_vertex:S0,bsdfs:T0,iridescence_fragment:E0,bumpmap_pars_fragment:A0,clipping_planes_fragment:R0,clipping_planes_pars_fragment:C0,clipping_planes_pars_vertex:P0,clipping_planes_vertex:I0,color_fragment:L0,color_pars_fragment:D0,color_pars_vertex:U0,color_vertex:N0,common:k0,cube_uv_reflection_fragment:F0,defaultnormal_vertex:O0,displacementmap_pars_vertex:B0,displacementmap_vertex:z0,emissivemap_fragment:V0,emissivemap_pars_fragment:H0,colorspace_fragment:G0,colorspace_pars_fragment:W0,envmap_fragment:X0,envmap_common_pars_fragment:q0,envmap_pars_fragment:Y0,envmap_pars_vertex:$0,envmap_physical_pars_fragment:rm,envmap_vertex:Z0,fog_vertex:J0,fog_pars_vertex:j0,fog_fragment:Q0,fog_pars_fragment:K0,gradientmap_pars_fragment:tm,lightmap_pars_fragment:em,lights_lambert_fragment:nm,lights_lambert_pars_fragment:im,lights_pars_begin:sm,lights_toon_fragment:om,lights_toon_pars_fragment:am,lights_phong_fragment:lm,lights_phong_pars_fragment:cm,lights_physical_fragment:hm,lights_physical_pars_fragment:um,lights_fragment_begin:fm,lights_fragment_maps:dm,lights_fragment_end:pm,logdepthbuf_fragment:mm,logdepthbuf_pars_fragment:gm,logdepthbuf_pars_vertex:_m,logdepthbuf_vertex:xm,map_fragment:ym,map_pars_fragment:vm,map_particle_fragment:bm,map_particle_pars_fragment:Mm,metalnessmap_fragment:wm,metalnessmap_pars_fragment:Sm,morphinstance_vertex:Tm,morphcolor_vertex:Em,morphnormal_vertex:Am,morphtarget_pars_vertex:Rm,morphtarget_vertex:Cm,normal_fragment_begin:Pm,normal_fragment_maps:Im,normal_pars_fragment:Lm,normal_pars_vertex:Dm,normal_vertex:Um,normalmap_pars_fragment:Nm,clearcoat_normal_fragment_begin:km,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Om,iridescence_pars_fragment:Bm,opaque_fragment:zm,packing:Vm,premultiplied_alpha_fragment:Hm,project_vertex:Gm,dithering_fragment:Wm,dithering_pars_fragment:Xm,roughnessmap_fragment:qm,roughnessmap_pars_fragment:Ym,shadowmap_pars_fragment:$m,shadowmap_pars_vertex:Zm,shadowmap_vertex:Jm,shadowmask_pars_fragment:jm,skinbase_vertex:Qm,skinning_pars_vertex:Km,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:_g,depth_vert:xg,depth_frag:yg,distanceRGBA_vert:vg,distanceRGBA_frag:bg,equirect_vert:Mg,equirect_frag:wg,linedashed_vert:Sg,linedashed_frag:Tg,meshbasic_vert:Eg,meshbasic_frag:Ag,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ug,meshphong_frag:Ng,meshphysical_vert:kg,meshphysical_frag:Fg,meshtoon_vert:Og,meshtoon_frag:Bg,points_vert:zg,points_frag:Vg,shadow_vert:Hg,shadow_frag:Gg,sprite_vert:Wg,sprite_frag:Xg},pt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Vn={basic:{uniforms:Ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Ze([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Ze([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Ze([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new jt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Ze([pt.points,pt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Ze([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Ze([pt.common,pt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Ze([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Ze([pt.sprite,pt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Ze([pt.common,pt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Ze([pt.lights,pt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Vn.physical={uniforms:Ze([Vn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var No={r:0,b:0,g:0},Gi=new bn,qg=new le;function Yg(n,t,e,i,s,r,o){let a=new jt(0),l=r===!0?0:1,h,c,f=null,u=0,d=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function _(b){let x=!1,y=m(b);y===null?p(a,l):y&&y.isColor&&(p(y,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){let y=m(x);y&&(y.isCubeTexture||y.mapping===Sa)?(c===void 0&&(c=new se(new ts(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:qs(Vn.backgroundCube.uniforms),vertexShader:Vn.backgroundCube.vertexShader,fragmentShader:Vn.backgroundCube.fragmentShader,side:Oe,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Gi.copy(x.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qg.makeRotationFromEuler(Gi)),c.material.toneMapped=ne.getTransfer(y.colorSpace)!==ce,(f!==y||u!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new se(new Wn(2,2),new Gn({name:"BackgroundMaterial",uniforms:qs(Vn.background.uniforms),vertexShader:Vn.background.vertexShader,fragmentShader:Vn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.toneMapped=ne.getTransfer(y.colorSpace)!==ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||u!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,f=y,u=y.version,d=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null))}function p(b,x){b.getRGB(No,zf(n)),i.buffers.color.setClear(No.r,No.g,No.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:g}}function $g(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(M,C,U,N,F){let X=!1,z=f(N,U,C);r!==z&&(r=z,h(r.object)),X=d(M,N,U,F),X&&m(M,N,U,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,C,U,N),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function h(M){return n.bindVertexArray(M)}function c(M){return n.deleteVertexArray(M)}function f(M,C,U){let N=U.wireframe===!0,F=i[M.id];F===void 0&&(F={},i[M.id]=F);let X=F[C.id];X===void 0&&(X={},F[C.id]=X);let z=X[N];return z===void 0&&(z=u(l()),X[N]=z),z}function u(M){let C=[],U=[],N=[];for(let F=0;F<e;F++)C[F]=0,U[F]=0,N[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function d(M,C,U,N){let F=r.attributes,X=C.attributes,z=0,q=U.getAttributes();for(let H in q)if(q[H].location>=0){let ft=F[H],dt=X[H];if(dt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(dt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(dt=M.instanceColor)),ft===void 0||ft.attribute!==dt||dt&&ft.data!==dt.data)return!0;z++}return r.attributesNum!==z||r.index!==N}function m(M,C,U,N){let F={},X=C.attributes,z=0,q=U.getAttributes();for(let H in q)if(q[H].location>=0){let ft=X[H];ft===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));let dt={};dt.attribute=ft,ft&&ft.data&&(dt.data=ft.data),F[H]=dt,z++}r.attributes=F,r.attributesNum=z,r.index=N}function _(){let M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function g(M){p(M,0)}function p(M,C){let U=r.newAttributes,N=r.enabledAttributes,F=r.attributeDivisors;U[M]=1,N[M]===0&&(n.enableVertexAttribArray(M),N[M]=1),F[M]!==C&&(n.vertexAttribDivisor(M,C),F[M]=C)}function b(){let M=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==M[U]&&(n.disableVertexAttribArray(U),C[U]=0)}function x(M,C,U,N,F,X,z){z===!0?n.vertexAttribIPointer(M,C,U,F,X):n.vertexAttribPointer(M,C,U,N,F,X)}function y(M,C,U,N){_();let F=N.attributes,X=U.getAttributes(),z=C.defaultAttributeValues;for(let q in X){let H=X[q];if(H.location>=0){let ot=F[q];if(ot===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(ot=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(ot=M.instanceColor)),ot!==void 0){let ft=ot.normalized,dt=ot.itemSize,Lt=t.get(ot);if(Lt===void 0)continue;let Qt=Lt.buffer,J=Lt.type,st=Lt.bytesPerElement,Mt=J===n.INT||J===n.UNSIGNED_INT||ot.gpuType===ph;if(ot.isInterleavedBufferAttribute){let lt=ot.data,Nt=lt.stride,Ht=ot.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<H.locationSize;zt++)p(H.location+zt,lt.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<H.locationSize;zt++)g(H.location+zt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let zt=0;zt<H.locationSize;zt++)x(H.location+zt,dt/H.locationSize,J,ft,Nt*st,(Ht+dt/H.locationSize*zt)*st,Mt)}else{if(ot.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)p(H.location+lt,ot.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let lt=0;lt<H.locationSize;lt++)g(H.location+lt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let lt=0;lt<H.locationSize;lt++)x(H.location+lt,dt/H.locationSize,J,ft,dt*st,dt/H.locationSize*lt*st,Mt)}}else if(z!==void 0){let ft=z[q];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(H.location,ft);break;case 3:n.vertexAttrib3fv(H.location,ft);break;case 4:n.vertexAttrib4fv(H.location,ft);break;default:n.vertexAttrib1fv(H.location,ft)}}}}b()}function E(){P();for(let M in i){let C=i[M];for(let U in C){let N=C[U];for(let F in N)c(N[F].object),delete N[F];delete C[U]}delete i[M]}}function S(M){if(i[M.id]===void 0)return;let C=i[M.id];for(let U in C){let N=C[U];for(let F in N)c(N[F].object),delete N[F];delete C[U]}delete i[M.id]}function A(M){for(let C in i){let U=i[C];if(U[M.id]===void 0)continue;let N=U[M.id];for(let F in N)c(N[F].object),delete N[F];delete U[M.id]}}function P(){v(),o=!0,r!==s&&(r=s,h(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:v,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:b}}function Zg(n,t,e){let i;function s(h){i=h}function r(h,c){n.drawArrays(i,h,c),e.update(c,i,1)}function o(h,c,f){f!==0&&(n.drawArraysInstanced(i,h,c,f),e.update(c,i,f))}function a(h,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,c,0,f);let d=0;for(let m=0;m<f;m++)d+=c[m];e.update(d,i,1)}function l(h,c,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<h.length;m++)o(h[m],c[m],u[m]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,c,0,u,0,f);let m=0;for(let _=0;_<f;_++)m+=c[_]*u[_];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Un&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let P=A===qr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==si&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function jg(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ke,a=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=c(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?c(null):h();else{let b=r?0:i,x=b*4,y=p.clippingState||null;l.value=y,y=c(m,u,x,d);for(let E=0;E!==x;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,u,d,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=d+_*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)o.copy(f[x]).applyMatrix4(b,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function Qg(n){let t=new WeakMap;function e(o,a){return a===tc?o.mapping=Vs:a===ec&&(o.mapping=Hs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tc||a===ec)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Uc(l.height);return h.fromEquirectangularTexture(n,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Pi=class extends na{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Us=4,Ou=[.125,.215,.35,.446,.526,.582],$i=20,Dl=new Pi,Bu=new jt,Ul=null,Nl=0,kl=0,Fl=!1,Xi=(1+Math.sqrt(5))/2,Ls=1/Xi,zu=[new L(-Xi,Ls,0),new L(Xi,Ls,0),new L(-Ls,0,Xi),new L(Ls,0,Xi),new L(0,Xi,-Ls),new L(0,Xi,Ls),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Ys=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Nl,kl),this._renderer.xr.enabled=Fl,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vs||t.mapping===Hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),kl=this._renderer.getActiveMipmapLevel(),Fl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Hn,minFilter:Hn,generateMipmaps:!1,type:qr,format:Un,colorSpace:tr,depthBuffer:!1},s=Vu(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vu(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Kg(r)),this._blurMaterial=t1(r,t,e)}return s}_compileMaterial(t){let e=new se(this._lodPlanes[0],t);this._renderer.compile(e,Dl)}_sceneToCubeUV(t,e,i,s){let a=new Fe(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,u=c.toneMapping;c.getClearColor(Bu),c.toneMapping=Ai,c.autoClear=!1;let d=new Mn({name:"PMREM.Background",side:Oe,depthWrite:!1,depthTest:!1}),m=new se(new ts,d),_=!1,g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(Bu),_=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(a.up.set(0,l[p],0),a.lookAt(h[p],0,0)):b===1?(a.up.set(0,0,l[p]),a.lookAt(0,h[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,h[p]));let x=this._cubeSize;ko(s,b*x,p>2?x:0,x,x),c.setRenderTarget(s),_&&c.render(m,a),c.render(t,a)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=u,c.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Vs||t.mapping===Hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hu());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new se(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ko(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Dl)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=zu[(s-r-1)%zu.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new se(this._lodPlanes[s],h),u=h.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*$i-1),_=r/m,g=isFinite(r)?1+Math.floor(c*_):$i;g>$i&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$i}`);let p=[],b=0;for(let A=0;A<$i;++A){let P=A/_,v=Math.exp(-P*P/2);p.push(v),A===0?b+=v:A<g&&(b+=2*v)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);let{_lodMax:x}=this;u.dTheta.value=m,u.mipInt.value=x-i;let y=this._sizeLods[s],E=3*y*(s>x-Us?s-x+Us:0),S=4*(this._cubeSize-y);ko(e,E,S,3*y,2*y),l.setRenderTarget(e),l.render(f,Dl)}};function Kg(n){let t=[],e=[],i=[],s=n,r=n-Us+1+Ou.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>n-Us?l=Ou[o-n+Us-1]:o===0&&(l=0),i.push(l);let h=1/(a-2),c=-h,f=1+h,u=[c,c,f,c,f,f,c,c,f,f,c,f],d=6,m=6,_=3,g=2,p=1,b=new Float32Array(_*m*d),x=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let S=0;S<d;S++){let A=S%3*2/3-1,P=S>2?0:-1,v=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];b.set(v,_*m*S),x.set(u,g*m*S);let M=[S,S,S,S,S,S];y.set(M,p*m*S)}let E=new _e;E.setAttribute("position",new Be(b,_)),E.setAttribute("uv",new Be(x,g)),E.setAttribute("faceIndex",new Be(y,p)),t.push(E),s>Us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vu(n,t,e){let i=new ci(n,t,e);return i.texture.mapping=Sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ko(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function t1(n,t,e){let i=new Float32Array($i),s=new L(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Hu(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Gu(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function e1(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){let l=a.mapping,h=l===tc||l===ec,c=l===Vs||l===Hs;if(h||c){let f=t.get(a),u=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ys(n)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return h&&d&&d.height>0||c&&d&&s(d)?(e===null&&(e=new Ys(n)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function n1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function i1(n,t,e,i){let s={},r=new WeakMap;function o(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let _=u.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(f,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],n.ARRAY_BUFFER);let d=f.morphAttributes;for(let m in d){let _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],n.ARRAY_BUFFER)}}function h(f){let u=[],d=f.index,m=f.attributes.position,_=0;if(d!==null){let b=d.array;_=d.version;for(let x=0,y=b.length;x<y;x+=3){let E=b[x+0],S=b[x+1],A=b[x+2];u.push(E,S,S,A,A,E)}}else if(m!==void 0){let b=m.array;_=m.version;for(let x=0,y=b.length/3-1;x<y;x+=3){let E=x+0,S=x+1,A=x+2;u.push(E,S,S,A,A,E)}}else return;let g=new(Of(u)?ea:ta)(u,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function c(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:c}}function s1(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*o),e.update(d,i,1)}function h(u,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,u*o,m),e.update(d,i,m))}function c(u,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,i,1)}function f(u,d,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)h(u[p]/o,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,u,0,_,0,m);let p=0;for(let b=0;b<m;b++)p+=d[b]*_[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=f}function r1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function o1(n,t,e){let i=new WeakMap,s=new he;function r(o,a,l){let h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=c!==void 0?c.length:0,u=i.get(a);if(u===void 0||u.count!==f){let v=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let y=a.attributes.position.count*x,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*E*4*f),A=new Ko(S,y,E,f);A.type=si,A.needsUpdate=!0;let P=x*4;for(let M=0;M<f;M++){let C=g[M],U=p[M],N=b[M],F=y*E*4*M;for(let X=0;X<C.count;X++){let z=X*P;d===!0&&(s.fromBufferAttribute(C,X),S[F+z+0]=s.x,S[F+z+1]=s.y,S[F+z+2]=s.z,S[F+z+3]=0),m===!0&&(s.fromBufferAttribute(U,X),S[F+z+4]=s.x,S[F+z+5]=s.y,S[F+z+6]=s.z,S[F+z+7]=0),_===!0&&(s.fromBufferAttribute(N,X),S[F+z+8]=s.x,S[F+z+9]=s.y,S[F+z+10]=s.z,S[F+z+11]=N.itemSize===4?s.w:1)}}u={count:f,texture:A,size:new nt(y,E)},i.set(a,u),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let _=0;_<h.length;_++)d+=h[_];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function a1(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,c=l.geometry,f=t.get(l,c);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var sa=class extends ln{constructor(t,e,i,s,r,o,a,l,h,c=Fs){if(c!==Fs&&c!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&c===Fs&&(i=Qi),i===void 0&&c===Ws&&(i=Gs),super(null,s,r,o,a,l,c,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Hf=new ln,Wu=new sa(1,1),Gf=new Ko,Wf=new Lc,Xf=new ia,Xu=[],qu=[],Yu=new Float32Array(16),$u=new Float32Array(9),Zu=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Xu[s];if(r===void 0&&(r=new Float32Array(s),Xu[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ie(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ea(n,t){let e=qu[t];e===void 0&&(e=new Int32Array(t),qu[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function l1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function c1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function h1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function u1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function f1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;Zu.set(i),n.uniformMatrix2fv(this.addr,!1,Zu),Le(e,i)}}function d1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;$u.set(i),n.uniformMatrix3fv(this.addr,!1,$u),Le(e,i)}}function p1(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ie(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,i))return;Yu.set(i),n.uniformMatrix4fv(this.addr,!1,Yu),Le(e,i)}}function m1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function g1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function _1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function x1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function y1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function v1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function b1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function M1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function w1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Wu.compareFunction=kf,r=Wu):r=Hf,e.setTexture2D(t||r,s)}function S1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Wf,s)}function T1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Xf,s)}function E1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Gf,s)}function A1(n){switch(n){case 5126:return l1;case 35664:return c1;case 35665:return h1;case 35666:return u1;case 35674:return f1;case 35675:return d1;case 35676:return p1;case 5124:case 35670:return m1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return x1;case 5125:return y1;case 36294:return v1;case 36295:return b1;case 36296:return M1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}function R1(n,t){n.uniform1fv(this.addr,t)}function C1(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function P1(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function I1(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function L1(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function D1(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function U1(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function N1(n,t){n.uniform1iv(this.addr,t)}function k1(n,t){n.uniform2iv(this.addr,t)}function F1(n,t){n.uniform3iv(this.addr,t)}function O1(n,t){n.uniform4iv(this.addr,t)}function B1(n,t){n.uniform1uiv(this.addr,t)}function z1(n,t){n.uniform2uiv(this.addr,t)}function V1(n,t){n.uniform3uiv(this.addr,t)}function H1(n,t){n.uniform4uiv(this.addr,t)}function G1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Hf,r[o])}function W1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Wf,r[o])}function X1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Xf,r[o])}function q1(n,t,e){let i=this.cache,s=t.length,r=Ea(e,s);Ie(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Gf,r[o])}function Y1(n){switch(n){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return k1;case 35668:case 35672:return F1;case 35669:case 35673:return O1;case 5125:return B1;case 36294:return z1;case 36295:return V1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}var Nc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=A1(e.type)}},kc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Y1(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Ol=/(\w+)(\])?(\[|\.)?/g;function Ju(n,t){n.seq.push(t),n.map[t.id]=t}function $1(n,t,e){let i=n.name,s=i.length;for(Ol.lastIndex=0;;){let r=Ol.exec(i),o=Ol.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Ju(e,h===void 0?new Nc(a,n,t):new kc(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Fc(a),Ju(e,f)),e=f}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$1(r,o,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ju(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Z1=37297,J1=0;function j1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Qu=new $t;function Q1(n){ne._getMatrix(Qu,ne.workingColorSpace,n);let t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Ta:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ku(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+j1(n.getShaderSource(t),o)}else return s}function K1(n,t){let e=Q1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t_(n,t){let e;switch(t){case up:e="Linear";break;case fp:e="Reinhard";break;case dp:e="Cineon";break;case Xr:e="ACESFilmic";break;case mp:e="AgX";break;case gp:e="Neutral";break;case pp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fo=new L;function e_(){ne.getLuminanceCoefficients(Fo);let n=Fo.x.toFixed(4),t=Fo.y.toFixed(4),e=Fo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function i_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function s_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Sr(n){return n!==""}function tf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ef(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(n){return n.replace(r_,a_)}var o_=new Map;function a_(n,t){let e=Jt[t];if(e===void 0){let i=o_.get(t);if(i!==void 0)e=Jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Oc(e)}var l_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nf(n){return n.replace(l_,c_)}function c_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function h_(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===dh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function u_(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Vs:case Hs:t="ENVMAP_TYPE_CUBE";break;case Sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function f_(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===Hs&&(t="ENVMAP_MODE_REFRACTION"),t}function d_(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case wf:t="ENVMAP_BLENDING_MULTIPLY";break;case cp:t="ENVMAP_BLENDING_MIX";break;case hp:t="ENVMAP_BLENDING_ADD";break}return t}function p_(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function m_(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=h_(e),h=u_(e),c=f_(e),f=d_(e),u=p_(e),d=n_(e),m=i_(r),_=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Sr).join(`
`),p.length>0&&(p+=`
`)):(g=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),p=[sf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ai?"#define TONE_MAPPING":"",e.toneMapping!==Ai?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Ai?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,K1("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),o=Oc(o),o=tf(o,e),o=ef(o,e),a=Oc(a),a=tf(a,e),a=ef(a,e),o=nf(o),a=nf(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===gu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=b+g+o,y=b+p+a,E=ju(s,s.VERTEX_SHADER,x),S=ju(s,s.FRAGMENT_SHADER,y);s.attachShader(_,E),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(E).trim(),F=s.getShaderInfoLog(S).trim(),X=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,E,S);else{let q=Ku(s,E,"vertex"),H=Ku(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+q+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||F==="")&&(z=!1);z&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:N,prefix:g},fragmentShader:{log:F,prefix:p}})}s.deleteShader(E),s.deleteShader(S),P=new Bs(s,_),v=s_(s,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let v;this.getAttributes=function(){return v===void 0&&A(this),v};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Z1)),M},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=J1++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=S,this}var g_=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new zc(t),e.set(t,i)),i}},zc=class{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}};function __(n,t,e,i,s,r,o){let a=new Dr,l=new Bc,h=new Set,c=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return h.add(v),v===0?"uv":`uv${v}`}function g(v,M,C,U,N){let F=U.fog,X=N.geometry,z=v.isMeshStandardMaterial?U.environment:null,q=(v.isMeshStandardMaterial?e:t).get(v.envMap||z),H=q&&q.mapping===Sa?q.image.height:null,ot=m[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));let ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=ft!==void 0?ft.length:0,Lt=0;X.morphAttributes.position!==void 0&&(Lt=1),X.morphAttributes.normal!==void 0&&(Lt=2),X.morphAttributes.color!==void 0&&(Lt=3);let Qt,J,st,Mt;if(ot){let ae=Vn[ot];Qt=ae.vertexShader,J=ae.fragmentShader}else Qt=v.vertexShader,J=v.fragmentShader,l.update(v),st=l.getVertexShaderID(v),Mt=l.getFragmentShaderID(v);let lt=n.getRenderTarget(),Nt=n.state.buffers.depth.getReversed(),Ht=N.isInstancedMesh===!0,zt=N.isBatchedMesh===!0,ee=!!v.map,et=!!v.matcap,ct=!!q,D=!!v.aoMap,Dt=!!v.lightMap,rt=!!v.bumpMap,wt=!!v.normalMap,ut=!!v.displacementMap,Ot=!!v.emissiveMap,vt=!!v.metalnessMap,R=!!v.roughnessMap,w=v.anisotropy>0,V=v.clearcoat>0,j=v.dispersion>0,it=v.iridescence>0,Q=v.sheen>0,Rt=v.transmission>0,mt=w&&!!v.anisotropyMap,bt=V&&!!v.clearcoatMap,Kt=V&&!!v.clearcoatNormalMap,at=V&&!!v.clearcoatRoughnessMap,St=it&&!!v.iridescenceMap,Bt=it&&!!v.iridescenceThicknessMap,Vt=Q&&!!v.sheenColorMap,Tt=Q&&!!v.sheenRoughnessMap,te=!!v.specularMap,Zt=!!v.specularColorMap,me=!!v.specularIntensityMap,k=Rt&&!!v.transmissionMap,gt=Rt&&!!v.thicknessMap,Y=!!v.gradientMap,K=!!v.alphaMap,yt=v.alphaTest>0,_t=!!v.alphaHash,qt=!!v.extensions,Ae=Ai;v.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ae=n.toneMapping);let He={shaderID:ot,shaderType:v.type,shaderName:v.name,vertexShader:Qt,fragmentShader:J,defines:v.defines,customVertexShaderID:st,customFragmentShaderID:Mt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:zt,batchingColor:zt&&N._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&N.instanceColor!==null,instancingMorph:Ht&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?n.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:tr,alphaToCoverage:!!v.alphaToCoverage,map:ee,matcap:et,envMap:ct,envMapMode:ct&&q.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Dt,bumpMap:rt,normalMap:wt,displacementMap:u&&ut,emissiveMap:Ot,normalMapObjectSpace:wt&&v.normalMapType===vp,normalMapTangentSpace:wt&&v.normalMapType===Nf,metalnessMap:vt,roughnessMap:R,anisotropy:w,anisotropyMap:mt,clearcoat:V,clearcoatMap:bt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:at,dispersion:j,iridescence:it,iridescenceMap:St,iridescenceThicknessMap:Bt,sheen:Q,sheenColorMap:Vt,sheenRoughnessMap:Tt,specularMap:te,specularColorMap:Zt,specularIntensityMap:me,transmission:Rt,transmissionMap:k,thicknessMap:gt,gradientMap:Y,opaque:v.transparent===!1&&v.blending===ks&&v.alphaToCoverage===!1,alphaMap:K,alphaTest:yt,alphaHash:_t,combine:v.combine,mapUv:ee&&_(v.map.channel),aoMapUv:D&&_(v.aoMap.channel),lightMapUv:Dt&&_(v.lightMap.channel),bumpMapUv:rt&&_(v.bumpMap.channel),normalMapUv:wt&&_(v.normalMap.channel),displacementMapUv:ut&&_(v.displacementMap.channel),emissiveMapUv:Ot&&_(v.emissiveMap.channel),metalnessMapUv:vt&&_(v.metalnessMap.channel),roughnessMapUv:R&&_(v.roughnessMap.channel),anisotropyMapUv:mt&&_(v.anisotropyMap.channel),clearcoatMapUv:bt&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:Vt&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(v.sheenRoughnessMap.channel),specularMapUv:te&&_(v.specularMap.channel),specularColorMapUv:Zt&&_(v.specularColorMap.channel),specularIntensityMapUv:me&&_(v.specularIntensityMap.channel),transmissionMapUv:k&&_(v.transmissionMap.channel),thicknessMapUv:gt&&_(v.thicknessMap.channel),alphaMapUv:K&&_(v.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(wt||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(ee||K),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Nt,skinning:N.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Lt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ae,decodeVideoTexture:ee&&v.map.isVideoTexture===!0&&ne.getTransfer(v.map.colorSpace)===ce,decodeVideoTextureEmissive:Ot&&v.emissiveMap.isVideoTexture===!0&&ne.getTransfer(v.emissiveMap.colorSpace)===ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ii,flipSided:v.side===Oe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qt&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&v.extensions.multiDraw===!0||zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return He.vertexUv1s=h.has(1),He.vertexUv2s=h.has(2),He.vertexUv3s=h.has(3),h.clear(),He}function p(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)M.push(C),M.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(b(M,v),x(M,v),M.push(n.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function b(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function x(v,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),v.push(a.mask)}function y(v){let M=m[v.type],C;if(M){let U=Vn[M];C=a0.clone(U.uniforms)}else C=v.uniforms;return C}function E(v,M){let C;for(let U=0,N=c.length;U<N;U++){let F=c[U];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new m_(n,M,v,r),c.push(C)),C}function S(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),v.destroy()}}function A(v){l.remove(v)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:P}}function x_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function y_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function rf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function of(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f,u,d,m,_,g){let p=n[t];return p===void 0?(p={id:f.id,object:f,geometry:u,material:d,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},n[t]=p):(p.id=f.id,p.object=f,p.geometry=u,p.material=d,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function a(f,u,d,m,_,g){let p=o(f,u,d,m,_,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(f,u,d,m,_,g){let p=o(f,u,d,m,_,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(f,u){e.length>1&&e.sort(f||y_),i.length>1&&i.sort(u||rf),s.length>1&&s.sort(u||rf)}function c(){for(let f=t,u=n.length;f<u;f++){let d=n[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function v_(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new of,n.set(i,[o])):s>=r.length?(o=new of,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function b_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new jt};break;case"SpotLight":e={position:new L,direction:new L,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function M_(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var w_=0;function S_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function T_(n){let t=new b_,e=M_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new L);let s=new L,r=new le,o=new le;function a(h){let c=0,f=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,b=0,x=0,y=0,E=0,S=0,A=0;h.sort(S_);for(let v=0,M=h.length;v<M;v++){let C=h[v],U=C.color,N=C.intensity,F=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=U.r*N,f+=U.g*N,u+=U.b*N;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],N);A++}else if(C.isDirectionalLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=X,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=z,d++}else if(C.isSpotLight){let z=t.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(U).multiplyScalar(N),z.distance=F,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[_]=z;let q=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,q.updateMatrices(C),C.castShadow&&S++),i.spotLightMatrix[_]=q.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,i.spotShadow[_]=H,i.spotShadowMap[_]=X,y++}_++}else if(C.isRectAreaLight){let z=t.get(C);z.color.copy(U).multiplyScalar(N),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=z,g++}else if(C.isPointLight){let z=t.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=C.shadow.matrix,x++}i.point[m]=z,m++}else if(C.isHemisphereLight){let z=t.get(C);z.skyColor.copy(C.color).multiplyScalar(N),z.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[p]=z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pt.LTC_FLOAT_1,i.rectAreaLTC2=pt.LTC_FLOAT_2):(i.rectAreaLTC1=pt.LTC_HALF_1,i.rectAreaLTC2=pt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=u;let P=i.hash;(P.directionalLength!==d||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==b||P.numPointShadows!==x||P.numSpotShadows!==y||P.numSpotMaps!==E||P.numLightProbes!==A)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+E-S,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,P.directionalLength=d,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=b,P.numPointShadows=x,P.numSpotShadows=y,P.numSpotMaps=E,P.numLightProbes=A,i.version=w_++)}function l(h,c){let f=0,u=0,d=0,m=0,_=0,g=c.matrixWorldInverse;for(let p=0,b=h.length;p<b;p++){let x=h[p];if(x.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(x.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(x.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(x.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){let y=i.point[u];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),u++}else if(x.isHemisphereLight){let y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:i}}function af(n){let t=new T_(n),e=[],i=[];function s(c){h.camera=c,e.length=0,i.length=0}function r(c){e.push(c)}function o(c){i.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function E_(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new af(n),t.set(s,[a])):r>=o.length?(a=new af(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vc=class extends Ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Hc=class extends Ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;function C_(n,t,e){let i=new Ur,s=new nt,r=new nt,o=new he,a=new Vc({depthPacking:yp}),l=new Hc,h={},c=e.maxTextureSize,f={[Ri]:Oe,[Oe]:Ri,[ii]:ii},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new Be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mf;let p=this.type;this.render=function(S,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let v=n.getRenderTarget(),M=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ei),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=p!==ni&&this.type===ni,F=p===ni&&this.type!==ni;for(let X=0,z=S.length;X<z;X++){let q=S[X],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ot=H.getFrameExtents();if(s.multiply(ot),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ot.x),s.x=r.x*ot.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ot.y),s.y=r.y*ot.y,H.mapSize.y=r.y)),H.map===null||N===!0||F===!0){let dt=this.type!==ni?{minFilter:kn,magFilter:kn}:{};H.map!==null&&H.map.dispose(),H.map=new ci(s.x,s.y,dt),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ft=H.getViewportCount();for(let dt=0;dt<ft;dt++){let Lt=H.getViewport(dt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),U.viewport(o),H.updateMatrices(q,dt),i=H.getFrustum(),y(A,P,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===ni&&b(H,P),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(v,M,C)};function b(S,A){let P=t.update(_);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ci(s.x,s.y)),u.uniforms.shadow_pass.value=S.map.texture,u.uniforms.resolution.value=S.mapSize,u.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,P,u,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,P,d,_,null)}function x(S,A,P,v){let M=null,C=P.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=P.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let U=M.uuid,N=A.uuid,F=h[U];F===void 0&&(F={},h[U]=F);let X=F[N];X===void 0&&(X=M.clone(),F[N]=X,A.addEventListener("dispose",E)),M=X}if(M.visible=A.visible,M.wireframe=A.wireframe,v===ni?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let U=n.properties.get(M);U.light=P}return M}function y(S,A,P,v,M){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===ni)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,S.matrixWorld);let N=t.update(S),F=S.material;if(Array.isArray(F)){let X=N.groups;for(let z=0,q=X.length;z<q;z++){let H=X[z],ot=F[H.materialIndex];if(ot&&ot.visible){let ft=x(S,ot,v,M);S.onBeforeShadow(n,S,A,P,N,ft,H),n.renderBufferDirect(P,null,N,ft,S,H),S.onAfterShadow(n,S,A,P,N,ft,H)}}}else if(F.visible){let X=x(S,F,v,M);S.onBeforeShadow(n,S,A,P,N,X,null),n.renderBufferDirect(P,null,N,X,S,null),S.onAfterShadow(n,S,A,P,N,X,null)}}let U=S.children;for(let N=0,F=U.length;N<F;N++)y(U[N],A,P,v,M)}function E(S){S.target.removeEventListener("dispose",E);for(let P in h){let v=h[P],M=S.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}var P_={[Yl]:$l,[Zl]:Ql,[Jl]:Kl,[zs]:jl,[$l]:Yl,[Ql]:Zl,[Kl]:Jl,[jl]:zs};function I_(n,t){function e(){let k=!1,gt=new he,Y=null,K=new he(0,0,0,0);return{setMask:function(yt){Y!==yt&&!k&&(n.colorMask(yt,yt,yt,yt),Y=yt)},setLocked:function(yt){k=yt},setClear:function(yt,_t,qt,Ae,He){He===!0&&(yt*=Ae,_t*=Ae,qt*=Ae),gt.set(yt,_t,qt,Ae),K.equals(gt)===!1&&(n.clearColor(yt,_t,qt,Ae),K.copy(gt))},reset:function(){k=!1,Y=null,K.set(-1,0,0,0)}}}function i(){let k=!1,gt=!1,Y=null,K=null,yt=null;return{setReversed:function(_t){if(gt!==_t){let qt=t.get("EXT_clip_control");gt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let Ae=yt;yt=null,this.setClear(Ae)}gt=_t},getReversed:function(){return gt},setTest:function(_t){_t?lt(n.DEPTH_TEST):Nt(n.DEPTH_TEST)},setMask:function(_t){Y!==_t&&!k&&(n.depthMask(_t),Y=_t)},setFunc:function(_t){if(gt&&(_t=P_[_t]),K!==_t){switch(_t){case Yl:n.depthFunc(n.NEVER);break;case $l:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case zs:n.depthFunc(n.LEQUAL);break;case Jl:n.depthFunc(n.EQUAL);break;case jl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case Kl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=_t}},setLocked:function(_t){k=_t},setClear:function(_t){yt!==_t&&(gt&&(_t=1-_t),n.clearDepth(_t),yt=_t)},reset:function(){k=!1,Y=null,K=null,yt=null,gt=!1}}}function s(){let k=!1,gt=null,Y=null,K=null,yt=null,_t=null,qt=null,Ae=null,He=null;return{setTest:function(ae){k||(ae?lt(n.STENCIL_TEST):Nt(n.STENCIL_TEST))},setMask:function(ae){gt!==ae&&!k&&(n.stencilMask(ae),gt=ae)},setFunc:function(ae,En,$n){(Y!==ae||K!==En||yt!==$n)&&(n.stencilFunc(ae,En,$n),Y=ae,K=En,yt=$n)},setOp:function(ae,En,$n){(_t!==ae||qt!==En||Ae!==$n)&&(n.stencilOp(ae,En,$n),_t=ae,qt=En,Ae=$n)},setLocked:function(ae){k=ae},setClear:function(ae){He!==ae&&(n.clearStencil(ae),He=ae)},reset:function(){k=!1,gt=null,Y=null,K=null,yt=null,_t=null,qt=null,Ae=null,He=null}}}let r=new e,o=new i,a=new s,l=new WeakMap,h=new WeakMap,c={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,b=null,x=null,y=null,E=null,S=null,A=new jt(0,0,0),P=0,v=!1,M=null,C=null,U=null,N=null,F=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,q=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),z=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),z=q>=2);let ot=null,ft={},dt=n.getParameter(n.SCISSOR_BOX),Lt=n.getParameter(n.VIEWPORT),Qt=new he().fromArray(dt),J=new he().fromArray(Lt);function st(k,gt,Y,K){let yt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(k,_t),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<Y;qt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(gt+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return _t}let Mt={};Mt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(n.DEPTH_TEST),o.setFunc(zs),rt(!1),wt(au),lt(n.CULL_FACE),D(Ei);function lt(k){c[k]!==!0&&(n.enable(k),c[k]=!0)}function Nt(k){c[k]!==!1&&(n.disable(k),c[k]=!1)}function Ht(k,gt){return f[k]!==gt?(n.bindFramebuffer(k,gt),f[k]=gt,k===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=gt),k===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=gt),!0):!1}function zt(k,gt){let Y=d,K=!1;if(k){Y=u.get(gt),Y===void 0&&(Y=[],u.set(gt,Y));let yt=k.textures;if(Y.length!==yt.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,qt=yt.length;_t<qt;_t++)Y[_t]=n.COLOR_ATTACHMENT0+_t;Y.length=yt.length,K=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,K=!0);K&&n.drawBuffers(Y)}function ee(k){return m!==k?(n.useProgram(k),m=k,!0):!1}let et={[qi]:n.FUNC_ADD,[qd]:n.FUNC_SUBTRACT,[Yd]:n.FUNC_REVERSE_SUBTRACT};et[$d]=n.MIN,et[Zd]=n.MAX;let ct={[Jd]:n.ZERO,[jd]:n.ONE,[Qd]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[sp]:n.SRC_ALPHA_SATURATE,[np]:n.DST_COLOR,[tp]:n.DST_ALPHA,[Kd]:n.ONE_MINUS_SRC_COLOR,[ql]:n.ONE_MINUS_SRC_ALPHA,[ip]:n.ONE_MINUS_DST_COLOR,[ep]:n.ONE_MINUS_DST_ALPHA,[rp]:n.CONSTANT_COLOR,[op]:n.ONE_MINUS_CONSTANT_COLOR,[ap]:n.CONSTANT_ALPHA,[lp]:n.ONE_MINUS_CONSTANT_ALPHA};function D(k,gt,Y,K,yt,_t,qt,Ae,He,ae){if(k===Ei){_===!0&&(Nt(n.BLEND),_=!1);return}if(_===!1&&(lt(n.BLEND),_=!0),k!==Xd){if(k!==g||ae!==v){if((p!==qi||y!==qi)&&(n.blendEquation(n.FUNC_ADD),p=qi,y=qi),ae)switch(k){case ks:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ks:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}b=null,x=null,E=null,S=null,A.set(0,0,0),P=0,g=k,v=ae}return}yt=yt||gt,_t=_t||Y,qt=qt||K,(gt!==p||yt!==y)&&(n.blendEquationSeparate(et[gt],et[yt]),p=gt,y=yt),(Y!==b||K!==x||_t!==E||qt!==S)&&(n.blendFuncSeparate(ct[Y],ct[K],ct[_t],ct[qt]),b=Y,x=K,E=_t,S=qt),(Ae.equals(A)===!1||He!==P)&&(n.blendColor(Ae.r,Ae.g,Ae.b,He),A.copy(Ae),P=He),g=k,v=!1}function Dt(k,gt){k.side===ii?Nt(n.CULL_FACE):lt(n.CULL_FACE);let Y=k.side===Oe;gt&&(Y=!Y),rt(Y),k.blending===ks&&k.transparent===!1?D(Ei):D(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let K=k.stencilWrite;a.setTest(K),K&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ot(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):Nt(n.SAMPLE_ALPHA_TO_COVERAGE)}function rt(k){M!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),M=k)}function wt(k){k!==Gd?(lt(n.CULL_FACE),k!==C&&(k===au?n.cullFace(n.BACK):k===Wd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Nt(n.CULL_FACE),C=k}function ut(k){k!==U&&(z&&n.lineWidth(k),U=k)}function Ot(k,gt,Y){k?(lt(n.POLYGON_OFFSET_FILL),(N!==gt||F!==Y)&&(n.polygonOffset(gt,Y),N=gt,F=Y)):Nt(n.POLYGON_OFFSET_FILL)}function vt(k){k?lt(n.SCISSOR_TEST):Nt(n.SCISSOR_TEST)}function R(k){k===void 0&&(k=n.TEXTURE0+X-1),ot!==k&&(n.activeTexture(k),ot=k)}function w(k,gt,Y){Y===void 0&&(ot===null?Y=n.TEXTURE0+X-1:Y=ot);let K=ft[Y];K===void 0&&(K={type:void 0,texture:void 0},ft[Y]=K),(K.type!==k||K.texture!==gt)&&(ot!==Y&&(n.activeTexture(Y),ot=Y),n.bindTexture(k,gt||Mt[k]),K.type=k,K.texture=gt)}function V(){let k=ft[ot];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Kt(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Vt(k){Qt.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),Qt.copy(k))}function Tt(k){J.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),J.copy(k))}function te(k,gt){let Y=h.get(gt);Y===void 0&&(Y=new WeakMap,h.set(gt,Y));let K=Y.get(k);K===void 0&&(K=n.getUniformBlockIndex(gt,k.name),Y.set(k,K))}function Zt(k,gt){let K=h.get(gt).get(k);l.get(gt)!==K&&(n.uniformBlockBinding(gt,K,k.__bindingPointIndex),l.set(gt,K))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},ot=null,ft={},f={},u=new WeakMap,d=[],m=null,_=!1,g=null,p=null,b=null,x=null,y=null,E=null,S=null,A=new jt(0,0,0),P=0,v=!1,M=null,C=null,U=null,N=null,F=null,Qt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Nt,bindFramebuffer:Ht,drawBuffers:zt,useProgram:ee,setBlending:D,setMaterial:Dt,setFlipSided:rt,setCullFace:wt,setLineWidth:ut,setPolygonOffset:Ot,setScissorTest:vt,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:it,texImage2D:St,texImage3D:Bt,updateUBOMapping:te,uniformBlockBinding:Zt,texStorage2D:Kt,texStorage3D:at,texSubImage2D:Q,texSubImage3D:Rt,compressedTexSubImage2D:mt,compressedTexSubImage3D:bt,scissor:Vt,viewport:Tt,reset:me}}function lf(n,t,e,i){let s=L_(i);switch(e){case Rf:return n*t;case Pf:return n*t;case If:return n*t*2;case Lf:return n*t/s.components*s.byteLength;case _h:return n*t/s.components*s.byteLength;case Df:return n*t*2/s.components*s.byteLength;case xh:return n*t*2/s.components*s.byteLength;case Cf:return n*t*3/s.components*s.byteLength;case Un:return n*t*4/s.components*s.byteLength;case yh:return n*t*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:case oc:return Math.max(n,16)*Math.max(t,8)/4;case ic:case rc:return Math.max(n,8)*Math.max(t,8)/2;case ac:case lc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case $o:case Sc:case Tc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Uf:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ac:case Rc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function L_(n){switch(n){case ai:case Tf:return{byteLength:1,components:1};case Ir:case Ef:case qr:return{byteLength:2,components:1};case mh:case gh:return{byteLength:2,components:4};case Qi:case ph:case si:return{byteLength:4,components:1};case Af:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function D_(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new nt,c=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,w){return d?new OffscreenCanvas(R,w):jo("canvas")}function _(R,w,V){let j=1,it=vt(R);if((it.width>V||it.height>V)&&(j=V/Math.max(it.width,it.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Q=Math.floor(j*it.width),Rt=Math.floor(j*it.height);f===void 0&&(f=m(Q,Rt));let mt=w?m(Q,Rt):f;return mt.width=Q,mt.height=Rt,mt.getContext("2d").drawImage(R,0,0,Q,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Q+"x"+Rt+")."),mt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(R,w,V,j,it=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=w;if(w===n.RED&&(V===n.FLOAT&&(Q=n.R32F),V===n.HALF_FLOAT&&(Q=n.R16F),V===n.UNSIGNED_BYTE&&(Q=n.R8)),w===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.R8UI),V===n.UNSIGNED_SHORT&&(Q=n.R16UI),V===n.UNSIGNED_INT&&(Q=n.R32UI),V===n.BYTE&&(Q=n.R8I),V===n.SHORT&&(Q=n.R16I),V===n.INT&&(Q=n.R32I)),w===n.RG&&(V===n.FLOAT&&(Q=n.RG32F),V===n.HALF_FLOAT&&(Q=n.RG16F),V===n.UNSIGNED_BYTE&&(Q=n.RG8)),w===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RG8UI),V===n.UNSIGNED_SHORT&&(Q=n.RG16UI),V===n.UNSIGNED_INT&&(Q=n.RG32UI),V===n.BYTE&&(Q=n.RG8I),V===n.SHORT&&(Q=n.RG16I),V===n.INT&&(Q=n.RG32I)),w===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),V===n.UNSIGNED_INT&&(Q=n.RGB32UI),V===n.BYTE&&(Q=n.RGB8I),V===n.SHORT&&(Q=n.RGB16I),V===n.INT&&(Q=n.RGB32I)),w===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),V===n.UNSIGNED_INT&&(Q=n.RGBA32UI),V===n.BYTE&&(Q=n.RGBA8I),V===n.SHORT&&(Q=n.RGBA16I),V===n.INT&&(Q=n.RGBA32I)),w===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),w===n.RGBA){let Rt=it?Ta:ne.getTransfer(j);V===n.FLOAT&&(Q=n.RGBA32F),V===n.HALF_FLOAT&&(Q=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Q=Rt===ce?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(R,w){let V;return R?w===null||w===Qi||w===Gs?V=n.DEPTH24_STENCIL8:w===si?V=n.DEPTH32F_STENCIL8:w===Ir&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qi||w===Gs?V=n.DEPTH_COMPONENT24:w===si?V=n.DEPTH_COMPONENT32F:w===Ir&&(V=n.DEPTH_COMPONENT16),V}function E(R,w){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==kn&&R.minFilter!==Hn?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){let w=R.target;w.removeEventListener("dispose",S),P(w),w.isVideoTexture&&c.delete(w)}function A(R){let w=R.target;w.removeEventListener("dispose",A),M(w)}function P(R){let w=i.get(R);if(w.__webglInit===void 0)return;let V=R.source,j=u.get(V);if(j){let it=j[w.__cacheKey];it.usedTimes--,it.usedTimes===0&&v(R),Object.keys(j).length===0&&u.delete(V)}i.remove(R)}function v(R){let w=i.get(R);n.deleteTexture(w.__webglTexture);let V=R.source,j=u.get(V);delete j[w.__cacheKey],o.memory.textures--}function M(R){let w=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(w.__webglFramebuffer[j]))for(let it=0;it<w.__webglFramebuffer[j].length;it++)n.deleteFramebuffer(w.__webglFramebuffer[j][it]);else n.deleteFramebuffer(w.__webglFramebuffer[j]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[j])}else{if(Array.isArray(w.__webglFramebuffer))for(let j=0;j<w.__webglFramebuffer.length;j++)n.deleteFramebuffer(w.__webglFramebuffer[j]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let j=0;j<w.__webglColorRenderbuffer.length;j++)w.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[j]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let j=0,it=V.length;j<it;j++){let Q=i.get(V[j]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),o.memory.textures--),i.remove(V[j])}i.remove(R)}let C=0;function U(){C=0}function N(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function F(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function X(R,w){let V=i.get(R);if(R.isVideoTexture&&ut(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,R,w);return}}e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+w)}function z(R,w){let V=i.get(R);if(R.version>0&&V.__version!==R.version){J(V,R,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+w)}function q(R,w){let V=i.get(R);if(R.version>0&&V.__version!==R.version){J(V,R,w);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+w)}function H(R,w){let V=i.get(R);if(R.version>0&&V.__version!==R.version){st(V,R,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+w)}let ot={[Pr]:n.REPEAT,[Zi]:n.CLAMP_TO_EDGE,[nc]:n.MIRRORED_REPEAT},ft={[kn]:n.NEAREST,[_p]:n.NEAREST_MIPMAP_NEAREST,[_o]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[ul]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},dt={[bp]:n.NEVER,[Ap]:n.ALWAYS,[Mp]:n.LESS,[kf]:n.LEQUAL,[wp]:n.EQUAL,[Ep]:n.GEQUAL,[Sp]:n.GREATER,[Tp]:n.NOTEQUAL};function Lt(R,w){if(w.type===si&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Hn||w.magFilter===ul||w.magFilter===_o||w.magFilter===Ji||w.minFilter===Hn||w.minFilter===ul||w.minFilter===_o||w.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ot[w.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ot[w.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ot[w.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ft[w.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ft[w.minFilter]),w.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,dt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===kn||w.minFilter!==_o&&w.minFilter!==Ji||w.type===si&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Qt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));let j=w.source,it=u.get(j);it===void 0&&(it={},u.set(j,it));let Q=F(w);if(Q!==R.__cacheKey){it[Q]===void 0&&(it[Q]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),it[Q].usedTimes++;let Rt=it[R.__cacheKey];Rt!==void 0&&(it[R.__cacheKey].usedTimes--,Rt.usedTimes===0&&v(w)),R.__cacheKey=Q,R.__webglTexture=it[Q].texture}return V}function J(R,w,V){let j=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(j=n.TEXTURE_3D);let it=Qt(R,w),Q=w.source;e.bindTexture(j,R.__webglTexture,n.TEXTURE0+V);let Rt=i.get(Q);if(Q.version!==Rt.__version||it===!0){e.activeTexture(n.TEXTURE0+V);let mt=ne.getPrimaries(ne.workingColorSpace),bt=w.colorSpace===Ti?null:ne.getPrimaries(w.colorSpace),Kt=w.colorSpace===Ti||mt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let at=_(w.image,!1,s.maxTextureSize);at=Ot(w,at);let St=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),Vt=x(w.internalFormat,St,Bt,w.colorSpace,w.isVideoTexture);Lt(j,w);let Tt,te=w.mipmaps,Zt=w.isVideoTexture!==!0,me=Rt.__version===void 0||it===!0,k=Q.dataReady,gt=E(w,at);if(w.isDepthTexture)Vt=y(w.format===Ws,w.type),me&&(Zt?e.texStorage2D(n.TEXTURE_2D,1,Vt,at.width,at.height):e.texImage2D(n.TEXTURE_2D,0,Vt,at.width,at.height,0,St,Bt,null));else if(w.isDataTexture)if(te.length>0){Zt&&me&&e.texStorage2D(n.TEXTURE_2D,gt,Vt,te[0].width,te[0].height);for(let Y=0,K=te.length;Y<K;Y++)Tt=te[Y],Zt?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,St,Bt,Tt.data):e.texImage2D(n.TEXTURE_2D,Y,Vt,Tt.width,Tt.height,0,St,Bt,Tt.data);w.generateMipmaps=!1}else Zt?(me&&e.texStorage2D(n.TEXTURE_2D,gt,Vt,at.width,at.height),k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,at.width,at.height,St,Bt,at.data)):e.texImage2D(n.TEXTURE_2D,0,Vt,at.width,at.height,0,St,Bt,at.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Vt,te[0].width,te[0].height,at.depth);for(let Y=0,K=te.length;Y<K;Y++)if(Tt=te[Y],w.format!==Un)if(St!==null)if(Zt){if(k)if(w.layerUpdates.size>0){let yt=lf(Tt.width,Tt.height,w.format,w.type);for(let _t of w.layerUpdates){let qt=Tt.data.subarray(_t*yt/Tt.data.BYTES_PER_ELEMENT,(_t+1)*yt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,_t,Tt.width,Tt.height,1,St,qt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,at.depth,St,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Vt,Tt.width,Tt.height,at.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?k&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Tt.width,Tt.height,at.depth,St,Bt,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Vt,Tt.width,Tt.height,at.depth,0,St,Bt,Tt.data)}else{Zt&&me&&e.texStorage2D(n.TEXTURE_2D,gt,Vt,te[0].width,te[0].height);for(let Y=0,K=te.length;Y<K;Y++)Tt=te[Y],w.format!==Un?St!==null?Zt?k&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,St,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Vt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,Tt.width,Tt.height,St,Bt,Tt.data):e.texImage2D(n.TEXTURE_2D,Y,Vt,Tt.width,Tt.height,0,St,Bt,Tt.data)}else if(w.isDataArrayTexture)if(Zt){if(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Vt,at.width,at.height,at.depth),k)if(w.layerUpdates.size>0){let Y=lf(at.width,at.height,w.format,w.type);for(let K of w.layerUpdates){let yt=at.data.subarray(K*Y/at.data.BYTES_PER_ELEMENT,(K+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,at.width,at.height,1,St,Bt,yt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,St,Bt,at.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Vt,at.width,at.height,at.depth,0,St,Bt,at.data);else if(w.isData3DTexture)Zt?(me&&e.texStorage3D(n.TEXTURE_3D,gt,Vt,at.width,at.height,at.depth),k&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,St,Bt,at.data)):e.texImage3D(n.TEXTURE_3D,0,Vt,at.width,at.height,at.depth,0,St,Bt,at.data);else if(w.isFramebufferTexture){if(me)if(Zt)e.texStorage2D(n.TEXTURE_2D,gt,Vt,at.width,at.height);else{let Y=at.width,K=at.height;for(let yt=0;yt<gt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Vt,Y,K,0,St,Bt,null),Y>>=1,K>>=1}}else if(te.length>0){if(Zt&&me){let Y=vt(te[0]);e.texStorage2D(n.TEXTURE_2D,gt,Vt,Y.width,Y.height)}for(let Y=0,K=te.length;Y<K;Y++)Tt=te[Y],Zt?k&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,St,Bt,Tt):e.texImage2D(n.TEXTURE_2D,Y,Vt,St,Bt,Tt);w.generateMipmaps=!1}else if(Zt){if(me){let Y=vt(at);e.texStorage2D(n.TEXTURE_2D,gt,Vt,Y.width,Y.height)}k&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,St,Bt,at)}else e.texImage2D(n.TEXTURE_2D,0,Vt,St,Bt,at);g(w)&&p(j),Rt.__version=Q.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function st(R,w,V){if(w.image.length!==6)return;let j=Qt(R,w),it=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let Q=i.get(it);if(it.version!==Q.__version||j===!0){e.activeTexture(n.TEXTURE0+V);let Rt=ne.getPrimaries(ne.workingColorSpace),mt=w.colorSpace===Ti?null:ne.getPrimaries(w.colorSpace),bt=w.colorSpace===Ti||Rt===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let Kt=w.isCompressedTexture||w.image[0].isCompressedTexture,at=w.image[0]&&w.image[0].isDataTexture,St=[];for(let K=0;K<6;K++)!Kt&&!at?St[K]=_(w.image[K],!0,s.maxCubemapSize):St[K]=at?w.image[K].image:w.image[K],St[K]=Ot(w,St[K]);let Bt=St[0],Vt=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),te=x(w.internalFormat,Vt,Tt,w.colorSpace),Zt=w.isVideoTexture!==!0,me=Q.__version===void 0||j===!0,k=it.dataReady,gt=E(w,Bt);Lt(n.TEXTURE_CUBE_MAP,w);let Y;if(Kt){Zt&&me&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,te,Bt.width,Bt.height);for(let K=0;K<6;K++){Y=St[K].mipmaps;for(let yt=0;yt<Y.length;yt++){let _t=Y[yt];w.format!==Un?Vt!==null?Zt?k&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,_t.width,_t.height,Vt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,te,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,0,0,_t.width,_t.height,Vt,Tt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt,te,_t.width,_t.height,0,Vt,Tt,_t.data)}}}else{if(Y=w.mipmaps,Zt&&me){Y.length>0&&gt++;let K=vt(St[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,te,K.width,K.height)}for(let K=0;K<6;K++)if(at){Zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,St[K].width,St[K].height,Vt,Tt,St[K].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,St[K].width,St[K].height,0,Vt,Tt,St[K].data);for(let yt=0;yt<Y.length;yt++){let qt=Y[yt].image[K].image;Zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,qt.width,qt.height,Vt,Tt,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,te,qt.width,qt.height,0,Vt,Tt,qt.data)}}else{Zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Vt,Tt,St[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,Vt,Tt,St[K]);for(let yt=0;yt<Y.length;yt++){let _t=Y[yt];Zt?k&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,0,0,Vt,Tt,_t.image[K]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,yt+1,te,Vt,Tt,_t.image[K])}}}g(w)&&p(n.TEXTURE_CUBE_MAP),Q.__version=it.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function Mt(R,w,V,j,it,Q){let Rt=r.convert(V.format,V.colorSpace),mt=r.convert(V.type),bt=x(V.internalFormat,Rt,mt,V.colorSpace),Kt=i.get(w),at=i.get(V);if(at.__renderTarget=w,!Kt.__hasExternalTextures){let St=Math.max(1,w.width>>Q),Bt=Math.max(1,w.height>>Q);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,Q,bt,St,Bt,w.depth,0,Rt,mt,null):e.texImage2D(it,Q,bt,St,Bt,0,Rt,mt,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),wt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,it,at.__webglTexture,0,rt(w)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,it,at.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(R,w,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),w.depthBuffer){let j=w.depthTexture,it=j&&j.isDepthTexture?j.type:null,Q=y(w.stencilBuffer,it),Rt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,mt=rt(w);wt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,mt,Q,w.width,w.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Rt,n.RENDERBUFFER,R)}else{let j=w.textures;for(let it=0;it<j.length;it++){let Q=j[it],Rt=r.convert(Q.format,Q.colorSpace),mt=r.convert(Q.type),bt=x(Q.internalFormat,Rt,mt,Q.colorSpace),Kt=rt(w);V&&wt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Kt,bt,w.width,w.height):wt(w)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Kt,bt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,bt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Nt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(w.depthTexture);j.__renderTarget=w,(!j.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);let it=j.__webglTexture,Q=rt(w);if(w.depthTexture.format===Fs)wt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,it,0);else if(w.depthTexture.format===Ws)wt(w)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ht(R){let w=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),j){let it=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,j.removeEventListener("dispose",it)};j.addEventListener("dispose",it),w.__depthDisposeCallback=it}w.__boundDepthTexture=j}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Nt(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[j]),w.__webglDepthbuffer[j]===void 0)w.__webglDepthbuffer[j]=n.createRenderbuffer(),lt(w.__webglDepthbuffer[j],R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),lt(w.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,it=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,it),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,it)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(R,w,V){let j=i.get(R);w!==void 0&&Mt(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Ht(R)}function ee(R){let w=R.texture,V=i.get(R),j=i.get(w);R.addEventListener("dispose",A);let it=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Rt=it.length>1;if(Rt||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=w.version,o.memory.textures++),Q){V.__webglFramebuffer=[];for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[mt]=[];for(let bt=0;bt<w.mipmaps.length;bt++)V.__webglFramebuffer[mt][bt]=n.createFramebuffer()}else V.__webglFramebuffer[mt]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let mt=0;mt<w.mipmaps.length;mt++)V.__webglFramebuffer[mt]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Rt)for(let mt=0,bt=it.length;mt<bt;mt++){let Kt=i.get(it[mt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&wt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let mt=0;mt<it.length;mt++){let bt=it[mt];V.__webglColorRenderbuffer[mt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[mt]);let Kt=r.convert(bt.format,bt.colorSpace),at=r.convert(bt.type),St=x(bt.internalFormat,Kt,at,bt.colorSpace,R.isXRRenderTarget===!0),Bt=rt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Bt,St,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,V.__webglColorRenderbuffer[mt])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),lt(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Lt(n.TEXTURE_CUBE_MAP,w);for(let mt=0;mt<6;mt++)if(w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)Mt(V.__webglFramebuffer[mt][bt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,bt);else Mt(V.__webglFramebuffer[mt],R,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0);g(w)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let mt=0,bt=it.length;mt<bt;mt++){let Kt=it[mt],at=i.get(Kt);e.bindTexture(n.TEXTURE_2D,at.__webglTexture),Lt(n.TEXTURE_2D,Kt),Mt(V.__webglFramebuffer,R,Kt,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,0),g(Kt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let mt=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(mt=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(mt,j.__webglTexture),Lt(mt,w),w.mipmaps&&w.mipmaps.length>0)for(let bt=0;bt<w.mipmaps.length;bt++)Mt(V.__webglFramebuffer[bt],R,w,n.COLOR_ATTACHMENT0,mt,bt);else Mt(V.__webglFramebuffer,R,w,n.COLOR_ATTACHMENT0,mt,0);g(w)&&p(mt),e.unbindTexture()}R.depthBuffer&&Ht(R)}function et(R){let w=R.textures;for(let V=0,j=w.length;V<j;V++){let it=w[V];if(g(it)){let Q=b(R),Rt=i.get(it).__webglTexture;e.bindTexture(Q,Rt),p(Q),e.unbindTexture()}}}let ct=[],D=[];function Dt(R){if(R.samples>0){if(wt(R)===!1){let w=R.textures,V=R.width,j=R.height,it=n.COLOR_BUFFER_BIT,Q=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(R),mt=w.length>1;if(mt)for(let bt=0;bt<w.length;bt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let bt=0;bt<w.length;bt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),mt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Kt=i.get(w[bt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,it,n.NEAREST),l===!0&&(ct.length=0,D.length=0,ct.push(n.COLOR_ATTACHMENT0+bt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ct.push(Q),D.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),mt)for(let bt=0;bt<w.length;bt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[bt]);let Kt=i.get(w[bt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function rt(R){return Math.min(s.maxSamples,R.samples)}function wt(R){let w=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(R){let w=o.render.frame;c.get(R)!==w&&(c.set(R,w),R.update())}function Ot(R,w){let V=R.colorSpace,j=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==tr&&V!==Ti&&(ne.getTransfer(V)===ce?(j!==Un||it!==ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function vt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=wt}function U_(n,t){function e(i,s=Ti){let r,o=ne.getTransfer(s);if(i===ai)return n.UNSIGNED_BYTE;if(i===mh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Af)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tf)return n.BYTE;if(i===Ef)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===ph)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===qr)return n.HALF_FLOAT;if(i===Rf)return n.ALPHA;if(i===Cf)return n.RGB;if(i===Un)return n.RGBA;if(i===Pf)return n.LUMINANCE;if(i===If)return n.LUMINANCE_ALPHA;if(i===Fs)return n.DEPTH_COMPONENT;if(i===Ws)return n.DEPTH_STENCIL;if(i===Lf)return n.RED;if(i===_h)return n.RED_INTEGER;if(i===Df)return n.RG;if(i===xh)return n.RG_INTEGER;if(i===yh)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===Yo)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ic||i===sc||i===rc||i===oc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===rc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ac||i===lc||i===cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ac||i===lc)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hc||i===uc||i===fc||i===dc||i===pc||i===mc||i===gc||i===_c||i===xc||i===yc||i===vc||i===bc||i===Mc||i===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===hc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_c)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===xc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===vc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$o||i===Sc||i===Tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$o)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uf||i===Ec||i===Ac||i===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Gs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Gc=class extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Nn=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},N_={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),p=this._getHandJoint(h,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let c=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],u=c.position.distanceTo(f.position),d=.02,m=.005;h.inputState.pinching&&u>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&u<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N_)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},k_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F_=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Gn({vertexShader:k_,fragmentShader:F_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xc=class extends li{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,f=null,u=null,d=null,m=null,_=new Wc,g=e.getContextAttributes(),p=null,b=null,x=[],y=[],E=new nt,S=null,A=new Fe;A.viewport=new he;let P=new Fe;P.viewport=new he;let v=[A,P],M=new Gc,C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let st=x[J];return st===void 0&&(st=new Ar,x[J]=st),st.getTargetRaySpace()},this.getControllerGrip=function(J){let st=x[J];return st===void 0&&(st=new Ar,x[J]=st),st.getGripSpace()},this.getHand=function(J){let st=x[J];return st===void 0&&(st=new Ar,x[J]=st),st.getHandSpace()};function N(J){let st=y.indexOf(J.inputSource);if(st===-1)return;let Mt=x[st];Mt!==void 0&&(Mt.update(J.inputSource,J.frame,h||o),Mt.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let J=0;J<x.length;J++){let st=y[J];st!==null&&(y[J]=null,x[J].disconnect(st))}C=null,U=null,_.reset(),t.setRenderTarget(p),d=null,u=null,f=null,s=null,b=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(E.width,E.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(J){h=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new ci(d.framebufferWidth,d.framebufferHeight,{format:Un,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,Mt=null,lt=null;g.depth&&(lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Ws:Fs,Mt=g.stencil?Gs:Qi);let Nt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(Nt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new ci(u.textureWidth,u.textureHeight,{format:Un,type:ai,depthTexture:new sa(u.textureWidth,u.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function X(J){for(let st=0;st<J.removed.length;st++){let Mt=J.removed[st],lt=y.indexOf(Mt);lt>=0&&(y[lt]=null,x[lt].disconnect(Mt))}for(let st=0;st<J.added.length;st++){let Mt=J.added[st],lt=y.indexOf(Mt);if(lt===-1){for(let Ht=0;Ht<x.length;Ht++)if(Ht>=y.length){y.push(Mt),lt=Ht;break}else if(y[Ht]===null){y[Ht]=Mt,lt=Ht;break}if(lt===-1)break}let Nt=x[lt];Nt&&Nt.connect(Mt)}}let z=new L,q=new L;function H(J,st,Mt){z.setFromMatrixPosition(st.matrixWorld),q.setFromMatrixPosition(Mt.matrixWorld);let lt=z.distanceTo(q),Nt=st.projectionMatrix.elements,Ht=Mt.projectionMatrix.elements,zt=Nt[14]/(Nt[10]-1),ee=Nt[14]/(Nt[10]+1),et=(Nt[9]+1)/Nt[5],ct=(Nt[9]-1)/Nt[5],D=(Nt[8]-1)/Nt[0],Dt=(Ht[8]+1)/Ht[0],rt=zt*D,wt=zt*Dt,ut=lt/(-D+Dt),Ot=ut*-D;if(st.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ot),J.translateZ(ut),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Nt[10]===-1)J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{let vt=zt+ut,R=ee+ut,w=rt-Ot,V=wt+(lt-Ot),j=et*ee/R*vt,it=ct*ee/R*vt;J.projectionMatrix.makePerspective(w,V,j,it,vt,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ot(J,st){st===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(st.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let st=J.near,Mt=J.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),M.near=P.near=A.near=st,M.far=P.far=A.far=Mt,(C!==M.near||U!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,U=M.far),A.layers.mask=J.layers.mask|2,P.layers.mask=J.layers.mask|4,M.layers.mask=A.layers.mask|P.layers.mask;let lt=J.parent,Nt=M.cameras;ot(M,lt);for(let Ht=0;Ht<Nt.length;Ht++)ot(Nt[Ht],lt);Nt.length===2?H(M,A,P):M.projectionMatrix.copy(A.projectionMatrix),ft(J,M,lt)};function ft(J,st,Mt){Mt===null?J.matrix.copy(st.matrixWorld):(J.matrix.copy(Mt.matrixWorld),J.matrix.invert(),J.matrix.multiply(st.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(st.projectionMatrix),J.projectionMatrixInverse.copy(st.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Lr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let dt=null;function Lt(J,st){if(c=st.getViewerPose(h||o),m=st,c!==null){let Mt=c.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let lt=!1;Mt.length!==M.cameras.length&&(M.cameras.length=0,lt=!0);for(let Ht=0;Ht<Mt.length;Ht++){let zt=Mt[Ht],ee=null;if(d!==null)ee=d.getViewport(zt);else{let ct=f.getViewSubImage(u,zt);ee=ct.viewport,Ht===0&&(t.setRenderTargetTextures(b,ct.colorTexture,u.ignoreDepthValues?void 0:ct.depthStencilTexture),t.setRenderTarget(b))}let et=v[Ht];et===void 0&&(et=new Fe,et.layers.enable(Ht),et.viewport=new he,v[Ht]=et),et.matrix.fromArray(zt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(zt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(ee.x,ee.y,ee.width,ee.height),Ht===0&&(M.matrix.copy(et.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),lt===!0&&M.cameras.push(et)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){let Ht=f.getDepthInformation(Mt[0]);Ht&&Ht.isValid&&Ht.texture&&_.init(t,Ht,s.renderState)}}for(let Mt=0;Mt<x.length;Mt++){let lt=y[Mt],Nt=x[Mt];lt!==null&&Nt!==void 0&&Nt.update(lt,st,h||o)}dt&&dt(J,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),m=null}let Qt=new Vf;Qt.setAnimationLoop(Lt),this.setAnimationLoop=function(J){dt=J},this.dispose=function(){}}},Wi=new bn,O_=new le;function B_(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,zf(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),c(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,b,x):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Oe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Oe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),x=b.envMap,y=b.envMapRotation;x&&(g.envMap.value=x,Wi.copy(y),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),g.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Wi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,b,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Oe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function z_(n,t,e,i){let s={},r={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let y=x.program;i.uniformBlockBinding(b,y)}function h(b,x){let y=s[b.id];y===void 0&&(m(b),y=c(b),s[b.id]=y,b.addEventListener("dispose",g));let E=x.program;i.updateUBOMapping(b,E);let S=t.render.frame;r[b.id]!==S&&(u(b),r[b.id]=S)}function c(b){let x=f();b.__bindingPointIndex=x;let y=n.createBuffer(),E=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,E,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){let x=s[b.id],y=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,A=y.length;S<A;S++){let P=Array.isArray(y[S])?y[S]:[y[S]];for(let v=0,M=P.length;v<M;v++){let C=P[v];if(d(C,S,v,E)===!0){let U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value],F=0;for(let X=0;X<N.length;X++){let z=N[X],q=_(z);typeof z=="number"||typeof z=="boolean"?(C.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,U+F,C.__data)):z.isMatrix3?(C.__data[0]=z.elements[0],C.__data[1]=z.elements[1],C.__data[2]=z.elements[2],C.__data[3]=0,C.__data[4]=z.elements[3],C.__data[5]=z.elements[4],C.__data[6]=z.elements[5],C.__data[7]=0,C.__data[8]=z.elements[6],C.__data[9]=z.elements[7],C.__data[10]=z.elements[8],C.__data[11]=0):(z.toArray(C.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,U,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,x,y,E){let S=b.value,A=x+"_"+y;if(E[A]===void 0)return typeof S=="number"||typeof S=="boolean"?E[A]=S:E[A]=S.clone(),!0;{let P=E[A];if(typeof S=="number"||typeof S=="boolean"){if(P!==S)return E[A]=S,!0}else if(P.equals(S)===!1)return P.copy(S),!0}return!1}function m(b){let x=b.uniforms,y=0,E=16;for(let A=0,P=x.length;A<P;A++){let v=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,C=v.length;M<C;M++){let U=v[M],N=Array.isArray(U.value)?U.value:[U.value];for(let F=0,X=N.length;F<X;F++){let z=N[F],q=_(z),H=y%E,ot=H%q.boundary,ft=H+ot;y+=ot,ft!==0&&E-ft<q.storage&&(y+=E-ft),U.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=q.storage}}}let S=y%E;return S>0&&(y+=E-S),b.__size=y,b.__cache={},this}function _(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:l,update:h,dispose:p}}var $s=class{constructor(t={}){let{canvas:e=Wp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,b=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=Ai,this.toneMappingExposure=1;let y=this,E=!1,S=0,A=0,P=null,v=-1,M=null,C=new he,U=new he,N=null,F=new jt(0),X=0,z=e.width,q=e.height,H=1,ot=null,ft=null,dt=new he(0,0,z,q),Lt=new he(0,0,z,q),Qt=!1,J=new Ur,st=!1,Mt=!1,lt=new le,Nt=new le,Ht=new L,zt=new he,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},et=!1;function ct(){return P===null?H:1}let D=i;function Dt(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),D===null){let O="webgl2";if(D=Dt(O,T),D===null)throw Dt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let rt,wt,ut,Ot,vt,R,w,V,j,it,Q,Rt,mt,bt,Kt,at,St,Bt,Vt,Tt,te,Zt,me,k;function gt(){rt=new n1(D),rt.init(),Zt=new U_(D,rt),wt=new Jg(D,rt,t,Zt),ut=new I_(D,rt),wt.reverseDepthBuffer&&u&&ut.buffers.depth.setReversed(!0),Ot=new r1(D),vt=new x_,R=new D_(D,rt,ut,vt,wt,Zt,Ot),w=new Qg(y),V=new e1(y),j=new f0(D),me=new $g(D,j),it=new i1(D,j,Ot,me),Q=new a1(D,it,j,Ot),Vt=new o1(D,wt,R),at=new jg(vt),Rt=new __(y,w,V,rt,wt,me,at),mt=new B_(y,vt),bt=new v_,Kt=new E_(rt),Bt=new Yg(y,w,V,ut,Q,d,l),St=new C_(y,Q,wt),k=new z_(D,Ot,wt,ut),Tt=new Zg(D,rt,Ot),te=new s1(D,rt,Ot),Ot.programs=Rt.programs,y.capabilities=wt,y.extensions=rt,y.properties=vt,y.renderLists=bt,y.shadowMap=St,y.state=ut,y.info=Ot}gt();let Y=new Xc(y,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=rt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=rt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(z,q,!1))},this.getSize=function(T){return T.set(z,q)},this.setSize=function(T,O,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=T,q=O,e.width=Math.floor(T*H),e.height=Math.floor(O*H),G===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(z*H,q*H).floor()},this.setDrawingBufferSize=function(T,O,G){z=T,q=O,H=G,e.width=Math.floor(T*G),e.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(dt)},this.setViewport=function(T,O,G,W){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,O,G,W),ut.viewport(C.copy(dt).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Lt)},this.setScissor=function(T,O,G,W){T.isVector4?Lt.set(T.x,T.y,T.z,T.w):Lt.set(T,O,G,W),ut.scissor(U.copy(Lt).multiplyScalar(H).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(T){ut.setScissorTest(Qt=T)},this.setOpaqueSort=function(T){ot=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(T=!0,O=!0,G=!0){let W=0;if(T){let B=!1;if(P!==null){let ht=P.texture.format;B=ht===yh||ht===xh||ht===_h}if(B){let ht=P.texture.type,xt=ht===ai||ht===Qi||ht===Ir||ht===Gs||ht===mh||ht===gh,Ct=Bt.getClearColor(),Pt=Bt.getClearAlpha(),Gt=Ct.r,Yt=Ct.g,It=Ct.b;xt?(m[0]=Gt,m[1]=Yt,m[2]=It,m[3]=Pt,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Gt,_[1]=Yt,_[2]=It,_[3]=Pt,D.clearBufferiv(D.COLOR,0,_))}else W|=D.COLOR_BUFFER_BIT}O&&(W|=D.DEPTH_BUFFER_BIT),G&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),bt.dispose(),Kt.dispose(),vt.dispose(),w.dispose(),V.dispose(),Q.dispose(),me.dispose(),k.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",qh),Y.removeEventListener("sessionend",Yh),Ni.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let T=Ot.autoReset,O=St.enabled,G=St.autoUpdate,W=St.needsUpdate,B=St.type;gt(),Ot.autoReset=T,St.enabled=O,St.autoUpdate=G,St.needsUpdate=W,St.type=B}function _t(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){let O=T.target;O.removeEventListener("dispose",qt),Ae(O)}function Ae(T){He(T),vt.remove(T)}function He(T){let O=vt.get(T).programs;O!==void 0&&(O.forEach(function(G){Rt.releaseProgram(G)}),T.isShaderMaterial&&Rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,W,B,ht){O===null&&(O=ee);let xt=B.isMesh&&B.matrixWorld.determinant()<0,Ct=Ld(T,O,G,W,B);ut.setMaterial(W,xt);let Pt=G.index,Gt=1;if(W.wireframe===!0){if(Pt=it.getWireframeAttribute(G),Pt===void 0)return;Gt=2}let Yt=G.drawRange,It=G.attributes.position,ie=Yt.start*Gt,ge=(Yt.start+Yt.count)*Gt;ht!==null&&(ie=Math.max(ie,ht.start*Gt),ge=Math.min(ge,(ht.start+ht.count)*Gt)),Pt!==null?(ie=Math.max(ie,0),ge=Math.min(ge,Pt.count)):It!=null&&(ie=Math.max(ie,0),ge=Math.min(ge,It.count));let xe=ge-ie;if(xe<0||xe===1/0)return;me.setup(B,W,Ct,G,Pt);let Je,re=Tt;if(Pt!==null&&(Je=j.get(Pt),re=te,re.setIndex(Je)),B.isMesh)W.wireframe===!0?(ut.setLineWidth(W.wireframeLinewidth*ct()),re.setMode(D.LINES)):re.setMode(D.TRIANGLES);else if(B.isLine){let Ut=W.linewidth;Ut===void 0&&(Ut=1),ut.setLineWidth(Ut*ct()),B.isLineSegments?re.setMode(D.LINES):B.isLineLoop?re.setMode(D.LINE_LOOP):re.setMode(D.LINE_STRIP)}else B.isPoints?re.setMode(D.POINTS):B.isSprite&&re.setMode(D.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)re.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(rt.get("WEBGL_multi_draw"))re.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ut=B._multiDrawStarts,Zn=B._multiDrawCounts,oe=B._multiDrawCount,An=Pt?j.get(Pt).bytesPerElement:1,ds=vt.get(W).currentProgram.getUniforms();for(let rn=0;rn<oe;rn++)ds.setValue(D,"_gl_DrawID",rn),re.render(Ut[rn]/An,Zn[rn])}else if(B.isInstancedMesh)re.renderInstances(ie,xe,B.count);else if(G.isInstancedBufferGeometry){let Ut=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Zn=Math.min(G.instanceCount,Ut);re.renderInstances(ie,xe,Zn)}else re.render(ie,xe)};function ae(T,O,G){T.transparent===!0&&T.side===ii&&T.forceSinglePass===!1?(T.side=Oe,T.needsUpdate=!0,oo(T,O,G),T.side=Ri,T.needsUpdate=!0,oo(T,O,G),T.side=ii):oo(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=Kt.get(G),p.init(O),x.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let ht=B.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){let Ct=ht[xt];ae(Ct,G,B),W.add(Ct)}else ae(ht,G,B),W.add(ht)}),x.pop(),p=null,W},this.compileAsync=function(T,O,G=null){let W=this.compile(T,O,G);return new Promise(B=>{function ht(){if(W.forEach(function(xt){vt.get(xt).currentProgram.isReady()&&W.delete(xt)}),W.size===0){B(T);return}setTimeout(ht,10)}rt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let En=null;function $n(T){En&&En(T)}function qh(){Ni.stop()}function Yh(){Ni.start()}let Ni=new Vf;Ni.setAnimationLoop($n),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(T){En=T,Y.setAnimationLoop(T),T===null?Ni.stop():Ni.start()},Y.addEventListener("sessionstart",qh),Y.addEventListener("sessionend",Yh),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(O),O=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,P),p=Kt.get(T,x.length),p.init(O),x.push(p),Nt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),J.setFromProjectionMatrix(Nt),Mt=this.localClippingEnabled,st=at.init(this.clippingPlanes,Mt),g=bt.get(T,b.length),g.init(),b.push(g),Y.enabled===!0&&Y.isPresenting===!0){let ht=y.xr.getDepthSensingMesh();ht!==null&&tl(ht,O,-1/0,y.sortObjects)}tl(T,O,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ot,ft),et=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,et&&Bt.addToRenderList(g,T),this.info.render.frame++,st===!0&&at.beginShadows();let G=p.state.shadowsArray;St.render(G,T,O),st===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){let ht=O.cameras;if(B.length>0)for(let xt=0,Ct=ht.length;xt<Ct;xt++){let Pt=ht[xt];Zh(W,B,T,Pt)}et&&Bt.render(T);for(let xt=0,Ct=ht.length;xt<Ct;xt++){let Pt=ht[xt];$h(g,T,Pt,Pt.viewport)}}else B.length>0&&Zh(W,B,T,O),et&&Bt.render(T),$h(g,T,O);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,O),me.resetDefaultState(),v=-1,M=null,x.pop(),x.length>0?(p=x[x.length-1],st===!0&&at.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function tl(T,O,G,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){W&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Nt);let xt=Q.update(T),Ct=T.material;Ct.visible&&g.push(T,xt,Ct,G,zt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let xt=Q.update(T),Ct=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),zt.copy(xt.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ct)){let Pt=xt.groups;for(let Gt=0,Yt=Pt.length;Gt<Yt;Gt++){let It=Pt[Gt],ie=Ct[It.materialIndex];ie&&ie.visible&&g.push(T,xt,ie,G,zt.z,It)}}else Ct.visible&&g.push(T,xt,Ct,G,zt.z,null)}}let ht=T.children;for(let xt=0,Ct=ht.length;xt<Ct;xt++)tl(ht[xt],O,G,W)}function $h(T,O,G,W){let B=T.opaque,ht=T.transmissive,xt=T.transparent;p.setupLightsView(G),st===!0&&at.setGlobalState(y.clippingPlanes,G),W&&ut.viewport(C.copy(W)),B.length>0&&ro(B,O,G),ht.length>0&&ro(ht,O,G),xt.length>0&&ro(xt,O,G),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Zh(T,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ci(1,1,{generateMipmaps:!0,type:rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float")?qr:ai,minFilter:Ji,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let ht=p.state.transmissionRenderTarget[W.id],xt=W.viewport||C;ht.setSize(xt.z,xt.w);let Ct=y.getRenderTarget();y.setRenderTarget(ht),y.getClearColor(F),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),et&&Bt.render(G);let Pt=y.toneMapping;y.toneMapping=Ai;let Gt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),st===!0&&at.setGlobalState(y.clippingPlanes,W),ro(T,G,W),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let It=0,ie=O.length;It<ie;It++){let ge=O[It],xe=ge.object,Je=ge.geometry,re=ge.material,Ut=ge.group;if(re.side===ii&&xe.layers.test(W.layers)){let Zn=re.side;re.side=Oe,re.needsUpdate=!0,Jh(xe,G,W,Je,re,Ut),re.side=Zn,re.needsUpdate=!0,Yt=!0}}Yt===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}y.setRenderTarget(Ct),y.setClearColor(F,X),Gt!==void 0&&(W.viewport=Gt),y.toneMapping=Pt}function ro(T,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ht=T.length;B<ht;B++){let xt=T[B],Ct=xt.object,Pt=xt.geometry,Gt=W===null?xt.material:W,Yt=xt.group;Ct.layers.test(G.layers)&&Jh(Ct,O,G,Pt,Gt,Yt)}}function Jh(T,O,G,W,B,ht){T.onBeforeRender(y,O,G,W,B,ht),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,O,G,W,T,ht),B.transparent===!0&&B.side===ii&&B.forceSinglePass===!1?(B.side=Oe,B.needsUpdate=!0,y.renderBufferDirect(G,O,W,B,T,ht),B.side=Ri,B.needsUpdate=!0,y.renderBufferDirect(G,O,W,B,T,ht),B.side=ii):y.renderBufferDirect(G,O,W,B,T,ht),T.onAfterRender(y,O,G,W,B,ht)}function oo(T,O,G){O.isScene!==!0&&(O=ee);let W=vt.get(T),B=p.state.lights,ht=p.state.shadowsArray,xt=B.state.version,Ct=Rt.getParameters(T,B.state,ht,O,G),Pt=Rt.getProgramCacheKey(Ct),Gt=W.programs;W.environment=T.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",qt),Gt=new Map,W.programs=Gt);let Yt=Gt.get(Pt);if(Yt!==void 0){if(W.currentProgram===Yt&&W.lightsStateVersion===xt)return Qh(T,Ct),Yt}else Ct.uniforms=Rt.getUniforms(T),T.onBeforeCompile(Ct,y),Yt=Rt.acquireProgram(Ct,Pt),Gt.set(Pt,Yt),W.uniforms=Ct.uniforms;let It=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(It.clippingPlanes=at.uniform),Qh(T,Ct),W.needsLights=Ud(T),W.lightsStateVersion=xt,W.needsLights&&(It.ambientLightColor.value=B.state.ambient,It.lightProbe.value=B.state.probe,It.directionalLights.value=B.state.directional,It.directionalLightShadows.value=B.state.directionalShadow,It.spotLights.value=B.state.spot,It.spotLightShadows.value=B.state.spotShadow,It.rectAreaLights.value=B.state.rectArea,It.ltc_1.value=B.state.rectAreaLTC1,It.ltc_2.value=B.state.rectAreaLTC2,It.pointLights.value=B.state.point,It.pointLightShadows.value=B.state.pointShadow,It.hemisphereLights.value=B.state.hemi,It.directionalShadowMap.value=B.state.directionalShadowMap,It.directionalShadowMatrix.value=B.state.directionalShadowMatrix,It.spotShadowMap.value=B.state.spotShadowMap,It.spotLightMatrix.value=B.state.spotLightMatrix,It.spotLightMap.value=B.state.spotLightMap,It.pointShadowMap.value=B.state.pointShadowMap,It.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Yt,W.uniformsList=null,Yt}function jh(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Bs.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Qh(T,O){let G=vt.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function Ld(T,O,G,W,B){O.isScene!==!0&&(O=ee),R.resetTextureUnits();let ht=O.fog,xt=W.isMeshStandardMaterial?O.environment:null,Ct=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:tr,Pt=(W.isMeshStandardMaterial?V:w).get(W.envMap||xt),Gt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Yt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),It=!!G.morphAttributes.position,ie=!!G.morphAttributes.normal,ge=!!G.morphAttributes.color,xe=Ai;W.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xe=y.toneMapping);let Je=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,re=Je!==void 0?Je.length:0,Ut=vt.get(W),Zn=p.state.lights;if(st===!0&&(Mt===!0||T!==M)){let xn=T===M&&W.id===v;at.setState(W,T,xn)}let oe=!1;W.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Zn.state.version||Ut.outputColorSpace!==Ct||B.isBatchedMesh&&Ut.batching===!1||!B.isBatchedMesh&&Ut.batching===!0||B.isBatchedMesh&&Ut.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ut.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ut.instancing===!1||!B.isInstancedMesh&&Ut.instancing===!0||B.isSkinnedMesh&&Ut.skinning===!1||!B.isSkinnedMesh&&Ut.skinning===!0||B.isInstancedMesh&&Ut.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ut.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ut.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ut.instancingMorph===!1&&B.morphTexture!==null||Ut.envMap!==Pt||W.fog===!0&&Ut.fog!==ht||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==at.numPlanes||Ut.numIntersection!==at.numIntersection)||Ut.vertexAlphas!==Gt||Ut.vertexTangents!==Yt||Ut.morphTargets!==It||Ut.morphNormals!==ie||Ut.morphColors!==ge||Ut.toneMapping!==xe||Ut.morphTargetsCount!==re)&&(oe=!0):(oe=!0,Ut.__version=W.version);let An=Ut.currentProgram;oe===!0&&(An=oo(W,O,B));let ds=!1,rn=!1,hr=!1,ye=An.getUniforms(),Bn=Ut.uniforms;if(ut.useProgram(An.program)&&(ds=!0,rn=!0,hr=!0),W.id!==v&&(v=W.id,rn=!0),ds||M!==T){ut.buffers.depth.getReversed()?(lt.copy(T.projectionMatrix),qp(lt),Yp(lt),ye.setValue(D,"projectionMatrix",lt)):ye.setValue(D,"projectionMatrix",T.projectionMatrix),ye.setValue(D,"viewMatrix",T.matrixWorldInverse);let pi=ye.map.cameraPosition;pi!==void 0&&pi.setValue(D,Ht.setFromMatrixPosition(T.matrixWorld)),wt.logarithmicDepthBuffer&&ye.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&ye.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,rn=!0,hr=!0)}if(B.isSkinnedMesh){ye.setOptional(D,B,"bindMatrix"),ye.setOptional(D,B,"bindMatrixInverse");let xn=B.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),ye.setValue(D,"boneTexture",xn.boneTexture,R))}B.isBatchedMesh&&(ye.setOptional(D,B,"batchingTexture"),ye.setValue(D,"batchingTexture",B._matricesTexture,R),ye.setOptional(D,B,"batchingIdTexture"),ye.setValue(D,"batchingIdTexture",B._indirectTexture,R),ye.setOptional(D,B,"batchingColorTexture"),B._colorsTexture!==null&&ye.setValue(D,"batchingColorTexture",B._colorsTexture,R));let ur=G.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&Vt.update(B,G,An),(rn||Ut.receiveShadow!==B.receiveShadow)&&(Ut.receiveShadow=B.receiveShadow,ye.setValue(D,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Bn.envMap.value=Pt,Bn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(Bn.envMapIntensity.value=O.environmentIntensity),rn&&(ye.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&Dd(Bn,hr),ht&&W.fog===!0&&mt.refreshFogUniforms(Bn,ht),mt.refreshMaterialUniforms(Bn,W,H,q,p.state.transmissionRenderTarget[T.id]),Bs.upload(D,jh(Ut),Bn,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Bs.upload(D,jh(Ut),Bn,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&ye.setValue(D,"center",B.center),ye.setValue(D,"modelViewMatrix",B.modelViewMatrix),ye.setValue(D,"normalMatrix",B.normalMatrix),ye.setValue(D,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let xn=W.uniformsGroups;for(let pi=0,mi=xn.length;pi<mi;pi++){let Kh=xn[pi];k.update(Kh,An),k.bind(Kh,An)}}return An}function Dd(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Ud(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,O,G){vt.get(T.texture).__webglTexture=O,vt.get(T.depthTexture).__webglTexture=G;let W=vt.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||rt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let G=vt.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,G=0){P=T,S=O,A=G;let W=!0,B=null,ht=!1,xt=!1;if(T){let Pt=vt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Pt.__hasExternalTextures)R.rebindTextures(T,vt.get(T.texture).__webglTexture,vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let It=T.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&vt.has(It)&&(T.width!==It.image.width||T.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);let Yt=vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?B=Yt[O][G]:B=Yt[O],ht=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?B=vt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?B=Yt[G]:B=Yt,C.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else C.copy(dt).multiplyScalar(H).floor(),U.copy(Lt).multiplyScalar(H).floor(),N=Qt;if(ut.bindFramebuffer(D.FRAMEBUFFER,B)&&W&&ut.drawBuffers(T,B),ut.viewport(C),ut.scissor(U),ut.setScissorTest(N),ht){let Pt=vt.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,G)}else if(xt){let Pt=vt.get(T.texture),Gt=O||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Pt.__webglTexture,G||0,Gt)}v=-1},this.readRenderTargetPixels=function(T,O,G,W,B,ht,xt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){ut.bindFramebuffer(D.FRAMEBUFFER,Ct);try{let Pt=T.texture,Gt=Pt.format,Yt=Pt.type;if(!wt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B&&D.readPixels(O,G,W,B,Zt.convert(Gt),Zt.convert(Yt),ht)}finally{let Pt=P!==null?vt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,W,B,ht,xt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){let Pt=T.texture,Gt=Pt.format,Yt=Pt.type;if(!wt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B){ut.bindFramebuffer(D.FRAMEBUFFER,Ct);let It=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(O,G,W,B,Zt.convert(Gt),Zt.convert(Yt),0);let ie=P!==null?vt.get(P).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,ie);let ge=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Xp(D,ge,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,It),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(It),D.deleteSync(ge),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,G=0){T.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-G),B=Math.floor(T.image.width*W),ht=Math.floor(T.image.height*W),xt=O!==null?O.x:0,Ct=O!==null?O.y:0;R.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,G,0,0,xt,Ct,B,ht),ut.unbindTexture()},this.copyTextureToTexture=function(T,O,G=null,W=null,B=0){T.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,G=null);let ht,xt,Ct,Pt,Gt,Yt,It,ie,ge,xe=T.isCompressedTexture?T.mipmaps[B]:T.image;G!==null?(ht=G.max.x-G.min.x,xt=G.max.y-G.min.y,Ct=G.isBox3?G.max.z-G.min.z:1,Pt=G.min.x,Gt=G.min.y,Yt=G.isBox3?G.min.z:0):(ht=xe.width,xt=xe.height,Ct=xe.depth||1,Pt=0,Gt=0,Yt=0),W!==null?(It=W.x,ie=W.y,ge=W.z):(It=0,ie=0,ge=0);let Je=Zt.convert(O.format),re=Zt.convert(O.type),Ut;O.isData3DTexture?(R.setTexture3D(O,0),Ut=D.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Ut=D.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Ut=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,O.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,O.unpackAlignment);let Zn=D.getParameter(D.UNPACK_ROW_LENGTH),oe=D.getParameter(D.UNPACK_IMAGE_HEIGHT),An=D.getParameter(D.UNPACK_SKIP_PIXELS),ds=D.getParameter(D.UNPACK_SKIP_ROWS),rn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,xe.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xe.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Pt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);let hr=T.isDataArrayTexture||T.isData3DTexture,ye=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Bn=vt.get(T),ur=vt.get(O),xn=vt.get(Bn.__renderTarget),pi=vt.get(ur.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,xn.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,pi.__webglFramebuffer);for(let mi=0;mi<Ct;mi++)hr&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(T).__webglTexture,B,Yt+mi),T.isDepthTexture?(ye&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,B,ge+mi),D.blitFramebuffer(Pt,Gt,ht,xt,It,ie,ht,xt,D.DEPTH_BUFFER_BIT,D.NEAREST)):ye?D.copyTexSubImage3D(Ut,B,It,ie,ge+mi,Pt,Gt,ht,xt):D.copyTexSubImage2D(Ut,B,It,ie,ge+mi,Pt,Gt,ht,xt);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ye?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Ut,B,It,ie,ge,ht,xt,Ct,Je,re,xe.data):O.isCompressedArrayTexture?D.compressedTexSubImage3D(Ut,B,It,ie,ge,ht,xt,Ct,Je,xe.data):D.texSubImage3D(Ut,B,It,ie,ge,ht,xt,Ct,Je,re,xe):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,B,It,ie,ht,xt,Je,re,xe.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,B,It,ie,xe.width,xe.height,Je,xe.data):D.texSubImage2D(D.TEXTURE_2D,B,It,ie,ht,xt,Je,re,xe);D.pixelStorei(D.UNPACK_ROW_LENGTH,Zn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,oe),D.pixelStorei(D.UNPACK_SKIP_PIXELS,An),D.pixelStorei(D.UNPACK_SKIP_ROWS,ds),D.pixelStorei(D.UNPACK_SKIP_IMAGES,rn),B===0&&O.generateMipmaps&&D.generateMipmap(Ut),ut.unbindTexture()},this.copyTextureToTexture3D=function(T,O,G=null,W=null,B=0){return T.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,G,W,B)},this.initRenderTarget=function(T){vt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ut.unbindTexture()},this.resetState=function(){S=0,A=0,P=null,ut.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var ra=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var oa=class extends Ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},aa=new L,la=new L,cf=new le,br=new Ki,Oo=new Xs,Bl=new L,hf=new L,qc=class extends qe{constructor(t=new _e,e=new oa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)aa.fromBufferAttribute(e,s-1),la.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=aa.distanceTo(la);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Oo.copy(i.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;cf.copy(s).invert(),br.copy(t.ray).applyMatrix4(cf);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=h){let p=c.getX(_),b=c.getX(_+1),x=Bo(this,t,br,l,p,b);x&&e.push(x)}if(this.isLineLoop){let _=c.getX(m-1),g=c.getX(d),p=Bo(this,t,br,l,_,g);p&&e.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=d,g=m-1;_<g;_+=h){let p=Bo(this,t,br,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){let _=Bo(this,t,br,l,m-1,d);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Bo(n,t,e,i,s,r){let o=n.geometry.attributes.position;if(aa.fromBufferAttribute(o,s),la.fromBufferAttribute(o,r),e.distanceSqToSegment(aa,la,Bl,hf)>i)return;Bl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Bl);if(!(l<t.near||l>t.far))return{distance:l,point:hf.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var uf=new L,ff=new L,Yc=class extends qc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)uf.fromBufferAttribute(e,s),ff.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+uf.distanceTo(ff);t.setAttribute("lineDistance",new Xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zs=class extends ln{constructor(t,e,i,s,r,o,a,l,h){super(t,e,i,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=i[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let c=i[s],u=i[s+1]-c,d=(o-c)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new nt:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],o=[],a=new L,l=new le;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);c<=h&&(h=c,i.set(1,0,0)),f<=h&&(h=f,i.set(0,1,0)),u<=h&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Pe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Pe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Nr=class extends wn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let c=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=h-this.aY;l=u*c-d*f+this.aX,h=u*f+d*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},$c=class extends Nr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mh(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,f){let u=(o-r)/h-(a-r)/(h+c)+(a-o)/c,d=(a-o)/c-(l-o)/(c+f)+(l-a)/f;u*=c,d*=c,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var zo=new L,zl=new Mh,Vl=new Mh,Hl=new Mh,kr=class extends wn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(zo.subVectors(s[0],s[1]).add(s[0]),h=zo);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(zo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=zo),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(c),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),zl.initNonuniformCatmullRom(h.x,f.x,u.x,c.x,m,_,g),Vl.initNonuniformCatmullRom(h.y,f.y,u.y,c.y,m,_,g),Hl.initNonuniformCatmullRom(h.z,f.z,u.z,c.z,m,_,g)}else this.curveType==="catmullrom"&&(zl.initCatmullRom(h.x,f.x,u.x,c.x,this.tension),Vl.initCatmullRom(h.y,f.y,u.y,c.y,this.tension),Hl.initCatmullRom(h.z,f.z,u.z,c.z,this.tension));return i.set(zl.calc(l),Vl.calc(l),Hl.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function df(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function V_(n,t){let e=1-n;return e*e*t}function H_(n,t){return 2*(1-n)*n*t}function G_(n,t){return n*n*t}function Rr(n,t,e,i){return V_(n,t)+H_(n,e)+G_(n,i)}function W_(n,t){let e=1-n;return e*e*e*t}function X_(n,t){let e=1-n;return 3*e*e*n*t}function q_(n,t){return 3*(1-n)*n*n*t}function Y_(n,t){return n*n*n*t}function Cr(n,t,e,i,s){return W_(n,t)+X_(n,e)+q_(n,i)+Y_(n,s)}var ca=class extends wn{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zc=class extends wn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Cr(t,s.x,r.x,o.x,a.x),Cr(t,s.y,r.y,o.y,a.y),Cr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends wn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jc=class extends wn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends wn{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends wn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Rr(t,s.x,r.x,o.x),Rr(t,s.y,r.y,o.y),Rr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(df(a,l.x,h.x,c.x,f.x),df(a,l.y,h.y,c.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},pa=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:kr,CubicBezierCurve:ca,CubicBezierCurve3:Zc,EllipseCurve:Nr,LineCurve:ha,LineCurve3:Jc,QuadraticBezierCurve:ua,QuadraticBezierCurve3:fa,SplineCurve:da}),jc=class extends wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pa[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new pa[s.type]().fromJSON(s))}return this}},ma=class extends jc{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ha(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ua(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ca(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new da(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let h=new Nr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Xn=class n extends _e{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],c=1/e,f=new L,u=new nt,d=new L,m=new L,_=new L,g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(m)}for(let b=0;b<=e;b++){let x=i+b*c*s,y=Math.sin(x),E=Math.cos(x);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*y,f.y=t[S].y,f.z=t[S].x*E,o.push(f.x,f.y,f.z),u.x=b/e,u.y=S/(t.length-1),a.push(u.x,u.y);let A=l[3*S+0]*y,P=l[3*S+1],v=l[3*S+0]*E;h.push(A,P,v)}}for(let b=0;b<e;b++)for(let x=0;x<t.length-1;x++){let y=x+b*t.length,E=y,S=y+t.length,A=y+t.length+1,P=y+1;r.push(E,S,P),r.push(A,P,S)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Fr=class n extends _e{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new L,c=new nt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[u]/t+1)/2,c.y=(o[u+1]/t+1)/2,l.push(c.x,c.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Js=class n extends _e{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],u=[],d=[],m=0,_=[],g=i/2,p=0;b(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function b(){let y=new L,E=new L,S=0,A=(e-t)/i;for(let P=0;P<=r;P++){let v=[],M=P/r,C=M*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,F=N*l+a,X=Math.sin(F),z=Math.cos(F);E.x=C*X,E.y=-M*i+g,E.z=C*z,f.push(E.x,E.y,E.z),y.set(X,A,z).normalize(),u.push(y.x,y.y,y.z),d.push(N,1-M),v.push(m++)}_.push(v)}for(let P=0;P<s;P++)for(let v=0;v<r;v++){let M=_[v][P],C=_[v+1][P],U=_[v+1][P+1],N=_[v][P+1];(t>0||v!==0)&&(c.push(M,C,N),S+=3),(e>0||v!==r-1)&&(c.push(C,U,N),S+=3)}h.addGroup(p,S,0),p+=S}function x(y){let E=m,S=new nt,A=new L,P=0,v=y===!0?t:e,M=y===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*M,0),u.push(0,M,0),d.push(.5,.5),m++;let C=m;for(let U=0;U<=s;U++){let F=U/s*l+a,X=Math.cos(F),z=Math.sin(F);A.x=v*z,A.y=g*M,A.z=v*X,f.push(A.x,A.y,A.z),u.push(0,M,0),S.x=X*.5+.5,S.y=z*.5*M+.5,d.push(S.x,S.y),m++}for(let U=0;U<s;U++){let N=E+U,F=C+U;y===!0?c.push(F,F+1,N):c.push(F+1,F,N),P+=3}h.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Or=class extends ma{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}},$_={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=qf(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h,c,f,u,d;if(i&&(r=K_(n,t,r,e)),n.length>80*e){a=h=n[0],l=c=n[1];for(let m=e;m<s;m+=e)f=n[m],u=n[m+1],f<a&&(a=f),u<l&&(l=u),f>h&&(h=f),u>c&&(c=u);d=Math.max(h-a,c-l),d=d!==0?32767/d:0}return Br(r,o,e,a,l,d,0),o}};function qf(n,t,e,i,s){let r,o;if(s===hx(n,t,e,i)>0)for(r=t;r<e;r+=i)o=pf(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=pf(r,n[r],n[r+1],o);return o&&Aa(o,o.next)&&(Vr(o),o=o.next),o}function es(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Aa(e,e.next)||Te(e.prev,e,e.next)===0)){if(Vr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Br(n,t,e,i,s,r,o){if(!n)return;!o&&r&&sx(n,i,s,r);let a=n,l,h;for(;n.prev!==n.next;){if(l=n.prev,h=n.next,r?J_(n,i,s,r):Z_(n)){t.push(l.i/e|0),t.push(n.i/e|0),t.push(h.i/e|0),Vr(n),n=h.next,a=h.next;continue}if(n=h,n===a){o?o===1?(n=j_(es(n),t,e),Br(n,t,e,i,s,r,2)):o===2&&Q_(n,t,e,i,s,r):Br(es(n),t,e,i,s,r,1);break}}}function Z_(n){let t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,h=i.y,c=s<r?s<o?s:o:r<o?r:o,f=a<l?a<h?a:h:l<h?l:h,u=s>r?s>o?s:o:r>o?r:o,d=a>l?a>h?a:h:l>h?l:h,m=i.next;for(;m!==t;){if(m.x>=c&&m.x<=u&&m.y>=f&&m.y<=d&&Ns(s,a,r,l,o,h,m.x,m.y)&&Te(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function J_(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,c=s.y,f=r.y,u=o.y,d=a<l?a<h?a:h:l<h?l:h,m=c<f?c<u?c:u:f<u?f:u,_=a>l?a>h?a:h:l>h?l:h,g=c>f?c>u?c:u:f>u?f:u,p=Qc(d,m,t,e,i),b=Qc(_,g,t,e,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=p&&y&&y.z<=b;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ns(a,c,l,f,h,u,x.x,x.y)&&Te(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ns(a,c,l,f,h,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&Ns(a,c,l,f,h,u,x.x,x.y)&&Te(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&Ns(a,c,l,f,h,u,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function j_(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Aa(s,r)&&Yf(s,i,i.next,r)&&zr(s,r)&&zr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),Vr(i),Vr(i.next),i=n=r),i=i.next}while(i!==n);return es(i)}function Q_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ax(o,a)){let l=$f(o,a);o=es(o,o.next),l=es(l,l.next),Br(o,t,e,i,s,r,0),Br(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function K_(n,t,e,i){let s=[],r,o,a,l,h;for(r=0,o=t.length;r<o;r++)a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,h=qf(n,a,l,i,!1),h===h.next&&(h.steiner=!0),s.push(ox(h));for(s.sort(tx),r=0;r<s.length;r++)e=ex(s[r],e);return e}function tx(n,t){return n.x-t.x}function ex(n,t){let e=nx(n,t);if(!e)return t;let i=$f(e,n);return es(i,i.next),es(e,e.next)}function nx(n,t){let e=t,i=-1/0,s,r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){let u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;let a=s,l=s.x,h=s.y,c=1/0,f;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ns(o<h?r:i,o,l,h,o<h?i:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),zr(e,n)&&(f<c||f===c&&(e.x>s.x||e.x===s.x&&ix(s,e)))&&(s=e,c=f)),e=e.next;while(e!==a);return s}function ix(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function sx(n,t,e,i){let s=n;do s.z===0&&(s.z=Qc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,rx(s)}function rx(n){let t,e,i,s,r,o,a,l,h=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<h&&(a++,i=i.nextZ,!!i);t++);for(l=h;a>0||l>0&&i;)a!==0&&(l===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,h*=2}while(o>1);return n}function Qc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ox(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ns(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function ax(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lx(n,t)&&(zr(n,t)&&zr(t,n)&&cx(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||Aa(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Aa(n,t){return n.x===t.x&&n.y===t.y}function Yf(n,t,e,i){let s=Ho(Te(n,t,e)),r=Ho(Te(n,t,i)),o=Ho(Te(e,i,n)),a=Ho(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&Vo(n,e,t)||r===0&&Vo(n,i,t)||o===0&&Vo(e,n,i)||a===0&&Vo(e,t,i))}function Vo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Ho(n){return n>0?1:n<0?-1:0}function lx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function zr(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function cx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $f(n,t){let e=new Kc(n.i,n.x,n.y),i=new Kc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function pf(n,t,e,i){let s=new Kc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function hx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var ji=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];mf(t),gf(i,t);let o=t.length;e.forEach(mf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,gf(i,e[l]);let a=$_.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function mf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function gf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ga=class n extends _e{constructor(t=new Or([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:ux,x,y=!1,E,S,A,P;p&&(x=p.getSpacedPoints(c),y=!0,u=!1,E=p.computeFrenetFrames(c,!1),S=new L,A=new L,P=new L),u||(g=0,d=0,m=0,_=0);let v=a.extractPoints(h),M=v.shape,C=v.holes;if(!ji.isClockWise(M)){M=M.reverse();for(let et=0,ct=C.length;et<ct;et++){let D=C[et];ji.isClockWise(D)&&(C[et]=D.reverse())}}let N=ji.triangulateShape(M,C),F=M;for(let et=0,ct=C.length;et<ct;et++){let D=C[et];M=M.concat(D)}function X(et,ct,D){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(ct,D)}let z=M.length,q=N.length;function H(et,ct,D){let Dt,rt,wt,ut=et.x-ct.x,Ot=et.y-ct.y,vt=D.x-et.x,R=D.y-et.y,w=ut*ut+Ot*Ot,V=ut*R-Ot*vt;if(Math.abs(V)>Number.EPSILON){let j=Math.sqrt(w),it=Math.sqrt(vt*vt+R*R),Q=ct.x-Ot/j,Rt=ct.y+ut/j,mt=D.x-R/it,bt=D.y+vt/it,Kt=((mt-Q)*R-(bt-Rt)*vt)/(ut*R-Ot*vt);Dt=Q+ut*Kt-et.x,rt=Rt+Ot*Kt-et.y;let at=Dt*Dt+rt*rt;if(at<=2)return new nt(Dt,rt);wt=Math.sqrt(at/2)}else{let j=!1;ut>Number.EPSILON?vt>Number.EPSILON&&(j=!0):ut<-Number.EPSILON?vt<-Number.EPSILON&&(j=!0):Math.sign(Ot)===Math.sign(R)&&(j=!0),j?(Dt=-Ot,rt=ut,wt=Math.sqrt(w)):(Dt=ut,rt=Ot,wt=Math.sqrt(w/2))}return new nt(Dt/wt,rt/wt)}let ot=[];for(let et=0,ct=F.length,D=ct-1,Dt=et+1;et<ct;et++,D++,Dt++)D===ct&&(D=0),Dt===ct&&(Dt=0),ot[et]=H(F[et],F[D],F[Dt]);let ft=[],dt,Lt=ot.concat();for(let et=0,ct=C.length;et<ct;et++){let D=C[et];dt=[];for(let Dt=0,rt=D.length,wt=rt-1,ut=Dt+1;Dt<rt;Dt++,wt++,ut++)wt===rt&&(wt=0),ut===rt&&(ut=0),dt[Dt]=H(D[Dt],D[wt],D[ut]);ft.push(dt),Lt=Lt.concat(dt)}for(let et=0;et<g;et++){let ct=et/g,D=d*Math.cos(ct*Math.PI/2),Dt=m*Math.sin(ct*Math.PI/2)+_;for(let rt=0,wt=F.length;rt<wt;rt++){let ut=X(F[rt],ot[rt],Dt);lt(ut.x,ut.y,-D)}for(let rt=0,wt=C.length;rt<wt;rt++){let ut=C[rt];dt=ft[rt];for(let Ot=0,vt=ut.length;Ot<vt;Ot++){let R=X(ut[Ot],dt[Ot],Dt);lt(R.x,R.y,-D)}}}let Qt=m+_;for(let et=0;et<z;et++){let ct=u?X(M[et],Lt[et],Qt):M[et];y?(A.copy(E.normals[0]).multiplyScalar(ct.x),S.copy(E.binormals[0]).multiplyScalar(ct.y),P.copy(x[0]).add(A).add(S),lt(P.x,P.y,P.z)):lt(ct.x,ct.y,0)}for(let et=1;et<=c;et++)for(let ct=0;ct<z;ct++){let D=u?X(M[ct],Lt[ct],Qt):M[ct];y?(A.copy(E.normals[et]).multiplyScalar(D.x),S.copy(E.binormals[et]).multiplyScalar(D.y),P.copy(x[et]).add(A).add(S),lt(P.x,P.y,P.z)):lt(D.x,D.y,f/c*et)}for(let et=g-1;et>=0;et--){let ct=et/g,D=d*Math.cos(ct*Math.PI/2),Dt=m*Math.sin(ct*Math.PI/2)+_;for(let rt=0,wt=F.length;rt<wt;rt++){let ut=X(F[rt],ot[rt],Dt);lt(ut.x,ut.y,f+D)}for(let rt=0,wt=C.length;rt<wt;rt++){let ut=C[rt];dt=ft[rt];for(let Ot=0,vt=ut.length;Ot<vt;Ot++){let R=X(ut[Ot],dt[Ot],Dt);y?lt(R.x,R.y+x[c-1].y,x[c-1].x+D):lt(R.x,R.y,f+D)}}}J(),st();function J(){let et=s.length/3;if(u){let ct=0,D=z*ct;for(let Dt=0;Dt<q;Dt++){let rt=N[Dt];Nt(rt[2]+D,rt[1]+D,rt[0]+D)}ct=c+g*2,D=z*ct;for(let Dt=0;Dt<q;Dt++){let rt=N[Dt];Nt(rt[0]+D,rt[1]+D,rt[2]+D)}}else{for(let ct=0;ct<q;ct++){let D=N[ct];Nt(D[2],D[1],D[0])}for(let ct=0;ct<q;ct++){let D=N[ct];Nt(D[0]+z*c,D[1]+z*c,D[2]+z*c)}}i.addGroup(et,s.length/3-et,0)}function st(){let et=s.length/3,ct=0;Mt(F,ct),ct+=F.length;for(let D=0,Dt=C.length;D<Dt;D++){let rt=C[D];Mt(rt,ct),ct+=rt.length}i.addGroup(et,s.length/3-et,1)}function Mt(et,ct){let D=et.length;for(;--D>=0;){let Dt=D,rt=D-1;rt<0&&(rt=et.length-1);for(let wt=0,ut=c+g*2;wt<ut;wt++){let Ot=z*wt,vt=z*(wt+1),R=ct+Dt+Ot,w=ct+rt+Ot,V=ct+rt+vt,j=ct+Dt+vt;Ht(R,w,V,j)}}}function lt(et,ct,D){l.push(et),l.push(ct),l.push(D)}function Nt(et,ct,D){zt(et),zt(ct),zt(D);let Dt=s.length/3,rt=b.generateTopUV(i,s,Dt-3,Dt-2,Dt-1);ee(rt[0]),ee(rt[1]),ee(rt[2])}function Ht(et,ct,D,Dt){zt(et),zt(ct),zt(Dt),zt(ct),zt(D),zt(Dt);let rt=s.length/3,wt=b.generateSideWallUV(i,s,rt-6,rt-3,rt-2,rt-1);ee(wt[0]),ee(wt[1]),ee(wt[3]),ee(wt[1]),ee(wt[2]),ee(wt[3])}function zt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function ee(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new pa[s.type]().fromJSON(s)),new n(i,t.options)}},ux={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],h=t[s*3],c=t[s*3+1];return[new nt(r,o),new nt(a,l),new nt(h,c)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-c)<Math.abs(o-h)?[new nt(o,1-l),new nt(h,1-f),new nt(u,1-m),new nt(_,1-p)]:[new nt(a,1-l),new nt(c,1-f),new nt(d,1-m),new nt(g,1-p)]}};function fx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Hr=class n extends _e{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),h=0,c=[],f=new L,u=new L,d=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){let b=[],x=p/i,y=0;p===0&&o===0?y=.5/e:p===i&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){let S=E/e;f.x=-t*Math.cos(s+S*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+S*r)*Math.sin(o+x*a),m.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(S+y,1-x),b.push(h++)}c.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let x=c[p][b+1],y=c[p][b],E=c[p+1][b],S=c[p+1][b+1];(p!==0||o>0)&&d.push(x,y,S),(p!==i-1||l<Math.PI)&&d.push(y,E,S)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _a=class n extends _e{constructor(t=new fa(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,l=new L,h=new nt,c=new L,f=[],u=[],d=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(d,2));function _(){for(let x=0;x<e;x++)g(x);g(r===!1?e:0),b(),p()}function g(x){c=t.getPointAt(x/e,c);let y=o.normals[x],E=o.binormals[x];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,P=Math.sin(A),v=-Math.cos(A);l.x=v*y.x+P*E.x,l.y=v*y.y+P*E.y,l.z=v*y.z+P*E.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let y=1;y<=s;y++){let E=(s+1)*(x-1)+(y-1),S=(s+1)*x+(y-1),A=(s+1)*x+y,P=(s+1)*(x-1)+y;m.push(E,S,P),m.push(S,A,P)}}function b(){for(let x=0;x<=e;x++)for(let y=0;y<=s;y++)h.x=x/e,h.y=y/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new pa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Sn=class extends Ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nf,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Go(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},th=class extends js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:r=t,a=2*e-i;break;case du:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=t,l=2*i-e;break;case du:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=o*c}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,p=-u*g+2*u*_-u*m,b=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*m+1,x=(-1-d)*g+(1.5+d)*_+.5*m,y=d*g-d*_;for(let E=0;E!==a;++E)r[E]=p*o[c+E]+b*o[h+E]+x*o[l+E]+y*o[f+E];return r}},eh=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,c=(i-e)/(s-e),f=1-c;for(let u=0;u!==a;++u)r[u]=o[h+u]*f+o[l+u]*c;return r}},nh=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Go(e,this.TimeBufferType),this.values=Go(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Go(t.times,Array),values:Go(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new th(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Zo:e=this.InterpolantFactoryMethodDiscrete;break;case Cc:e=this.InterpolantFactoryMethodLinear;break;case fl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zo;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return fl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&dx(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===fl,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],c=t[a+1];if(h!==c&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let m=0;m!==i;++m){let _=e[f+m];if(_!==e[u+m]||_!==e[d+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,h=0;h!==i;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Cc;var ns=class extends Fn{constructor(t,e,i){super(t,e,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Zo;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ih=class extends Fn{};ih.prototype.ValueTypeName="color";var sh=class extends Fn{};sh.prototype.ValueTypeName="number";var rh=class extends js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),h=t*a;for(let c=h+a;h!==c;h+=4)cn.slerpFlat(r,0,o,h-a,o,h,l);return r}},xa=class extends Fn{InterpolantFactoryMethodLinear(t){return new rh(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Fn{constructor(t,e,i){super(t,e,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=Zo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var oh=class extends Fn{};oh.prototype.ValueTypeName="vector";var ah=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return h.push(c,f),this},this.removeHandler=function(c){let f=h.indexOf(c);return f!==-1&&h.splice(f,2),this},this.getHandler=function(c){for(let f=0,u=h.length;f<u;f+=2){let d=h[f],m=h[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null}}},px=new ah,lh=class{constructor(t){this.manager=t!==void 0?t:px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};lh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gr=class extends qe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Qs=class extends Gr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Gl=new le,_f=new L,xf=new L,ya=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;_f.setFromMatrixPosition(t.matrixWorld),e.position.copy(_f),xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xf),e.updateMatrixWorld(),Gl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Gl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yf=new le,Mr=new L,Wl=new L,ch=class extends ya{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new he(2,1,1,1),new he(0,1,1,1),new he(3,1,1,1),new he(1,1,1,1),new he(3,0,1,1),new he(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Mr.setFromMatrixPosition(t.matrixWorld),i.position.copy(Mr),Wl.copy(i.position),Wl.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Wl),i.updateMatrixWorld(),s.makeTranslation(-Mr.x,-Mr.y,-Mr.z),yf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yf)}},va=class extends Gr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new ch}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},hh=class extends ya{constructor(){super(new Pi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends Gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new hh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wh="\\[\\]\\.:\\/",mx=new RegExp("["+wh+"]","g"),Sh="[^"+wh+"]",gx="[^"+wh.replace("\\.","")+"]",_x=/((?:WC+[\/:])*)/.source.replace("WC",Sh),xx=/(WCOD+)?/.source.replace("WCOD",gx),yx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sh),vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sh),bx=new RegExp("^"+_x+xx+yx+vx+"$"),Mx=["material","materials","bones","map"],uh=class{constructor(t,e,i){let s=i||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Me=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mx,"")}static parseTrackName(t){let e=bx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=uh;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vy=new Float32Array(1);var vf=new le,ba=class{constructor(t,e,i=0,s=1/0){this.ray=new Ki(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vf),this}intersectObject(t,e=!0,i=[]){return fh(t,this,i,e),i.sort(bf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)fh(t[s],this,i,e);return i.sort(bf),i}};function bf(n,t){return n.distance-t.distance}function fh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)fh(r[o],t,e,!0)}}var Wr=class{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ma=class extends Yc{constructor(t,e=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new _e;r.setIndex(new Be(i,1)),r.setAttribute("position",new Xt(s,3)),super(r,new oa({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){let e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}};var wa=class extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var hn={},Ft=Math.PI;var wx=n=>()=>(n=n*16807%2147483647)/2147483647,Li=(n,t,e,i)=>{let s=document.createElement("canvas");s.width=n,s.height=t,i(s.getContext("2d"),n,t,wx(n*31+t+e[0]*1e3|0));let r=new Zs(s);return r.colorSpace=Xe,r.wrapS=r.wrapT=Pr,r.anisotropy=8,r.rep=e,r},Pa=(n,t,e)=>`hsl(${n} ${t}% ${e}%)`,as=(n,t,e,i)=>{n.fillStyle=i,n.fillRect(0,0,t,e)},nr=(n,t,e)=>Li(256,512,[.5,1],(i,s,r,o)=>{as(i,s,r,Pa(n,t,e));for(let a=0;a<260;a++)i.fillStyle=Pa(n+o()*5-2,t,e+(o()-.5)*16),i.globalAlpha=.35,i.fillRect(o()*s,0,.6+o()*2.4,r);i.globalAlpha=1}),un=n=>Li(128,128,[.25,.25],(t,e,i,s)=>{as(t,e,i,n);for(let r=0;r<e;r+=2)for(let o=0;o<i;o+=2)t.fillStyle=s()<.5?"rgba(0,0,0,.05)":"rgba(255,255,255,.06)",t.fillRect(r,o,2,1+(r+o)/2%2)}),Yr=(n,t,e)=>Li(1024,1024,[2.4,1.6],(i,s,r,o)=>{let l=r/8;for(let h=0;h<8;h++){let c=-o()*500;for(;c<s;){let f=420+o()*260;i.fillStyle=Pa(n+o()*4,t+o()*6,e+o()*8),i.fillRect(c,h*l,f,l);for(let u=0;u<22;u++)i.fillStyle=`rgba(70,45,20,${o()*.09})`,i.fillRect(c,h*l+o()*l,f,1+o()*2);i.fillStyle="rgba(50,34,18,.5)",i.fillRect(c,h*l,2,l),c+=f}i.fillStyle="rgba(50,34,18,.45)",i.fillRect(0,h*l,s,2)}}),ir=(n,t,e,i)=>Li(512,512,i,(s,r,o,a)=>{as(s,r,o,t);let l=r/e;for(let h=0;h<e;h++)for(let c=0;c<e;c++)s.fillStyle=n,s.fillRect(h*l+1,c*l+1,l-2,l-2),s.fillStyle=`rgba(${a()<.5?"0,0,0":"255,255,255"},${a()*.05})`,s.fillRect(h*l+1,c*l+1,l-2,l-2)}),Ca=(n,t,e)=>Li(1024,1024,e,(i,s,r,o)=>{as(i,s,r,n);for(let a=0;a<30;a++){i.strokeStyle=t,i.globalAlpha=.1+o()*.3,i.lineWidth=.8+o()*3;let l=o()*s,h=o()*r,c=o()*6;i.beginPath(),i.moveTo(l,h);for(let f=0;f<14;f++)c+=(o()-.5)*1.1,i.lineTo(l+=Math.cos(c)*50,h+=Math.sin(c)*50);i.stroke()}i.globalAlpha=1}),$r=(n,t=.12)=>Li(512,512,[1.6,1.6],(e,i,s,r)=>{as(e,i,s,n);for(let o=0;o<12e3;o++)e.fillStyle=`rgba(${r()<.5?"0,0,0":"255,255,255"},${r()*t})`,e.fillRect(r()*i,r()*s,1+r()*2,1+r()*2)}),Th=(n,t,e)=>Li(512,512,[1,.6],(i,s,r,o)=>{as(i,s,r,"#cfc6ba");let a=8,l=r/a;for(let h=0;h<a;h++)for(let c=-1;c<4;c++)i.fillStyle=Pa(n+o()*6,t+o()*8,e+o()*9),i.fillRect(c*s/4+h%2*s/8+3,h*l+3,s/4-6,l-6)}),Zf=n=>Li(256,64,[1,1],(t,e,i)=>{as(t,e,i,n);for(let s=0;s<e;s+=32)t.fillStyle="rgba(0,0,0,.14)",t.fillRect(s,0,4,i),t.fillStyle="rgba(255,255,255,.18)",t.fillRect(s+4,0,3,i)}),Et=(n,t={})=>new Sn({...n.isTexture?{map:n}:{color:n},roughness:.8,...t});Object.assign(hn,{wall:Et("#f4f2ed"),white:Et("#f7f6f2",{roughness:.45}),lac:Et("#e9e5dc",{roughness:.5}),wood:Et(nr(30,36,52),{roughness:.6}),wal:Et(nr(22,34,27),{roughness:.55}),oakp:Et(nr(31,34,62),{roughness:.55}),oakd:Et(nr(27,26,33),{roughness:.55}),grey:Et(un("#a9a59d")),sofa:Et(un("#3f6b66")),clay:Et(un("#a5644a")),blue:Et(un("#4f7d9c")),sage:Et(un("#7f9477")),must:Et(un("#d5a441")),linen:Et(un("#f1ede4")),sand:Et(un("#cdbfa8")),bcl:Et(un("#e6dccb")),greige:Et(un("#b7a892")),taupe:Et(un("#86796a")),graf:Et(un("#55524e")),blk:Et("#1b1d1e",{roughness:.4}),brass:Et("#c79a4b",{metalness:1,roughness:.28}),chr:Et("#dfe4e6",{metalness:1,roughness:.15}),mir:Et("#e8eef0",{metalness:1,roughness:.05}),metal:Et("#1d1e20",{roughness:.45,metalness:.3}),cer:Et("#fdfdfc",{roughness:.12}),scr:Et("#101820",{roughness:.12}),glass:new Sn({color:"#cfe4ea",transparent:!0,opacity:.22,roughness:.03,depthWrite:!1,side:2}),stone:Et(ir("#e6e4df","#c4c1ba",2,[1.2,1.2]),{roughness:.25}),stone2:Et(ir("#d8cdbb","#b9ad99",2,[1.6,1.6]),{roughness:.3}),trav:Et(Ca("#e3d8c6","#b29a78",[2,2]),{roughness:.4}),marb:Et(Ca("#ece6da","#968062",[2.4,2.4]),{roughness:.25}),marbd:Et(Ca("#2a2927","#beaa8c",[1.2,1.2]),{roughness:.25}),leaf:Et("#4b7f46",{side:2,roughness:.55}),pot:Et("#d9d3c7"),cream:Et("#ece2d1",{roughness:.45}),doorx:Et("#6e543d",{roughness:.5}),deck:Et(Yr(28,26,42),{roughness:.8})});var hi=n=>Et(n,{roughness:.92}),ue=(n,t,e,i)=>{let s;return{t:n,k:t,sw:i,get mat(){return s??=e()}}},fn={oak:ue("Паркет, дуб","wood",()=>Et(Yr(31,32,56),{roughness:.5}),"#c49d6c"),wal:ue("Паркет, орех","wood",()=>Et(Yr(22,32,30),{roughness:.5}),"#6b4a34"),lam:ue("Ламинат серый","lam",()=>Et(Yr(34,8,60),{roughness:.55}),"#a8a298"),tile:ue("Керамогранит светлый","tile",()=>Et(ir("#e2ded6","#bdb8ae",2,[1.2,1.2]),{roughness:.28}),"#e2ded6"),dark:ue("Керамогранит тёмный","tile",()=>Et(ir("#55534f","#3b3936",2,[1.2,1.2]),{roughness:.3}),"#55534f"),marb:ue("Мрамор","own",()=>Et(Ca("#ece8e0","#8f8674",[2.4,2.4]),{roughness:.18}),"#ece8e0"),con:ue("Бетон","own",()=>Et($r("#a9a7a2"),{roughness:.85}),"#a9a7a2"),carp:ue("Ковролин","own",()=>Et(un("#a79e92"),{roughness:1}),"#a79e92")},Tn={white:ue("Белая краска","paint",()=>hi("#f5f3ee"),"#f5f3ee"),milk:ue("Молочная","paint",()=>hi("#ede4d3"),"#ede4d3"),beige:ue("Бежевая","paint",()=>hi("#d9c7ab"),"#d9c7ab"),gray:ue("Серая","paint",()=>hi("#bfbeba"),"#bfbeba"),sage:ue("Шалфей","paint",()=>hi("#a9b59f"),"#a9b59f"),sky:ue("Голубая","paint",()=>hi("#a9c0cc"),"#a9c0cc"),rose:ue("Пудровая","paint",()=>hi("#dcbcae"),"#dcbcae"),clay:ue("Терракота","paint",()=>hi("#b9745a"),"#b9745a"),graf:ue("Графит","paint",()=>hi("#4c4d4f"),"#4c4d4f"),tile:ue("Плитка белая","tile",()=>Et(ir("#f3f2ee","#cfccc4",4,[1.2,1.2]),{roughness:.2}),"#e9e8e4"),tileb:ue("Плитка голубая","tile",()=>Et(ir("#9dbccb","#e6eef0",5,[.75,.75]),{roughness:.2}),"#9dbccb"),wood:ue("Деревянные панели","own",()=>Et(nr(29,34,50),{roughness:.6}),"#a57c4f"),brick:ue("Кирпич","own",()=>Et(Th(14,42,42)),"#a45a41")},dn={fac:ue("Штукатурка бежевая","own",()=>Et($r("#d8cbb3"),{roughness:.95}),"#d8cbb3"),facw:ue("Штукатурка белая","own",()=>Et($r("#efede7",.06),{roughness:.95}),"#efede7"),facg:ue("Штукатурка серая","own",()=>Et($r("#a3a29e"),{roughness:.95}),"#a3a29e"),fbr:ue("Кирпич красный","own",()=>Et(Th(12,46,40)),"#a04f38"),fbw:ue("Кирпич светлый","own",()=>Et(Th(36,22,72)),"#d6c5a4"),fwd:ue("Дерево","own",()=>Et(Yr(27,34,44)),"#8d6644"),fmt:ue("Сэндвич-панели","own",()=>Et(Zf("#c9ced1"),{roughness:.5,metalness:.2}),"#c9ced1")},Zr={white:["Белая","#f4f3ef"],brown:["Коричневая","#5d4431"],graf:["Графит","#3a3c3e"],oak:["Дуб","#b48a5a"]},Sx={},Jf=n=>Sx[n]??=Et((Zr[n]||Zr.white)[1],{roughness:.45}),Re={ceil:Et("#fbfaf7",{roughness:.95}),slab:Et("#b9b4aa"),step:Et(nr(29,32,54),{roughness:.5}),roof:Et(Zf("#6b4a3c"),{roughness:.6}),ground:Et($r("#93a573",.1),{roughness:1}),sel:new Mn({color:"#ff9a1f",depthTest:!1,transparent:!0})};function Qf(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new _e,h=0;for(let c=0;c<n.length;++c){let f=n[c],u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,c),h+=d}}if(e){let c=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+c);c+=n[u].attributes.position.count}l.setIndex(f)}for(let c in r){let f=jf(r[c]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,f)}for(let c in o){let f=o[c][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let u=0;u<f;++u){let d=[];for(let _=0;_<o[c].length;++_)d.push(o[c][_][u]);let m=jf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}return l}function jf(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let c=n[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let o=new t(r),a=new Be(o,e,i),l=0;for(let h=0;h<n.length;++h){let c=n[h];if(c.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=c.count;u<d;u++)for(let m=0;m<e;m++){let _=c.getComponent(u,m);a.setComponent(u+f,m,_)}}else o.set(c.array,l);l+=c.count*e}return s!==void 0&&(a.gpuType=s),a}var Kf={"Шкаф|Шкафы и полки":"1:Шкаф с зеркалом 2:Шкаф 8:Стеллаж с декором 9:Стеллаж с книгами 36:Стенка с нишами 63:Гардероб 111:Шкаф-пенал левый 112:Шкаф-пенал правый 135,138:Гардероб угловой 158,159:Книжный шкаф 165,166:Гардероб 167:Гардероб с зеркалом 184:Книжный шкаф 194:Стеллаж с канистрами","ТВ|ТВ-стенки и рабочие места":"10:ТВ-стенка 16:ТВ-стенка с витринами 37:ТВ-стенка 57:ТВ-стенка с зеркалом 85:ТВ-стенка с рейками 118:Рабочее место с телевизором 130:Рабочий стол с зеркалом 149:ТВ-стенка 192:Тумба под экран","Картина|Картины":"11:Картина 59:Картина 97,98:Картина 155:Картина 163:Картина 185:Панно","Бра|Бра":"12:Бра 17,18:Бра 99,100,101,102:Бра","Диван|Диваны и скамьи":"13:Диван с оттоманкой 56:Банкетка 152:Банкетка 189:Скамья","Стол|Столы и столики":"14:Журнальный столик 19:Консоль 20:Обеденный стол 43:Низкий стол со скатертью 84:Низкий столик 180:Столик 187:Столик","Растение|Растения":"15:Дерево в горшке 110:Цветок в горшке 181:Цветок в горшке","Стул|Стулья, кресла, пуфы":"21,22,23,24,25,26,27,28,29,30,31,32:Стул 58:Пуф 119:Кресло 131:Пуф 132,133:Кресло 160:Кресло для чтения 161:Подставка для ног 186:Кресло 206,207,208,209,210,211,212,213,214,215,216,217:Кресло кинотеатра","Шторы|Шторы":"33,34,35:Шторы 60:Шторы 90,91:Шторы 105,106:Штора 120:Шторы 134:Шторы 157:Шторы 162:Шторы 170:Римская штора 188:Шторы","Радиатор|Радиаторы и сушители":"42:Решётка радиатора 82,83,92,103,104,226,227,228,229,230,231,232,233:Радиатор 68,71,144,148,173:Полотенцесушитель","Валик|Валики":"44,45,46,47,48,49,50,51:Валик","Панель|Изголовья и панели":"52:Изголовье с панелью 75,77,79,81:Мягкая спинка 150:Изголовье с драпировкой","Тумба|Тумбы":"53,54:Круглая тумба 116,117:Прикроватная тумба 127,128,129:Прикроватная тумба 153,154:Прикроватная тумба","Кровать|Кровати":"55:Кровать двуспальная 115:Кровать двуспальная 124,125,126:Кровать односпальная 151:Кровать двуспальная","Зеркало|Зеркала":"64:Зеркало 137:Зеркало 140:Зеркало","Ванна|Ванны и души":"65:Ванна 69:Душ с перегородкой 141,145:Душ 175:Душевая кабина 178:Ванна","Душ|Душевые стойки и смесители":"66:Душевая стойка 176:Душевая стойка 179:Смеситель для ванны 235,237,238,239:Гигиенический душ","Сантехника|Умывальники и унитазы":"67:Умывальник с зеркалом и полкой 70:Умывальник с зеркалом и полкой 234,236:Унитаз 61:Мойка с краном 142,146:Унитаз с инсталляцией 143:Умывальник с зеркалом 147:Умывальник с зеркалом 172:Умывальник с зеркалом 177:Унитаз с инсталляцией","Кухня|Кухня":"87:Кухонный гарнитур 88:Кофейная зона 89:Кухонный остров 62:Фасад посудомойки","Подиум|Подиум":"171:Подиум под ванну","Молитва|Молитвенная комната":"182:Михраб с ковриками 183:Подставка для книги","Звук|Колонки":"190,191:Колонка 193:Сабвуфер","Спорт|Тренажёры":"195:Беговая дорожка 196:Беговая дорожка 197:Велотренажёр 198:Силовая рама 199:Скамья для жима 200:Стойка с гантелями 201:Блочный тренажёр 202:Коврик 203:Большой мяч 204:Мячи 219:Шведская стенка","Разное|Разное":"205:Вешалка 218:Электрощит","Перегородка|Перегородки":"300:Перегородка 301:Перегородка с дверью 302:Перегородка с окном","Дверь|Двери":"303:Дверь 304:Дверь двустворчатая","Окно|Окна":"305:Окно широкое 306:Окно","Лестница|Лестницы":"307:Лестница, один марш","Дерево|Деревья":"220,221,222,223,224:Дерево 276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299:Дерево 320:Дерево большое 321:Дерево высокое 322:Дерево раскидистое 323:Кипарис 324:Дерево низкое","Куст|Кусты":"325:Куст 326:Куст низкий 327:Куст лаванды 328:Куст розовый","Двор|Мебель двора":"330:Диван садовый 331:Кресло садовое 332:Столик садовый 333:Столик круглый 334:Стул садовый 335:Стол уличный 336:Диван уличный 337:Топчан со столиком 338:Шезлонг 339:Зонт от солнца 343:Стол с лавками","Мангал|Мангал и уличная кухня":"340:Очаг с мангалом 341:Столешница у мангала 342:Дровник 345:Мангал с вытяжкой 346:Тандыр 347:Казан на печи 348:Кухня с мойкой 349:Чаша с огнём","Фонарь|Фонари":"354:Фонарь у дорожки 344:Гирлянда на столбах","Навес|Перголы и навесы":"225:Навес для машины 350:Пергола с полотном 351:Пергола большая 352:Навес для машины","Уличное|Разное во дворе":"355:Ящик с цветами 356:Растение в кадке 357:Душ уличный 358:Секция забора 353:Машина","Человек|Фигура человека":"360:Человек, 175 см 361:Ребёнок, 120 см"},td=[];for(let n in Kf)for(let t of Kf[n].matchAll(/([\d,]+):(.+?)(?=\s\d[\d,]*:|$)/g))for(let e of t[1].split(","))td[+e]=[t[2],n.split("|")[0],n.split("|")[1]];var ed=(n,...t)=>{td[n]=t};var Tx=400;var Di=[];var Ex=new L;function Ax(n,t,e,i){let s=n/2,r=t/2,o=e/2;i=Math.min(i,s*.95,r*.95,o*.95);let a=[],l=[],h=(u,d,m,_)=>{let g=[u*(_==0?s:s-i),d*(_==1?r:r-i),m*(_==2?o:o-i)],p=[0,0,0];return p[_]=[u,d,m][_],[g,p]},c=(u,d,m)=>{let _=d[0].map((x,y)=>x-u[0][y]),g=m[0].map((x,y)=>x-u[0][y]),p=[_[1]*g[2]-_[2]*g[1],_[2]*g[0]-_[0]*g[2],_[0]*g[1]-_[1]*g[0]],b=p[0]*u[0][0]+p[1]*u[0][1]+p[2]*u[0][2]>0;for(let x of b?[u,d,m]:[u,m,d])a.push(...x[0]),l.push(...x[1])},f=(u,d,m,_)=>{c(u,d,m),c(u,m,_)};for(let u of[1,-1]){f(h(u,-1,-1,0),h(u,1,-1,0),h(u,1,1,0),h(u,-1,1,0)),f(h(-1,u,-1,1),h(1,u,-1,1),h(1,u,1,1),h(-1,u,1,1)),f(h(-1,-1,u,2),h(1,-1,u,2),h(1,1,u,2),h(-1,1,u,2));for(let d of[1,-1]){f(h(u,d,-1,0),h(u,d,1,0),h(u,d,1,1),h(u,d,-1,1)),f(h(u,-1,d,0),h(u,1,d,0),h(u,1,d,2),h(u,-1,d,2)),f(h(-1,u,d,1),h(1,u,d,1),h(1,u,d,2),h(-1,u,d,2));for(let m of[1,-1])c(h(u,d,m,0),h(u,d,m,1),h(u,d,m,2))}}return id(a,l)}var id=(n,t)=>{let e=new _e;return e.setAttribute("position",new Xt(n,3)),e.setAttribute("normal",new Xt(t,3)),e};function Rx(n,t,e,i,s){let r=[n/2,t/2,e/2];i=Math.min(i,...r.map(f=>f*.98));let o=r.indexOf(Math.min(...r)),a=r.map((f,u)=>u==o?[-f,-f+i*.35,f-i*.35,f]:[-f,-f+i*.35,-f+i,0,f-i,f-i*.35,f]),l=[],h=[],c=f=>{let u=f.map((E,S)=>Math.max(-r[S]+i,Math.min(r[S]-i,E))),d=f.map((E,S)=>E-u[S]),m=Math.hypot(...d)||1,_=d.map(E=>E/m),g=u.map((E,S)=>E+_[S]*i),p=f.map((E,S)=>E/r[S]),b=[0,0,0];for(let E=0;E<3;E++){let S=(E+1)%3,A=(E+2)%3,P=(1-p[S]*p[S])*(1-p[A]*p[A])*s[E];g[E]+=_[E]*P,b[S]+=Math.abs(_[E])*2*p[S]/r[S]*(1-p[A]*p[A])*s[E],b[A]+=Math.abs(_[E])*2*p[A]/r[A]*(1-p[S]*p[S])*s[E]}let x=_.map((E,S)=>E+b[S]),y=Math.hypot(...x)||1;return[g,x.map(E=>E/y)]};for(let f=0;f<3;f++){let u=(f+1)%3,d=(f+2)%3;for(let m of[1,-1])for(let _=0;_+1<a[u].length;_++)for(let g=0;g+1<a[d].length;g++){let p=(S,A)=>{let P=[0,0,0];return P[f]=m*r[f],P[u]=a[u][S],P[d]=a[d][A],c(P)},b=p(_,g),x=p(_+1,g),y=p(_+1,g+1),E=p(_,g+1);for(let S of m>0?[b,x,y,b,y,E]:[b,y,x,b,E,y])l.push(...S[0]),h.push(...S[1])}}return id(l,h)}var Ah=class{constructor(t){this.put=t,this.M=new le,this.sol=[],this.n=0,this.bb=new tn}add(t,e,i=0,s=0,r=0,o){e.index&&(e=e.toNonIndexed());let a=t=="lamp"?Cx:hn[t],l=e.attributes.position,h=e.attributes.normal,c=l.count,f=a.map?.rep||[1,1];if(!(a.map&&!a.map.rep)||!e.attributes.uv){e.computeBoundingBox();let d=e.boundingBox,m=[d.max.x-d.min.x,d.max.y-d.min.y,d.max.z-d.min.z],_=m.indexOf(Math.max(...m)),g=new Float32Array(c*2),p=this.n*.377%1,b=this.n*.619%1;for(let x=0;x<c;x++){let y=[l.getX(x),l.getY(x),l.getZ(x)],E=[Math.abs(h.getX(x)),Math.abs(h.getY(x)),Math.abs(h.getZ(x))],S=E.indexOf(Math.max(...E)),A=(S+1)%3,P=(S+2)%3;A==_&&([A,P]=[P,A]),g[x*2]=y[A]/f[0]+p,g[x*2+1]=y[P]/f[1]+b}e.setAttribute("uv",new Be(g,2))}return this.n++,e.translate(i,s,r).applyMatrix4(this.M),e.computeBoundingBox(),this.bb.union(e.boundingBox),this.put(a,t,o||(t=="lamp"?"lamp":t=="mir"?"mir":a.transparent?"glass":"kit"),e),this}b(t,e,i,s,r,o,a,l=.006){return this.add(t,Ax(e,i,s,l),r,o+i/2,a)}s(t,e,i,s,r,o,a,l=.06,h=.02){let c=Math.min(e,i,s);return this.add(t,Rx(e,i,s,l,[e,i,s].map(f=>f==c?h:h*.35)),r,o+i/2,a)}c(t,e,i,s,r,o,a,l=14,h){return this.add(t,new Js(e,i,s,l,1,!!h),r,o+s/2,a)}o(t,e,i,s,r,o=1,a=14){return this.add(t,new Hr(e,a,Math.round(a*.7)).scale(1,o,1),i,s,r)}l(t,e,i,s,r,o=20){return this.add(t,new Xn(e.map(a=>new nt(...a)),o),i,s,r)}t(t,e,i,s=3,r=7,o=!1){return this.add(t,new _a(new kr(e.map(a=>new L(...a)),o,"catmullrom",.5),(e.length-1+o)*s,i,r,o))}r(t,e,i,s,r=s,o=8){let a=Ex.set(...e).clone(),l=new L(...i),h=a.distanceTo(l),c=new Js(r,s,h,o);return c.applyQuaternion(new cn().setFromUnitVectors(new L(0,1,0),l.clone().sub(a).normalize())),this.add(t,c,(a.x+l.x)/2,(a.y+l.y)/2,(a.z+l.z)/2)}at(t,e,i,s,r=0,o=0,a=0){let l=this.M;return this.M=l.clone().multiply(new le().makeRotationFromEuler(new bn(o,r,a,"YXZ")).setPosition(t,e,i)),s(this),this.M=l,this}arc(t,e,i,s,r,o,a,l,h=16,c=0){let f=[],u=[];for(let p=0;p<=h;p++){let b=p/h,x=r+(o-r)*b,y=l(b),E=Math.cos(x),S=Math.sin(x);for(let[A,P]of[[-1,a],[-1,y-s*.5],[-.7,y-s*.14],[0,y],[.7,y-s*.14],[1,y-s*.5],[1,a],[0,a-.004]])f.push(E*(e+A*s/2),P,S*(i+A*s/2)+c);if(p<h)for(let A=0;A<8;A++){let P=p*8+A,v=p*8+(A+1)%8;u.push(P,P+8,v,v,P+8,v+8)}}for(let p of[0,h]){let b=f.length/3;for(let x=0;x<8;x++)f.push(...f.slice((p*8+x)*3,(p*8+x)*3+3));for(let x=1;x<7;x++)p?u.push(b,b+x+1,b+x):u.push(b,b+x,b+x+1)}let m=new _e;m.setAttribute("position",new Xt(f,3)),m.setIndex(u),m.computeVertexNormals();let _=m.attributes.normal,g=0;for(let p=1;p<=h;p++){let b=p*8+3;g+=_.getY(b)}if(g<0){for(let p=0;p<u.length;p+=3)[u[p+1],u[p+2]]=[u[p+2],u[p+1]];m.setIndex(u),m.computeVertexNormals()}return this.add(t,m)}q4(t,e,i){for(let s of[-1,1])for(let r of[-1,1])i(s*t,r*e,s,r);return this}box(t,e,i,s,r,o,a){return this.sol.push({x:i,z:s,c:1,s:0,w:t/2,d:e/2,y0:r,y1:o,...a}),this}},Cx=new Mn({color:"#ffe3b8"}),Ia=Tx,Px={Диван:"Диваны и скамьи",Кресло:"Кресла и пуфы",Кровать:"Кровати",Стол:"Столы и столики",Стул:"Стулья, кресла, пуфы",Шкаф:"Шкафы и полки",Тумба:"Тумбы",Кухня:"Кухня",Техника:"Техника",Сантехника:"Умывальники и унитазы",Ванна:"Ванны и души",Люстра:"Люстры и подвесы",Торшер:"Торшеры и лампы",Бра:"Бра",Декор:"Декор",Мелочи:"Мелочи на стол и полку",Лампа:"Настольные лампы",Прибор:"Приборы на столешницу",ТВ:"ТВ-стенки и рабочие места",Картина:"Картины",Зеркало:"Зеркала",Ковёр:"Ковры",Растение:"Растения",Хозяйство:"Хозяйство",Человек:"Фигура человека",Двор:"Мебель двора",Мангал:"Мангал и уличная кухня",Игры:"Игры и спорт во дворе",Фонарь:"Фонари",Навес:"Перголы и навесы",Уличное:"Разное во дворе"},$=(n,t,e,i,s,r={})=>{let[o,a]=n.split("|");Di[Ia]={t:o,g:t,k:e,z:a?.split("×").map(Number),v:i.length?[["Как на картинке",{}],...i]:[],f:s,...r},ed(Ia,o,t,Px[t]),Ia++},mn=n=>{Ia=n};function sd(n,t){let e=new Ah(t);if(Di[n].f(e),Di[n].hu&&!e.sol.length){let i=e.bb.min,s=e.bb.max;e.box(s.x-i.x,s.z-i.z,(i.x+s.x)/2,(i.z+s.z)/2,i.y,s.y)}return e.sol}mn(400);var rd=(n,t,e,i=.1,s=.2)=>{n.t("blk",[[t,.006,e],[t+i*.5,.005,e-s*.3],[t-i*.4,.005,e-s*.55],[t+i*.15,.005,e-s*.85],[t+i*.15,.012,e-s]],.0032,5,5),n.b("blk",.018,.02,.03,t+i*.15,.002,e-s,.004)},tt=(n,...t)=>t.map(([e,i,s])=>[e,{[n]:i,...s}]);function La(n,t,{w:e,d:i=.92,sh:s=.44,h:r=.84,a:o=.2,ah:a=.62,n:l=3,leg:h="blk",lh:c=.1,bd:f=.2,r:u=.05,back:d=l,cush:m=.2}){let _=e-o*2,g=-i/2;if(n.b(t,e-.02,s-.16-c,i-.02,0,c,0,.02),o)for(let p of[-1,1])n.s(t,o,a-c+.01,i,p*(e-o)/2,c-.005,0,u,.008);n.s(t,e-(o?.02:0),r-.12-c,f,0,c,g+f/2,u,.006);for(let p=0;p<l;p++)n.s(t,_/l-.006,.17,i-f+.01,-_/2+_/l*(p+.5),s-.165,f/2+.01,.05,.022);for(let p=0;p<d;p++)n.at(-_/2+_/d*(p+.5),s+.005,g+f+m*.42,()=>n.s(t,_/d-.02,r-s-.01,m,0,0,0,.075,.035),0,-.16);c>.03&&n.q4(e/2-.09,i/2-.09,(p,b)=>n.c(h,.022,.016,c+.01,p,0,b,10)),n.box(e,i,0,0,0,.6),n.box(e,f+.06,0,g+f/2+.03,.6,r)}$("Диван трёхместный|220×92×84","Диван","софа гостиная мягкая мебель",tt("greige",["Серый","graf"],["Зелёный","sage"]),n=>La(n,"greige",{w:2.2}));$("Диван двухместный|165×90×84","Диван","софа маленький гостиная",tt("blue",["Бежевый","bcl"],["Горчичный","must"]),n=>La(n,"blue",{w:1.65,d:.9,n:2,leg:"wood",lh:.14,sh:.45,a:.16}));$("Диван угловой|270×170×85","Диван","софа г-образный большой гостиная",tt("bcl",["Серый","grey"],["Графит","graf"]),n=>{n.at(0,0,-.375,()=>{n.b("bcl",2.7-.02,.2,.95-.02,0,.08,0,.02),n.s("bcl",2.7-.02,.66,.2,0,.08,-.95/2+.1,.05,.006),n.s("bcl",.2,.55,.95,-2.7/2+.1,.075,0,.05,.008);for(let o=0;o<2;o++)n.s("bcl",.79,.17,.95-.19,-2.7/2+.2+.795*(o+.5),.28,.1,.05,.022),n.at(-2.7/2+.2+.795*(o+.5),.45,-.95/2+.29,()=>n.s("bcl",.77,.4,.2,0,0,0,.075,.035),0,-.16)}),n.b("bcl",.9,.2,1.7-.02,2.7/2-.46,.08,0,.02),n.s("bcl",.2,.66,1.7,2.7/2-.1,.08,0,.05,.006),n.s("bcl",.7,.17,1.7-.19,2.7/2-.555,.28,.095,.05,.022),n.at(2.7/2-.55,.45,-1.7/2+.29,()=>n.s("bcl",.66,.4,.2,0,0,0,.075,.035),0,-.16),n.at(2.7/2-.29,.45,.32,()=>n.s("bcl",.75,.4,.2,0,0,0,.075,.035),-Ft/2,-.16);for(let[o,a]of[[-1.26,-.76],[-1.26,.01],[.5,.01],[1.26,-.76],[1.26,.76],[.5,.76]])n.c("blk",.022,.018,.09,o,0,a,10);n.box(2.7,.95,0,-.375,0,.6).box(.92,1.7,2.7/2-.46,0,0,.6).box(2.7,.26,0,-1.7/2+.13,.6,.84)});$("Диван-кровать|200×98×88","Диван","раскладной софа спальное место гости",tt("taupe",["Синий","blue"],["Песочный","sand"]),n=>{La(n,"taupe",{w:2,d:.98,n:2,back:3,a:.14,ah:.58,h:.88,sh:.46,lh:.06,leg:"blk"}),n.b("blk",1.66,.012,.012,0,.24,.488,.004),n.t("taupe",[[-.1,.21,.49],[-.09,.17,.515],[.09,.17,.515],[.1,.21,.49]],.01,3,6)});$("Диван модульный с оттоманкой|300×160×78","Диван","софа низкий большой лаунж шезлонг",tt("linen",["Серо-бежевый","greige"],["Терракотовый","clay"]),n=>{let t="linen";for(let s=0;s<3;s++){let r=s==2?1.6:1.02,o=-1+s;n.b("blk",.9,.04,r-.14,o,0,-1.6/2+r/2,.004),n.s(t,.995,.22,r,o,.035,-1.6/2+r/2,.05,.01),n.s(t,.985,.17,r-.24,o,.25,-1.6/2+r/2+.115,.07,.025),n.s(t,.99,.42,.25,o,.25,-1.6/2+.125,.09,.02),n.at(o+.02,.43,-1.6/2+.33,()=>n.s(t,.62-.08*(s%2),.36,.17,0,0,0,.08,.04),.08*(s-1),-.22)}n.s(t,.24,.34,1.02-.25,-1.38,.25,-1.6/2+.25+(1.02-.25)/2,.09,.015),n.box(3,1.02,0,-1.6/2+1.02/2,0,.45).box(1,1.6,1,0,0,.45).box(3,.25,0,-1.6/2+.125,.45,.68)});$("Диван классический стёганый|210×92×80","Диван","честерфилд кожаный капитоне кабинет",tt("doorx",["Зелёный","sofa"],["Чёрный","blk"]),n=>{let t="doorx";n.b(t,2.15-.12,.24,.92-.08,0,.1,0,.02);for(let s=0;s<3;s++)n.s(t,.585,.15,.7,-.59+s*.59,.31,.1,.045,.018);n.s(t,2.15-.1,.52,.17,0,.2,-.92/2+.12,.06,.004);for(let s of[-1,1])n.s(t,.17,.52,.92-.06,s*(2.15/2-.14),.2,.02,.06,.004),n.at(s*(2.15/2-.13),.71,.02,()=>n.c(t,.095,.095,.92,0,-.92/2,0,16),0,Ft/2),n.at(s*(2.15/2-.13),.71,.482,()=>n.o("brass",.02,0,0,0,.5,8),0,Ft/2);n.at(0,.71,-.92/2+.11,()=>n.c(t,.095,.095,2.15-.26,0,-(2.15-.26)/2,0,16),0,0,Ft/2);for(let s=0;s<2;s++)for(let r=0;r<11-s;r++)n.o(t,.014,-.8+.16*(r+s*.5),.54+s*.09,-.92/2+.212,1,6);n.q4(2.15/2-.14,.92/2-.1,(s,r)=>n.l("wal",[[.018,0],[.032,.02],[.022,.05],[.034,.08],[.034,.105]],s,0,r,12)),n.box(2.15,.92,0,0,0,.6).box(2.15,.24,0,-.92/2+.12,.6,.8)});$("Диван на деревянных ножках|190×82×82","Диван","софа ретро скандинавский лёгкий",tt("must",["Синий","blue"],["Светло-серый","grey"]),n=>{let t="must";n.b("wood",1.9-.16,.05,.82-.14,0,.2,0,.012);for(let s of[-1,1])n.s(t,.09,.34,.82-.06,s*(1.9/2-.05),.25,0,.035,.004);for(let s=0;s<2;s++)n.s(t,.855,.15,.82-.17,-.43+s*.86,.25,.07,.05,.02);n.at(0,.3,-.82/2+.12,()=>{n.s(t,1.9-.04,.52,.12,0,0,0,.05,.006);for(let s=0;s<9;s++)n.o("wood",.013,-.72+s*.18,.36,.062,.6,8)},0,-.14),n.q4(1.9/2-.2,.82/2-.14,(s,r,o,a)=>n.r("wood",[s+o*.06,0,r+a*.05],[s,.21,r],.013,.024,10)),n.box(1.9,.82,0,0,0,.55).box(1.9,.2,0,-.82/2+.1,.55,.8)});$("Кресло мягкое|90×88×84","Кресло","гостиная отдых",tt("sage",["Бежевое","bcl"],["Терракотовое","clay"]),n=>La(n,"sage",{w:.9,d:.88,n:1,a:.17,ah:.6,leg:"wood",lh:.13,sh:.45}));$("Кресло с ушами|78×82×108","Кресло","каминное высокая спинка читать",tt("sofa",["Серое","grey"],["Горчичное","must"]),n=>{let t="sofa";n.b(t,.66,.16,.68,0,.2,.03,.03),n.s(t,.53,.15,.62,0,.34,.08,.05,.025),n.at(0,.38,-.27,()=>{n.s(t,.66,.72,.13,0,0,0,.055,.02);for(let e of[-1,1])n.at(e*.335,.2,.1,()=>n.s(t,.075,.5,.27,0,0,0,.035,.006),e*-.14)},0,-.13);for(let e of[-1,1])n.s(t,.1,.29,.62,e*.335,.33,.06,.045,.006);n.q4(.27,.27,(e,i,s,r)=>n.r("wal",[e+s*.02,0,i+r*.04],[e,.21,i],.013,.024,10)),n.box(.78,.82,0,0,0,.6).box(.74,.3,0,-.26,.6,1.08)});$("Кресло-качалка|62×95×105","Кресло","качалка дача терраса балкон",tt("oakp",["Тёмный орех","wal",{linen:"taupe"}],["Белое","white",{linen:"grey"}]),n=>{let t="oakp";for(let e of[-1,1]){let i=e*.27;n.t(t,[[i,.1,-.52],[i,.035,-.3],[i,.017,0],[i,.035,.28],[i,.085,.46]],.017,4,8),n.r(t,[i,.03,.24],[i,.63,.27],.016),n.r(t,[i,.03,-.2],[i,.62,-.22],.016),n.b(t,.06,.026,.56,i,.62,.04,.011)}n.at(0,.4,.02,()=>{n.b(t,.52,.03,.5,0,0,0,.01),n.s("linen",.49,.06,.47,0,.03,0,.028,.012)},0,-.1),n.at(0,.42,-.22,()=>{for(let e of[-1,1])n.r(t,[e*.235,0,0],[e*.235,.68,0],.016);for(let e=0;e<6;e++)n.b(t,.035,.58,.012,-.17+e*.068,.03,0,.004);n.b(t,.5,.08,.025,0,.6,0,.011),n.s("linen",.4,.5,.05,0,.09,.035,.024,.012)},0,-.24),n.box(.62,.95,0,0,0,.6).box(.55,.3,0,-.32,.6,1.05)});$("Кресло круглое вращающееся|78×76×72","Кресло","бочонок поворотное",tt("cream",["Серо-бежевое","greige"],["Синее","blue"]),n=>{let t="cream";n.c("metal",.24,.25,.03,0,0,0,24),n.c("metal",.05,.05,.1,0,.03,0,12),n.s(t,.7,.2,.7,0,.12,0,.099,0),n.s(t,.56,.15,.58,0,.3,.06,.07,.03);for(let e=0;e<9;e++){let i=Ft*(.02+e/8*.96)+Ft;n.at(Math.cos(i)*.315,.14,Math.sin(i)*.315,()=>n.s(t,.145,.54+.04*Math.sin(e/8*Ft),.12,0,0,0,.055,.008),-i+Ft/2)}n.box(.78,.76,0,0,0,.6)});$("Пуф круглый|50×50×42","Кресло","пуфик банкетка подставка для ног",tt("clay",["Бежевый","bcl"],["Графит","graf"]),n=>{n.l("clay",[[0,.02],[.215,.02],[.245,.05],[.25,.2],[.25,.33],[.235,.385],[.19,.41],[.1,.42],[0,.422]],0,0,0,28);for(let t=0;t<2;t++)n.t("clay",Array.from({length:12},(e,i)=>[Math.cos(i/12*2*Ft)*.251,.06+t*.31,Math.sin(i/12*2*Ft)*.251]),.006,2,5,!0);for(let t=0;t<4;t++)n.c("wood",.02,.017,.03,Math.cos(t*Ft/2+.8)*.18,0,Math.sin(t*Ft/2+.8)*.18,8);n.box(.48,.48,0,0,0,.42)});mn(420);function sr(n,t,e,i,s,{sheet:r="white",cov:o="bcl",pl:a=2,thr:l,mh:h=.2}={}){n.s(r,t-.02,h,e,0,i,s+e/2,.05,.006);let c=i+h,f=s+e;n.s(o,t+.05,.07,e*.68,0,c-.028,f-e*.34+.015,.034,.012);for(let d of[-1,1])n.s(o,.035,h*.8,e*.67,d*(t/2+.012),c-h*.76,f-e*.335,.016,.004);n.s(o,t+.03,h*.8,.035,0,c-h*.76,f+.012,.016,.004),n.s(r,t+.05,.05,.24,0,c+.012,f-e*.68+.08,.024,.006);let u=a==1?Math.min(.68,t-.12):Math.min(.68,t/2-.05);for(let d=0;d<a;d++){let m=a==1?0:(d-.5)*t*.5;n.at(m,c-.005,s+.27,()=>n.s(r,u,.13,.46,0,0,0,.062,.035),0,-.2)}l&&n.s(l,t+.075,.03,.48,0,c+.034,f-.36,.014,.01)}$("Кровать двуспальная мягкая|176×215×110","Кровать","спальня 160 двухспальная изголовье",tt("greige",["Синяя","blue"],["Графит","graf"]),n=>{let t="greige";n.s(t,1.76,1.02,.12,0,.08,.06,.045,.004);for(let e=0;e<4;e++)n.s(t,.425,.56,.05,-.645+e*.43,.5,.135,.022,.012);n.s(t,1.72,.26,2.03,0,.08,1.135,.04,.004),sr(n,1.6,2,.27,.13,{thr:t}),n.q4(.78,.9,(e,i)=>n.c("blk",.025,.02,.09,e,0,i+1.1,10)),n.box(1.76,2.15,0,1.075,0,.5).box(1.76,.16,0,.08,.5,1.1)});$("Кровать с деревянным каркасом|188×212×95","Кровать","спальня 180 двухспальная",tt("oakp",["Орех","wal"],["Белая","white"]),n=>{let t="oakp";for(let e of[-1,1])n.b(t,.06,.95,.05,e*.91,0,.025,.012),n.b(t,.035,.2,2.02,e*.92,.16,1.06,.01),n.b(t,.06,.38,.06,e*.91,0,2.09,.012);for(let e=0;e<4;e++)n.b(t,1.77,.1,.024,0,.38+e*.14,.03,.008);n.b(t,1.78,.2,.035,0,.16,2.09,.01),sr(n,1.76,1.98,.28,.075,{cov:"sage",thr:"linen"}),n.box(1.88,2.12,0,1.06,0,.5).box(1.88,.08,0,.04,.5,.95)});$("Кровать с высоким изголовьем|200×220×130","Кровать","спальня 180 стёганая классика двухспальная большая",tt("cream",["Изумрудная","sofa"],["Тауп","taupe"]),n=>{let t="cream";n.s(t,2,1.22,.13,0,.08,.065,.055,.004);for(let e=0;e<4;e++)for(let i=0;i<7-e%2;i++)n.at(-.84+.28*i+e%2*.14,.58+e*.17,.135,()=>n.b(t,.272,.163,.05,0,-.08,0,.022));n.s(t,1.92,.3,2.06,0,.06,1.17,.05,.004),sr(n,1.8,2,.29,.15,{cov:"linen",thr:t}),n.q4(.86,.92,(e,i)=>n.c("brass",.022,.016,.07,e,0,i+1.14,10)),n.box(2,2.2,0,1.1,0,.5).box(2,.18,0,.09,.5,1.3)});$("Кровать односпальная|96×208×85","Кровать","спальня 90 подростковая гостевая",tt("wood",["Белая","white"],["Тёмная","oakd"]),n=>{let t="wood";n.b(t,.96,.85,.03,0,0,.015,.01);for(let e of[-1,1])n.b(t,.025,.22,2.03,e*.467,.14,1.045,.008);n.b(t,.96,.36,.03,0,0,2.065,.01),sr(n,.9,1.99,.26,.05,{cov:"blue",pl:1,mh:.18}),n.box(.96,2.08,0,1.04,0,.48).box(.96,.05,0,.025,.48,.85)});$("Кровать с ящиками|170×208×100","Кровать","спальня 160 хранение ящики двухспальная",tt("white",["Дуб","oakp"],["Орех","wal"]),n=>{let t="white";n.b(t,1.7,1,.04,0,0,.02,.008),n.b(t,1.66,.3,2.02,0,.03,1.06,.006);for(let e of[-1,1])for(let i=0;i<2;i++)n.b(t,.018,.21,.94,e*.838,.07,.58+i*.97,.005),n.b("brass",.014,.014,.2,e*.856,.185,.58+i*.97,.004);sr(n,1.6,1.98,.3,.05,{cov:"taupe",thr:"must"}),n.box(1.7,2.08,0,1.04,0,.52).box(1.7,.06,0,.03,.52,1)});$("Кровать двухъярусная|98×208×165","Кровать","детская дети лестница второй ярус",tt("wood",["Белая","white"],["Графит","graf"]),n=>{let t="wood";n.q4(.46,1.01,(e,i)=>n.b(t,.06,1.65,.06,e,0,i+1.04,.012));for(let e of[.22,1.06]){for(let i of[-1,1])n.b(t,.025,.14,1.98,i*.465,e,1.04,.007);for(let i of[.03,2.05])n.b(t,.88,.14,.025,0,e,i,.007);sr(n,.86,1.94,e+.05,.07,{cov:e<1?"sage":"must",pl:1,mh:.13})}for(let e of[.03,2.05])for(let i of[.55,.72,1.4,1.55])n.b(t,.88,.06,.02,0,i,e,.007);for(let e of[1.36,1.52])n.b(t,.02,.06,1.98,-.465,e,1.04,.007),n.b(t,.02,.06,1.42,.465,e,.76,.007);for(let e of[1.52,1.86])n.b(t,.03,1.6,.045,.475,0,e,.009);for(let e=0;e<5;e++)n.b(t,.028,.035,.34,.475,.24+e*.26,1.69,.009);n.box(.98,2.08,0,1.04,0,1.65)});$("Кроватка детская|66×126×90","Кровать","младенец малыш манеж люлька",tt("white",["Дерево","wood"],["Серая","grey"]),n=>{let t="white";n.q4(.3,.6,(e,i)=>n.b(t,.045,.9,.045,e,0,i,.012));for(let e of[-1,1]){for(let i of[.2,.84])n.b(t,.03,.045,1.17,e*.3,i,0,.01);for(let i=0;i<14;i++)n.c(t,.0075,.0075,.6,e*.3,.24,-.53+i*.0815,6);for(let i of[.2,.84])n.b(t,.57,.045,.03,0,i,e*.6,.01);for(let i=0;i<6;i++)n.c(t,.0075,.0075,.6,-.22+i*.088,.24,e*.6,6)}n.s("white",.58,.11,1.17,0,.28,0,.04,.006),n.s("must",.57,.045,.7,0,.38,.2,.022,.012),n.s("white",.36,.05,.26,0,.38,-.43,.024,.014),n.box(.66,1.26,0,0,0,.9)});$("Кушетка|200×86×80","Кровать","тахта дневная кровать диван гостевая",tt("linen",["Синяя","blue"],["Шалфей","sage"]),n=>{let t="linen";for(let e of[-1,1]){n.t("blk",[[e*.985,0,-.4],[e*.985,.6,-.4],[e*.985,.79,-.3],[e*.985,.79,.3],[e*.985,.6,.4],[e*.985,0,.4]],.014,4,8);for(let i=0;i<4;i++)n.c("blk",.008,.008,.46,e*.985,.32,-.24+i*.16,6)}for(let e of[-.4,.4])n.b("blk",1.97,.035,.03,0,.29,e,.006);n.r("blk",[-.985,.72,-.4],[.985,.72,-.4],.012),n.s(t,1.93,.18,.8,0,.32,0,.055,.02);for(let[e,i]of[[-.68,t],[-.2,"taupe"],[.28,t],[.74,"taupe"]])n.at(e,.5,-.27,()=>n.s(i,.45,.42,.15,0,0,0,.07,.045),e*.12,-.26);n.box(2,.86,0,0,0,.6)});mn(430);var Ix=(n,t,e,i,s,r=.05,o=0)=>n.q4(e/2-r/2-o,i/2-r/2-o,(a,l)=>n.b(t,r,s,r,a,0,l,.006));$("Стол обеденный на 6 человек|160×90×75","Стол","кухня столовая прямоугольный",tt("oakp",["Орех","wal"],["Белый","white"]),n=>{let t="oakp";n.b(t,1.6,.035,.9,0,.715,0,.012),n.b(t,1.42,.07,.022,0,.645,.35,.004).b(t,1.42,.07,.022,0,.645,-.35,.004),n.q4(.7,.36,(e,i,s,r)=>n.r(t,[e+s*.03,0,i+r*.02],[e,.715,i],.017,.03,10)),n.box(1.6,.9,0,0,.64,.75,{tb:1})});$("Стол обеденный на 10 человек|240×100×76","Стол","большой столовая прямоугольный гости",tt("wal",["Дуб","oakp"],["Травертин","trav"]),n=>{n.b("wal",2.4,.05,1,0,.71,0,.015);for(let e of[-1,1])n.at(e*.82,0,0,()=>{for(let i of[-1,1])n.at(0,.36,0,()=>n.b("blk",.07,.92,.04,0,-.46,0,.006),0,i*.62);n.b("blk",.07,.03,.72,0,.68,0,.005)});n.b("blk",1.64,.035,.035,0,.34,0,.005),n.box(2.4,1,0,0,.66,.76,{tb:1}).box(1.75,.2,0,0,0,.7,{tb:1})});$("Стол круглый|110×110×75","Стол","обеденный кухня на 4 человека",tt("white",["Мрамор","marb"],["Дуб","oakp"]),n=>{n.l("white",[[0,.72],[.53,.72],[.55,.735],[.55,.742],[.54,.75],[0,.75]],0,0,0,40),n.l("white",[[0,0],[.3,0],[.3,.012],[.12,.04],[.05,.14],[.038,.4],[.05,.62],[.14,.72]],0,0,0,28),n.box(1.02,1.02,0,0,.7,.75,{tb:1}).box(.3,.3,0,0,0,.7,{tb:1})});$("Стол раздвижной|140×80×76","Стол","раскладной кухня обеденный",tt("cream",["Дуб","oakp"],["Графит","graf"]),n=>{n.b("cream",.69,.03,.8,-.352,.73,0,.008).b("cream",.69,.03,.8,.352,.73,0,.008),n.b("cream",1.22,.075,.64,0,.655,0,.005),Ix(n,"oakp",1.3,.72,.73,.055),n.box(1.4,.8,0,0,.65,.76,{tb:1})});$("Стол письменный|120×60×75","Стол","рабочий компьютерный кабинет школьник уроки",tt("wood",["Белый","white"],["Орех","wal"]),n=>{let t="wood";n.b(t,1.2,.025,.6,0,.725,0,.006),n.b(t,.4,.58,.54,.38,.12,-.01,.006);for(let e=0;e<3;e++)n.b("white",.38,.178,.018,.38,.13+e*.19,.265,.005),n.b("blk",.12,.012,.018,.38,.225+e*.19,.282,.004);for(let e of[-.25,.25])n.b("blk",.03,.725,.03,-.57,0,e,.004);n.b("blk",.03,.03,.5,-.57,.02,0,.004);for(let e of[-.22,.2])n.c("blk",.015,.015,.12,.24,0,e,8).c("blk",.015,.015,.12,.52,0,e,8);n.b(t,.72,.3,.016,-.2,.42,-.27,.004),n.box(1.2,.6,0,0,.7,.75,{tb:1}).box(.42,.56,.38,0,0,.7)});$("Стол компьютерный с подъёмом|140×70×74","Стол","рабочий регулируемый стоя офис кабинет",tt("white",["Дуб","oakp"],["Чёрный","blk"]),n=>{n.b("white",1.4,.028,.7,0,.712,0,.01);for(let t of[-1,1])n.b("metal",.07,.03,.62,t*.52,0,0,.008),n.b("metal",.085,.4,.055,t*.52,.03,0,.005),n.b("metal",.07,.66,.042,t*.52,.05,0,.004),n.b("metal",.05,.022,.56,t*.52,.69,0,.004);n.b("metal",1,.05,.03,0,.655,0,.004),n.b("blk",.11,.02,.05,.56,.695,.32,.004),n.t("blk",[[.2,.7,-.2],[.28,.45,-.25],[.4,.35,-.22],[.52,.42,-.1]],.006,5,5),n.box(1.4,.7,0,0,.68,.74,{tb:1})});$("Столик журнальный круглый|80×80×42","Стол","кофейный гостиная",tt("wal",["Мрамор","marb"],["Белый","white"]),n=>{n.l("wal",[[0,.385],[.38,.385],[.4,.4],[.4,.41],[.39,.42],[0,.42]],0,0,0,36);for(let t=0;t<3;t++){let e=t*2*Ft/3+.5;n.r("blk",[Math.cos(e)*.33,0,Math.sin(e)*.33],[Math.cos(e)*.24,.387,Math.sin(e)*.24],.011,.016,10)}n.l("wal",[[0,.14],[.24,.14],[.25,.15],[.24,.16],[0,.16]],0,0,0,28),n.box(.74,.74,0,0,.36,.42).box(.3,.3,0,0,0,.36)});$("Столики журнальные, пара|105×70×45","Стол","кофейный гостиная набор комплект мрамор",tt("marb",["Тёмный камень","marbd"],["Дерево","oakp"]),n=>{for(let[t,e,i,s]of[[-.175,0,.35,.36],[.275,.09,.25,.45]]){n.l("marb",[[0,s-.02],[i-.008,s-.02],[i,s-.012],[i,s-.006],[i-.006,s],[0,s]],t,0,e,34),n.t("brass",Array.from({length:14},(r,o)=>[t+Math.cos(o/14*2*Ft)*(i-.05),.008,e+Math.sin(o/14*2*Ft)*(i-.05)]),.007,2,6,!0);for(let r=0;r<4;r++){let o=r*Ft/2+.6;n.r("brass",[t+Math.cos(o)*(i-.05),.008,e+Math.sin(o)*(i-.05)],[t+Math.cos(o)*(i-.05),s-.02,e+Math.sin(o)*(i-.05)],.007,.007,6)}}n.box(1.05,.7,0,0,0,.45)});$("Консоль узкая|110×32×80","Стол","прихожая столик у стены",tt("oakd",["Дуб","oakp"],["Белая","white"]),n=>{let t="oakd";n.b(t,1.1,.028,.32,0,.772,.16,.007),n.b(t,1.02,.11,.28,0,.66,.155,.004);for(let e of[-1,1])n.b(t,.49,.09,.014,e*.255,.67,.3,.004),n.o("brass",.011,e*.255,.715,.315,1,8);n.q4(.51,.12,(e,i)=>n.r("blk",[e,0,i+.16],[e*.97,.66,i+.155],.009,.014,8)),n.b(t,.98,.02,.24,0,.2,.16,.005),n.box(1.1,.32,0,.16,0,.8)});$("Барная стойка|150×50×105","Стол","бар кухня высокий",tt("stone2",["Дерево","oakp"],["Тёмный камень","marbd"]),n=>{n.b("stone2",1.5,.04,.5,0,1.01,0,.008),n.b("oakd",1.4,.96,.28,0,.05,-.07,.004),n.b("blk",1.36,.05,.24,0,0,-.07,.003);for(let t=0;t<23;t++)n.b("oakd",.032,.96,.018,-.66+t*.06,.05,.078,.004);n.r("brass",[-.68,.2,.2],[.68,.2,.2],.013,.013,10);for(let t of[-.6,0,.6])n.r("brass",[t,.2,.2],[t,.2,.07],.009,.009,6);n.box(1.5,.36,0,-.07,0,1.05)});mn(440);var Jr=(n,t,e,i,s,r=.03,o=.012)=>n.q4(e/2-.03,i/2-.03,(a,l,h,c)=>n.r(t,[a+h*r,0,l+c*r],[a,s,l],o,o+.007,8));$("Стул мягкий|48×55×88","Стул","обеденный кухня столовая",tt("greige",["Синий","blue"],["Горчичный","must"]),n=>{n.s("greige",.46,.09,.46,0,.4,.02,.035,.012),n.at(0,.46,-.19,()=>n.s("greige",.44,.44,.07,0,0,0,.03,.012),0,-.16),Jr(n,"blk",.42,.42,.41),n.box(.48,.5,0,.02,0,.47)});$("Стул деревянный|45×50×85","Стул","кухня обеденный классический",tt("wood",["Белый","white"],["Орех","wal"]),n=>{let t="wood";n.b(t,.44,.03,.42,0,.43,.02,.012),Jr(n,t,.42,.4,.44,.015),n.at(0,.45,-.18,()=>{for(let e of[-1,1])n.r(t,[e*.19,0,0],[e*.19,.41,0],.014,.012);n.b(t,.42,.07,.02,0,.33,0,.009),n.b(t,.36,.045,.016,0,.18,0,.007);for(let e=0;e<4;e++)n.r(t,[-.12+e*.08,0,0],[-.12+e*.08,.34,0],.007,.007,6)},0,-.14),n.box(.45,.48,0,0,0,.46)});$("Стул пластиковый на буковых ножках|47×53×82","Стул","скандинавский кухня белый",tt("white",["Чёрный","blk"],["Голубой","#a9bfca"]),n=>{let t="white";n.s(t,.45,.045,.42,0,.42,.03,.021,-.012),n.at(0,.44,-.16,()=>n.s(t,.44,.38,.035,0,0,0,.017,-.004),0,-.2);for(let e of[-1,1])n.at(e*.205,.45,-.06,()=>n.s(t,.03,.12,.26,0,0,0,.014,0),0,0,e*-.25);n.q4(.13,.13,(e,i,s,r)=>n.r("wood",[e+s*.07,0,i+r*.08],[e,.43,i],.011,.017,8));for(let e of[-1,1])n.r("blk",[-.15,.24,e*.15],[.15,.24,e*.15],.004,.004,6);n.box(.46,.5,0,0,0,.46)});$("Стул с подлокотниками|58×58×80","Стул","полукресло обеденный столовая",tt("sage",["Бежевый","bcl"],["Терракотовый","clay"]),n=>{let t="sage";n.s(t,.5,.1,.48,0,.38,.04,.04,.015),n.arc(t,.255,.25,.06,Ft*.93,Ft*2.07,.4,e=>.63+.17*Math.sin(e*Ft)**1.5,18,.02),Jr(n,"wal",.44,.42,.4,.035),n.box(.58,.56,0,0,0,.6)});$("Стул складной|45×48×80","Стул","запасной гости раскладной",tt("wood",["Чёрный","blk"],["Белый","white"]),n=>{let t="wood";for(let e of[-1,1])n.at(e*.2,0,0,()=>{n.r(t,[0,0,.22],[0,.8,-.22],.012,.012,8),n.r(t,[e*-.03,0,-.2],[e*-.03,.45,.17],.012,.012,8)});for(let e=0;e<5;e++)n.b(t,.38,.016,.062,0,.44,-.14+e*.078,.006);n.at(0,.62,-.13,()=>{for(let e=0;e<2;e++)n.b(t,.39,.055,.014,0,e*.09,0,.005)},0,-.5),n.r(t,[-.2,.14,.143],[.2,.14,.143],.009),n.box(.45,.46,0,0,0,.46)});$("Стул барный|42×44×96","Стул","табурет высокий кухня остров бар",tt("taupe",["Зелёный","sofa"],["Чёрный","graf"]),n=>{n.s("taupe",.4,.08,.38,0,.64,0,.036,.012),n.at(0,.7,-.165,()=>n.s("taupe",.38,.25,.05,0,0,0,.024,.008),0,-.14),Jr(n,"blk",.36,.34,.65,.025,.009);for(let t of[-1,1])n.r("blk",[-.17,.24,t*.165],[.17,.24,t*.165],.007,.007,6),n.r("blk",[t*.17,.24,-.165],[t*.17,.24,.165],.007,.007,6);n.box(.42,.42,0,0,0,.7)});$("Табурет|34×34×45","Стул","табуретка кухня",tt("wood",["Белый","white"],["Красный","clay"]),n=>{n.l("wood",[[0,.42],[.155,.42],[.17,.43],[.17,.442],[.16,.45],[0,.448]],0,0,0,26),n.q4(.1,.1,(t,e,i,s)=>n.r("wood",[t+i*.035,0,e+s*.035],[t,.425,e],.011,.016,8));for(let t of[-1,1])n.r("wood",[-.12,.17,t*.12],[.12,.17,t*.12],.007,.007,6);n.box(.34,.34,0,0,0,.45)});$("Кресло рабочее на колёсах|66×66×118","Стул","офисное компьютерное кабинет",tt("graf",["Синее","blue"],["Бежевое","greige"]),n=>{for(let t=0;t<5;t++){let e=t*2*Ft/5+.3,i=Math.cos(e),s=Math.sin(e);n.r("blk",[0,.1,0],[i*.29,.075,s*.29],.024,.014,8),n.at(i*.295,.03,s*.295,()=>n.c("blk",.028,.028,.04,0,-.02,0,10),e,0,Ft/2)}n.c("chr",.022,.022,.3,0,.1,0,12),n.c("blk",.034,.034,.2,0,.09,0,12),n.s("graf",.5,.09,.49,0,.43,.02,.04,.012),n.at(0,.56,-.23,()=>{n.s("graf",.46,.5,.055,0,0,0,.026,.012),n.s("graf",.28,.14,.05,0,.5,.005,.024,.01),n.b("blk",.05,.5,.03,0,-.12,-.04,.01)},0,-.12);for(let t of[-1,1])n.b("blk",.03,.22,.05,t*.275,.45,0,.01),n.s("blk",.075,.03,.26,t*.275,.66,.02,.013,0);n.box(.6,.6,0,0,0,.6)});$("Стул детский|32×33×58","Стул","ребёнок малыш детская",tt("must",["Голубой","#a9bfca"],["Белый","white"]),n=>{n.b("must",.3,.025,.28,0,.29,.01,.011),Jr(n,"wood",.27,.25,.3,.018,.01),n.at(0,.31,-.115,()=>{for(let t of[-1,1])n.r("wood",[t*.115,0,0],[t*.115,.24,0],.01);n.b("must",.29,.13,.018,0,.14,0,.008)},0,-.12),n.box(.32,.32,0,0,0,.32)});$("Скамья обеденная|120×36×45","Стул","лавка кухня прихожая банкетка",tt("oakp",["Орех","wal"],["Чёрная","blk"]),n=>{n.b("oakp",1.2,.035,.36,0,.415,0,.012);for(let t of[-1,1])n.b("oakp",.035,.42,.31,t*.5,0,0,.01);n.b("oakp",.97,.07,.022,0,.33,0,.006),n.box(1.2,.36,0,0,0,.45)});mn(460);var pn=(n,t,e,i,s,r=.16,o=1)=>{o?n.b(t,.01,r,.012,e,i-r/2,s+.022,.004):n.b(t,r,.01,.012,e,i-.005,s+.022,.004);for(let a of[-1,1])o?n.b(t,.007,.007,.02,e,i+a*(r/2-.02)-.0035,s+.009,.002):n.b(t,.007,.007,.02,e+a*(r/2-.02),i-.0035,s+.009,.002)},od=(n,t,e,i,s,r=0,o=.08)=>{o&&n.b("blk",e-.04,o,s-.06,0,r,s/2-.02,.003),n.b(t,e,i-o,s-.02,0,r+o,(s-.02)/2,.004)};$("Шкаф-купе|200×65×240","Шкаф","раздвижной гардероб спальня прихожая зеркало",tt("white",["Дуб","oakp"],["Графит","graf"]),n=>{let t="white";n.b(t,2,2.4,.56,0,0,.28,.005);for(let e of[-1,1])n.b(t,.022,2.4,.65,e*.989,0,.325,.004);n.b(t,1.96,.05,.09,0,2.35,.6,.003).b(t,1.96,.06,.09,0,0,.6,.003),n.b("mir",.94,2.24,.01,-.485,.08,.606,.002),n.b(t,.98,2.28,.02,.48,.065,.622,.004);for(let[e,i]of[[-.965,.612],[-.005,.612],[-.005,.636],[.965,.636]])n.b("chr",.022,2.28,.014,e,.065,i,.004);n.box(2,.65,0,.325,0,2.4)});$("Шкаф двухдверный|90×55×200","Шкаф","платяной распашной спальня одежда",tt("wood",["Белый","white"],["Шалфей","#a3ad92"]),n=>{let t="wood";n.b(t,.9,.03,.55,0,1.97,.275,.008),n.b(t,.86,1.8,.5,0,.17,.255,.004);for(let e of[-1,1])n.b(t,.424,1.5,.02,e*.215,.46,.514,.005),n.b(t,.3,1.36,.008,e*.215,.53,.526,.004),pn(n,"brass",e*.035,1.15,.524);n.b(t,.856,.27,.02,0,.175,.514,.005),pn(n,"brass",0,.31,.524,.22,0),n.q4(.39,.21,(e,i)=>n.r(t,[e,0,i+.27],[e,.18,i+.26],.014,.022,8)),n.box(.9,.55,0,.275,0,2)});$("Шкаф трёхдверный с зеркалом|150×58×220","Шкаф","платяной распашной спальня одежда",tt("cream",["Орех","wal"],["Белый","white"]),n=>{let t="cream";od(n,t,1.5,2.18,.57),n.b(t,1.52,.04,.59,0,2.17,.29,.012);for(let e=0;e<3;e++){let i=-.5+e*.5;if(n.b(t,.492,1.62,.02,i,.52,.561,.005),e==1)n.b("mir",.4,1.52,.006,i,.57,.574,.002);else for(let s of[.57,1.35])n.b(t,.39,s<1?.72:.74,.008,i,s,.573,.004);pn(n,"chr",i+(e?-.21:.21),1.2,.571)}for(let e=0;e<3;e++)n.b(t,.492,.4,.02,-.5+e*.5,.1,.561,.005),pn(n,"chr",-.5+e*.5,.38,.571,.18,0);n.box(1.5,.58,0,.29,0,2.2)});var Lx=["clay","blue","must","sage","linen","graf","taupe","sofa"],Rh=(n,t,e,i,s,r,o=1)=>{let a=t,l=o*7;for(;a<e-.03;){l=(l*13+7)%97;let h=.018+l%5*.007,c=Math.min(r-.03,.18+l%7*.014);n.b(Lx[l%8],h-.002,c,.15+l%3*.012,a+h/2,i,s,.002),a+=h,l%11==3&&(a+=.05)}};$("Стеллаж с книгами|80×30×190","Шкаф","книжный полки библиотека кабинет",tt("oakp",["Белый","white"],["Чёрный","blk"]),n=>{let t="oakp";for(let e of[-1,1])n.b(t,.022,1.9,.3,e*.389,0,.15,.004);for(let e=0;e<6;e++)n.b(t,.758,.022,.29,0,.05+e*.363,.148,.003);n.b(t,.758,1.83,.006,0,.05,.004,.001);for(let e=0;e<5;e++)Rh(n,e%2?-.12:-.37,e%2?.36:.18,.073+e*.363,.14,.34,e+2);n.l("cer",[[0,0],[.04,0],[.06,.06],[.03,.14],[.02,.17]],.28,.072,.14,14),n.l("pot",[[0,0],[.05,0],[.065,.07],[.05,.12],[.03,.15]],-.26,.436,.14,14),n.box(.8,.3,0,.15,0,1.9)});$("Стеллаж открытый лофт|100×35×180","Шкаф","полки металлический этажерка",tt("wal",["Дуб","oakp"],["Белый","white"]),n=>{n.q4(.485,.16,(t,e)=>n.b("blk",.025,1.8,.025,t,0,e+.175,.003));for(let t of[.12,.55,.98,1.41,1.775])n.b("wal",.96,.025,.33,0,t,.175,.005);for(let t of[-1,1])for(let e of[.09,1.76])n.b("blk",.02,.02,.31,t*.485,e,.175,.002);n.r("blk",[-.48,.14,.02],[.48,1.75,.02],.004,.004,6).r("blk",[.48,.14,.02],[-.48,1.75,.02],.004,.004,6),Rh(n,-.42,-.05,.576,.17,.38,3),Rh(n,.05,.42,1.436,.17,.3,5),n.b("bcl",.36,.22,.27,-.22,.147,.175,.03).b("bcl",.36,.22,.27,.22,.147,.175,.03),n.box(1,.35,0,.175,0,1.8)});$("Комод с ящиками|100×48×85","Тумба","спальня бельё ящики",tt("white",["Дуб","oakp"],["Орех","wal"]),n=>{let t="white";n.b(t,1,.025,.48,0,.825,.24,.008),n.b(t,.96,.72,.44,0,.105,.225,.004);for(let e=0;e<3;e++)for(let i of[-1,1])n.b(t,.474,.232,.018,i*.24,.108+e*.238,.454,.005),n.o("brass",.014,i*.24,.224+e*.238,.475,1,10);n.q4(.44,.17,(e,i,s,r)=>n.r("wood",[e+s*.02,0,i+.23+r*.01],[e,.11,i+.23],.013,.02,8)),n.box(1,.48,0,.24,0,.85)});$("Комод высокий|60×45×125","Тумба","спальня бельё ящики узкий",tt("wal",["Белый","white"],["Серый","#b9ab98"]),n=>{n.b("wal",.6,.025,.45,0,1.225,.225,.007),od(n,"wal",.58,1.225,.43);for(let e=0;e<5;e++)n.b("wal",.57,.222,.018,0,.09+e*.227,.425,.005),n.b("blk",.2,.012,.016,0,.29+e*.227,.436,.004);n.box(.6,.45,0,.225,0,1.25)});$("Тумба прикроватная с ящиками|45×40×50","Тумба","спальня ночник ящик",tt("oakp",["Белая","white"],["Синяя","#40586e"]),n=>{let t="oakp";n.b(t,.45,.022,.4,0,.478,.2,.008),n.b(t,.43,.33,.36,0,.15,.185,.004);for(let e=0;e<2;e++)n.b(t,.42,.158,.018,0,.153+e*.164,.375,.005),n.o("brass",.012,0,.232+e*.164,.396,1,10);n.q4(.18,.13,(e,i,s,r)=>n.r(t,[e+s*.02,0,i+.19+r*.015],[e,.155,i+.19],.01,.016,8)),n.box(.45,.4,0,.2,0,.5)});$("Тумба под телевизор|180×42×45","Тумба","тв гостиная длинная низкая",tt("oakp",["Белая","white"],["Чёрная","blk"]),n=>{let t="oakp";n.b(t,1.8,.022,.42,0,.428,.21,.007),n.b(t,1.8,.022,.42,0,.13,.21,.007);for(let e of[-.889,-.3,.3,.889])n.b(t,.022,.28,.4,e,.15,.2,.003);n.b(t,1.76,.28,.008,0,.15,.006,.002);for(let e of[-1,1])for(let i=0;i<11;i++)n.b(t,.044,.27,.016,e*.594-.255+i*.051,.156,.402,.007);n.q4(.8,.15,(e,i)=>n.r("blk",[e,0,i+.21],[e,.13,i+.21],.011,.015,8)),n.box(1.8,.42,0,.21,0,.45)});$("Обувница|75×25×105","Шкаф","прихожая обувь узкая",tt("white",["Дуб","oakp"],["Графит","graf"]),n=>{let t="white";n.b(t,.75,.022,.25,0,1.028,.125,.007),n.b(t,.73,1.02,.215,0,0,.112,.004);for(let e=0;e<3;e++)n.at(0,.045+e*.328,.222,()=>n.b(t,.715,.318,.018,0,0,0,.005),0,-.015),n.b("blk",.14,.012,.012,0,.32+e*.328,.236,.004);n.box(.75,.25,0,.125,0,1.05)});$("Вешалка с полкой в прихожую|110×38×200","Шкаф","одежда крючки прихожая банкетка",tt("oakp",["Белая","white"],["Орех","wal"]),n=>{let t="oakp";for(let e=0;e<13;e++)n.b(t,.07,1.42,.018,-.5+e*.0833,.45,.012,.004);n.b(t,1.1,.025,.3,0,1.87,.15,.006),n.b(t,1.1,.1,.02,0,1.98-.1,.012,.004);for(let e=0;e<5;e++){let i=-.4+e*.2;n.t("blk",[[i,1.6,.02],[i,1.57,.07],[i,1.6,.1],[i,1.63,.1]],.007,3,6),n.t("blk",[[i,1.66,.02],[i,1.68,.08],[i,1.72,.1]],.007,3,6)}n.b(t,1.1,.03,.38,0,.4,.19,.007),n.b(t,1.1,.025,.36,0,.12,.18,.006);for(let e of[-1,1])n.b(t,.03,.42,.37,e*.535,0,.185,.006);n.s("greige",1.06,.05,.35,0,.43,.19,.023,.01),n.box(1.1,.38,0,.19,0,.48).box(1.1,.3,0,.15,1.85,2)});$("Витрина со стеклом|90×40×195","Шкаф","сервант посуда буфет гостиная",tt("wal",["Белая","white"],["Дуб","oakp"]),n=>{for(let e of[-1,1])n.b("wal",.022,1.87,.38,e*.429,.08,.19,.004);for(let e of[.08,.62,1.04,1.44,1.925])n.b("wal",.88,.022,.38,0,e,.19,.004);n.b("wal",.86,1.85,.008,0,.09,.004,.001);for(let e of[-1,1]){n.b("wal",.424,.53,.018,e*.215,.09,.386,.005),n.b("glass",.36,1.24,.005,e*.215,.66,.387,.001);for(let i of[-1,1])n.b("wal",.032,1.3,.018,e*.215+i*.196,.632,.386,.004);for(let i of[.632,1.9])n.b("wal",.36,.032,.018,e*.215,i,.386,.004);pn(n,"brass",e*.03,1.2,.394,.14),pn(n,"brass",e*.03,.45,.394,.12)}for(let e=0;e<5;e++)n.l("cer",[[0,0],[.03,0],[.045,.05],[.04,.09]],-.3+e*.15,.642,.2,12),n.l("cer",[[0,0],[.05,.004],[.09,.015]],-.32+e*.16,1.062,.2,14);for(let e=0;e<6;e++)n.l("chr",[[0,0],[.03,.002],[.005,.01],[.004,.08],[.03,.12],[.028,.17]],-.33+e*.13,1.462,.2,10);n.b("blk",.84,.08,.34,0,0,.18,.003),n.box(.9,.4,0,.2,0,1.95)});mn(480);var ui={hu:1},jr=(n,t,e="cream",i="stone2",s=.6)=>{n.b("blk",t-.01,.1,s-.08,0,0,(s-.08)/2,.002),n.b(e,t,.72,s-.05,0,.1,(s-.05)/2,.002),i&&n.b(i,t,.04,s+.02,0,.82,(s+.02)/2,.006)},ls=(n,t,e,i,s,r,o=.561)=>{n.b(t,e-.004,i-.004,.02,s,r+.002,o,.004)},Qr=tt("cream",["Белая","white"],["Дуб","oakp"]);$("Тумба кухонная с ящиками|60×62×86","Кухня","нижняя модуль гарнитур столешница",Qr,n=>{jr(n,.6);for(let[t,e]of[[.1,.29],[.39,.25],[.64,.18]])ls(n,"cream",.6,e,0,t),pn(n,"blk",0,t+e-.04,.571,.2,0);n.box(.6,.62,0,.31,0,.86)});$("Тумба кухонная с дверцами|80×62×86","Кухня","нижняя модуль гарнитур столешница",Qr,n=>{jr(n,.8);for(let t of[-1,1])ls(n,"cream",.4,.72,t*.2,.1),pn(n,"blk",t*.05,.76,.571,.2);n.box(.8,.62,0,.31,0,.86)});$("Тумба с мойкой и смесителем|80×62×112","Кухня","раковина кран нижняя модуль",Qr,n=>{jr(n,.8,"cream",null);let t="stone2";n.b(t,.8,.04,.1,0,.82,.05,.004).b(t,.8,.04,.1,0,.82,.57,.004);for(let e of[-1,1])n.b(t,.13,.04,.43,e*.335,.82,.31,.004);n.b("chr",.54,.008,.42,0,.65,.31,.002);for(let e of[-1,1])n.b("chr",.008,.2,.42,e*.268,.655,.31,.002);for(let e of[.1,.52])n.b("chr",.54,.2,.008,0,.655,e,.002);n.c("blk",.04,.04,.004,0,.658,.31,14),n.c("chr",.024,.026,.03,0,.86,.06,14),n.t("chr",[[0,.88,.06],[0,1.06,.06],[0,1.115,.12],[0,1.09,.2],[0,1.02,.22]],.012,5,10),n.r("chr",[.02,.9,.06],[.085,.93,.06],.007);for(let e of[-1,1])ls(n,"cream",.4,.72,e*.2,.1),pn(n,"blk",e*.05,.76,.571,.2);n.box(.8,.62,0,.31,0,.86)});$("Шкаф навесной кухонный|80×35×72","Кухня","верхний модуль гарнитур",Qr,n=>{n.b("cream",.8,.72,.33,0,1.45,.165,.003);for(let t of[-1,1])ls(n,"cream",.4,.72,t*.2,1.45,.34),pn(n,"blk",t*.05,1.67,.35,.16);n.b("lamp",.6,.006,.02,0,1.443,.3,.001)},ui);$("Шкаф-пенал кухонный|60×60×215","Кухня","высокий колонка кладовая",Qr,n=>{jr(n,.6,"cream",null,.62),n.b("cream",.6,1.33,.57,0,.82,.285,.002),ls(n,"cream",.6,1.2,0,.1,.58),ls(n,"cream",.6,.85,0,1.3,.58),pn(n,"blk",.25,1.24,.59,.3),pn(n,"blk",.25,1.66,.59,.3),n.box(.6,.6,0,.3,0,2.15)});$("Остров кухонный|160×90×90","Кухня","стол барный столешница",tt("sage",["Белый","white"],["Синий","#40586e"]),n=>{n.b("blk",1.44,.08,.56,0,0,.08,.002),n.b("sage",1.52,.78,.62,0,.08,.08,.004),n.b("marb",1.6,.04,.9,0,.86,0,.008);for(let t=0;t<3;t++)ls(n,"sage",.5,.76,-.5+t*.5,.09,.396),pn(n,"brass",-.5+t*.5+(t==1?.19:t?-.19:.19),.78,.406,.18);for(let t=0;t<4;t++)n.b("sage",.34,.66,.012,-.55+t*.367,.14,-.235,.006);n.box(1.52,.65,0,.08,0,.86).box(1.6,.9,0,0,.8,.9,{tb:1})});$("Плита с духовкой|60×62×90","Кухня","варочная газовая духовой шкаф печь",tt("chr",["Чёрная","blk"],["Белая","white"]),n=>{n.b("blk",.58,.08,.52,0,0,.28,.002),n.b("chr",.6,.8,.57,0,.08,.285,.004),n.b("scr",.6,.012,.6,0,.88,.3,.004),n.b("scr",.52,.42,.012,0,.24,.576,.004),n.r("chr",[-.24,.71,.612],[.24,.71,.612],.01);for(let t of[-1,1])n.r("chr",[t*.22,.71,.612],[t*.22,.71,.57],.006);for(let t=0;t<5;t++)n.at(-.22+t*.11,.8,.572,()=>n.c("blk",.019,.022,.03,0,0,0,14),0,Ft/2);for(let[t,e,i]of[[-.15,.17,.09],[.15,.17,.075],[-.15,.42,.075],[.15,.42,.1]]){n.c("blk",i*.42,i*.5,.012,t,.892,e,16);for(let s=0;s<2;s++)n.b("blk",s?.012:i*2.1,.01,s?i*2.1:.012,t,.905,e,.003)}n.b("chr",.52,.09,.01,0,.12,.574,.003),n.box(.6,.6,0,.3,0,.9)});$("Вытяжка каминная|60×48×90","Кухня","кухонная над плитой",tt("chr",["Чёрная","blk"],["Белая","white"]),n=>{n.b("chr",.6,.05,.48,0,1.6,.24,.004);let e=new Js(.19,.4,.2,4,1).rotateY(Ft/4).scale(1,1,.78);e.computeVertexNormals(),n.add("chr",e.toNonIndexed(),0,1.75,.21),n.b("chr",.26,.66,.24,0,1.84,.13,.003),n.b("lamp",.3,.004,.03,0,1.597,.38,.001);for(let i of[-1,1])n.b("metal",.26,.004,.3,i*.14,1.597,.2,.001);for(let i=0;i<4;i++)n.b("blk",.018,.008,.004,-.045+i*.03,1.621,.481,.001)},ui);$("Холодильник двухкамерный|60×66×200","Кухня","техника морозильник",tt("chr",["Белый","white"],["Чёрный","blk"]),n=>{n.b("blk",.56,.04,.56,0,0,.3,.002),n.b("metal",.595,1.96,.58,0,.04,.29,.006),n.b("chr",.6,.66,.065,0,.045,.62,.012),n.b("chr",.6,1.27,.065,0,.72,.62,.012),n.b("blk",.016,.4,.012,-.27,.28,.655,.004).b("blk",.016,.6,.012,-.27,.78,.655,.004),n.b("scr",.1,.04,.004,.18,1.75,.653,.002),n.box(.6,.66,0,.33,0,2)});$("Посудомоечная машина|60×62×86","Кухня","техника встроенная посудомойка",tt("white",["Стальная","chr"],["Чёрная","blk"]),n=>{jr(n,.6,"white"),n.b("white",.595,.62,.022,0,.1,.562,.006),n.b("scr",.595,.09,.022,0,.725,.562,.004),n.r("chr",[-.24,.69,.6],[.24,.69,.6],.008);for(let t of[-1,1])n.r("chr",[t*.22,.69,.6],[t*.22,.69,.57],.005);n.b("lamp",.02,.006,.002,.2,.767,.574,.001),n.box(.6,.62,0,.31,0,.86)});mn(500);$("Телевизор 55 дюймов|123×6×71","ТВ","тв экран плоский на стену",[],n=>{n.b("blk",1.23,.71,.03,0,.95,.045,.006),n.b("scr",1.212,.69,.004,0,.963,.0605,.001),n.b("blk",.4,.4,.03,0,1.1,.015,.004),n.t("blk",[[.1,1.12,.02],[.12,.98,.012],[.1,.96,.012]],.005,3,5)},ui);$("Стиральная машина|60×58×85","Техника","стиралка прачечная ванная",tt("white",["Серебристая","chr"],["Графит","graf"]),n=>{let t="white";n.b(t,.6,.83,.54,0,.02,.27,.012),n.b("blk",.56,.02,.5,0,0,.27,.002),n.b("scr",.3,.07,.006,.12,.74,.541,.003),n.b(t,.17,.09,.008,-.19,.73,.541,.004),n.at(0,.775,.54,()=>n.c("chr",.03,.032,.02,-.055,0,0,20),0,Ft/2),n.at(0,.41,.54,()=>{n.l("chr",[[.145,0],[.19,0],[.2,.012],[.185,.03],[.15,.028],[.14,.01]],0,0,0,32),n.l("scr",[[.148,.012],[.1,-.03+.05],[0,.03]],0,0,0,28)},0,Ft/2),n.b("chr",.02,.08,.012,.178,.37,.575,.004),n.b(t,.13,.09,.008,.2,.05,.541,.003),n.box(.6,.58,0,.29,0,.85)});$("Кондиционер настенный|85×21×29","Техника","сплит система климат охлаждение",tt("white",["Серый","#8d8c88"],["Чёрный","blk"]),n=>{n.b("white",.85,.29,.19,0,2.3,.095,.035),n.b("blk",.72,.012,.05,0,2.315,.172,.003),n.at(0,2.318,.18,()=>n.b("white",.74,.008,.07,0,0,0,.003),0,.5);for(let t=0;t<9;t++)n.b("blk",.7,.003,.008,0,2.588,.03+t*.014,.001);n.b("lamp",.014,.006,.002,.32,2.4,.191,.001)},ui);$("Микроволновка|48×36×28","Прибор","печь свч кухня",tt("blk",["Белая","white"],["Стальная","chr"]),n=>{n.b("blk",.48,.265,.34,0,.012,-.008,.008),n.b("scr",.34,.23,.008,-.06,.03,.165,.003),n.b("chr",.012,.2,.018,.12,.045,.177,.004),n.b("scr",.09,.035,.004,.18,.225,.164,.001);for(let t=0;t<4;t++)for(let e=0;e<3;e++)n.b("chr",.02,.016,.004,.152+e*.028,.09+t*.03,.164,.002);n.q4(.2,.13,(t,e)=>n.c("blk",.012,.012,.014,t,0,e-.01,8)),n.box(.48,.34,0,0,0,.28)});$("Чайник электрический|22×16×24","Прибор","кухня кипяток",tt("chr",["Белый","white"],["Чёрный","blk"]),n=>{n.c("blk",.078,.08,.018,-.02,0,0,24),n.l("chr",[[0,.02],[.074,.02],[.078,.04],[.066,.14],[.058,.205],[.05,.215],[0,.217]],-.02,0,0,26),n.o("blk",.012,-.02,.226,0,1,10),n.t("blk",[[.035,.2,0],[.095,.2,0],[.105,.13,0],[.085,.07,0],[.055,.06,0]],.0095,5,8),n.at(-.075,.185,0,()=>n.b("chr",.035,.024,.03,0,0,0,.009),0,0,.5),n.box(.2,.16,0,0,0,.24)});$("Кофемашина|26×42×36","Прибор","кофе эспрессо капучино кухня",tt("blk",["Стальная","chr"],["Белая","white"]),n=>{n.b("blk",.26,.33,.26,0,.03,-.08,.014),n.b("blk",.26,.14,.4,0,.22,-.01,.014),n.b("blk",.26,.035,.42,0,0,0,.008),n.b("chr",.2,.006,.13,0,.035,.12,.002);for(let t=0;t<7;t++)n.b("blk",.18,.003,.005,0,.04,.07+t*.016,.001);n.b("scr",.14,.05,.005,0,.29,.19,.002);for(let t of[-1,1])n.c("chr",.008,.007,.04,t*.02,.185,.12,10);n.b("chr",.07,.03,.06,0,.21,.12,.006),n.l("white",[[0,.042],[.02,.042],[.034,.075],[.036,.095],[.032,.095],[.02,.05]],0,0,.12,16),n.b("scr",.2,.02,.16,0,.36-.02,-.09,.004),n.box(.26,.42,0,0,0,.36)});$("Пылесос вертикальный|26×24×115","Техника","беспроводной уборка",tt("graf",["Белый","white"],["Синий","blue"]),n=>{n.b("graf",.26,.05,.1,0,0,.06,.014),n.b("blk",.22,.018,.02,0,.006,.112,.004),n.at(0,.05,.03,()=>{n.r("chr",[0,0,0],[0,.68,0],.017,.017,12),n.c("graf",.04,.04,.15,0,.66,.02,18),n.c("glass",.048,.048,.13,0,.71,.062,18),n.b("graf",.06,.1,.1,0,.82,0,.02),n.t("blk",[[0,.9,-.03],[0,1.02,-.02],[0,1.06,.05],[0,.98,.1],[0,.88,.09]],.014,4,8)},0,-.05),n.box(.26,.2,0,0,0,1.1)});$("Монитор с клавиатурой|62×44×47","Прибор","компьютер экран рабочий стол",[],n=>{n.b("blk",.62,.36,.022,0,.11,-.1,.005),n.b("scr",.606,.338,.003,0,.125,-.088,.001),n.b("metal",.05,.24,.018,0,.01,-.13,.005),n.b("metal",.24,.012,.18,0,0,-.12,.005),n.b("blk",.43,.016,.13,-.06,0,.14,.006);for(let t=0;t<5;t++)n.b("graf",.41,.006,.02,-.06,.014,.09+t*.024,.002);n.s("blk",.06,.032,.1,.24,0,.14,.015,.004),n.box(.62,.42,0,0,0,.47)});mn(510);var Da=[["Чёрная","blk"],["Бежевая","cream"]],Ch=(n,t,e,i,s=1)=>{let r=[[0,0],[.1,0],[.13,.04],[.15,.14],[.182,.23],[.187,.25],[.18,.262],[.15,.262],[.14,.245],[.11,.13],[.05,.07],[0,.065]].map(([o,a])=>[o,a*s]);n.add(t,new Xn(r.map(o=>new nt(...o)),28).scale(1,1,1.32),0,e,i)},ad=(n,t,e,i)=>n.add(t,new Xn([[0,.026],[.17,.026],[.186,.018],[.188,.006],[.18,0],[0,0]].reverse().map(s=>new nt(...s)),28).scale(1,1,1.32),0,e,i);$("Унитаз напольный с бачком|37×66×80","Сантехника","туалет компакт санузел",tt("cer",...Da),n=>{Ch(n,"cer",.14,.4),n.b("cer",.2,.2,.42,0,0,.32,.05),ad(n,"cer",.405,.4),n.b("cer",.34,.04,.12,0,.37,.12,.015),n.b("cer",.37,.36,.17,0,.41,.085,.028),n.b("cer",.38,.03,.18,0,.765,.09,.012),n.c("chr",.022,.022,.008,0,.794,.09,18),n.box(.37,.66,0,.33,0,.42).box(.37,.18,0,.09,.42,.8)});$("Унитаз подвесной|37×54×105","Сантехника","туалет инсталляция санузел",tt("cer",...Da),n=>{Ch(n,"cer",.15,.29),n.b("cer",.3,.2,.2,0,.2,.1,.04),ad(n,"cer",.416,.29),n.b("white",.25,.16,.012,0,.89,.006,.004);for(let t of[-1,1])n.b("chr",.08,.09,.008,t*.05,.925,.013,.004);n.box(.37,.54,0,.27,.1,.45)});$("Биде подвесное|37×54×42","Сантехника","санузел гигиена",tt("cer",...Da),n=>{Ch(n,"cer",.1,.29),n.b("cer",.33,.22,.2,0,.14,.1,.04),n.c("chr",.018,.02,.035,0,.355,.09,14),n.r("chr",[0,.385,.09],[0,.4,.19],.011,.01,10),n.r("chr",[0,.39,.09],[0,.42,.06],.006),n.box(.37,.54,0,.27,.1,.42)});var ld=(n,t,e,i,s=.5,r=.38)=>{n.add("cer",new Xn([[0,.035],[.12,.04],[.2,.08],[.235,.125],[.245,.13],[.25,.12],[.22,.05],[.15,0],[0,0]].reverse().map(o=>new nt(...o)),30).scale(s/.5,1,r/.5),t,e,i),n.c("chr",.02,.02,.004,t,e+.037,i,14),n.c("chr",.018,.02,.14,t,e-.005,i-r/2-.035,14),n.r("chr",[t,e+.125,i-r/2-.035],[t,e+.115,i-r/2+.1],.011,.009,10),n.r("chr",[t,e+.135,i-r/2-.035],[t,e+.17,i-r/2-.055],.006)},cd=tt("oakp",["Белая","white"],["Орех","wal"]);$("Умывальник с тумбой|80×48×100","Сантехника","раковина ванная мойдодыр",cd,n=>{n.b("oakp",.78,.44,.45,0,.32,.225,.005),n.b("white",.8,.03,.48,0,.76,.24,.008),ld(n,0,.79,.27,.5,.36);for(let t=0;t<2;t++)n.b("oakp",.774,.212,.018,0,.324+t*.218,.459,.005),n.b("blk",.2,.01,.014,0,.522+t*.218,.468,.003);n.box(.8,.48,0,.24,.3,.92)});$("Умывальник двойной с тумбой|120×50×100","Сантехника","раковина две ванная",cd,n=>{n.b("oakp",1.18,.44,.47,0,.32,.235,.005),n.b("marb",1.2,.03,.5,0,.76,.25,.008);for(let t of[-1,1]){ld(n,t*.3,.79,.29,.46,.36);for(let e=0;e<2;e++)n.b("oakp",.584,.212,.018,t*.295,.324+e*.218,.479,.005),n.b("brass",.16,.01,.014,t*.295,.522+e*.218,.488,.003)}n.box(1.2,.5,0,.25,.3,.92)});var Dx=(n,t,e,i,s)=>n.add(t,new Xn([[0,0],[.36,0],[.42,.03],[.47,s*.6],[.495,s-.03],[.5,s-.012],[.49,s],[.46,s],[.45,s-.02],[.42,s*.55],[.36,.17],[.25,.13],[0,.125]].map(r=>new nt(...r)),44).scale(e,1,i));$("Ванна отдельностоящая|170×78×58","Ванна","овальная ванная комната",tt("cer",...Da),n=>{Dx(n,"cer",1.7,.78,.58),n.c("chr",.03,.03,.004,0,.13,0,16),n.box(1.6,.7,0,0,0,.58)});$("Ванна встроенная с экраном|170×75×57","Ванна","акриловая прямоугольная ванная комната",tt("white",["Плитка","stone"],["Дерево","oakp"]),n=>{n.b("white",1.68,.5,.02,0,.03,.725,.004);for(let e of[-1,1])n.b("white",.02,.5,.7,e*.83,.03,.37,.004);n.b("blk",1.64,.04,.68,0,0,.36,.002);for(let[e,i,s,r]of[[1.7,.07,0,.035],[1.7,.07,0,.715]])n.b("cer",e,.04,i,s,.57-.04,r,.012);for(let e of[-1,1])n.b("cer",.12,.04,.62,e*.79,.57-.04,.375,.012);n.b("cer",1.4,.02,.52,0,.12,.375,.008);for(let e of[-1,1])n.at(e*.72,.13,.375,()=>n.b("cer",.02,.44,.6,0,0,0,.006),0,0,-e*.05),n.at(0,.13,.375+e*.285,()=>n.b("cer",1.44,.42,.02,0,0,0,.006),0,e*.08);n.c("chr",.028,.028,.004,.5,.14,.375,14),n.box(1.7,.75,0,.375,0,.57)});$("Душевая кабина|90×90×205","Ванна","душ стекло поддон угловая",tt("chr",["Чёрный профиль","blk"],["Золотистый профиль","brass"]),n=>{n.b("white",.9,.12,.9,0,0,.45,.02),n.c("chr",.045,.045,.004,0,.12,.45,18);for(let[t,e]of[[-.44,.01],[.44,.01],[-.44,.88],[.44,.88]])n.b("chr",.022,1.92,.022,t,.12,e,.004);for(let t of[.88])n.b("chr",.88,.025,.022,0,2.025,t,.004);for(let t of[-1,1])n.b("chr",.022,.025,.88,t*.44,2.025,.445,.004);n.b("glass",.006,1.88,.84,.44,.13,.445,.001),n.b("glass",.006,1.88,.84,-.44,.13,.445,.001),n.b("glass",.42,1.88,.006,-.215,.13,.88,.001).b("glass",.42,1.88,.006,.215,.13,.888,.001),n.b("chr",.012,.3,.02,.02,1,.905,.004),n.r("chr",[0,.95,.03],[0,1.95,.03],.01),n.t("chr",[[0,1.95,.03],[0,1.99,.08],[0,1.985,.3],[0,1.96,.34]],.01,4,8),n.c("chr",.11,.11,.012,0,1.94,.34,26),n.b("chr",.22,.04,.05,0,1.08,.04,.012),n.box(.9,.9,0,.45,0,2.05)});$("Полотенцесушитель лесенка|50×11×80","Сантехника","ванная батарея",tt("chr",["Чёрный","blk"],["Белый","white"]),n=>{for(let t of[-1,1]){n.r("chr",[t*.235,1,.08],[t*.235,1.8,.08],.014,.014,10);for(let e of[1.08,1.72])n.r("chr",[t*.235,e,0],[t*.235,e,.08],.009)}for(let t of[1.06,1.13,1.2,1.38,1.45,1.52,1.68,1.75])n.r("chr",[-.235,t,.08],[.235,t,.08],.0095);n.s("linen",.3,.42,.034,0,1.13,.084,.014,.004)},ui);$("Шкаф с зеркалом в ванную|80×16×70","Сантехника","зеркальный навесной полка подсветка",tt("white",["Дуб","oakp"],["Чёрный","blk"]),n=>{n.b("white",.8,.7,.14,0,1.25,.07,.004);for(let t of[-1,1])n.b("mir",.394,.66,.012,t*.199,1.27,.147,.002);n.b("lamp",.76,.012,.012,0,1.944,.15,.002)},ui);mn(530);var rr={up:1,hu:1},hd=n=>tt(n,...[["Чёрная","blk"],["Латунь","brass"],["Хром","chr"],["Белая","white"]].filter(t=>t[1]!=n).slice(0,2)),en=3.1,Ph=(n,t,e=0,i=0,s=.06)=>n.c(t,s,s,.025,e,en-.025,i,20);$("Люстра на шесть ламп|80×80×70","Люстра","потолок гостиная рожки классическая",hd("brass"),n=>{Ph(n,"brass"),n.r("brass",[0,2.55,0],[0,en,0],.008),n.o("brass",.05,0,2.55,0,1.2,16),n.o("brass",.022,0,2.47,0,1,12);for(let t=0;t<6;t++){let e=t*Ft/3,i=Math.cos(e),s=Math.sin(e);n.t("brass",[[i*.04,2.54,s*.04],[i*.16,2.46,s*.16],[i*.29,2.48,s*.29],[i*.335,2.58,s*.335]],.007,4,7),n.c("brass",.026,.018,.02,i*.335,2.575,s*.335,14),n.l("lamp",[[.018,0],[.035,.02],[.055,.07],[.06,.13]],i*.335,2.595,s*.335,16)}},rr);$("Подвес над столом|40×40×110","Люстра","потолок кухня обеденный колокол",tt("blk",["Латунь","brass"],["Белый","white"]),n=>{Ph(n,"blk"),n.r("blk",[0,2.28,0],[0,en,0],.004,.004,6),n.l("blk",[[.2,0],[.198,.02],[.16,.12],[.07,.2],[.03,.235],[.025,.27],[0,.272]],0,2,0,30),n.l("white",[[.03,.22],[.068,.19],[.155,.115],[.195,.018],[.2,0]],0,2,0,30),n.o("lamp",.05,0,2.09,0,1.1,16)},rr);$("Подвесы, три шара|90×22×100","Люстра","потолок кухня остров стекло",hd("brass"),n=>{n.b("brass",.8,.025,.07,0,en-.025,0,.006),[[-.34,.62],[0,.78],[.34,.52]].forEach(([t,e])=>{n.r("blk",[t,en-e,0],[t,en,0],.0035,.0035,6),n.c("brass",.022,.03,.05,t,en-e-.01,0,14),n.o("lamp",.085,t,en-e-.09,0,1,20)})},rr);$("Люстра-кольцо|80×80×90","Люстра","потолок светодиодная современная led гостиная",tt("blk",["Латунь","brass"],["Белая","white"]),n=>{Ph(n,"blk",0,0,.08);for(let[t,e]of[[.39,2.25],[.26,2.5]]){n.at(0,e,0,()=>{n.l("blk",[[t-.008,0],[t+.008,0],[t+.008,.045],[t-.008,.045],[t-.008,0]],0,0,0,44),n.l("lamp",[[t-.009,.04],[t-.0095,.022],[t-.009,.005]],0,0,0,44)});for(let i=0;i<3;i++){let s=i*2*Ft/3+t;n.r("blk",[Math.cos(s)*t,e+.045,Math.sin(s)*t],[Math.cos(s)*.03,en-.02,Math.sin(s)*.03],.0015,.0015,4)}}},rr);$("Светильник потолочный плоский|45×45×9","Люстра","плафон коридор спальня накладной",tt("white",["Чёрный","blk"],["Дерево","oakp"]),n=>{n.c("white",.225,.225,.05,0,en-.05,0,36),n.l("lamp",[[0,-.09],[.1,-.086],[.18,-.07],[.212,-.05]],0,en,0,36)},rr);$("Трек с прожекторами|120×12×18","Люстра","потолок споты трековый галерея",tt("blk",["Белый","white"]),n=>{n.b("blk",1.2,.03,.035,0,en-.03,0,.003);for(let t=0;t<4;t++){let e=-.45+t*.3;n.b("blk",.06,.02,.03,e,en-.05,0,.003),n.at(e,en-.115,0,()=>{n.c("blk",.03,.03,.11,0,-.055,0,18),n.c("lamp",.025,.025,.002,0,-.057,0,16)},t%2?.6:-.5,t%2?.5:-.45)}},rr);$("Торшер с абажуром|45×45×160","Торшер","напольный лампа гостиная чтение",tt("blk",["Латунь","brass"],["Дерево","wood"]),n=>{n.l("blk",[[0,0],[.14,0],[.14,.012],[.03,.028],[.012,.05]],0,0,0,28),n.r("blk",[0,.03,0],[0,1.33,0],.009,.009,10),n.l("linen",[[.225,1.3],[.17,1.6]],0,0,0,32),n.l("lamp",[[.168,1.598],[.222,1.302]],0,0,0,32),rd(n,0,-.12,.1,.085),n.o("lamp",.045,0,1.42,0,1.2,14),n.box(.3,.3,0,0,0,1.6)});$("Торшер дуга|120×40×200","Торшер","напольный лампа над диваном гостиная",tt("chr",["Чёрный","blk"],["Латунь","brass"]),n=>{n.b("marbd",.3,.06,.3,.45,0,0,.008),n.t("chr",[[.45,.06,0],[.45,1.1,0],[.36,1.65,0],[.1,1.95,0],[-.2,1.93,0],[-.4,1.72,0]],.012,5,10),n.l("chr",[[.19,-.14],[.185,-.11],[.13,-.03],[.04,.01],[0,.012]],-.4,1.71,0,30),n.l("white",[[.04,0],[.128,-.035],[.183,-.115],[.19,-.14]],-.4,1.71,0,30),n.o("lamp",.045,-.4,1.63,0,1,14),n.box(.3,.3,.45,0,0,1.2)});$("Лампа настольная с абажуром|32×32×50","Лампа","ночник прикроватная тумба спальня",tt("cer",["Терракота","clay"],["Синяя","blue"]),n=>{n.l("cer",[[0,0],[.06,0],[.065,.012],[.05,.03],[.085,.09],[.09,.14],[.055,.21],[.02,.24],[.016,.27]],0,0,0,24),n.r("brass",[0,.26,0],[0,.32,0],.008),n.l("linen",[[.16,.28],[.11,.5]],0,0,0,28),n.l("lamp",[[.108,.498],[.157,.282]],0,0,0,28),rd(n,0,-.06,.08,.08),n.o("lamp",.03,0,.37,0,1.2,12),n.box(.3,.3,0,0,0,.5)});$("Лампа рабочая на шарнире|45×18×55","Лампа","настольная письменный стол школьник",tt("blk",["Белая","white"],["Горчичная","must"]),n=>{n.c("blk",.085,.09,.02,.13,0,0,24),n.r("blk",[.13,.02,0],[.19,.3,0],.007),n.o("blk",.013,.19,.3,0,1,10),n.r("blk",[.19,.3,0],[-.09,.5,0],.007),n.o("blk",.013,-.09,.5,0,1,10),n.at(-.13,.46,0,()=>{n.l("blk",[[.075,-.07],[.07,-.05],[.045,0],[.025,.05],[0,.055]],0,0,0,22),n.c("lamp",.062,.062,.003,0,-.062,0,18)},0,0,-.45),n.box(.42,.18,0,0,0,.5)});mn(550);var Kr=(n,t,e)=>{let i=document.createElement("canvas");i.width=n,i.height=t;let s=7;e(i.getContext("2d"),n,t,()=>(s=s*16807%2147483647)/2147483647);let r=new Zs(i);r.colorSpace=Xe,r.anisotropy=8;let o=new Sn({map:r,roughness:.9});return o.userData.own=1,o},cs=(n,t)=>(hn[n]||(hn[n]=t()),n),ud=(n,t,e,i,s=26e3)=>{for(let r=0;r<s;r++)n.fillStyle=i()<.5?"rgba(40,30,20,.09)":"rgba(255,250,240,.10)",n.fillRect(i()*t,i()*e,1.5,3)},Ux=()=>cs("rugA",()=>Kr(768,512,(n,t,e,i)=>{n.fillStyle="#d9cdb8",n.fillRect(0,0,t,e);for(let[s,r]of[[22,"#7d5a44"],[34,"#d9cdb8"],[60,"#a9785a"],[66,"#e4dac7"]])n.fillStyle=r,n.fillRect(s,s,t-2*s,e-2*s);n.lineWidth=5;for(let s=0;s<8;s++)for(let r=0;r<5;r++){let o=118+s*76,a=104+r*76;n.strokeStyle="#a9785a",n.beginPath(),n.moveTo(o,a-30),n.lineTo(o+30,a),n.lineTo(o,a+30),n.lineTo(o-30,a),n.closePath(),n.stroke(),n.fillStyle=(s+r)%2?"#54707a":"#c49a55",n.fillRect(o-7,a-7,14,14)}ud(n,t,e,i)})),Nx=()=>cs("rugB",()=>Kr(512,512,(n,t,e,i)=>{n.fillStyle="#8f8b80",n.fillRect(0,0,t,e);for(let s=256;s>0;s-=32)n.fillStyle=s/32%2?"#c9c2b2":"#8c9a8c",n.beginPath(),n.arc(256,256,s,0,7),n.fill();ud(n,t,e,i)})),kx=()=>cs("artA",()=>Kr(384,512,(n,t,e,i)=>{n.fillStyle="#e9e0d0",n.fillRect(0,0,t,e),[["#c98a5e",.62,.3,92],["#51707a",.36,.52,120],["#d9b778",.66,.7,104],["#2f3f45",.45,.82,64]].forEach(([s,r,o,a])=>{n.globalAlpha=.88,n.fillStyle=s,n.beginPath(),n.ellipse(t*r,e*o,a,a*.8,.4,0,7),n.fill()}),n.globalAlpha=1,n.strokeStyle="#2c2a27",n.lineWidth=3;for(let s=0;s<3;s++)n.beginPath(),n.moveTo(40,e*.3+s*90),n.bezierCurveTo(t*.4,e*.1+s*110,t*.5,e*.6+s*40,t-40,e*.35+s*80),n.stroke();for(let s=0;s<5e3;s++)n.fillStyle=`rgba(90,70,50,${i()*.07})`,n.fillRect(i()*t,i()*e,2,2)})),Fx=()=>cs("artB",()=>Kr(768,512,(n,t,e,i)=>{let s=n.createLinearGradient(0,0,0,e);s.addColorStop(0,"#b7ccd6"),s.addColorStop(.5,"#efdcc0"),n.fillStyle=s,n.fillRect(0,0,t,e),[["#93a9ae",.5,60],["#6d8a86",.62,50],["#4c6b62",.74,44],["#33493f",.87,30]].forEach(([r,o,a],l)=>{n.fillStyle=r,n.beginPath(),n.moveTo(0,e);for(let h=0;h<=t;h+=8)n.lineTo(h,e*o-Math.sin(h*.009*(l+1)+l*2)*a*.6-Math.sin(h*.023+l)*a*.4);n.lineTo(t,e),n.fill()});for(let r=0;r<7e3;r++)n.fillStyle=`rgba(${i()<.5?"255,250,240":"40,50,50"},${i()*.07})`,n.fillRect(i()*t,i()*e,3,2)})),Ox=()=>cs("dial",()=>Kr(256,256,(n,t)=>{n.fillStyle="#f6f2ea",n.fillRect(0,0,t,t),n.translate(128,128),n.fillStyle="#24211e";for(let e=0;e<60;e++)n.save(),n.rotate(e*Ft/30),n.fillRect(e%5?-1:-3,-116,e%5?2:6,e%5?7:20),n.restore()})),fd=(n,t,e,i,s,r,o)=>n.add(t,new Wn(e,i),s,r,o);$("Ковёр с рисунком|300×200×1","Ковёр","палас гостиная спальня",[],n=>{n.b("sand",3,.009,2,0,0,0,.003),n.add(Ux(),new Wn(2.985,1.985).rotateX(-Ft/2),0,.0098,0);for(let t of[-1,1])for(let e=0;e<40;e++)n.add("linen",new Wn(.03,.014).rotateX(-Ft/2),t*1.512,.004,-.97+e*.0497)},{flat:1});$("Ковёр круглый|160×160×1","Ковёр","палас детская спальня",[],n=>{n.c("grey",.8,.8,.009,0,0,0,48),n.add(Nx(),new Fr(.795,48).rotateX(-Ft/2),0,.0098,0)},{flat:1});var Ih=(n,t,e,i,s,r,o=.025,a=0)=>{for(let l of[-1,1])n.b(t,o,i,.028,s+l*(e-o)/2,r,a+.014,.004),n.b(t,e-2*o,o,.028,s,l>0?r+i-o:r,a+.014,.004)},Ua=n=>tt(n,...[["Дуб","oakp"],["Чёрная рама","blk"],["Латунь","brass"]].filter(t=>t[1]!=n));$("Картина абстракция|60×3×80","Картина","постер стена рама",Ua("blk"),n=>{Ih(n,"blk",.6,.8,0,1.2),fd(n,kx(),.555,.755,0,1.6,.014)},ui);$("Картина пейзаж|120×3×80","Картина","горы постер стена рама гостиная",Ua("oakp"),n=>{Ih(n,"oakp",1.2,.8,0,1.2),fd(n,Fx(),1.155,.755,0,1.6,.014)},ui);$("Часы настенные|35×4×35","Декор","время стена кухня",Ua("blk"),n=>{n.at(0,1.7,0,()=>{n.l("blk",[[0,0],[.17,0],[.175,.008],[.175,.032],[.168,.038],[.16,.034],[.158,.02]],0,0,0,40),n.add(Ox(),new Fr(.159,40).rotateX(-Ft/2),0,.022,0),n.at(0,.026,0,()=>{n.b("blk",.01,.003,.085,0,0,-.035,.001)},-1),n.at(0,.029,0,()=>n.b("blk",.007,.003,.125,0,0,-.055,.001),1),n.c("brass",.009,.009,.008,0,.026,0,12)},0,Ft/2)},ui);$("Зеркало напольное|60×32×170","Зеркало","в полный рост спальня прихожая",Ua("oakp"),n=>{n.at(0,0,.1,()=>{Ih(n,"oakp",.6,1.7,0,0,.03),n.b("mir",.545,1.645,.006,0,.027,.014,.001),n.b("blk",.56,1.66,.006,0,.02,.004,.001)},0,-.09);for(let t of[-1,1])n.r("oakp",[t*.24,0,-.2],[t*.24,1.25,-.02],.012);n.box(.6,.32,0,0,0,1.7)});$("Ваза с ветками|35×35×75","Мелочи","цветы сухоцветы стол полка",tt("cer",["Терракота","clay"],["Чёрная","blk"]),n=>{n.l("cer",[[0,0],[.05,0],[.075,.05],[.085,.12],[.06,.2],[.03,.245],[.036,.27],[.03,.27],[.024,.245]],0,0,0,26);for(let t=0;t<9;t++){let e=t*2.4,i=.05+.1*(t%3)/2,s=.5+.2*(t*7%5)/5;n.t("oakd",[[0,.24,0],[Math.cos(e)*i*.4,.24+(s-.24)*.5,Math.sin(e)*i*.4],[Math.cos(e)*i,s,Math.sin(e)*i]],.0022,3,4);for(let r=0;r<4;r++){let o=.55+r*.14;n.o("linen",.013,Math.cos(e)*i*o+.012*Math.cos(r*2),.24+(s-.24)*o+.02,Math.sin(e)*i*o+.012*Math.sin(r*2),1.5,6)}}n.box(.18,.18,0,0,0,.3)});$("Подушки декоративные, пара|75×32×44","Мелочи","диван кровать подушка",tt("must",["Синяя","blue"],["Терракотовая","clay"]),n=>{n.at(-.14,0,0,()=>n.s("must",.45,.43,.14,0,0,0,.068,.05),.08,-.2),n.at(.18,0,.06,()=>n.s("bcl",.4,.38,.13,0,0,0,.062,.045),-.14,-.32),n.box(.75,.3,0,0,0,.42)});$("Свечи на подносе|30×20×22","Мелочи","подсвечник стол уют",tt("brass",["Чёрный поднос","blk"],["Дерево","oakp"]),n=>{n.add("brass",new Xn([[0,0],[.45,0],[.5,.012],[.49,.018],[.47,.008],[0,.007]].map(t=>new nt(...t)),36).scale(.3,1,.2));for(let[t,e,i,s]of[[-.07,0,.034,.18],[.01,.03,.034,.12],[.075,-.015,.034,.08]])n.c("linen",i,i,s,t,.008,e,18),n.r("blk",[t,s+.006,e],[t,s+.018,e],.0012,.0012,4),n.o("lamp",.0065,t,s+.026,e,2,8);n.box(.3,.2,0,0,0,.2)});$("Фикус в кашпо|75×75×170","Растение","цветок дерево горшок зелень",tt("pot",["Чёрное кашпо","blk"],["Терракота","clay"]),n=>{n.l("pot",[[0,0],[.13,0],[.155,.02],[.18,.32],[.175,.33],[.16,.33],[.155,.29],[0,.29]],0,0,0,28),n.c("oakd",.154,.154,.01,0,.285,0,20);let t=[],e=11,i=()=>(e=e*16807%2147483647)/2147483647;for(let c=0;c<3;c++){let f=c*2.1,u=[[0,.29,0],[Math.cos(f)*.05,.7,Math.sin(f)*.05],[Math.cos(f)*.13,1.15+c*.13,Math.sin(f)*.13]];n.t("oakd",u,.011-.002*c,4,6);for(let d=0;d<26;d++){let m=.35+i()*.65,_=i()*6.3,g=.1+i()*.17;t.push([u[2][0]*m+Math.cos(_)*g,.29+(u[2][1]-.29)*m+i()*.22,u[2][2]*m+Math.sin(_)*g,_,.3+i()*.7])}}let s=[],r=.2,o=.055,a=[[0,0,0],[o,.012,.35],[o*.75,0,.72],[0,-.02,1],[-o*.75,0,.72],[-o,.012,.35]],l=[0,-.008,.5];for(let[c,f,u,d,m]of t){let _=Math.cos(d),g=Math.sin(d),p=Math.cos(m*.9),b=Math.sin(m*.9),x=([y,E,S])=>{let A=S*r*p+E*b,P=E*p-S*r*b*.55+S*r*.25;return[c+_*A-g*y,f+P,u+g*A+_*y]};for(let y=0;y<6;y++)s.push(...x(l),...x(a[(y+1)%6]),...x(a[y]))}let h=new _e;h.setAttribute("position",new Xt(s,3)),h.computeVertexNormals(),n.add("leaf",h),n.box(.36,.36,0,0,0,1.2)});mn(570);var nn={yd:1},nd=(n,t,e=12)=>Array.from({length:e},(i,s)=>[Math.cos(s/e*2*Ft)*n,t,Math.sin(s/e*2*Ft)*n]),Eh=(n,t,e,i,s,r,o,a=0,l=Math.round(i/.045))=>n.at(s,r,o,()=>{n.b(t,e-.01,i,.016,0,0,0,.004);for(let h=0;h<l;h++)n.b(t,e,i/l*.72,.03,0,h*i/l,0,.012)},a),dd=tt("taupe",["Тёмное","graf"],["Светлое","linen"]),pd=(n,t,e)=>{let i="taupe";Eh(n,i,t-.06,.24,0,.08,.78/2-.02),Eh(n,i,t-.06,.58,0,.08,-.78/2+.03);for(let o of[-1,1])Eh(n,i,.78-.04,.5,o*(t/2-.03),.08,0,Ft/2),n.b(i,.09,.03,.78,o*(t/2-.045),.57,0,.012);n.b(i,t-.1,.03,.78-.08,0,.26,0,.004);let r=t-.14;for(let o=0;o<e;o++){let a=-r/2+r/e*(o+.5);n.s("bcl",r/e-.01,.14,.64,a,.29,.03,.045,.016),n.at(a,.42,-.25,()=>n.s("bcl",r/e-.03,.38,.14,0,0,0,.055,.025),0,-.17)}n.q4(t/2-.05,.78/2-.05,(o,a)=>n.c("blk",.018,.015,.09,o,0,a,8)),n.box(t,.78,0,0,0,.6)};$("Диван садовый плетёный|180×78×82","Диван","ротанг терраса веранда мебель улица",dd,n=>pd(n,1.8,2),nn);$("Кресло садовое плетёное|85×78×82","Кресло","ротанг терраса веранда мебель улица",dd,n=>pd(n,.85,1),nn);$("Стол садовый из досок|180×85×75","Стол","терраса обеденный дача улица деревянный",tt("wood",["Тёмный","oakd"],["Серый","grey"]),n=>{for(let t=0;t<6;t++)n.b("wood",1.8,.035,.134,0,.715,-.355+t*.142,.007);for(let t of[-1,1]){for(let e of[-1,1])n.r("wood",[t*.68,0,e*.36],[t*.68,.7,e*.13],.035,.035,4);n.b("wood",.05,.07,.72,t*.68,.645,0,.007),n.b("wood",.05,.07,.6,t*.68,.3,0,.007)}n.b("wood",1.36,.07,.04,0,.31,0,.007),n.box(1.8,.85,0,0,.62,.75,{tb:1}).box(1.45,.3,0,0,0,.62,{tb:1})},nn);$("Стул садовый металлический|52×56×84","Стул","терраса кафе улица",tt("blk",["Белый","white"],["Зелёный","sofa"]),n=>{n.q4(.2,.2,(t,e,i,s)=>n.r("blk",[t+i*.03,0,e+s*.04],[t,.44,e],.011,.011,8));for(let t=0;t<8;t++)n.b("blk",.44,.012,.038,0,.44,-.19+t*.055,.004);n.at(0,.44,-.2,()=>{n.t("blk",[[-.21,0,0],[-.21,.3,0],[-.14,.4,0],[.14,.4,0],[.21,.3,0],[.21,0,0]],.011,3,8);for(let t=0;t<6;t++)n.r("blk",[-.14+t*.056,.02,0],[-.14+t*.056,.39,0],.005,.005,6)},0,-.18);for(let t of[-1,1])n.t("blk",[[t*.22,.44,.17],[t*.24,.63,.15],[t*.24,.65,-.05],[t*.21,.65,-.24]],.01,3,7);n.box(.5,.5,0,0,0,.5)},nn);$("Лежак с матрасом|70×195×90","Кресло","шезлонг бассейн загорать улица",tt("white",["Бежевый матрас","bcl"],["Синий матрас","blue"]),n=>{for(let t of[-1,1])n.b("wood",.05,.07,1.9,t*.32,.24,0,.01);for(let t=0;t<8;t++)n.b("wood",.6,.02,.09,0,.3,-.18+t*.15,.005);n.q4(.31,.8,(t,e)=>n.b("wood",.05,.26,.06,t,0,e,.01)),n.s("white",.62,.08,1.2,0,.32,.36,.034,.006),n.at(0,.33,-.25,()=>{n.b("wood",.6,.02,.74,0,-.02,-.37,.005),n.s("white",.62,.08,.74,0,0,-.37,.034,.006),n.s("white",.4,.08,.22,0,.075,-.6,.036,.012)},0,.74),n.r("wood",[-.28,.27,-.62],[-.28,.62,-.6],.014).r("wood",[.28,.27,-.62],[.28,.62,-.6],.014),n.box(.7,1.95,0,0,0,.45)},nn);$("Зонт от солнца|280×280×250","Навес","тень терраса пляжный улица",tt("linen",["Зелёный","sofa"],["Терракотовый","clay"]),n=>{n.c("stone",.26,.28,.08,0,0,0,24),n.c("wood",.024,.024,2.42,0,.06,0,12);let t=8,e=1.4,i=[],s=(o,a,l)=>[Math.cos((o+.5)/t*2*Ft)*a,l,Math.sin((o+.5)/t*2*Ft)*a];for(let o=0;o<t;o++){let a=[0,2.48,0],l=s(o,.72,2.3),h=s(o+1,.72,2.3),c=s(o,e,2.02),f=s(o+1,e,2.02),u=s(o,e,1.88),d=s(o+1,e,1.88);for(let m of[[a,h,l],[l,h,f],[l,f,c],[c,f,d],[c,d,u]])i.push(...m[0],...m[1],...m[2],...[m[0],m[2],m[1]].flatMap(_=>[_[0]*.995,_[1]-.006,_[2]*.995]));n.r("wood",[0,2.4,0],[c[0]*.99,1.99,c[2]*.99],.008,.007,5),n.r("wood",[0,1.95,0],[l[0],2.27,l[2]],.007,.007,5)}let r=new _e;r.setAttribute("position",new Xt(i,3)),r.computeVertexNormals(),n.add("linen",r),n.o("wood",.03,0,2.48,0,1,10),n.box(.5,.5,0,0,0,2)},nn);$("Качели садовые с навесом|210×130×170","Игры","диван качалка дача улица",tt("sage",["Бежевые","bcl"],["Терракотовые","clay"]),n=>{for(let t of[-1,1]){n.r("blk",[t*.98,0,-.6],[t*.92,1.6,0],.022,.022,10),n.r("blk",[t*.98,0,.6],[t*.92,1.6,0],.022,.022,10),n.r("blk",[t*.955,.55,-.4],[t*.955,.55,.4],.014);for(let e of[-.24,.2])n.r("metal",[t*.8,1.58,0],[t*.8,.52,e],.006,.006,6)}n.r("blk",[-.94,1.6,0],[.94,1.6,0],.024,.024,10),n.b("blk",1.64,.03,.54,0,.4,0,.008),n.s("sage",1.56,.11,.5,0,.42,.02,.045,.012),n.at(0,.5,-.24,()=>{n.s("sage",1.56,.46,.11,0,0,0,.045,.012),n.b("blk",1.6,.03,.02,0,.45,-.03,.006)},0,-.22),n.at(0,1.63,0,()=>{n.s("sage",2.08,.035,1.16,0,0,0,.014,.004);for(let t of[-1,1])n.b("sage",2.08,.13,.012,0,-.11,t*.575,.004)}),n.box(2,1.2,0,0,0,1.7)},nn);$("Скамейка парковая|150×62×82","Диван","лавка сад улица",tt("wood",["Тёмная","oakd"],["Белая","white"]),n=>{for(let t of[-1,1])n.at(t*.62,0,0,()=>{n.t("blk",[[0,0,.26],[0,.2,.22],[0,.41,.24],[0,.43,0],[0,.42,-.18],[0,.6,-.23],[0,.81,-.3]],.017,3,8),n.t("blk",[[0,.42,-.16],[0,.2,-.2],[0,0,-.29]],.017,3,8),n.t("blk",[[0,.42,.22],[0,.62,.24],[0,.64,.05],[0,.62,-.22]],.013,3,8)});for(let t=0;t<5;t++)n.b("wood",1.5,.028,.075,0,.44,-.14+t*.09,.009);for(let t=0;t<4;t++)n.at(0,.51+t*.082,-.2-t*.022,()=>n.b("wood",1.5,.068,.026,0,0,0,.009),0,-.24);n.box(1.5,.6,0,0,0,.6)},nn);$("Беседка деревянная|300×300×280","Навес","навес сад отдых барбекю улица",tt("wood",["Тёмная","oakd"],["Белая","white"]),n=>{let t="wood";n.b("deck",2.9,.1,2.9,0,0,0,.01),n.q4(1.32,1.32,(l,h)=>{n.b(t,.12,2.05,.12,l,.1,h,.012);for(let[c,f]of[[1,0],[0,1]])n.r(t,[l,1.8,h],[l-Math.sign(l)*c*.35,2.12,h-Math.sign(h)*f*.35],.03,.03,4)});for(let l of[-1,1])n.b(t,2.8,.14,.08,0,2.1,l*1.32,.01),n.b(t,.08,.14,2.8,l*1.32,2.1,0,.01);for(let[l,h]of[[0,1],[Ft/2,0],[Ft,0],[-Ft/2,0]])n.at(0,.1,0,()=>{for(let c of h?[-1,1]:[0]){let f=h?.75:2.52,u=c*.885;for(let m of[.12,.84])n.b(t,f,.06,.05,u,m,1.32,.01);let d=h?5:17;for(let m=0;m<d;m++)n.b(t,.04,.68,.024,u-f/2+f/d*(m+.5),.17,1.32,.006)}},l);let e=[],i=2.2,s=2.8,r=1.5,o=[[-r,-r],[r,-r],[r,r],[-r,r]];for(let l=0;l<4;l++){let[h,c]=o[l],[f,u]=o[(l+1)%4];e.push(0,s,0,f,i,u,h,i,c,0,s-.05,0,h,i-.05,c,f,i-.05,u,h,i,c,f,i,u,f,i-.05,u,h,i,c,f,i-.05,u,h,i-.05,c),n.r(t,[h*.99,i+.01,c*.99],[0,s,0],.025,.025,4)}let a=new _e;a.setAttribute("position",new Xt(e,3)),a.computeVertexNormals(),n.add("graf",a);for(let[l,h,c,f]of[[0,-1.36,2.7,.1],[1.36,0,.1,2.7],[-1.36,0,.1,2.7],[-.89,1.36,.8,.1],[.89,1.36,.8,.1]])n.box(c,f,l,h,0,1)},nn);$("Гриль-барбекю с крышкой|62×62×100","Мангал","уголь мясо шашлык улица",tt("blk",["Красный","clay"],["Зелёный","sofa"]),n=>{n.l("blk",[[.05,.5],[.16,.52],[.245,.6],[.275,.7],[.278,.715],[.27,.715]],0,0,0,30),n.l("blk",[[.282,.725],[.272,.8],[.21,.9],[.11,.95],[0,.96]],0,0,0,30),n.l("chr",[[.28,.713],[.286,.72],[.28,.727]],0,0,0,30),n.t("wood",[[-.07,.95,0],[-.06,.99,0],[.06,.99,0],[.07,.95,0]],.011,3,7);for(let t=0;t<3;t++){let e=t*2*Ft/3+.5;n.r("chr",[Math.cos(e)*.29,.02,Math.sin(e)*.29],[Math.cos(e)*.17,.56,Math.sin(e)*.17],.011,.011,8),t&&n.at(Math.cos(e)*.29,.075,Math.sin(e)*.29,()=>n.c("blk",.075,.075,.035,0,-.018,0,18),-e,0,Ft/2)}n.c("chr",.17,.17,.008,0,.22,0,24),n.box(.6,.6,0,0,0,.95)},nn);$("Костровая чаша|80×80×40","Мангал","очаг костёр огонь сад улица",tt("doorx",["Чёрная","blk"],["Стальная","chr"]),n=>{n.l("doorx",[[.06,.13],[.24,.17],[.36,.27],[.4,.385],[.4,.4],[.385,.4],[.35,.285],[.23,.19],[0,.15]],0,0,0,34);for(let t=0;t<4;t++){let e=t*Ft/2+.6;n.r("doorx",[Math.cos(e)*.3,0,Math.sin(e)*.3],[Math.cos(e)*.25,.2,Math.sin(e)*.25],.013)}for(let t=0;t<6;t++){let e=t*1.05,i=Math.cos(e),s=Math.sin(e);n.r("oakd",[i*.24,.24,s*.24],[i*-.03+.02,.37,s*-.03],.032,.026,8)}n.box(.8,.8,0,0,0,.4)},nn);$("Вазон с кустом|60×60×110","Растение","кашпо самшит шар сад вход улица",tt("stone",["Чёрный","blk"],["Терракота","clay"]),n=>{n.l("stone",[[0,0],[.17,0],[.18,.02],[.24,.42],[.26,.43],[.26,.47],[.225,.47],[.215,.42],[0,.42]],0,0,0,30),n.c("oakd",.21,.21,.01,0,.42,0,20),n.c("oakd",.02,.025,.15,0,.42,0,8);let t=[],e=5,i=()=>(e=e*16807%2147483647)/2147483647;for(let o=0;o<620;o++){let a=i()*2-1,l=i()*2*Ft,h=Math.sqrt(1-a*a),c=.23+i()*.06,f=[h*Math.cos(l),a,h*Math.sin(l)],u=f.map((b,x)=>b*c+(x==1?.81:0)),d=[i()-.5,i()-.5,i()-.5],m=Math.hypot(...d),_=d.map(b=>b/m*.035),g=[f[1]*_[2]-f[2]*_[1],f[2]*_[0]-f[0]*_[2],f[0]*_[1]-f[1]*_[0]].map(b=>b*.7),p=(b,x)=>u.map((y,E)=>y+_[E]*b+g[E]*x+f[E]*.012*b);t.push(...p(-1,0),...p(0,-1),...p(1,0),...p(-1,0),...p(1,0),...p(0,1))}let s=new _e;s.setAttribute("position",new Xt(t,3));let r=new Float32Array(t.length);for(let o=0;o<t.length;o+=3){let a=[t[o],t[o+1]-.81,t[o+2]],l=Math.hypot(...a)||1;a.forEach((h,c)=>r[o+c]=h/l)}s.setAttribute("normal",new Be(r,3)),n.add("leaf",s),n.o("leaf",.225,0,.81,0,1,16),n.box(.52,.52,0,0,0,1)},nn);$("Фонарь садовый столбик|16×16×80","Фонарь","светильник дорожка освещение улица",tt("blk",["Латунь","brass"],["Сталь","chr"]),n=>{n.c("blk",.08,.08,.015,0,0,0,22),n.c("blk",.045,.045,.6,0,.01,0,18),n.c("lamp",.04,.04,.12,0,.61,0,18);for(let t=0;t<4;t++){let e=t*Ft/2+.4;n.r("blk",[Math.cos(e)*.045,.6,Math.sin(e)*.045],[Math.cos(e)*.045,.74,Math.sin(e)*.045],.004,.004,5)}n.l("blk",[[0,.73],[.075,.73],[.08,.74],[.075,.765],[.03,.795],[0,.8]],0,0,0,22),n.box(.16,.16,0,0,0,.8)},nn);$("Песочница с лавочками|150×150×30","Игры","дети детская площадка улица",tt("wood",["Тёмная","oakd"],["Белая","white"]),n=>{for(let t of[0,1,2,3])n.at(0,0,0,()=>{n.b("wood",1.44,.26,.035,0,0,.7,.008),n.b("wood",1.46,.03,.19,0,.265,.655,.008)},t*Ft/2);n.b("sand",1.36,.17,1.36,0,0,0,.01),n.at(.2,.17,-.1,()=>n.o("sand",.24,0,-.05,0,.5,16)),n.l("clay",[[.045,0],[.06,.1],[.056,.1],[.042,.01]],-.3,.17,.2,14),n.t("blk",[[-.36,.265,.2],[-.3,.32,.2],[-.24,.265,.2]],.003,4,5),n.box(1.5,1.5,0,0,0,.3)},nn);mn(590);$("Сушилка для белья|180×55×105","Хозяйство","бельё стирка раскладная",tt("white",["Чёрная","blk"],["Хром","chr"]),n=>{let t="white";for(let e of[-1,1])n.r(t,[e*.45,0,-.27],[e*.45,.9,.24],.009),n.r(t,[e*.43,0,.27],[e*.43,.9,-.24],.009),n.at(e*.46,.9,0,()=>{n.t(t,[[0,0,-.27],[e*.43,.15,-.27],[e*.43,.15,.27],[0,0,.27]],.008,3,6)});for(let e of[-.27,.27])n.r(t,[-.46,.9,e],[.46,.9,e],.009);for(let e of[-1,1])n.r(t,[-.45,.02,e*.27],[.45,.02,e*.27],.009);for(let e=0;e<9;e++)n.r(t,[-.46,.9,-.22+e*.055],[.46,.9,-.22+e*.055],.003,.003,5);for(let e of[-1,1])for(let i=0;i<5;i++)n.r(t,[e*(.52+i*.075),.92+i*.026,-.26],[e*(.52+i*.075),.92+i*.026,.26],.003,.003,5);for(let[e,i,s]of[["blue",-.2,.34],["linen",.2,.3]]){n.s(e,s,.02,.09,i,.895,0,.009,0);for(let r of[-1,1])n.s(e,s,.42,.014,i,.49,r*.045,.006,.004)}n.box(1.1,.55,0,0,0,1)});$("Гладильная доска с утюгом|125×38×100","Хозяйство","утюг глажка бельё",tt("blue",["Серая","grey"],["Горчичная","must"]),n=>{let t=new Or;t.moveTo(-.62,-.17),t.lineTo(.2,-.17),t.quadraticCurveTo(.5,-.15,.62,0),t.quadraticCurveTo(.5,.15,.2,.17),t.lineTo(-.62,.17),t.closePath();let e=new ga(t,{depth:.02,bevelEnabled:!0,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:8});e.deleteAttribute("uv"),n.add("blue",e.rotateX(-Ft/2),0,.84,0);for(let[i,s]of[[-.42,.36],[.36,-.42]]){for(let r of[-1,1])n.r("chr",[i,.02,r*.12],[s,.835,r*.1],.01);n.r("chr",[i,.015,-.17],[i,.015,.17],.012)}n.at(-.38,.87,0,()=>{n.s("white",.25,.05,.1,0,.012,0,.024,0),n.b("chr",.25,.012,.1,0,0,0,.005),n.t("sofa",[[-.09,.055,0],[-.08,.115,0],[.05,.115,0],[.085,.055,0]],.013,3,8)}),n.box(1.2,.36,0,0,0,.95)});$("Ведро мусорное с педалью|29×33×62","Хозяйство","мусор урна кухня бак",tt("chr",["Чёрное","blk"],["Белое","white"]),n=>{n.c("blk",.137,.14,.03,0,0,0,28),n.c("chr",.135,.135,.52,0,.03,0,32),n.c("blk",.14,.14,.02,0,.55,0,30),n.l("chr",[[.139,.57],[.13,.595],[.08,.615],[0,.62]],0,0,0,30),n.b("blk",.07,.014,.06,0,.012,.155,.005),n.box(.29,.3,0,0,0,.62)});$("Стремянка|45×85×150","Хозяйство","лестница ступени алюминиевая ремонт",tt("metal",["Дерево","wood"],["Чёрная","blk"]),n=>{for(let t of[-1,1])n.at(t*.2,0,0,()=>{n.r("metal",[t*.015,0,.41],[0,1.2,.06],.017,.015,8),n.r("metal",[t*.015,0,-.41],[0,1.2,-.03],.014,.013,8),n.r("metal",[0,1.17,.06],[0,1.49,0],.012),n.c("blk",.022,.022,.03,t*.015,0,.405,10).c("blk",.022,.022,.03,t*.015,0,-.405,10)});for(let t=0;t<4;t++)n.b("metal",.4,.025,.08,0,.24+t*.24,.34-t*.07,.006);n.b("blk",.42,.03,.24,0,1.18,.02,.01),n.r("metal",[-.2,1.49,0],[.2,1.49,0],.012),n.r("metal",[-.21,.35,-.3],[.21,.35,-.3],.009),n.box(.45,.85,0,0,0,1.2)});$("Корзина для белья|42×42×58","Хозяйство","стирка ванная плетёная",tt("linen",["Коричневая","taupe"],["Серая","grey"]),n=>{n.l("linen",Array.from({length:23},(t,e)=>[.17+.035*e/22+(e%2?.006:0),e*.0245]),0,0,0,28),n.l("white",[[.19,.5],[.213,.535],[.213,.56],[.2,.565],[.19,.54]],0,0,0,28),n.c("white",.19,.19,.01,0,.44,0,24),n.s("white",.22,.09,.2,.02,.44,-.03,.044,.02),n.s("blue",.18,.09,.16,-.06,.465,.05,.044,.02);for(let t of[-1,1])n.t("oakd",[[t*.2,.47,-.06],[t*.218,.52,-.05],[t*.218,.52,.05],[t*.2,.47,.06]],.009,3,6);n.box(.42,.42,0,0,0,.56)});$("Велосипед|175×58×105","Хозяйство","гараж велик спорт",tt("clay",["Синий","blue"],["Чёрный","blk"]),n=>{let t="clay",e=[-.52,.34,0],i=[.53,.34,0],s=[-.08,.3,0],r=[-.22,.78,0],o=[.35,.8,0],a=[.38,.68,0];for(let l of[e,i])n.at(l[0],l[1],0,()=>{n.at(0,0,0,()=>{n.t("blk",nd(.322,0,16),.019,2,7,!0),n.t("chr",nd(.298,0,16),.007,2,5,!0)},0,Ft/2);for(let h=0;h<10;h++){let c=h*Ft/5;n.r("chr",[0,0,.02*(h%2?1:-1)],[Math.cos(c)*.298,Math.sin(c)*.298,0],.0014,.0014,3)}n.at(0,0,0,()=>n.c("chr",.02,.02,.07,0,-.035,0,10),0,Ft/2)});for(let[l,h,c]of[[s,r,.016],[r,o,.015],[s,a,.018],[o,a,.02]])n.r(t,l,h,c,c,10);for(let l of[-1,1])n.r(t,[s[0],s[1],l*.03],[e[0],e[1],l*.045],.009),n.r(t,[r[0],r[1],l*.012],[e[0],e[1],l*.045],.008),n.r(t,[a[0],a[1],l*.03],[i[0],i[1],l*.045],.011);n.r("chr",r,[-.25,.9,0],.012),n.at(-.25,.9,0,()=>{n.s("blk",.26,.05,.15,-.01,0,0,.024,.004)}),n.r("chr",o,[.34,.98,0],.012),n.t("chr",[[.34,.98,0],[.35,1,.1],[.33,1.03,.2],[.24,1.035,.28]],.01,3,7),n.t("chr",[[.34,.98,0],[.35,1,-.1],[.33,1.03,-.2],[.24,1.035,-.28]],.01,3,7);for(let l of[-1,1])n.r("blk",[.3,1.035,l*.245],[.22,1.035,l*.285],.016);n.at(s[0],s[1],.045,()=>{n.at(0,0,0,()=>n.l("chr",[[.075,-.003],[.09,0],[.075,.003]],0,0,0,24),0,Ft/2),n.r("chr",[0,0,.02],[.11,-.13,.03],.009),n.b("blk",.09,.02,.07,.11,-.145,.065,.005)}),n.at(s[0],s[1],-.045,()=>{n.r("chr",[0,0,0],[-.11,.13,-.01],.009),n.b("blk",.09,.02,.07,-.11,.125,-.045,.005)}),n.t("blk",[[-.08,.385,.045],[-.52,.38,.045],[-.555,.34,.045],[-.52,.3,.045],[-.08,.215,.045]],.004,4,4),n.r("blk",[-.12,.28,-.04],[-.2,.005,-.2],.008),n.box(1.75,.45,0,0,0,1)});mn(600);var Na={ov:1},Bx=()=>cs("skin",()=>new Sn({color:"#d3a585",roughness:.75})),ka=(n,t)=>cs("hair"+n,()=>new Sn({color:t,roughness:.85}));function Fa(n,t,{top:e,bot:i,hr:s,hd:r=1,fem:o,sit:a}){let l=n.M,h=t/1.75;n.M=l.clone().multiply(new le().makeScale(h,h,h));let c=Bx(),f=o?.92:1,u=(_,g,p,b,x=1)=>n.add(_,new Xn(g.map(y=>new nt(...y)),18).scale(x,1,.64),0,p,b),d=a?-.42:0,m=_=>_+d;for(let _ of[-1,1]){let g=_*.088*f;a?(n.r(i,[g,.5,.02],[g*1.15,.5,.44],.082*f,.06,12),n.o(i,.062,g*1.15,.5,.45,1,12),n.r(i,[g*1.15,.5,.45],[g*1.15,.08,.47],.056,.043,12),n.s("blk",.09,.075,.25,g*1.15,0,.52,.034,.004)):(n.r(i,[g*1.12,.07,0],[g*1.06,.48,.015],.044*f,.058*f,12),n.o(i,.058*f,g*1.06,.48,.015,1,12),n.r(i,[g*1.06,.48,.015],[g,.92,0],.058*f,.086*f,12),n.s("blk",.09*f,.075,.25,g*1.12,0,.045,.034,.004));let p=_*.163*f,b=p+_*.05,x=[p,m(1.385),0],y=[b,m(1.12),a?.03:-.015],E=a?[b-_*.06,m(1),.26]:[b+_*.004,m(.87),.045];n.o(e,.052*f,...x,1,12),n.r(e,x,y,.05*f,.04*f,10),n.o(e,.04*f,...y,1,10),n.r(o?c:e,y,E,.036*f,.027*f,10),n.o(c,.036*f,E[0],E[1]-(a?0:.045),E[2]+(a?.05:.008),a?.8:1.5,10)}u(o?e:i,[[0,-.03],[.12*f,0],[o?.178:.165,.06],[o?.15:.158,.16]],m(.86),0),u(e,o?[[.17,0],[.132,.13],[.155,.3],[.165,.4],[.14,.49],[.06,.53]]:[[.17,0],[.158,.12],[.185,.32],[.19,.42],[.15,.5],[.06,.54]],m(.95),0),o&&!a&&u(e,[[.225,-.06],[.232,-.06],[.212,.12],[.19,.26],[.17,.36]],.62,0,1),n.c(c,.05,.055,.12,0,m(1.44),0,12),n.at(0,m(1.525),.01,()=>{let _=(g,p,b,x,y,E,S=1)=>n.add(g,new Hr(p*r,18,14).scale(S,E,1),b,x*r,y*r);_(c,.094,0,.108,.004,1.24,.86),_(c,.013,0,.098,.098,1.3),_(s,.099,0,.133,-.016,1.06,.9),o&&_(s,.082,0,.04,-.045,1.5,.95);for(let g of[-1,1])_("blk",.008,g*.031*r,.118,.088,1)}),n.M=l,n.box(.4*h,(a?.7:.26)*h,0,a?.2*h:0,0,(a?1.3:1.7)*h,{hm:1})}$("Мужчина, 180 см|50×31×180","Человек","фигура человек масштаб рост",[["Синяя рубашка",{sage:"blue"}],["Светлая рубашка",{sage:"linen"}]],n=>Fa(n,1.8,{top:"sage",bot:"graf",hr:ka(1,"#3a2a20")}),Na);$("Женщина, 165 см|46×31×165","Человек","фигура человек масштаб рост",[["Синее платье",{clay:"blue"}],["Горчичное платье",{clay:"must"}]],n=>Fa(n,1.65,{top:"clay",bot:"taupe",hr:ka(2,"#5a3a26"),fem:1}),Na);$("Дошкольник, 110 см|36×23×110","Человек","фигура ребёнок масштаб дети",[["Зелёная футболка",{must:"sage"}],["Синяя футболка",{must:"sofa"}]],n=>Fa(n,1.1,{top:"must",bot:"blue",hr:ka(3,"#7a5533"),hd:1.32}),Na);$("Человек сидит|50×78×133","Человек","фигура масштаб сидя стул диван",[["Зелёная рубашка",{blue:"sage"}],["Светлая рубашка",{blue:"linen"}]],n=>Fa(n,1.75,{top:"blue",bot:"graf",hr:ka(1,"#3a2a20"),sit:1}),Na);var Lh=new Map,md=[["Гостиная",/^(Диван|Кресло|ТВ)$/],["Столы и стулья",/^(Стол|Стул)$/],["Спальня",/^Кровать$/],["Хранение",/^(Шкаф|Тумба|Зеркало)$/],["Кухня",/^(Кухня|Прибор)$/],["Ванная",/^(Сантехника|Ванна)$/],["Техника",/^(Техника|Хозяйство)$/],["Свет",/^(Люстра|Торшер|Лампа|Бра|Фонарь)$/],["Декор",/^(Ковёр|Картина|Декор|Мелочи|Растение)$/],["Улица",null],["Люди",/^Человек$/]],Nh=Di.map((n,t)=>n&&{i:t,t:n.t,g:n.g,k:n.k,size:n.z,vars:n.v,tab:n.yd?"Улица":md.find(([,e])=>e?.test(n.g))?.[0]||"Декор"}).filter(Boolean),kh=md.map(n=>n[0]),us=n=>!!Di[n],Ba=n=>Di[n]?.t||"Вещь";function On(n,t=0){let e=n+"_"+t;if(Lh.has(e))return Lh.get(e);let i=Di[n];if(!i)return null;let s=i.v[t]?.[1]||{},r=new Map,o=sd(n,(c,f,u,d)=>{let m=s[f]&&hn[s[f]]||c;for(let _ of Object.keys(d.attributes))/^(position|normal|uv)$/.test(_)||d.deleteAttribute(_);d.attributes.uv||d.setAttribute("uv",new Xt(new Float32Array(d.attributes.position.count*2),2)),r.has(m)||r.set(m,[]),r.get(m).push(d)}),a=[...r].map(([c,f])=>[c,Qf(f)]),l=new tn;for(let[,c]of a)c.computeBoundingBox(),l.union(c.boundingBox);let h={parts:a,bb:l,sol:o.map(c=>({...c})),up:!!i.up,wall:!i.up&&Math.abs(l.min.z)<.08,hung:!i.up&&l.min.y>.25,small:/^(Мелочи|Прибор|Лампа)$/.test(i.g),flat:i.g=="Ковёр",yard:!!i.yd};return Lh.set(e,h),h}function Fh(n,t){let e=On(n,t),i=new Nn;if(!e)return i;for(let[s,r]of e.parts){let o=new se(r,s);o.castShadow=!s.transparent&&!e.flat,o.receiveShadow=!0,i.add(o)}return i}var hs,or,Ui,Oa=new Map,Dh=[],Uh=!1;function zx(n,t,e){if(!hs){hs=new $s({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),hs.toneMapping=Xr,hs.toneMappingExposure=1.15,or=new Ii,or.add(new Qs("#fff","#c9bfae",2.2));let f=new Ks("#fff",2.2);f.position.set(2,5,4),or.add(f)}let i=On(n,t),s=i.bb,r=s.getSize(new L),o=s.getCenter(new L),a=Fh(n,t);or.add(a);let l=150,h=150;if(e){let f=Math.min(220,256/Math.max(r.x,r.z));l=Math.max(8,Math.round(r.x*f)),h=Math.max(8,Math.round(r.z*f)),Ui=new Pi(-r.x/2,r.x/2,r.z/2,-r.z/2,.01,50),Ui.up.set(0,0,-1),Ui.position.set(o.x,s.max.y+5,o.z),Ui.lookAt(o.x,0,o.z)}else{let f=r.length()/2;Ui=new Fe(28,1,.01,60),Ui.position.copy(o).add(new L(.75,.5,1).normalize().multiplyScalar(f/Math.sin(14*Math.PI/180)*.98)),Ui.lookAt(o)}hs.setSize(l,h,!1),hs.render(or,Ui),or.remove(a);let c=document.createElement("canvas");return c.width=l,c.height=h,c.getContext("2d").drawImage(hs.domElement,0,0),c}function za(n,t,e,i){let s=n+"_"+t+(e?"t":"");if(Oa.has(s))return Oa.get(s);if(!us(n))return null;let r=Dh.find(o=>o.k==s);if(r)return i&&r.L.push(i),null;if(Dh.push({k:s,i:n,v:t,top:e,L:i?[i]:[]}),!Uh){Uh=!0;let o=()=>{let a=Dh.shift();if(!a){Uh=!1;return}try{Oa.set(a.k,zx(a.i,a.v,a.top));for(let l of new Set(a.L))l(Oa.get(a.k))}catch(l){console.warn("Картинка не нарисовалась: "+l.message)}setTimeout(o)};setTimeout(o)}return null}var qn=Math.PI,ze=n=>+n.toFixed(4),Yn=n=>n.map(ze);var Va='"Golos Text",system-ui,sans-serif',gn=n=>(Math.round(n*100)/100).toLocaleString("ru-RU",{minimumFractionDigits:2,maximumFractionDigits:2}),Vx=n=>n.filter((t,e)=>{let i=n[(e-1+n.length)%n.length],s=n[(e+1)%n.length],r=Wt(i,s);return r<1e-6||Math.abs((s[0]-i[0])*(t[1]-i[1])-(s[1]-i[1])*(t[0]-i[0]))/r>.002}),fi=n=>{let t=On(n.s,n.v)?.bb;return t?{x0:t.min.x*n.k[0],x1:t.max.x*n.k[0],z0:t.min.z*n.k[2],z1:t.max.z*n.k[2],y0:t.min.y*n.k[1],y1:t.max.y*n.k[1]}:null},to=(n,t,e)=>{let i=Math.cos(n.r),s=Math.sin(n.r);return[n.x+i*t+s*e,n.z-s*t+i*e]},gd=n=>{let t=fi(n);return t?[[t.x0,t.z0],[t.x1,t.z0],[t.x1,t.z1],[t.x0,t.z1]].map(e=>to(n,...e)):[]},Ha=class{constructor(t,e){this.cv=t,this.a=e,this.g=t.getContext("2d"),this.v={x:0,z:0,k:60},this.pt=new Map,this.draft=null,this.cur=null,this.drag=null,this.meas=null,t.addEventListener("pointerdown",i=>this.down(i)),t.addEventListener("pointermove",i=>this.move(i));for(let i of["pointerup","pointercancel"])t.addEventListener(i,s=>this.up(s,i=="pointercancel"));t.addEventListener("pointerleave",()=>{!this.pt.size&&!this.draft&&(this.cur=null,this.draw())}),t.addEventListener("dblclick",()=>this.finish()),t.addEventListener("contextmenu",i=>{i.preventDefault(),this.finish()}),t.addEventListener("wheel",i=>{i.preventDefault(),this.zoom(Math.exp(-i.deltaY*(i.ctrlKey?.01:.0015)),i.offsetX,i.offsetY)},{passive:!1})}get F(){return this.a.F}size(){let t=this.cv.clientWidth,e=this.cv.clientHeight,i=Math.min(devicePixelRatio||1,2);t&&(this.cv.width=t*i,this.cv.height=e*i,this.d=i,this.w=t,this.h=e,this.draw())}show(t){let e=document.getElementById("pan");if(this.w>760||e.hidden)return;let i=this.px(t)[1],s=this.h-e.offsetHeight-50;i>s&&(this.v.z+=(i-s)/this.v.k,this.draw())}to(t,e){return[(t-this.w/2)/this.v.k+this.v.x,(e-this.h/2)/this.v.k+this.v.z]}px(t){return[(t[0]-this.v.x)*this.v.k+this.w/2,(t[1]-this.v.z)*this.v.k+this.h/2]}zoom(t,e=this.w/2,i=this.h/2){let s=this.to(e,i);this.v.k=Math.max(4,Math.min(600,this.v.k*t));let r=this.to(e,i);this.v.x+=s[0]-r[0],this.v.z+=s[1]-r[1],this.draw()}fit(){let t=this.F.walls.flatMap(f=>[f.a,f.b]);if(!t.length&&this.F.under){let f=this.F.under;t=[[f.x,f.z],[f.x+f.w*f.m,f.z+f.h*f.m]]}t.length||(t=this.a.P.floors.flatMap(f=>f.walls.flatMap(u=>[u.a,u.b]))),t.length||(t=[[-1,-1],[11,9]]);let e=t.map(f=>f[0]),i=t.map(f=>f[1]),s=Math.min(...e),r=Math.max(...e),o=Math.min(...i),a=Math.max(...i),l=this.w<700?46:90,h=this.w<760&&!document.getElementById("pan").hidden?document.getElementById("pan").offsetHeight:0,c=Math.max(120,this.h-h);this.v.k=Math.max(4,Math.min(200,Math.min((this.w-l*2)/(r-s+.5),(c-l*2)/(a-o+.5)))),this.v.x=(s+r)/2,this.v.z=(o+a)/2+h/2/this.v.k,this.draw()}tol(){return(this.touch?18:10)/this.v.k}snap(t,e){let i=this.F,s=this.tol(),r=[...i.walls.flatMap(u=>[u.a,u.b]),...this.chain||[]],o=[...i.walls.flatMap(u=>[u.t/2,u.t/2]),...(this.chain||[]).map(()=>0)];this.guide=[];let a=null,l=s*1.15;if(r.forEach((u,d)=>{if(e&&je(u,e))return;let m=Math.max(0,Wt(u,t)-o[d]*1.1);m<l&&(l=m,a=u)}),a)return Yn(a);if(e){let u=Math.atan2(t[1]-e[1],t[0]-e[0]),d=Math.round(u/(qn/4))*qn/4,m=!this.free&&Math.abs(u-d)<.1;m&&(u=d);let _=Math.abs(Math.cos(u))<1e-9?0:Math.cos(u),g=Math.abs(Math.sin(u))<1e-9?0:Math.sin(u),p=(t[0]-e[0])*_+(t[1]-e[1])*g,b=null,x=s,y=(E,S,A=0)=>{let P=Math.max(0,Math.abs(E-p)-A);E>.05&&P<x&&(x=P,b=E,this.guide=S?[S]:[])};if(m){for(let E of i.walls){let S=E.b[0]-E.a[0],A=E.b[1]-E.a[1],P=_*A-g*S;if(Math.abs(P)<1e-6)continue;let v=((E.a[0]-e[0])*A-(E.a[1]-e[1])*S)/P,M=[e[0]+_*v,e[1]+g*v];Ne(M,E.a,E.b).d<.001&&y(v,null,E.t/2/Math.abs(P)*Wt(E.a,E.b))}for(let E of r)g?_||y((E[1]-e[1])/g,[E,1]):y((E[0]-e[0])/_,[E,0])}return b==null&&(b=m?Math.max(.05,Rn(p,.05)):p),Yn([e[0]+_*b,e[1]+g*b])}let h=null,c=s;for(let u of i.walls){let d=Ne(t,u.a,u.b),m=Math.max(0,d.d-u.t/2);m<c&&(c=m,h=d.c)}if(h){let u=[Rn(h[0],.05),Rn(h[1],.05)];for(let d of i.walls){let m=Ne(u,d.a,d.b);if(m.d<.001)return Yn(m.c)}return Yn(h)}let f=[Rn(t[0],.05),Rn(t[1],.05)];for(let u of[0,1]){let d=s;for(let m of r)Math.abs(m[u]-t[u])<d&&(d=Math.abs(m[u]-t[u]),f[u]=m[u],this.guide[u]=[m,u])}return this.guide=this.guide.filter(Boolean),Yn(f)}wallNear(t,e=.35){let i=null,s=Math.max(e,this.tol()*1.4);for(let r of this.F.walls){let o=Ne(t,r.a,r.b),a=Math.max(0,o.d-r.t/2);a<s&&(s=a,i={w:r,s:o.k*Wt(r.a,r.b)})}return i}settle(t,e){let i=On(t.s,t.v),s=fi(t);if(!i)return t;if(i.up&&(t.y=ze(this.F.h-s.y1)),i.wall&&!e){let r=null,o=Math.max(.45,this.tol()*1.5),a=[t.x,t.z];for(let l of pe(this.F).edges)for(let h of[1,-1]){let[c,f]=h>0?[l.P[0],l.P[1]]:[l.P[2],l.P[3]],u=h>0?l.f.n:l.g.n,d=Wt(c,f);if(d<.1)continue;let m=Ne(a,c,f),_=(a[0]-c[0])*u[0]+(a[1]-c[1])*u[1];_<-l.t/2||Math.abs(_)>o||Wt(a,m.c)>Math.abs(_)+.02||(!r||Math.abs(_)<Math.abs(r.h))&&(r={h:_,c:m.c,n:u,A:c,B:f,l:d})}if(r){let{n:l,A:h,B:c,l:f}=r,u=Math.atan2(l[0],l[1]),d=[Math.cos(u),-Math.sin(u)],m=(t.x-h[0])*d[0]+(t.z-h[1])*d[1],_=(c[0]-h[0])*d[0]+(c[1]-h[1])*d[1],g=Math.min(0,_)-s.x0,p=Math.max(0,_)-s.x1;p>=g&&(m-g<.12?m=g:p-m<.12&&(m=p)),t.r=u,t.x=h[0]+d[0]*m+l[0]*(.004-s.z0),t.z=h[1]+d[1]*m+l[1]*(.004-s.z0)}}if(i.small){let r=0;for(let o of this.F.items){if(o===t||o.id==t.id)continue;let a=us(o.s)&&On(o.s,o.v);if(!(!a||a.small||a.up||a.flat||a.hung)&&ve(gd(o),t.x,t.z)){let l=fi(o);o.y+l.y1<1.35&&(r=Math.max(r,o.y+l.y1))}}t.y=ze(r)}return t.x=ze(t.x),t.z=ze(t.z),t.r=ze(t.r),t}hit(t){let e=this.F,i=(this.touch?14:7)/this.v.k,s=e.items.map(l=>({q:l,P:gd(l),M:On(l.s,l.v)})).filter(l=>l.P.length&&ve(l.P,...t)).sort((l,h)=>l.M.flat-h.M.flat||h.M.up-l.M.up||Math.abs(Ue(l.P))-Math.abs(Ue(h.P)));for(let l of e.ops){let h=gs(e,l);if(!h)continue;let c=t[0]-h.p[0],f=t[1]-h.p[1];if(Math.abs(c*h.d[0]+f*h.d[1])<l.W/2+i*.3&&Math.abs(c*h.n[0]+f*h.n[1])<h.w.t/2+i)return{k:"op",id:l.id}}if(s.length&&!s[0].M.flat)return{k:"item",id:s[0].q.id};for(let l of e.stairs)if(ve(co(l),...t))return{k:"stair",id:l.id};for(let l of[...e.blocks].reverse())if(ve(rl(l),...t))return{k:"block",id:l.id};let r=null,o=i;for(let l of e.walls){let h=Ne(t,l.a,l.b).d-l.t/2;h<o&&(o=h,r=l)}if(r)return{k:"wall",id:r.id};if(s.length)return{k:"item",id:s[0].q.id};let a=pe(e).rooms.findIndex(l=>ve(l.P,...t)&&!l.H.some(h=>ve(h,...t)));return a<0?null:{k:"room",p:pe(e).rooms[a].c}}grips(){let t=this.a.sel,e=this.F;if(t?.k=="wall"){let i=zn(e,t.id);return i?[{k:"node",p:i.a},{k:"node",p:i.b}]:[]}if(t?.k=="item"){let i=e.items.find(r=>r.id==t.id),s=i&&fi(i);return s?[{k:"turn",o:i,p:to(i,(s.x0+s.x1)/2,s.z1+26/this.v.k),c:to(i,(s.x0+s.x1)/2,(s.z0+s.z1)/2)}]:[]}if(t?.k=="stair"){let i=e.stairs.find(s=>s.id==t.id);return i?[{k:"turn",o:i,p:Pn(i,0,i.l+26/this.v.k),c:Pn(i,0,i.l/2)}]:[]}if(t?.k=="block"){let i=e.blocks.find(s=>s.id==t.id);return i?[{k:"turn",o:i,p:Pn(i,0,i.d/2+26/this.v.k),c:[i.x,i.z]}]:[]}return[]}at(t){return[t.offsetX,t.offsetY]}down(t){this.touch=t.pointerType=="touch";try{this.cv.setPointerCapture(t.pointerId)}catch{}let e=this.at(t);if(this.pt.set(t.pointerId,e),this.free=t.altKey,document.activeElement?.blur?.(),this.pt.size==2){this.cancelDrag();let[h,c]=[...this.pt.values()];this.pinch={d:Math.hypot(h[0]-c[0],h[1]-c[1]),m:[(h[0]+c[0])/2,(h[1]+c[1])/2]};return}if(this.pt.size>2)return;let i=this.to(...e),s=this.a.tool;if(this.start=e,this.moved=!1,t.button==1||t.button==2){this.drag={k:"pan",v:{...this.v},pan:t.button};return}if(s=="wall"){this.draft||(this.draft={a:this.snap(i)},this.fresh=!0),this.cur=this.snap(i,this.fresh?null:this.draft.a),this.drag={k:"wall"},this.a.panel(),this.draw();return}if(s=="room"||s=="block"){this.draft={a:this.snap(i)},this.cur=this.draft.a,this.drag={k:"room"};return}if(s=="calib"||s=="meas"){let h=s=="meas"?this.snap(i):i;(!this.meas||this.meas.b)&&(this.meas={a:h}),this.cur=h,this.drag={k:s},this.draw();return}if(s=="door"||s=="win"||s=="put"||s=="stair"){this.cur=i,this.drag={k:"ghost"},this.draw();return}if(s=="under"&&this.F.under){let h=this.F.under;this.a.begin(),this.drag={k:"under",x:h.x,z:h.z,p:i};return}let r=this.grips().find(h=>Wt(h.p,i)*this.v.k<(this.touch?24:12));if(r){this.a.begin(),this.drag=r.k=="node"?{k:"node",L:this.ends(r.p),ops:this.opSpots()}:{k:"turn",o:r.o,c:r.c,q:{...r.o}};return}let o=this.hit(i),a=this.a.sel,l=o&&a&&o.k==a.k&&o.id&&o.id==a.id;o&&o.k!="room"&&(l||!this.touch)?(this.a.select(o),this.a.begin(),this.drag=this.grab(o,i)):this.drag={k:"pan",v:{...this.v},h:o}}grab(t,e){let i=this.F;if(t.k=="item"){let l=i.items.find(h=>h.id==t.id);return{k:"item",o:l,dx:l.x-e[0],dz:l.z-e[1]}}if(t.k=="stair"){let l=i.stairs.find(h=>h.id==t.id);return{k:"item",o:l,dx:l.x-e[0],dz:l.z-e[1],st:1}}if(t.k=="block"){let l=i.blocks.find(h=>h.id==t.id);return{k:"item",o:l,dx:l.x-e[0],dz:l.z-e[1],st:1}}if(t.k=="op")return{k:"op",o:i.ops.find(l=>l.id==t.id)};let s=zn(i,t.id),r=Wt(s.a,s.b),o=[-(s.b[1]-s.a[1])/r,(s.b[0]-s.a[0])/r],a=[];for(let l of i.walls)for(let h of["a","b"])Ne(l[h],s.a,s.b).d<.003&&a.push([l,h,[...l[h]]]);return{k:"wallmove",w:s,n:o,p:e,E:a,ops:this.opSpots()}}ends(t){return this.F.walls.flatMap(e=>["a","b"].filter(i=>je(e[i],t)).map(i=>[e,i]))}opSpots(){return this.F.ops.map(t=>[t,gs(this.F,t)?.p]).filter(t=>t[1])}keep(t){for(let[e,i]of t){let s=zn(this.F,e.w);s&&(e.s=ze(Ne(i,s.a,s.b).k*Wt(s.a,s.b)))}}move(t){let e=this.at(t);this.pt.has(t.pointerId)&&this.pt.set(t.pointerId,e),this.free=t.altKey;let i=this.to(...e),s=this.a.tool;if(this.pinch&&this.pt.size>=2){let[a,l]=[...this.pt.values()],h=Math.hypot(a[0]-l[0],a[1]-l[1]),c=[(a[0]+l[0])/2,(a[1]+l[1])/2];this.v.x-=(c[0]-this.pinch.m[0])/this.v.k,this.v.z-=(c[1]-this.pinch.m[1])/this.v.k,this.zoom(h/this.pinch.d,...c),this.pinch={d:h,m:c};return}if(!this.pt.size){if(this.touch=t.pointerType=="touch",s=="wall")this.cur=this.snap(i,this.draft?.a);else if(s=="room"||s=="block"||s=="meas")this.cur=this.snap(i);else if(s=="select"||s=="under"){let a=this.hit(i),l=this.grips().some(h=>Wt(h.p,i)*this.v.k<12);this.cv.style.cursor=l?"grab":a&&a.k!="room"?"move":"default";return}else this.cur=i;this.draw();return}let r=this.drag;if(!r||!this.moved&&Math.hypot(e[0]-this.start[0],e[1]-this.start[1])<(this.touch?9:4))return;this.moved=!0;let o=this.F;if(r.k=="pan")this.v.x=r.v.x-(e[0]-this.start[0])/this.v.k,this.v.z=r.v.z-(e[1]-this.start[1])/this.v.k;else if(r.k=="wall")this.cur=this.snap(i,this.draft.a);else if(r.k=="room")this.cur=this.snap(i);else if(r.k=="meas"||r.k=="calib")this.cur=r.k=="meas"?this.snap(i):i;else if(r.k=="ghost")this.cur=i;else if(r.k=="under")o.under.x=ze(r.x+i[0]-r.p[0]),o.under.z=ze(r.z+i[1]-r.p[1]);else if(r.k=="item")r.o.x=i[0]+r.dx,r.o.z=i[1]+r.dz,r.st?(r.o.x=Rn(r.o.x,.01),r.o.z=Rn(r.o.z,.01)):this.settle(r.o,this.free),this.a.live();else if(r.k=="turn"){let a=Math.atan2(i[0]-r.c[0],i[1]-r.c[1]);this.free||(a=Math.round(a/(qn/12))*qn/12),this.turn(r.o,a),this.a.live()}else if(r.k=="op"){let a=this.wallNear(i,.6);if(a){let l={...r.o,w:a.w.id},h=_i(o,l,a.s);h!=null&&(r.o.w=a.w.id,r.o.s=ze(h))}this.a.live()}else if(r.k=="node"){let a=r.L[0]?.[0],l=r.L[0]?.[1];if(a){let h=o.walls;o.walls=o.walls.filter(f=>!r.L.some(u=>u[0]===f));let c=this.snap(i,null);o.walls=h;for(let[f,u]of r.L)f[u]=[...c];this.keep(r.ops),this.a.live()}}else if(r.k=="wallmove"){let a=(i[0]-r.p[0])*r.n[0]+(i[1]-r.p[1])*r.n[1],l=Math.abs(r.n[0])>.999?0:Math.abs(r.n[1])>.999?1:-1,h=r.E.find(c=>c[0]===r.w&&c[1]=="a")[2];if(a=Rn(a,.05),this.guide=[],l>=0){let c=this.tol();for(let f of o.walls)for(let u of["a","b"]){if(r.E.some(_=>_[0]===f&&_[1]==u))continue;let d=(f[u][l]-h[l])/r.n[l],m=(i[0]-r.p[0])*r.n[0]+(i[1]-r.p[1])*r.n[1];Math.abs(d-m)<c&&(c=Math.abs(d-m),a=d,this.guide=[[f[u],l]])}}for(let[c,f,u]of r.E)c[f]=Yn([u[0]+r.n[0]*a,u[1]+r.n[1]*a]);this.keep(r.ops),this.a.live()}this.draw()}turn(t,e){let i=t.l?{x0:0,x1:0,z0:0,z1:t.l}:t.d?{x0:0,x1:0,z0:0,z1:0}:fi(t),s=[(i.x0+i.x1)/2,(i.z0+i.z1)/2],r=to(t,...s);t.r=ze(e);let o=to(t,...s);t.x=ze(t.x+r[0]-o[0]),t.z=ze(t.z+r[1]-o[1])}cancelDrag(){let t=this.drag;t&&/^(item|turn|op|node|wallmove|under)$/.test(t.k)&&this.a.revert(),(t?.k=="wall"&&this.fresh||t?.k=="room")&&(this.draft=null),this.fresh=!1,this.drag=null,this.guide=[]}up(t,e){if(this.pt.delete(t.pointerId),this.pinch){this.pt.size<2&&(this.pinch=null),this.pt.size||(this.drag=null);return}let i=this.drag;if(this.drag=null,!i)return;if(e){this.drag=i,this.cancelDrag(),this.draw();return}let s=this.F,r=this.to(...this.at(t));if(this.guide=[],i.k=="wall"){if(this.fresh&&!this.moved){this.fresh=!1,this.cur=this.draft.a,this.draw(),this.a.panel();return}this.fresh=!1;let o=this.cur;o&&Wt(this.draft.a,o)>.08&&this.addWall(o)}else if(i.k=="room"){let o=this.draft.a,a=this.cur;if(this.draft=null,this.a.tool=="block")if(Math.abs(o[0]-a[0])>.04&&Math.abs(o[1]-a[1])>.04){this.a.begin();let l={id:de(),x:ze((o[0]+a[0])/2),z:ze((o[1]+a[1])/2),r:0,w:ze(Math.abs(o[0]-a[0])),d:ze(Math.abs(o[1]-a[1])),h:1,y:0};s.blocks.push(l),this.a.end(),this.a.sel={k:"block",id:l.id},this.a.setTool("select")}else this.a.toast("Потяни по диагонали: получится основание блока");else if(Math.abs(o[0]-a[0])>.3&&Math.abs(o[1]-a[1])>.3){this.a.begin();let l=[o,[a[0],o[1]],a,[o[0],a[1]]];l.forEach((h,c)=>this.putWall(h,l[(c+1)%4])),this.a.end()}else this.moved||this.a.toast("Потяни по диагонали: получится комната")}else if(i.k=="meas"||i.k=="calib")this.moved||this.meas.w?Wt(this.meas.a,this.cur)>.01&&(this.meas={a:this.meas.a,b:this.cur},this.a.panel()):this.meas.w=1;else if(i.k=="ghost"){let o=this.ghost(r);o?.ok?(this.a.begin(),o.put(),this.a.end()):(this.a.tool=="door"||this.a.tool=="win")&&this.a.toast(o?"Сюда не помещается: мешает угол или соседний проём":"Коснись стены"),this.cur=null}else i.k=="pan"?this.moved||(i.pan?this.finish():this.a.select(i.h||null)):((i.k=="wallmove"||i.k=="node")&&this.merge(),this.a.end());this.draw(),this.a.panel()}addWall(t){let e=this.draft.a,i=this.F,s=i.walls.some(r=>je(r.a,t)||je(r.b,t)||Ne(t,r.a,r.b).d<.003)||(this.chain||[]).some(r=>je(r,t));this.a.begin(),this.putWall(e,t),this.a.end(),(this.chain??=[]).push(e),s?(this.draft=null,this.chain=null):this.draft={a:t},this.a.panel()}putWall(t,e){let i=this.F;Wt(t,e)<.05||i.walls.some(s=>Ne(t,s.a,s.b).d<.003&&Ne(e,s.a,s.b).d<.003)||i.walls.push({id:de(),a:Yn(t),b:Yn(e),t:this.a.opt.t})}typed(t){if(!this.draft||!this.cur||this.a.tool!="wall")return;let e=this.draft.a,i=Wt(e,this.cur)||1,s=i>.01?[(this.cur[0]-e[0])/i,(this.cur[1]-e[1])/i]:[1,0];this.cur=Yn([e[0]+s[0]*t,e[1]+s[1]*t]),this.addWall(this.cur),this.draw()}merge(){let t=this.F;t.walls=t.walls.filter((i,s)=>Wt(i.a,i.b)>.05&&!t.walls.some((r,o)=>o<s&&(je(r.a,i.a)&&je(r.b,i.b)||je(r.a,i.b)&&je(r.b,i.a))));let e=pr(t);e&&this.a.toast("Проёмов без места на стене убрано: "+e)}finish(){return this.a.tool=="wall"&&this.draft?(this.draft=null,this.chain=null,this.fresh=!1,this.guide=[],this.draw(),this.a.panel(),!0):this.meas?(this.meas=null,this.draw(),this.a.panel(),!0):!1}reset(){this.draft=null,this.chain=null,this.meas=null,this.cur=null,this.drag=null,this.guide=[],this.draw()}stretch(t,e){let i=Wt(t.a,t.b),s=[(t.b[0]-t.a[0])/i,(t.b[1]-t.a[1])/i],r=this.opSpots(),o=[],a=(c,f)=>{o.some(u=>u[0]===c&&u[1]==f)||o.push([c,f])},l=this.F,h=c=>{let f=Wt(c.a,c.b);return Math.abs(((c.b[0]-c.a[0])*s[0]+(c.b[1]-c.a[1])*s[1])/f)<.35};for(let c of l.walls)for(let f of["a","b"])je(c[f],t.b)&&a(c,f);for(let c=0;c<o.length;c++){let[f]=o[c];if(!(f===t||!h(f))){a(f,"a"),a(f,"b");for(let u of l.walls)for(let d of["a","b"])Ne(u[d],f.a,f.b).d<.003&&a(u,d)}}for(let[c,f]of o)c[f]=Yn([c[f][0]+s[0]*e,c[f][1]+s[1]*e]);this.keep(r),this.merge()}ghost(t){let e=this.F,i=this.a,s=i.tool;if(s=="door"||s=="win"){let r=Ve[i.opt[s]],o=this.wallNear(t);if(!o)return null;let a={id:"new",w:o.w.id,k:i.opt[s],W:r.W,H:Math.min(r.H,e.h-r.y-.05),y:r.y,s:o.s,...i.opt.c[s]?{c:i.opt.c[s]}:{}},l=_i(e,a);return l==null?{o:a,ok:!1}:(a.s=ze(l),{o:a,ok:!0,put:()=>{a.id=de(),e.ops.push(a),i.sel={k:"op",id:a.id}}})}if(s=="put"){let r=this.settle({id:"new",s:i.opt.s,v:i.opt.v||0,x:t[0],z:t[1],r:i.opt.r||0,y:0,k:[1,1,1]},this.free);return{i:r,ok:!0,put:()=>{r.id=de(),e.items.push(r),i.opt.r=r.r,i.sel={k:"item",id:r.id}}}}if(s=="stair"){let r={id:"new",k:i.opt.st,x:Rn(t[0],.05),z:Rn(t[1],.05),r:i.opt.sr||0,w:1,l:i.opt.st=="u"?3:3.6};return{s:r,ok:!0,put:()=>{r.id=de(),e.stairs.push(r),i.sel={k:"stair",id:r.id},i.setTool("select")}}}return null}draw(){!this.w||this.raf||(this.raf=requestAnimationFrame(()=>{this.raf=0,this.paint()}))}paint(){if(!this.a.P)return;let t=this.g,e=this.d;t.setTransform(e,0,0,e,0,0),this.view(t,this.w,this.h);let i=this.touch&&this.pt.size==1&&this.drag&&/^(wall|room|meas|calib|node)$/.test(this.drag.k)&&[...this.pt.values()][0];if(i){let s=this.drag.k=="node"?this.F.walls.length&&this.drag.L[0]?.[0][this.drag.L[0][1]]:this.cur;if(!s)return;let r=58,o=Math.max(r+8,Math.min(this.w-r-8,i[0])),a=i[1]>170?i[1]-105:i[1]+120,l={...this.v},h=[this.w,this.h];t.save(),t.beginPath(),t.arc(o,a,r,0,7),t.clip(),this.v={x:s[0],z:s[1],k:l.k*2.2},this.w=r*2,this.h=r*2,t.translate(o-r,a-r),this.view(t,r*2,r*2,!0),t.restore(),this.v=l,[this.w,this.h]=h,t.strokeStyle="#5a4330",t.lineWidth=2,t.beginPath(),t.arc(o,a,r,0,7),t.stroke(),t.beginPath(),t.moveTo(o-9,a),t.lineTo(o+9,a),t.moveTo(o,a-9),t.lineTo(o,a+9),t.stroke()}}path(t,e){e.forEach((i,s)=>{let r=this.px(i);s?t.lineTo(...r):t.moveTo(...r)}),t.closePath()}view(t,e,i,s){let r=this.F,o=this.v.k,a=pe(r),l=this.a.sel,h=x=>this.px(x);t.fillStyle="#faf8f4",t.fillRect(0,0,e,i);let c=[.1,.5,1,5,10].find(x=>x*o>=14)||10,f=this.to(0,0),u=this.to(e,i);for(let[x,y]of[[c,"#ece7de"],[c<1?1:c*5,"#ddd5c8"]]){t.strokeStyle=y,t.lineWidth=1,t.beginPath();for(let E=Math.ceil(f[0]/x)*x;E<u[0];E+=x){let S=Math.round((E-this.v.x)*o+e/2)+.5;t.moveTo(S,0),t.lineTo(S,i)}for(let E=Math.ceil(f[1]/x)*x;E<u[1];E+=x){let S=Math.round((E-this.v.z)*o+i/2)+.5;t.moveTo(0,S),t.lineTo(e,S)}t.stroke()}let d=r.under,m=d&&this.a.pic(d.id);if(m){let x=h([d.x,d.z]);t.globalAlpha=d.o,t.drawImage(m,x[0],x[1],d.w*d.m*o,d.h*d.m*o),t.globalAlpha=1}a.rooms.forEach((x,y)=>{let E=fn[yn(r,x)?.fl]||fn.oak;t.beginPath(),this.path(t,x.P);for(let S of x.H)this.path(t,S);t.globalAlpha=m?.18:.34,t.fillStyle=E.sw,t.fill("evenodd"),t.globalAlpha=1,l?.k=="room"&&ve(x.P,...l.p)&&!x.H.some(S=>ve(S,...l.p))&&(t.fillStyle="#ff9a1f2b",t.fill("evenodd"))});let _=this.a.fi;if(_>0){t.setLineDash([6,5]),t.strokeStyle="#9d9384",t.lineWidth=1.2;for(let x of pe(this.a.P.floors[_-1]).edges){let[y,E]=[h(x.f.left),h(x.g.right)],[S,A]=[h(x.g.left),h(x.f.right)];t.beginPath(),t.moveTo(...y),t.lineTo(...E),t.moveTo(...S),t.lineTo(...A),t.stroke()}t.setLineDash([]);for(let x of xi(this.a.P,_)){t.beginPath(),this.path(t,x),t.fillStyle="#fff",t.fill(),t.strokeStyle="#b3541e",t.lineWidth=1.5,t.stroke();let y=h(x[0]),E=h(x[2]),S=h(x[1]),A=h(x[3]);t.beginPath(),t.moveTo(...y),t.lineTo(...E),t.moveTo(...S),t.lineTo(...A),t.globalAlpha=.4,t.stroke(),t.globalAlpha=1}}for(let x of r.blocks)t.beginPath(),this.path(t,rl(x)),t.fillStyle=l?.id==x.id?"#ff8a0040":"#b9b4aa88",t.fill(),t.strokeStyle=l?.id==x.id?"#ff8a00":"#6a5d4e",t.lineWidth=l?.id==x.id?2.4:1.2,t.stroke();for(let x of r.stairs)this.stair(t,x,l?.id==x.id);let g=[...r.items].sort((x,y)=>{let E=S=>us(S.s)?On(S.s,S.v):{};return(E(y).flat|0)-(E(x).flat|0)||(E(x).up|0)-(E(y).up|0)||x.y-y.y});for(let x of g)this.item(t,x,l?.id==x.id);t.fillStyle="#4a4038",t.strokeStyle="#4a4038",t.lineWidth=.6;for(let x of a.edges){let y=[x.P[0],x.P[1],a.nodes[x.b].p,x.P[2],x.P[3],a.nodes[x.a].p];t.beginPath(),this.path(t,y),t.fill(),t.stroke()}if(l?.k=="wall")for(let x of a.edges)x.w.id==l.id&&(t.fillStyle="#ff8a00",t.beginPath(),this.path(t,x.P),t.fill());for(let x of r.ops)this.op(t,x,l?.id==x.id);s||this.labels(t,a,r,o);let p=this.cur,b=this.a.tool;if(this.draft&&p){if(b=="wall"&&this.ghostWall(t,this.draft.a,p),b=="block"){let x=this.draft.a;t.fillStyle="#ff8a0055",t.strokeStyle="#ff8a00",t.lineWidth=2,t.beginPath(),this.path(t,[x,[p[0],x[1]],p,[x[0],p[1]]]),t.fill(),t.stroke();let y=h(x),E=h(p);this.tag(t,gn(Math.abs(p[0]-x[0]))+" × "+gn(Math.abs(p[1]-x[1])),(y[0]+E[0])/2,(y[1]+E[1])/2)}if(b=="room"){let x=this.draft.a,y=[x,[p[0],x[1]],p,[x[0],p[1]]];y.forEach((E,S)=>this.ghostWall(t,E,y[(S+1)%4],S>1))}}else if(p&&(b=="wall"||b=="room"||b=="block")&&!s){let x=h(p);t.fillStyle="#ff8a00",t.beginPath(),t.arc(...x,5,0,7),t.fill()}if(this.draft&&b=="wall"&&(t.fillStyle="#ff8a00",t.beginPath(),t.arc(...h(this.draft.a),6,0,7),t.fill()),p&&(b=="door"||b=="win"||b=="put"||b=="stair")){let x=this.ghost(p);t.globalAlpha=.75,x?.o&&this.op(t,x.o,!0,!x.ok),x?.i&&this.item(t,x.i,!0),x?.s&&this.stair(t,x.s,!0),t.globalAlpha=1}if(this.meas){let x=this.meas.b||p;if(x){let y=h(this.meas.a),E=h(x);t.strokeStyle="#c2410c",t.lineWidth=2,t.beginPath(),t.moveTo(...y),t.lineTo(...E),t.stroke();for(let S of[y,E])t.beginPath(),t.arc(...S,4,0,7),t.fillStyle="#c2410c",t.fill();this.tag(t,gn(Wt(this.meas.a,x))+" м",(y[0]+E[0])/2,(y[1]+E[1])/2,"#c2410c")}}t.setLineDash([4,4]),t.strokeStyle="#ff8a00",t.lineWidth=1;for(let[x,y]of this.guide||[]){let E=h(x);t.beginPath(),y==0?(t.moveTo(E[0],0),t.lineTo(E[0],i)):(t.moveTo(0,E[1]),t.lineTo(e,E[1])),t.stroke()}if(t.setLineDash([]),!s)for(let x of this.grips()){let y=h(x.p);if(x.k=="turn"){let E=h(x.c);t.strokeStyle="#ff8a00",t.lineWidth=1.5,t.beginPath(),t.moveTo(...E),t.lineTo(...y),t.stroke()}t.fillStyle="#fff",t.strokeStyle="#ff8a00",t.lineWidth=2.5,t.beginPath(),t.arc(...y,this.touch?10:7,0,7),t.fill(),t.stroke()}}tag(t,e,i,s,r="#5a4330"){t.font="600 13px "+Va,t.textAlign="center",t.textBaseline="middle";let o=t.measureText(e).width+12;t.fillStyle="#fffdfa",t.strokeStyle=r,t.lineWidth=1,t.beginPath(),t.roundRect(i-o/2,s-11,o,22,6),t.fill(),t.stroke(),t.fillStyle=r,t.fillText(e,i,s+.5)}ghostWall(t,e,i,s){let r=Wt(e,i),o=this.a.opt.t;if(r<.01)return;let a=[-(i[1]-e[1])/r*o/2,(i[0]-e[0])/r*o/2],l=[[e[0]+a[0],e[1]+a[1]],[i[0]+a[0],i[1]+a[1]],[i[0]-a[0],i[1]-a[1]],[e[0]-a[0],e[1]-a[1]]];if(t.fillStyle="#ff8a00aa",t.beginPath(),this.path(t,l),t.fill(),s)return;let h=this.px(gi(e,i)),c=[-(i[1]-e[1])/r,(i[0]-e[0])/r],f=c[1]>0||c[1]==0&&c[0]>0?-1:1;this.tag(t,gn(r)+" м",h[0]+c[0]*f*(o*this.v.k/2+20),h[1]+c[1]*f*(o*this.v.k/2+20))}labels(t,e,i,s){if(t.textAlign="center",t.textBaseline="middle",e.rooms.forEach((_,g)=>{let p=this.px(_.c),b=Math.sqrt(_.S)*s;if(b>54){let x=_s(i,_,g);t.font=`600 ${b>120?14:12}px ${Va}`,t.lineJoin="round",t.strokeStyle="#fffdfad0",t.lineWidth=4,t.fillStyle="#2d251d",t.strokeText(x,p[0],p[1]-8),t.fillText(x,p[0],p[1]-8),t.font=`500 ${b>120?13:11}px ${Va}`;let y=gn(_.S)+" м²";t.strokeText(y,p[0],p[1]+9),t.fillStyle="#6a5d4e",t.fillText(y,p[0],p[1]+9)}if(this.a.dims)for(let x of[_.P,..._.H]){let y=Vx(x),E=Math.sign(Ue(y));y.forEach((S,A)=>{let P=y[(A+1)%y.length],v=Wt(S,P);if(v*s<50)return;let M=this.px(gi(S,P)),C=[-(P[1]-S[1])/v*E,(P[0]-S[0])/v*E],U=x===_.P?1:-1,N=Math.atan2(P[1]-S[1],P[0]-S[0]);(N>qn/2+.01||N<=-qn/2+.01)&&(N+=qn),t.save(),t.translate(M[0]+C[0]*U*10,M[1]+C[1]*U*10),t.rotate(N),t.font="500 11px "+Va,t.fillStyle="#8a5a2b",t.strokeStyle="#fffdfad0",t.lineWidth=3;let F=gn(v);t.strokeText(F,0,0),t.fillText(F,0,0),t.restore()})}}),!this.a.dims||!e.outer.length)return;let r=e.outer.flat(),o=r.map(_=>_[0]),a=r.map(_=>_[1]),l=Math.min(...o),h=Math.max(...o),c=Math.min(...a),f=Math.max(...a),u=this.px([l,c]),d=this.px([h,f]),m=26;t.strokeStyle="#8c7f70",t.lineWidth=1,t.beginPath(),t.moveTo(u[0],u[1]-m),t.lineTo(d[0],u[1]-m),t.moveTo(u[0]-m,u[1]),t.lineTo(u[0]-m,d[1]);for(let _ of[u[0],d[0]])t.moveTo(_,u[1]-m-5),t.lineTo(_,u[1]-6);for(let _ of[u[1],d[1]])t.moveTo(u[0]-m-5,_),t.lineTo(u[0]-6,_);t.stroke(),this.tag(t,gn(h-l),(u[0]+d[0])/2,u[1]-m,"#6a5d4e"),t.save(),t.translate(u[0]-m,(u[1]+d[1])/2),t.rotate(-qn/2),this.tag(t,gn(f-c),0,0,"#6a5d4e"),t.restore()}op(t,e,i,s){let r=gs(this.F,e);if(!r)return;let o=this.v.k,a=Ve[e.k],l=this.px(r.p),h=r.w.t*o,c=e.W*o,f=s?"#d42a1c":i?"#ff8a00":"#4a4038";if(t.save(),t.translate(...l),t.rotate(Math.atan2(r.d[1],r.d[0])),t.fillStyle=a.g=="win"?"#dcebf2":"#fffdfa",t.fillRect(-c/2,-h/2-1,c,h+2),t.strokeStyle=f,t.lineWidth=i?2:1.2,a.g=="win"){t.strokeRect(-c/2,-h/2,c,h),t.beginPath(),t.moveTo(-c/2,0),t.lineTo(c/2,0);for(let u=1;u<a.n;u++)t.moveTo(-c/2+c*u/a.n,-h/2),t.lineTo(-c/2+c*u/a.n,h/2);t.stroke()}else{t.beginPath();for(let m of[-1,1])t.moveTo(m*c/2,-h/2),t.lineTo(m*c/2,h/2);let u=e.fz?1:-1,d=(m,_,g)=>{t.moveTo(m,0),t.lineTo(m,u*_),t.arc(m,0,_,u*qn/2,g>0?0:qn,u*g>0)};e.k=="door2"?(d(-c/2,c/2,1),d(c/2,c/2,-1)):e.k=="slide"?(t.moveTo(-c/2,-3),t.lineTo(c*.04,-3),t.moveTo(-c*.04,3),t.lineTo(c/2,3)):e.k=="gate"?(t.setLineDash([5,4]),t.strokeRect(-c/2,e.fz?-h/2-c*.5:h/2,c,c*.5),t.moveTo(-c/2,0),t.lineTo(c/2,0)):e.k!="hole"&&d(e.fx?c/2:-c/2,c,e.fx?-1:1),t.stroke(),t.setLineDash([])}t.restore()}stair(t,e,i){t.beginPath(),this.path(t,co(e)),t.fillStyle="#fffdfa",t.fill(),t.strokeStyle=i?"#ff8a00":"#6a5d4e",t.lineWidth=i?2.4:1.2,t.stroke(),t.lineWidth=1;let s=dr(e,this.F.h+Oi);t.beginPath();for(let c of s){let f=this.px(Pn(e,c.x-c.w/2,c.z-c.d/2)),u=this.px(Pn(e,c.x+c.w/2,c.z-c.d/2));t.moveTo(...f),t.lineTo(...u)}t.stroke();let r=e.k=="u"?-e.w/2:0,o=this.px(Pn(e,r,.1)),a=this.px(Pn(e,r,e.l*.6)),l=Math.hypot(a[0]-o[0],a[1]-o[1])||1,h=[(a[0]-o[0])/l,(a[1]-o[1])/l];t.strokeStyle="#b3541e",t.lineWidth=1.8,t.beginPath(),t.moveTo(...o),t.lineTo(...a),t.moveTo(a[0]-h[0]*8-h[1]*5,a[1]-h[1]*8+h[0]*5),t.lineTo(...a),t.lineTo(a[0]-h[0]*8+h[1]*5,a[1]-h[1]*8-h[0]*5),t.stroke()}item(t,e,i){let s=fi(e);if(!s)return;let r=this.v.k,o=On(e.s,e.v),a=za(e.s,e.v,!0,()=>this.draw());t.save();let l=this.px([e.x,e.z]);t.translate(...l),t.rotate(-e.r);let h=(s.x1-s.x0)*r,c=(s.z1-s.z0)*r,f=s.x0*r,u=s.z0*r;o.up&&(t.globalAlpha*=.55),a?t.drawImage(a,f,u,h,c):(t.fillStyle="#e8dfd0",t.fillRect(f,u,h,c)),(i||!a)&&(t.strokeStyle=i?"#ff8a00":"#8c7f70",t.lineWidth=i?2.2:1,t.strokeRect(f,u,h,c)),t.restore()}thumb(){let t=document.createElement("canvas");t.width=360,t.height=240;let e={v:this.v,w:this.w,h:this.h,g:this.guide,cur:this.cur,dr:this.draft,me:this.meas,sel:this.a.sel,fi:this.a.fi,dm:this.a.dims};this.a.fi=0,this.w=360,this.h=240,this.guide=[],this.cur=this.draft=this.meas=null,this.a.sel=null,this.a.dims=!1;let i=this.F.walls.flatMap(o=>[o.a,o.b]),s=i.map(o=>o[0]),r=i.map(o=>o[1]);if(i.length){let o=Math.min(...s),a=Math.max(...s),l=Math.min(...r),h=Math.max(...r);this.v={x:(o+a)/2,z:(l+h)/2,k:Math.max(1,Math.min(310/(a-o+.6),195/(h-l+.6)))}}try{this.view(t.getContext("2d"),360,240,!0)}finally{Object.assign(this,{v:e.v,w:e.w,h:e.h,guide:e.g,cur:e.cur,draft:e.dr,meas:e.me}),Object.assign(this.a,{sel:e.sel,fi:e.fi,dims:e.dm})}return t.toDataURL("image/webp",.8)}};var _d={type:"change"},Bh={type:"start"},yd={type:"end"},Ga=new Ki,xd=new Ke,Hx=Math.cos(70*Ff.DEG2RAD),De=new L,sn=2*Math.PI,fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Oh=1e-6,Wa=class extends wa{constructor(t,e=null){super(t,e),this.state=fe.NONE,this.enabled=!0,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ss.ROTATE,MIDDLE:ss.DOLLY,RIGHT:ss.PAN},this.touches={ONE:rs.ROTATE,TWO:rs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new cn,this._lastTargetPosition=new L,this._quat=new cn().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Wr,this._sphericalDelta=new Wr,this._scale=1,this._panOffset=new L,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new L,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wx.bind(this),this._onPointerDown=Gx.bind(this),this._onPointerUp=Xx.bind(this),this._onContextMenu=Qx.bind(this),this._onMouseWheel=$x.bind(this),this._onKeyDown=Zx.bind(this),this._onTouchStart=Jx.bind(this),this._onTouchMove=jx.bind(this),this._onMouseDown=qx.bind(this),this._onMouseMove=Yx.bind(this),this._interceptControlDown=Kx.bind(this),this._interceptControlUp=ty.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(_d),this.update(),this.state=fe.NONE}update(t=null){let e=this.object.position;De.copy(e).sub(this.target),De.applyQuaternion(this._quat),this._spherical.setFromVector3(De),this.autoRotate&&this.state===fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=sn:i>Math.PI&&(i-=sn),s<-Math.PI?s+=sn:s>Math.PI&&(s-=sn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(De.setFromSpherical(this._spherical),De.applyQuaternion(this._quatInverse),e.copy(this.target).add(De),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=De.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let h=new L(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=De.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ga.origin.copy(this.object.position),Ga.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ga.direction))<Hx?this.object.lookAt(this.target):(xd.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ga.intersectPlane(xd,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Oh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Oh||this._lastTargetPosition.distanceToSquared(this.target)>Oh?(this.dispatchEvent(_d),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?sn/60*this.autoRotateSpeed*t:sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){De.setFromMatrixColumn(e,0),De.multiplyScalar(-t),this._panOffset.add(De)}_panUp(t,e){this.screenSpacePanning===!0?De.setFromMatrixColumn(e,1):(De.setFromMatrixColumn(e,0),De.crossVectors(this.object.up,De)),De.multiplyScalar(t),this._panOffset.add(De)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;De.copy(s).sub(this.target);let r=De.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,o=i.width,a=i.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function Gx(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n)))}function Wx(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function Xx(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yd),this.state=fe.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function qx(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ss.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=fe.DOLLY;break;case ss.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}break;case ss.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=fe.PAN}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Bh)}function Yx(n){switch(this.state){case fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $x(n){this.enabled===!1||this.enableZoom===!1||this.state!==fe.NONE||(n.preventDefault(),this.dispatchEvent(Bh),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(yd))}function Zx(n){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(n)}function Jx(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case rs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=fe.TOUCH_ROTATE;break;case rs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=fe.TOUCH_PAN;break;default:this.state=fe.NONE}break;case 2:switch(this.touches.TWO){case rs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=fe.TOUCH_DOLLY_PAN;break;case rs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=fe.TOUCH_DOLLY_ROTATE;break;default:this.state=fe.NONE}break;default:this.state=fe.NONE}this.state!==fe.NONE&&this.dispatchEvent(Bh)}function jx(n){switch(this._trackPointer(n),this.state){case fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=fe.NONE}}function Qx(n){this.enabled!==!1&&n.preventDefault()}function Kx(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ty(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xa=class extends Ii{constructor(){super();let t=new ts;t.deleteAttribute("uv");let e=new Sn({side:Oe}),i=new Sn,s=new va(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new se(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new se(t,i);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new se(t,i);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new se(t,i);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let h=new se(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let c=new se(t,i);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let f=new se(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let u=new se(t,ar(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let d=new se(t,ar(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);let m=new se(t,ar(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let _=new se(t,ar(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let g=new se(t,ar(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let p=new se(t,ar(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ar(n){let t=new Mn;return t.color.setScalar(n),t}var vd=new Mn({color:"#5b5047",side:Oe}),bd=n=>new nt(n[0],n[1]),qa=Math.PI,Ya=class{constructor(){this.M=new Map}get(t){let e=this.M.get(t);return e||this.M.set(t,e={P:[],N:[],U:[],R:[]}),e}tri(t,e,i,s,r){let o=[i[0]-e[0],i[1]-e[1],i[2]-e[2]],a=[s[0]-e[0],s[1]-e[1],s[2]-e[2]],l=(o[1]*a[2]-o[2]*a[1])*r[0]+(o[2]*a[0]-o[0]*a[2])*r[1]+(o[0]*a[1]-o[1]*a[0])*r[2];for(let h of l>0?[e,i,s]:[e,s,i]){t.P.push(...h),t.N.push(...r);let c=Math.abs(r[1])>.7?[h[0],h[2]]:[h[0]*-r[2]+h[2]*r[0],h[1]];t.U.push(c[0]/t.r[0],c[1]/t.r[1])}}start(t,e){let i=this.get(t);return i.r=t.map?.rep||[1,1],i.R.push([i.P.length/3,e]),i}quad(t,e,i,s,r,o,a){let l=this.start(t,a);this.tri(l,e,i,s,o),this.tri(l,e,s,r,o)}poly(t,e,i,s,r,o){let a=this.start(t,o),l=[...e,...i.flat()];for(let h of ji.triangulateShape(e.map(bd),i.map(c=>c.map(bd))))this.tri(a,...h.map(c=>[l[c][0],s,l[c][1]]),[0,r?1:-1,0])}box(t,e,i,s,r,o,a){let l=[-o[1],o[0]],h=(c,f,u)=>[e[0]+o[0]*c*i/2+l[0]*u*r/2,e[1]+f*s/2,e[2]+o[1]*c*i/2+l[1]*u*r/2];for(let c of[-1,1])this.quad(t,h(-1,-1,c),h(1,-1,c),h(1,1,c),h(-1,1,c),[l[0]*c,0,l[1]*c],a),this.quad(t,h(c,-1,-1),h(c,-1,1),h(c,1,1),h(c,1,-1),[o[0]*c,0,o[1]*c],a),this.quad(t,h(-1,c,-1),h(1,c,-1),h(1,c,1),h(-1,c,1),[0,c,0],a)}out(){let t=[];for(let[e,i]of this.M){let s=new _e;for(let[o,a,l]of[["position",i.P,3],["normal",i.N,3],["uv",i.U,2]])s.setAttribute(o,new Xt(a,l));let r=new se(s,e);r.castShadow=!e.transparent&&e!==Re.ceil,r.receiveShadow=!0,r.userData.R=i.R,t.push(r)}return t}},Md=(n,t,e,i)=>e<0?(dn[i.fac]||dn.fac).mat:(Tn[yn(n,t.rooms[e])?.wl]||Tn.white).mat,wd=(n,t)=>(fn[yn(n,t)?.fl]||fn.oak).mat;function ey(n,t,e,i,s,r,o){let a=pe(e),l=e.h,h=(c,f)=>[c[0],s+f,c[1]];for(let c of a.edges){let f=a.nodes[c.a].p,u=c.d,d=[-u[1],u[0]],m=v=>(v[0]-f[0])*u[0]+(v[1]-f[1])*u[1],[_,g,p,b]=c.P,x=e.ops.filter(v=>v.w==c.w.id&&v.s>c.s0&&v.s<c.s1).map(v=>({o:v,a:v.s-v.W/2-c.s0,b:v.s+v.W/2-c.s0,y0:v.y,y1:Math.min(l,v.y+v.H)})),y=[Md(e,a,c.L,t),Md(e,a,c.R,t)];[[_,g,1,c.L],[b,p,-1,c.R]].forEach(([v,M,C,U],N)=>{let F=m(v),X=m(M),z=c.t/2*C,q=[d[0]*C,0,d[1]*C],H=(dt,Lt)=>[f[0]+u[0]*dt+d[0]*z,s+Lt,f[1]+u[1]*dt+d[1]*z],ot={k:"wall",f:i,room:U,w:c.w.id},ft=[F,X];for(let dt of x)for(let Lt of[dt.a,dt.b])Lt>F&&Lt<X&&ft.push(Lt);ft.sort((dt,Lt)=>dt-Lt);for(let dt=0;dt+1<ft.length;dt++){let Lt=ft[dt],Qt=ft[dt+1],J=(Lt+Qt)/2;if(Qt-Lt<1e-5)continue;let st=0;for(let Mt of x.filter(lt=>J>lt.a&&J<lt.b).sort((lt,Nt)=>lt.y0-Nt.y0))Mt.y0>st+1e-4&&n.quad(y[N],H(Lt,st),H(Qt,st),H(Qt,Mt.y0),H(Lt,Mt.y0),q,ot),st=Math.max(st,Mt.y1);st<l-1e-4&&n.quad(y[N],H(Lt,st),H(Qt,st),H(Qt,l),H(Lt,l),q,ot)}});let E=[_,g,a.nodes[c.b].p,p,b,f],S={k:"wall",f:i,room:c.L,w:c.w.id};n.poly(Re.slab,Ue(E)?E:[_,g,p,b],[],s+l,!0,S),c.f.end&&n.quad(y[0],h(_,0),h(b,0),h(b,l),h(_,l),[-u[0],0,-u[1]],S),c.g.end&&n.quad(y[0],h(g,0),h(p,0),h(p,l),h(g,l),[u[0],0,u[1]],S);for(let v of x){let M=(F,X)=>[f[0]+u[0]*F+d[0]*X*c.t/2,f[1]+u[1]*F+d[1]*X*c.t/2],C={k:"op",f:i,id:v.o.id},U=Tn.white.mat;n.quad(U,h(M(v.a,-1),v.y0),h(M(v.a,1),v.y0),h(M(v.a,1),v.y1),h(M(v.a,-1),v.y1),[u[0],0,u[1]],C),n.quad(U,h(M(v.b,-1),v.y0),h(M(v.b,1),v.y0),h(M(v.b,1),v.y1),h(M(v.b,-1),v.y1),[-u[0],0,-u[1]],C),v.y1<l-1e-4&&n.quad(U,h(M(v.a,-1),v.y1),h(M(v.b,-1),v.y1),h(M(v.b,1),v.y1),h(M(v.a,1),v.y1),[0,-1,0],C);let N=a.rooms[c.L]||a.rooms[c.R];n.quad(v.y0<.02&&N?wd(e,N):U,h(M(v.a,-1),v.y0+.001),h(M(v.b,-1),v.y0+.001),h(M(v.b,1),v.y0+.001),h(M(v.a,1),v.y0+.001),[0,1,0],C),ny(n,v.o,h(M((v.a+v.b)/2,0),0),u,d,v.o.W,v.y1-v.y0,c.t,C,r,i,s)}let A=0,P=(v,M)=>{M-v>.01&&o.push({x:f[0]+u[0]*(v+M)/2,z:f[1]+u[1]*(v+M)/2,c:u[0],s:-u[1],w:(M-v)/2,d:c.t/2,y0:s,y1:s+l})};for(let v of x.filter(M=>ps(M.o)&&M.y0<.3).sort((M,C)=>M.a-C.a))P(A,v.a),A=v.b;P(A,c.len)}}function ny(n,t,e,i,s,r,o,a,l,h,c,f){let u=Ve[t.k],d=e[1]+t.y,m=Jf(t.c||(u.g=="win"?"white":"oak")),_=(v,M,C=0)=>[e[0]+i[0]*v+s[0]*C,d+M,e[2]+i[1]*v+s[1]*C];if(t.k=="hole")return;let g=.05,p=Math.min(.09,a);if(t.k!="gate"){for(let v of[-1,1])n.box(m,_(v*(r/2-g/2),o/2),g,o,p,i,l);n.box(m,_(0,o-g/2),r-2*g,g,p,i,l),u.g=="win"&&n.box(m,_(0,g/2),r-2*g,g,p,i,l)}if(u.g=="win"){let v=u.n;for(let M=1;M<v;M++)n.box(m,_(-r/2+r*M/v,o/2),g*.8,o-2*g,p*.8,i,l);if(n.box(hn.glass,_(0,o/2),r-2*g,o-2*g,.008,i,l),t.y>.3){let M=(t.fz?-1:1)*(a/2+.06);n.box(Re.ceil,_(0,-.015,M),r+.06,.03,.16,i,l)}return}let b=(v,M,C,U)=>{let N=new Nn,F=o-(U=="gate"?0:g),X=new Ya;if(U=="glass"){for(let q of[.035,v-.035])X.box(m,[q*C,F/2,0],.07,F,.04,[1,0],l);for(let q of[.05,F-.035])X.box(m,[v/2*C,q,0],v-.14,.07+(q<.1?.03:0),.04,[1,0],l);X.box(hn.glass,[v/2*C,F/2,0],v-.14,F-.14,.01,[1,0],l)}else{if(X.box(m,[v/2*C,F/2,0],v-.004,F-.006,.042,[1,0],l),U!="gate")for(let q of[-1,1])X.box(m,[v/2*C,F/2,q*.023],v*.62,F*.8,.008,[1,0],l);if(U=="gate")for(let q=.5;q<F;q+=.5)for(let H of[-1,1])X.box(Re.slab,[v/2*C,q,H*.024],v-.01,.015,.006,[1,0],l)}if(U!="gate")for(let q of[-1,1])X.box(hn.chr,[(v-.07)*C,1,q*.045],.02,.02,.05,[1,0],l),X.box(hn.chr,[(v-.12)*C,1,q*.068],.12,.018,.016,[1,0],l);for(let q of X.out())N.add(q);let z=_(M,0);return N.position.set(...z),N.rotation.y=-Math.atan2(i[1],i[0]),N},x={x:e[0],z:e[2],y:f,t:0,W:r,L:[]},y=t.fz?-1:1,E=(v,M,C,U,N)=>{let F=b(v,M,C,U);x.L.push({g:F,r:F.rotation.y,p:F.position.clone(),...N(C,v)}),h.push(F)},S=v=>({a:-v*y*1.45}),A=(v,M)=>({m:[-v*i[0]*M*.94,0,-v*i[1]*M*.94]}),P=r-2*g;if(t.k=="gate")E(r,-r/2,1,"gate",()=>({m:[0,o*.96,0]}));else if(t.k=="door2")E(P/2,-P/2,1,"",S),E(P/2,P/2,-1,"",S);else if(t.k=="slide")E(P/2,-P/2,1,"glass",()=>({})),E(P/2,P/2,-1,"glass",()=>({m:[-i[0]*P*.47,0,-i[1]*P*.47]})),x.L[0].p.addScaledVector(new L(s[0],0,s[1]),.045),x.L[0].g.position.copy(x.L[0].p);else{let v=t.fx?-1:1;E(P,-v*P/2,v,t.k=="glass"?"glass":"",S)}h.list.push(x)}function iy(n,t,e){let i=pe(t.floors.at(-1));if(t.roof=="none"||!i.outer.length)return;let s={k:"roof"};for(let r of i.outer){if(t.roof=="flat"){n.poly(Re.slab,r,[],e+.35,!0,s),n.poly(Re.ceil,r,[],e,!1,s),r.forEach((U,N)=>{let F=r[(N+1)%r.length],X=Wt(U,F);if(X>1e-4){let z=Math.sign(Ue(r));n.quad((dn[t.fac]||dn.fac).mat,[U[0],e,U[1]],[F[0],e,F[1]],[F[0],e+.35,F[1]],[U[0],e+.35,U[1]],[(F[1]-U[1])/X*z,0,-(F[0]-U[0])/X*z],s)}});continue}let o=0,a=[1,0];r.forEach((C,U)=>{let N=r[(U+1)%r.length],F=Wt(C,N);F>o&&(o=F,a=[(N[0]-C[0])/F,(N[1]-C[1])/F])});let l=[-a[1],a[0]],h=(C,U)=>C[0]*U[0]+C[1]*U[1],c=r.map(C=>h(C,a)),f=r.map(C=>h(C,l)),u=Math.min(...c),d=Math.max(...c),m=Math.min(...f),_=Math.max(...f);_-m>d-u&&([a,l]=[l,[-a[0],-a[1]]],c=r.map(C=>h(C,a)),f=r.map(C=>h(C,l)),u=Math.min(...c),d=Math.max(...c),m=Math.min(...f),_=Math.max(...f));let g=.45,p=(m+_)/2,b=(_-m)/2,x=Math.tan((b>5?16:28)*qa/180),y=e+b*x,E=e-g*x,S=t.roof=="hip"?Math.min(b,(d-u)/2-.01):-g,A=(C,U,N)=>[a[0]*C+l[0]*U,N,a[1]*C+l[1]*U],P=[Math.sin(Math.atan(x)),Math.cos(Math.atan(x))],v=A(u+S,p,y),M=A(d-S,p,y);for(let C of[-1,1]){let U=A(u-g,p+C*(b+g),E),N=A(d+g,p+C*(b+g),E),F=[l[0]*C*P[0],P[1],l[1]*C*P[0]];for(let[q,H]of[[.12,1],[0,-1]])n.quad(H>0?Re.roof:Re.ceil,...[U,N,M,v].map(ot=>[ot[0],ot[1]+q,ot[2]]),F.map(ot=>ot*H),s);let X=[U,N],z=q=>[q[0],q[1]+.12,q[2]];if(n.quad(Re.roof,U,N,z(N),z(U),[l[0]*C,0,l[1]*C],s),t.roof=="gable")for(let[q,H,ot]of[[U,v,-1],[N,M,1]])n.quad(Re.roof,q,H,z(H),z(q),[a[0]*ot,0,a[1]*ot],s)}for(let[C,U]of[[u,-1],[d,1]])if(t.roof=="gable"){let N=n.start((dn[t.fac]||dn.fac).mat,s);n.tri(N,A(C,m,e),A(C,_,e),A(C,p,y),[a[0]*U,0,a[1]*U])}else for(let[N,F]of[[.12,1],[0,-1]]){let X=n.start(F>0?Re.roof:Re.ceil,s),z=q=>[q[0],q[1]+N,q[2]];n.tri(X,z(A(C+U*g,m-g,E)),z(A(C+U*g,_+g,E)),z(U<0?v:M),[a[0]*U*P[0]*F,P[1]*F,a[1]*U*P[0]*F])}}}var $a=class{constructor(t){this.cv=t,this.R=new $s({canvas:t,antialias:!0,preserveDrawingBuffer:!1});let e=this.R;e.shadowMap.enabled=!0,e.shadowMap.type=dh,e.shadowMap.autoUpdate=!1,e.toneMapping=Xr,e.localClippingEnabled=!0,e.toneMappingExposure=.82,e.setPixelRatio(Math.min(devicePixelRatio||1,2));let i=this.S=new Ii;i.background=new jt("#cfe0e8"),i.fog=this.fog=new ra("#cfe0e8",90,260);let s=new Ys(e);i.environment=s.fromScene(new Xa,.04).texture,s.dispose(),i.environmentIntensity=.32,i.add(this.hemi=new Qs("#eef4ff","#a8977a",1));let r=this.sun=new Ks("#fff0d6",3);r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-4e-4,r.shadow.normalBias=.03,i.add(r,r.target);let o=new Wn(600,600).rotateX(-qa/2),a=o.attributes.uv;for(let h=0;h<a.count;h++)a.setXY(h,a.getX(h)*375,a.getY(h)*375);let l=new se(o,Re.ground);l.position.y=-.16,l.receiveShadow=!0,i.add(l),this.cam=new Fe(50,1,.05,400),this.orb=new Wa(this.cam,t),Object.assign(this.orb,{maxPolarAngle:qa*.495,minDistance:1.5,maxDistance:140,enableDamping:!1,screenSpacePanning:!1}),this.orb.addEventListener("change",()=>this.dirty=!0),this.G=new Nn,i.add(this.G),this.doors=[],this.cols=[],this.items=new Map,this.mode="3d",this.W={x:0,y:0,z:0,yaw:0,pit:0,vy:0},this.keys=new Set,this.J={x:0,y:0},this.ray=new ba,this.mark=new Ma(new tn,"#ff8a00"),this.mark.material.depthTest=!1,this.mark.visible=!1,i.add(this.mark),t.addEventListener("webglcontextlost",h=>{h.preventDefault(),this.lost=!0}),t.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.R.shadowMap.needsUpdate=!0,this.dirty=!0}),this.last=0,this.loop=h=>{this.id=requestAnimationFrame(this.loop),this.tick(h)}}side(t){let e=this.bb,i=e.getCenter(new L),s=e.getSize(new L),r={f:[0,0,1],b:[0,0,-1],l:[-1,0,0],r:[1,0,0],t:[0,1,1e-4]}[t],o=t=="l"||t=="r"?s.z:s.x,a=t=="t"?s.z:s.y,l=this.cam.aspect,h=Math.max(a*1.25,o*1.15/l)/2,c=this.ortho=new Pi(-h*l,h*l,h,-h,.1,500);c.position.copy(i).add(new L(...r).multiplyScalar(150)),c.lookAt(i),this.orb.enabled=!1,this.H=h,this.S.fog=null,this.dirty=!0}persp(){this.ortho=null,this.S.fog=this.fog,this.orb.enabled=this.mode=="3d",this.dirty=!0}cut(t,e){let i=this.bb;for(let a of this.caps||[])this.G.remove(a);this.caps=[];let s=null;if(t){let a=t=="x"?new L(-1,0,0):new L(0,0,-1),l=i.min[t]+(i.max[t]-i.min[t])*e;s=[new Ke(a,l)]}let r=new Set,o=new Set([Re.ceil,...Object.values(fn).map(a=>a.mat)]);this.G.traverse(a=>{a.isMesh&&r.add(a.material)});for(let a of r)a.clippingPlanes=s;if(s){vd.clippingPlanes=s;for(let a of[...this.G.children])if(a.isMesh&&a.userData.R&&!o.has(a.material)&&!a.material.transparent){let l=new se(a.geometry,vd);this.caps.push(l),this.G.add(l)}}this.R.shadowMap.needsUpdate=!0,this.dirty=!0}start(){this.id||(this.id=requestAnimationFrame(this.loop)),this.size()}stop(){cancelAnimationFrame(this.id),this.id=0,this.keys.clear()}size(){let t=this.cv.clientWidth,e=this.cv.clientHeight;if(!(!t||!e)){if(this.R.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=this.mode=="walk"?t<e?74:64:50,this.cam.updateProjectionMatrix(),this.ortho){let i=this.ortho,s=this.H;i.left=-s*t/e,i.right=s*t/e,i.updateProjectionMatrix()}this.dirty=!0}}build(t,e,i){this.P=t,this.fi=e,this.all=i;for(let u of[...this.G.children])u.traverse(d=>{d.isMesh&&d.userData.R&&d.geometry.dispose()}),this.G.remove(u);this.items.clear();let s=new Ya,r=[];r.list=[],this.cols=[],this.levels=[];let o=i?t.floors.length-1:e,a=!1;for(let u=0;u<=o;u++){let d=t.floors[u],m=ms(t,u),_=pe(d),g=xi(t,u);ey(s,t,d,u,m,r,this.cols),a||=_.edges.length>0,this.levels.push({Y:m,h:d.h,outer:_.outer,holes:g});for(let b of _.outer){let x=u?Oi:.15,y=ho(b,g),E=(dn[t.fac]||dn.fac).mat,S=Math.sign(Ue(b));s.poly(Re.slab,b,y,m-.004,!0,{k:"slab",f:u}),b.forEach((A,P)=>{let v=b[(P+1)%b.length],M=Wt(A,v);M>1e-4&&s.quad(u?E:Re.slab,[A[0],m-x,A[1]],[v[0],m-x,v[1]],[v[0],m,v[1]],[A[0],m,A[1]],[(v[1]-A[1])/M*S,0,-(v[0]-A[0])/M*S],{k:"fac"})});for(let A of y)A.forEach((P,v)=>{let M=A[(v+1)%A.length],C=Wt(P,M),U=-Math.sign(Ue(A));C>1e-4&&s.quad(Re.ceil,[P[0],m-x,P[1]],[M[0],m-x,M[1]],[M[0],m,M[1]],[P[0],m,P[1]],[(M[1]-P[1])/C*U,0,-(M[0]-P[0])/C*U],{k:"slab",f:u})})}_.rooms.forEach((b,x)=>{let y=u<t.floors.length-1?ho(b.P,d.stairs.map(E=>xi(t,u+1)[d.stairs.indexOf(E)])):[];s.poly(wd(d,b),b.P,[...b.H,...ho(b.P,g)],m,!0,{k:"floor",f:u,room:x}),s.poly(Re.ceil,b.P,[...b.H,...y],m+d.h-.002,!1,{k:"ceil",f:u,room:x})});let p=d.h+Oi;for(let b of d.stairs){let x=dr(b,p),y=[Math.cos(b.r),-Math.sin(b.r)],E=x[0].y;for(let S of x){let A=Pn(b,S.x,S.z);s.box(Re.step,[A[0],m+S.y-.02,A[1]],S.w,.04,S.d+.02,y,{k:"stair",f:u,id:b.id}),s.box(Re.ceil,[A[0],m+S.y-.04-E/2,A[1]],S.w-.02,E,S.d,y,{k:"stair",f:u,id:b.id})}}for(let b of d.blocks)s.box((dn[b.c]||Tn[b.c]||fn[b.c]||Tn.white).mat,[b.x,m+b.y+b.h/2,b.z],b.w,b.h,b.d,[Math.cos(b.r),-Math.sin(b.r)],{k:"block",f:u,id:b.id});for(let b of d.items){if(!us(b.s))continue;let x=Fh(b.s,b.v);x.position.set(b.x,m+b.y,b.z),x.rotation.y=b.r,x.scale.set(...b.k),x.userData.it={f:u,id:b.id},this.G.add(x),this.items.set(b.id,x)}}i&&iy(s,t,ms(t,o)+t.floors[o].h);for(let u of s.out())this.G.add(u);for(let u of r)this.G.add(u);this.doors=r.list,this.any=a,this.solid();let l=new tn().setFromObject(this.G);l.isEmpty()&&l.set(new L(-5,0,-5),new L(5,3,5)),this.bb=l;let h=l.getCenter(new L),c=Math.max(6,l.getSize(new L).length()/2+1),f=this.sun;f.target.position.copy(h),f.position.copy(h).add(new L(.55,.95,.5).normalize().multiplyScalar(c*2)),Object.assign(f.shadow.camera,{left:-c,right:c,top:c,bottom:-c,near:.1,far:c*4}),f.shadow.camera.updateProjectionMatrix(),this.ceil(),this.R.shadowMap.needsUpdate=!0,this.dirty=!0}ceil(){this.G.traverse(t=>{t.material===Re.ceil&&(t.castShadow=this.mode=="walk"||this.all)})}solid(){let t=this.P;this.sol=[...this.cols];for(let e=0;e<this.levels.length;e++)for(let i of t.floors[e].blocks)this.sol.push({x:i.x,z:i.z,c:Math.cos(i.r),s:Math.sin(i.r),w:i.w/2,d:i.d/2,y0:this.levels[e].Y+i.y,y1:this.levels[e].Y+i.y+i.h});for(let e=0;e<this.levels.length;e++)for(let i of t.floors[e].items){let s=us(i.s)&&On(i.s,i.v);if(!s||s.flat)continue;let r=Math.cos(i.r),o=Math.sin(i.r),a=this.levels[e].Y+i.y;for(let l of s.sol){let h=l.x*i.k[0],c=l.z*i.k[2],f=i.r+Math.atan2(l.s,l.c);this.sol.push({x:i.x+r*h+o*c,z:i.z-o*h+r*c,c:Math.cos(f),s:Math.sin(f),w:l.w*i.k[0],d:l.d*i.k[2],y0:a+l.y0*i.k[1],y1:a+l.y1*i.k[1]})}}this.st=t.floors.slice(0,this.levels.length).flatMap((e,i)=>e.stairs.flatMap(s=>dr(s,e.h+Oi).map(r=>({s,q:r,Y:this.levels[i].Y}))))}frameAll(){let t=this.bb,e=t.getCenter(new L),i=t.getSize(new L).length()/2,s=Math.min(1,this.cam.aspect);this.orb.target.set(e.x,t.min.y+(t.max.y-t.min.y)*.3,e.z),this.cam.position.copy(this.orb.target).add(new L(.55,.85,.9).normalize().multiplyScalar(Math.max(6,i/Math.sin(25*qa/180)/s*.92))),this.orb.update(),this.dirty=!0}setMode(t,e){this.mode=t;let i=t=="walk";if(this.R.toneMappingExposure=i?1.02:.82,this.hemi.intensity=i?1.9:1,this.orb.enabled=t=="3d",this.ceil(),this.R.shadowMap.needsUpdate=!0,t=="walk"){let s=this.W;Object.assign(s,e,{vy:0,pit:0}),s.y=this.ground(s.x,s.z,e.y+.3)}else{this.cam.rotation.order="XYZ";for(let s of this.doors)s.t=0,this.swing(s)}this.size(),this.dirty=!0}ground(t,e,i){let s=-.16;for(let r of this.levels)r.Y<=i+.42&&r.Y>s&&r.outer.some(o=>ve(o,t,e))&&!r.holes.some(o=>ve(o,t,e))&&(s=r.Y);for(let{s:r,q:o,Y:a}of this.st){let l=a+o.y;if(l>i+.42||l<=s)continue;let h=Math.cos(r.r),c=Math.sin(r.r),f=t-r.x,u=e-r.z,d=h*f-c*u,m=c*f+h*u;Math.abs(d-o.x)<o.w/2+.03&&Math.abs(m-o.z)<o.d/2+.03&&(s=l)}return s}swing(t){for(let e of t.L){let i=t.t*t.t*(3-2*t.t);e.a&&(e.g.rotation.y=e.r+e.a*i),e.m&&e.g.position.set(e.p.x+e.m[0]*i,e.p.y+e.m[1]*i,e.p.z+e.m[2]*i)}}step(t){let e=this.W,i=this.keys,s=(...b)=>b.some(x=>i.has(x)),r=s("KeyW","ArrowUp")-s("KeyS","ArrowDown")-this.J.y,o=s("KeyD","ArrowRight")-s("KeyA","ArrowLeft")+this.J.x,a=Math.hypot(r,o);a>1&&(r/=a,o/=a);let l=s("ShiftLeft","ShiftRight")?4:2.2,h=Math.sin(e.yaw),c=Math.cos(e.yaw),f=(-h*r+c*o)*l*t,u=(-c*r-h*o)*l*t,d=Math.max(1,Math.ceil(Math.hypot(f,u)/.06)),m=e.x,_=e.z,g=e.y;for(let b=0;b<d;b++){let x=e.x,y=e.z;e.x+=f/d,e.z+=u/d;for(let S=0;S<4;S++){let A=!1;for(let P of this.sol){if(P.y0>e.y+1.7||P.y1<e.y+.42)continue;let v=e.x-P.x,M=e.z-P.z,C=v*P.c-M*P.s,U=v*P.s+M*P.c,N=Math.max(-P.w,Math.min(P.w,C)),F=Math.max(-P.d,Math.min(P.d,U)),X=C-N,z=U-F,q=Math.hypot(X,z);if(q>=.24)continue;if(q<1e-6){let ot=P.w-Math.abs(C),ft=P.d-Math.abs(U);ot<ft?(X=Math.sign(C)||1,z=0,q=-ot):(X=0,z=Math.sign(U)||1,q=-ft)}else X/=q,z/=q;let H=.24-q;e.x+=(X*P.c+z*P.s)*H,e.z+=(-X*P.s+z*P.c)*H,A=!0}if(!A)break}Math.hypot(e.x-x,e.z-y)>.5&&(e.x=x,e.z=y);let E=this.ground(e.x,e.z,e.y);e.y>E+.42?(e.vy-=9.8*t/d,e.y=Math.max(E,e.y+e.vy*t/d)):(e.y=E,e.vy=0)}let p=Math.hypot(e.x-m,e.z-_)>1e-5||e.y!=g;for(let b of this.doors){let x=Math.abs(b.y-e.y)<1.5&&Math.hypot(b.x-e.x,b.z-e.z)<Math.max(1.5,b.W*.7+.9),y=Math.max(0,Math.min(1,b.t+(x?1:-1)*t*2.2));y!=b.t&&(b.t=y,this.swing(b),p=!0)}this.ey=this.ey==null||Math.abs(this.ey-e.y)>.8?e.y:this.ey+(e.y-this.ey)*(1-Math.exp(-t*12)),Math.abs(this.ey-e.y)>.002&&(p=!0),p&&(this.dirty=!0)}tick(t){let e=Math.min(.05,(t-this.last)/1e3||.016);if(this.last=t,!this.lost){if(this.mode=="walk"){this.step(e);let i=this.W;this.cam.rotation.order="YXZ",this.cam.position.set(i.x,this.ey+1.62,i.z),this.cam.rotation.set(i.pit,i.yaw,0)}this.dirty&&(this.dirty=!1,this.R.render(this.S,this.ortho||this.cam))}}pick(t,e){let i=this.cv.getBoundingClientRect();this.ray.setFromCamera(new nt((t-i.x)/i.width*2-1,1-(e-i.y)/i.height*2),this.ortho||this.cam);for(let s of this.ray.intersectObject(this.G,!0)){if(s.object.material.transparent&&!s.object.userData.R)continue;let r=s.object;for(;r&&!r.userData.it&&r!==this.G;)r=r.parent;if(r?.userData.it)return{k:"item",...r.userData.it,p:s.point};let o=s.object.userData.R;if(o){let a=s.faceIndex*3,l=null;for(let h of o){if(h[0]>a)break;l=h[1]}if(l)return{...l,p:s.point,n:s.face.normal.clone()}}}return null}onPlane(t,e,i){let s=this.cv.getBoundingClientRect();return this.ray.setFromCamera(new nt((t-s.x)/s.width*2-1,1-(e-s.y)/s.height*2),this.ortho||this.cam),this.ray.ray.intersectPlane(new Ke(new L(0,1,0),-i),new L)}select(t){let e=t&&this.items.get(t);this.mark.visible=!!e,e&&(e.updateMatrixWorld(!0),this.mark.box.setFromObject(e)),this.dirty=!0}shot(){return this.R.render(this.S,this.ortho||this.cam),new Promise(t=>this.cv.toBlob(t,"image/png"))}};var sy={"f:wood":[45e4,7e4],"f:lam":[9e4,5e4],"f:tile":[8e4,12e4],"f:own":[null,null],"w:paint":[0,205e3],"w:tile":[8e4,205e3],"w:own":[null,null],c:[0,159e3],b:[8e4,0]},Za={"f:wood":"паркет и укладка","f:lam":"ламинат и укладка","f:tile":"плитка и укладка","w:paint":"штукатурка, шпаклёвка, покраска","w:tile":"штукатурка, плитка, укладка",c:"шпаклёвка и покраска",b:"плинтус"},lr=(n,t,e)=>n.est.p[t+":"+e]??sy[t]?.[e]??null;function io(n){let t=[],e=(r,o,a,l,h,c="",f=0)=>a>.004&&t.push({g:r,t:o,q:a,u:l,k:h,note:c,r:f});n.floors.forEach((r,o)=>{let a=pe(r),l=xi(n,o),h=o<n.floors.length-1?xi(n,o+1):[];a.rooms.forEach((f,u)=>{let d=yn(r,f),m=fn[d?.fl]||fn.oak,_=Tn[d?.wl]||Tn.white,g=r.name+", "+_s(r,f,u),p=el(f.P)+f.H.reduce((S,A)=>S+el(A),0),b=p*r.h,x=0,y=new Set;for(let S of[...f.h,...f.isle||[]])for(let A of r.ops)A.w!=S.e.w.id||A.s<S.e.s0||A.s>S.e.s1||y.has(A.id+(S===S.e.f))||(y.add(A.id+(S===S.e.f)),b-=A.W*Math.min(A.H,r.h-A.y),(ps(A)||A.y<.1)&&(x+=A.W));let E=S=>S.reduce((A,P)=>A+ol(f.P,P),0);e(g,"Пол: "+m.t,f.S-E(l),"м²","f:"+m.k,Za["f:"+m.k],1),e(g,"Стены: "+_.t,b,"м²","w:"+_.k,Za["w:"+_.k],_.k=="tile"?1:0),e(g,"Потолок",f.S-E(h),"м²","c",Za.c),e(g,"Плинтус",Math.max(0,p-x),"м","b",Za.b,1)});let c=new Map;for(let f of a.edges){let u=Math.round(f.t*1e3),d=Math.abs(Ue(f.P))*r.h;for(let m of r.ops)m.w==f.w.id&&m.s>=f.s0&&m.s<=f.s1&&(d-=m.W*Math.min(m.H,r.h-m.y)*f.t);c.set(u,(c.get(u)||0)+d)}for(let[f,u]of[...c].sort((d,m)=>m[0]-d[0]))e("Коробка",`Стены ${f/10} см, ${r.name}`,u,"м³","k:"+f);o&&e("Коробка","Перекрытие, "+r.name,a.outer.reduce((f,u)=>f+Math.abs(Ue(u))-l.reduce((d,m)=>d+ol(u,m),0),0),"м²","slab")});let i=new Map,s=(r,o,a)=>{let l=i.get(a);l?l.q++:i.set(a,{g:r,t:o,k:a,q:1,u:"шт",note:"",r:0})};for(let r of n.floors){for(let o of r.ops)o.k!="hole"&&s("Окна и двери",`${Ve[o.k].t} ${Math.round(o.W*100)}×${Math.round(o.H*100)} см`,`o:${o.k}:${Math.round(o.W*100)}x${Math.round(o.H*100)}`);for(let o of r.blocks)e("Коробка",`Блок ${[o.w,o.d,o.h].map(a=>Math.round(a*100)).join("×")} см`,o.w*o.d*o.h,"м³","bl");for(let o of r.stairs)s("Коробка",o.k=="u"?"Лестница с поворотом":"Лестница прямая","st:"+o.k);for(let o of r.items)s("Мебель и вещи",Ba(o.s),"i:"+o.s)}return[...t,...i.values()]}var no=(n,t)=>{let e=lr(n,t.k,0),i=lr(n,t.k,1);return e==null&&i==null?null:t.q*((e||0)*(t.r?1+n.est.res/100:1)+(i||0))};function Ja(n,t=io(n)){let e=0,i=0;for(let s of t){let r=no(n,s);r==null?i++:e+=r}return{s:e,no:i}}var ry=n=>(n=String(n),/^[=+\-@\t]/.test(n)&&(n="'"+n),/[;"\n\r]/.test(n)?'"'+n.replace(/"/g,'""')+'"':n),eo=n=>n==null?"":String(Math.round(n*100)/100).replace(".",",");function Sd(n){let t=io(n),e=Ja(n,t);return"\uFEFF"+[["Раздел","Что","Количество","Единица","Материал, сум","Работа, сум","Сумма, сум"],...t.map(i=>[i.g,i.t,eo(i.q),i.u,eo(lr(n,i.k,0)),eo(lr(n,i.k,1)),eo(no(n,i)&&Math.round(no(n,i)))]),[],["Итого по строкам с ценой","","","","","",eo(Math.round(e.s))],["Строк без цены: "+e.no],["Запас материала на подрезку, %",n.est.res]].map(i=>i.map(ry).join(";")).join(`\r
`)+`\r
`}var Ye=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";");var Z=n=>document.getElementById(n),oy=window.DOM_HOUSE||"../index.html",zh=n=>Math.round(n).toLocaleString("ru-RU"),we=n=>+(n*100).toFixed(1),fs=()=>innerWidth<=760||innerHeight<=520,ay=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${n.split("|").map(t=>`<path d="${t}"/>`).join("")}</svg>`,ly={select:"M5 3l14 8-6 1.5L10 19z",wall:"M3 7h18v10H3z|M9 7v5M15 12v5M3 12h18",room:"M4 4h16v16H4z|M4 9h5M15 4v5",door:"M6 21V3h10v18|M4 21h16|M13 12v1",win:"M4 4h16v16H4z|M12 4v16M4 12h16",stair:"M3 20h5v-4h4v-4h4V8h5",goods:"M4 12V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4|M2 12h4v4h12v-4h4v7H2z",finish:"M4 4h13v6H4z|M17 7h3v5h-9v3|M9 15h4v6H9z",block:"M12 3l8 4v10l-8 4-8-4V7z|M4 7l8 4 8-4M12 11v10",under:"M4 3h11l5 5v13H4z|M15 3v5h5|M8 13h8M8 17h5",meas:"M3 16L16 3l5 5L8 21z|M8 11l2 2M11 8l2 2M14 5l2 2",more:"M5 12h.01M12 12h.01M19 12h.01"},cy=[["select","Выбрать"],["wall","Стена"],["room","Комната"],["door","Двери"],["win","Окна"],["goods","Мебель"],["finish","Отделка"],["stair","Лестница"],["block","Блок"],["under","Чертёж"],["meas","Размер"]],I={P:null,fi:0,tool:"select",sel:null,mode:"2d",dims:!0,opt:{t:.12,door:"door",win:"win2",c:{},st:"i",s:0,v:0,r:0,sr:0,tab:kh[0],q:""},hist:[],redo:[],pics:new Map,get F(){return this.P.floors[this.fi]},toast(n,t=3200){let e=Z("toast");e.textContent=n,e.hidden=!1,clearTimeout(this.tt),this.tt=setTimeout(()=>e.hidden=!0,t)},begin(){this.was=JSON.stringify(this.P)},end(){let n=JSON.stringify(this.P);return this.was==null||n==this.was?(this.was=null,!1):(this.hist.push(this.was),this.hist.length>150&&this.hist.shift(),this.redo=[],this.was=null,this.changed(),!0)},revert(){this.was!=null&&(this.P=JSON.parse(this.was),this.was=null,At.draw())},edit(n){if(this.begin(),n()===!1){this.revert();return}this.end(),this.panel()},live(){},step(n){let t=n<0?this.hist:this.redo,e=n<0?this.redo:this.hist,i=t.pop();i&&(e.push(JSON.stringify(this.P)),At.reset(),this.P=JSON.parse(i),this.fi=Math.min(this.fi,this.P.floors.length-1),this.sel&&!this.alive()&&(this.sel=null),this.changed(),this.panel())},alive(){let n=this.sel,t=this.F;return n?n.k=="room"?pe(t).rooms.some(e=>ve(e.P,...n.p)):{wall:t.walls,op:t.ops,item:t.items,stair:t.stairs,block:t.blocks}[n.k]?.some(e=>e.id==n.id):!1},changed(){At.draw(),this.stale=!0,this.mode!="2d"&&this.build(),this.head(),clearTimeout(this.st),this.st=setTimeout(()=>this.save(),500)},async save(){if(clearTimeout(this.st),!!this.P)try{await gr(this.P,At.thumb()),Z("saved").textContent="Сохранено"}catch(n){Z("saved").textContent="Не сохранено",this.toast("Не удалось сохранить: "+n.message+". Скачай проект файлом",9e3)}},pic(n){let t=this.pics.get(n);return t!==void 0?t:(this.pics.set(n,null),po(n).then(e=>e&&createImageBitmap(e)).then(e=>{e&&(this.pics.set(n,e),At.draw())}).catch(()=>this.toast("Чертёж не открылся")),null)},select(n){this.shut=!1,n?.k=="wall"||n?.k=="op"||n?.k=="item"||n?.k=="stair"||n?.k=="block"||n?.k=="room"?this.sel=n:this.sel=null,At.draw(),kt?.select(this.sel?.k=="item"?this.sel.id:null),this.panel()},setTool(n){n!="select"&&n!="finish"&&this.mode!="2d"&&this.setMode("2d"),At.reset(),At.used=!1,this.tool=n=="finish"?"select":n,this.view_=n,n!="select"&&(this.sel=n=="finish"&&this.sel?.k=="room"?this.sel:null),At.cv.style.cursor=/select|under/.test(this.tool)?"default":"crosshair",this.shut=!1,this.rail(),this.panel(),At.draw()},rail(){for(let n of Z("rail").children)n.setAttribute("aria-pressed",n.dataset.t==(this.tool=="put"?"goods":this.tool=="calib"?"under":this.view_||this.tool))},head(){Z("pn").textContent=this.P.name,Z("undo").disabled=!this.hist.length,Z("redo").disabled=!this.redo.length,Z("fl").innerHTML=this.P.floors.map((n,t)=>`<option value="${t}"${t==this.fi?" selected":""}>${Ye(n.name)}</option>`).join("")+'<option value="+">+ Добавить этаж</option>';for(let n of Z("modes").children)n.setAttribute("aria-pressed",n.dataset.m==this.mode);Z("saved").textContent="Сохраняю…"},build(){kt&&(kt.build(this.P,this.fi,this.all||this.mode=="walk"),kt.cut(Z("cut").value||null,Z("cutV").value/100),kt.select(this.sel?.k=="item"?this.sel.id:null),this.stale=!1)},setMode(n){if(n=="walk"&&!this.P.floors.some(e=>pe(e).rooms.length)){this.toast("Сначала нарисуй хотя бы одну комнату");return}if(n!="2d"&&!kt)try{kt=new $a(Z("gl")),dy()}catch(e){this.toast("Браузер не даёт видеокарту, 3D не откроется: "+e.message,8e3);return}Z("toast").hidden=!0,At.reset();let t=this.mode;if(this.mode=n,document.body.dataset.mode=n,Z("plan").hidden=n!="2d",Z("gl").hidden=n=="2d",Z("bar3").hidden=n!="3d",Z("joy").hidden=n!="walk"||!matchMedia("(pointer:coarse)").matches,Z("wlk").hidden=n!="walk",n=="2d")kt?.stop(),At.size();else if(this.tool="select",this.view_="select",this.rail(),kt.mode=n,kt.persp(),kt.cut(null),Z("cut").value="",Z("cutV").hidden=!0,Z("sideV").value="",kt.start(),this.build(),n=="walk"){let e=this.fi,i=pe(this.F).rooms;i.length||(e=this.P.floors.findIndex(r=>pe(r).rooms.length),i=pe(this.P.floors[e]).rooms);let s=this.sel?.k=="room"&&i.find(r=>ve(r.P,...this.sel.p))||[...i].sort((r,o)=>o.S-r.S)[0];kt.setMode("walk",{x:s.c[0],z:s.c[1],y:ms(this.P,e),yaw:0}),kt.ey=null,this.toast(matchMedia("(pointer:coarse)").matches?"Слева ходить, справа смотреть":"Ходить: W A S D или стрелки. Смотреть: тяни мышью",4500)}else kt.setMode("3d"),(t!="3d"||!this.seen3)&&kt.frameAll(),this.seen3=!0;this.head(),this.panel(),this.savedNow()},savedNow(){Z("saved").textContent="Сохранено"},panel(){hy()}},kt=null,At=new Ha(Z("plan"),I);window.__studio={A:I,plan:At,get view(){return kt},store:hl,netOf:pe,rows:io,total:Ja};var Ee=(n,t,e,i="")=>`<label class="n"><span>${t}</span><input type="text" inputmode="decimal" id="${n}" value="${String(e).replace(".",",")}" ${i}></label>`,di=n=>{let t=parseFloat(String(n.value).replace(/\s/g,"").replace(",","."));return Number.isFinite(t)?t:null},cr=(n,t,e)=>`<div class="sw">${Object.entries(n).map(([i,s])=>`<button data-${e}="${i}" aria-pressed="${i==t}" title="${s.t||s[0]}"><i style="background:${s.sw||s[1]}"></i><span>${s.t||s[0]}</span></button>`).join("")}</div>`,_n=(...n)=>`<div class="acts">${n.map(([t,e,i=""])=>`<button data-a="${t}" class="${i}">${e}</button>`).join("")}</div>`,Td=n=>{let t=Ve[n],e=34,i=20-e/2;return t.g=="win"?`<svg viewBox="0 0 40 30"><rect x="${i}" y="4" width="${e}" height="22"/>${Array.from({length:t.n-1},(s,r)=>`<path d="M${i+e*(r+1)/t.n} 4v22"/>`).join("")}</svg>`:`<svg viewBox="0 0 40 30">${{hole:'<path d="M11 28V3h18v25"/>',door2:'<path d="M8 28V3h24v25M20 3v25"/>',slide:'<path d="M5 28V3h18v25M17 6h18v22"/>',gate:'<path d="M4 28V3h32v25M4 9h32M4 15h32M4 21h32"/>',glass:'<path d="M12 28V3h16v25M15 6h10v19H15z"/>'}[n]||'<path d="M12 28V3h16v25M24 16v1"/>'}</svg>`};function hy(){let n=Z("pan");if(!I.P){n.hidden=!0;return}let t="",e="",i=I.sel,s=I.F,r=I.view_||I.tool,o=I.opt;if(I.mode=="walk"){n.hidden=!0;return}if(i&&I.alive()&&(I.tool=="select"||I.tool=="put"||I.tool=="door"||I.tool=="win")){if(i.k=="wall"){let l=zn(s,i.id),h=Wt(l.a,l.b);e="Стена",t=Ee("wL","Длина по оси, см",we(h))+Ee("wT","Толщина, см",we(l.t))+`<p class="hint">Длина внутри комнаты: ${fy(l)} м. Потяни стену, чтобы сдвинуть, или кружок на конце.</p>`+_n(["split","Разделить пополам"],["del","Удалить","bad"])}if(i.k=="op"){let l=s.ops.find(c=>c.id==i.id),h=ps(l);e=Ve[l.k].t,t=`<div class="kinds">${Object.entries(Ve).filter(([,c])=>c.g==Ve[l.k].g).map(([c,f])=>`<button data-k="${c}" aria-pressed="${c==l.k}">${Td(c)}<span>${f.t}</span></button>`).join("")}</div><div class="row">`+Ee("oW","Ширина, см",we(l.W))+Ee("oH","Высота, см",we(l.H))+Ee("oY","От пола, см",we(l.y))+"</div>"+Ee("oS","От угла слева, см",we(Ad(l)))+(l.k=="hole"?"":"<h4>"+(h?"Цвет двери":"Цвет рамы")+"</h4>"+cr(Zr,l.c||(h?"oak":"white"),"fr"))+_n(...h&&l.k!="hole"?[["fx","Петли с другой стороны"],["fz","Открывать в другую сторону"]]:[],["dup","Копия"],["del","Удалить","bad"])}if(i.k=="item"){let l=s.items.find(f=>f.id==i.id),h=fi(l),c=Nh.find(f=>f.i==l.s);e=Ba(l.s),t='<div class="row">'+Ee("iW","Ширина, см",we(h.x1-h.x0))+Ee("iD","Глубина, см",we(h.z1-h.z0))+Ee("iH","Высота, см",we(h.y1-h.y0))+'</div><div class="row">'+Ee("iR","Поворот, °",Math.round((l.r*180/Math.PI%360+360)%360))+Ee("iY","Над полом, см",we(l.y))+"</div>"+(c?.vars.length?'<h4>Вариант</h4><div class="chips">'+c.vars.map(([f],u)=>`<button data-v="${u}" aria-pressed="${u==l.v}">${f}</button>`).join("")+"</div>":"")+_n(["r90","Повернуть на 90°"],["dup","Копия"],["del","Удалить","bad"])}if(i.k=="stair"){let l=s.stairs.find(c=>c.id==i.id),h=uy(l);e="Лестница",t=`<div class="chips"><button data-st="i" aria-pressed="${l.k=="i"}">Прямая</button><button data-st="u" aria-pressed="${l.k=="u"}">С поворотом</button></div><div class="row">`+Ee("sW","Ширина марша, см",we(l.w))+Ee("sL","Длина, см",we(l.l))+Ee("sR","Поворот, °",Math.round((l.r*180/Math.PI%360+360)%360))+`</div><p class="hint">Ступеней: ${h.n}, высота ступени ${h.h} см, глубина ${h.d} см.${h.d<25?" Глубина маловата: удобно от 25 до 32 см, сделай лестницу длиннее.":""} Проём в полу верхнего этажа делается сам.</p>`+_n(["r90","Повернуть на 90°"],["del","Удалить","bad"])}if(i.k=="block"){let l=s.blocks.find(h=>h.id==i.id);e="Блок",t='<div class="row">'+Ee("bW","Ширина, см",we(l.w))+Ee("bD","Глубина, см",we(l.d))+Ee("bH","Высота, см",we(l.h))+'</div><div class="row">'+Ee("bY","Над полом, см",we(l.y))+Ee("bR","Поворот, °",Math.round((l.r*180/Math.PI%360+360)%360))+`</div><p class="hint">Колонна, подиум, бортик, навес. ${I.mode=="3d"?"Потяни любую грань, чтобы вытянуть.":"В 3D его можно вытягивать за грани."}</p><h4>Материал</h4>`+cr({...Tn,...dn},l.c||"white","bc")+_n(["dup","Копия"],["del","Удалить","bad"])}if(i.k=="room"){let l=pe(s),h=l.rooms.findIndex(u=>ve(u.P,...i.p)&&!u.H.some(d=>ve(d,...i.p))),c=l.rooms[h],f=yn(s,c);e=_s(s,c,h),t=`<label class="n wide"><span>Название</span><input id="rN" maxlength="40" value="${Ye(f?.t||"")}" placeholder="${Ye(e)}" list="rl"></label><datalist id="rl">${(I.P.kind=="office"?["Кабинет","Переговорная","Приёмная","Коридор","Кухня","Серверная","Санузел"]:I.P.kind=="ware"?["Склад","Погрузка","Офис","Раздевалка","Санузел"]:["Кухня","Гостиная","Спальня","Детская","Прихожая","Коридор","Ванная","Санузел","Гардероб","Кладовая"]).map(u=>`<option value="${u}">`).join("")}</datalist><p class="hint">Площадь ${gn(c.S)} м²</p><h4>Пол</h4>`+cr(fn,f?.fl||"oak","flr")+"<h4>Стены</h4>"+cr(Tn,f?.wl||"white","wl")+_n(["same","Так же во всех комнатах этажа"])}}else if(r=="wall"||r=="room"){let l=Cn[I.P.kind];e=r=="wall"?"Стена":"Комната",t=`<div class="chips"><button data-t="${l.out}" aria-pressed="${o.t==l.out}">Наружная ${we(l.out)} см</button><button data-t="${l.inn}" aria-pressed="${o.t==l.inn}">Внутренняя ${we(l.inn)} см</button></div>`+Ee("tT","Толщина, см",we(o.t))+(r=="wall"&&At.draft?Ee("dL","Точная длина, см","",'placeholder="введи и нажми Enter"')+_n(["fin","Закончить"]):`<p class="hint">${r=="wall"?"Нажми, где стена начинается, потом где кончается. Или просто проведи. Замкни стены, и получится комната.":"Потяни по диагонали: четыре стены появятся сразу."}</p>`)}else if(r=="door"||r=="win")e=r=="door"?"Двери и проёмы":"Окна",t=`<div class="kinds">${Object.entries(Ve).filter(([,l])=>l.g==r).map(([l,h])=>`<button data-k="${l}" aria-pressed="${l==o[r]}">${Td(l)}<span>${h.t}</span></button>`).join("")}</div><h4>${r=="door"?"Цвет двери":"Цвет рамы"}</h4>`+cr(Zr,o.c[r]||(r=="door"?"oak":"white"),"fr")+'<p class="hint">Выбери вид и коснись стены. Размеры можно поправить потом.</p>';else if(r=="goods")e="Мебель и вещи",t=`<input id="gQ" type="search" placeholder="Найти: диван, стол, лампа" value="${Ye(o.q)}" autocomplete="off"><div class="tabs">${kh.map(l=>`<button data-g="${l}" aria-pressed="${l==o.tab&&!o.q}">${l}</button>`).join("")}</div><div class="goods" id="gL"></div>`;else if(r=="finish")e="Отделка",t='<p class="hint">Коснись комнаты: выберешь ей пол и стены. Ниже отделка здания снаружи.</p><h4>Фасад</h4>'+cr(dn,I.P.fac,"fac")+`<h4>Крыша</h4><div class="chips">${Object.entries(sl).map(([l,h])=>`<button data-roof="${l}" aria-pressed="${l==I.P.roof}">${h}</button>`).join("")}</div>`;else if(r=="stair")e="Лестница",t=`<div class="chips"><button data-st="i" aria-pressed="${o.st=="i"}">Прямая</button><button data-st="u" aria-pressed="${o.st=="u"}">С поворотом</button></div><p class="hint">Коснись плана: лестница поднимется на этаж выше, проём в полу появится сам. Стрелка показывает подъём.</p>`;else if(r=="block")e="Блок",t='<p class="hint">Нарисуй прямоугольник: это основание объёма. Потом задай высоту числом или вытяни грань в 3D. Так делают колонны, подиумы, парапеты и навесы.</p>';else if(r=="under"){let l=s.under;e="Чертёж под планом",t=l?`<label class="n wide"><span>Видимость</span><input type="range" id="uO" min="10" max="100" value="${Math.round(l.o*100)}"></label>`+(I.tool=="calib"?At.meas?.b?Ee("uL","Сколько здесь на самом деле, см","",'placeholder="например, 400"')+_n(["cal","Задать масштаб"],["calx","Отмена"]):'<p class="hint">Отметь на чертеже два конца отрезка, длину которого знаешь. Например, стену с подписанным размером.</p>'+_n(["calx","Отмена"]):'<p class="hint">Потяни чертёж, чтобы сдвинуть. Потом выбери «Стена» и обводи поверх.</p>'+_n(["calb","Задать масштаб","main"],["ufile","Другой чертёж"],["udel","Убрать","bad"])):'<p class="hint">Загрузи фото, скан или PDF плана, задай масштаб по известному размеру и обводи стены поверх.</p>'+_n(["ufile","Загрузить чертёж","main"])}else if(r=="meas")e="Размер",t=`<p class="hint">${At.meas?.b?"Расстояние: <b>"+gn(Wt(At.meas.a,At.meas.b))+" м</b>. Нажми ещё раз, чтобы измерить другое.":"Отметь две точки или проведи линию."}</p><label class="chk"><input type="checkbox" id="dm"${I.dims?" checked":""}> Размеры комнат на плане</label>`;else{e="Этаж";let l=pe(s),h=l.rooms.reduce((c,f)=>c+f.S,0);t=l.rooms.length||s.walls.length?`<label class="n wide"><span>Название этажа</span><input id="fN" maxlength="40" value="${Ye(s.name)}"></label>`+Ee("fH","Высота этажа, см",we(s.h))+`<p class="hint">Комнат: ${l.rooms.length}, площадь ${gn(h)} м². Коснись стены, комнаты или вещи, чтобы изменить.</p>`+_n(...I.fi==0||I.P.floors[I.fi-1]?[]:[],...I.P.floors.length>1?[["fdel","Удалить этаж","bad"]]:[]):'<p class="hint"><b>Этаж пустой.</b> Начни со стен или с готовой комнаты.</p>'+_n(["t:wall","Рисовать стены","main"],["t:room","Поставить комнату"],...I.fi?[["below","Взять стены с этажа ниже"]]:[["t:under","Обвести чертёж"]])}n.innerHTML=`<header><b>${Ye(e)}</b><button data-a="shut" aria-label="Свернуть">×</button></header><div class="pb">${t}</div>`;let a=/^(door|win|put|room|block)$/.test(I.tool);if(n.classList.toggle("low",!i&&/^(wall|room|door|win|stair|block|meas)$/.test(r)),n.classList.toggle("mini",fs()&&r=="wall"&&!!At.draft),n.hidden=I.shut&&!(fs()&&r=="wall"&&At.draft)||I.mode!="2d"&&!i||fs()&&a&&!!At.used,i&&!n.hidden&&I.mode=="2d"){let l=Se();(l||i.p)&&At.show(i.k=="op"?gs(s,l).p:i.k=="wall"?[(l.a[0]+l.b[0])/2,(l.a[1]+l.b[1])/2]:i.p||[l.x,l.z])}r=="goods"&&!i&&Wh()}var uy=n=>{let t=I.F.h+.3,e=Math.max(2,Math.round(t/.17)),i=Math.ceil((e-1)/2);return{n:e,h:we(t/e),d:we(n.k=="u"?(n.l-n.w)/i:n.l/(e-1))}},fy=n=>{let t=pe(I.F).edges.filter(i=>i.w.id==n.id),e=t.map(i=>i.L>=0?Wt(i.P[0],i.P[1]):i.R>=0?Wt(i.P[2],i.P[3]):i.len);return gn(e.reduce((i,s)=>i+s,0))};function Ad(n){let t=zn(I.F,n.w),e=pe(I.F).edges.find(s=>s.w.id==t.id&&n.s>=s.s0&&n.s<=s.s1);if(!e)return n.s-n.W/2;let i=s=>(s[0]-t.a[0])*e.d[0]+(s[1]-t.a[1])*e.d[1];return Math.max(0,n.s-n.W/2-Math.max(i(e.P[0]),i(e.P[3])))}function Wh(){let n=Z("gL");if(!n)return;let t=I.opt.q.trim().toLowerCase().replace(/ё/g,"е"),e=Nh.filter(i=>t?t.split(/\s+/).every(s=>(i.t+" "+i.k+" "+i.g).toLowerCase().replace(/ё/g,"е").includes(s)):i.tab==I.opt.tab);n.innerHTML=e.map(i=>`<button data-i="${i.i}" aria-pressed="${I.tool=="put"&&i.i==I.opt.s}"><span class="im"></span><b>${i.t}</b><small>${i.size.join("×")} см</small></button>`).join("")||'<p class="hint">Ничего не нашлось</p>';for(let i of n.querySelectorAll("[data-i]")){let s=o=>{let a=document.createElement("canvas");a.width=o.width,a.height=o.height,a.getContext("2d").drawImage(o,0,0),i.firstChild.replaceChildren(a)},r=za(+i.dataset.i,0,!1,s);r&&s(r)}}var Se=()=>{let n=I.sel,t=I.F;return n&&{op:t.ops,item:t.items,stair:t.stairs,block:t.blocks,wall:t.walls}[n.k]?.find(e=>e.id==n.id)},so=(n,t)=>{let e={...n,...t},i=_i(I.F,e);if(e.H+e.y>I.F.h-.02||i==null||e.W<.2||e.H<.2||e.y<0)return I.toast(e.H+e.y>I.F.h-.02?"Выше потолка: этаж "+we(I.F.h)+" см":"Не помещается на стене"),!1;Object.assign(n,e,{s:+i.toFixed(4)})},Ed={wL:n=>{let t=Se(),e=n/100-Wt(t.a,t.b);if(n<10||n>2e4)return!1;At.stretch(t,e)},wT:n=>{if(n<3||n>200)return!1;Se().t=n/100,pr(I.F)},oW:n=>so(Se(),{W:n/100}),oH:n=>so(Se(),{H:n/100}),oY:n=>so(Se(),{y:n/100}),oS:n=>{let t=Se();return so(t,{s:t.s+n/100-Ad(t)})},iW:n=>Vh(0,n),iH:n=>Vh(1,n),iD:n=>Vh(2,n),iR:n=>At.turn(Se(),n*Math.PI/180),iY:n=>{if(n<0||n>3e3)return!1;Se().y=n/100},sW:n=>{if(n<50||n>600)return!1;Se().w=n/100},sL:n=>{if(n<100||n>2e3)return!1;Se().l=n/100},sR:n=>At.turn(Se(),n*Math.PI/180),bW:n=>{if(n<2)return!1;Se().w=n/100},bD:n=>{if(n<2)return!1;Se().d=n/100},bH:n=>{if(n<2)return!1;Se().h=n/100},bY:n=>{if(n<0)return!1;Se().y=n/100},bR:n=>{Se().r=n*Math.PI/180},fH:n=>{if(n<180||n>3e3)return!1;I.F.h=n/100,pr(I.F)}};function Vh(n,t){let e=Se(),i=fi(e),s=[i.x1-i.x0,i.y1-i.y0,i.z1-i.z0][n],r=t/100/s*e.k[n];if(!(r>.2&&r<5))return I.toast("Слишком большое изменение размера"),!1;e.k[n]=+r.toFixed(4),At.settle(e,!0)}Z("pan").addEventListener("change",n=>{let t=n.target.id;if(Ed[t]){let e=di(n.target);if(e==null){I.panel();return}I.edit(()=>Ed[t](e))}else if(t=="rN")I.edit(()=>{let e=Hh(),i=lo(I.F,e),s=n.target.value.trim();s?i.t=s:delete i.t});else if(t=="fN")I.edit(()=>{I.F.name=n.target.value.trim()||"Этаж"});else if(t=="tT"){let e=di(n.target);e>=3&&e<=200&&(I.opt.t=e/100),I.panel()}else t=="uO"?I.edit(()=>{I.F.under.o=n.target.value/100}):t=="dm"&&(I.dims=n.target.checked,At.draw())});Z("pan").addEventListener("input",n=>{n.target.id=="gQ"&&(I.opt.q=n.target.value,Wh()),n.target.id=="uO"&&(I.F.under.o=n.target.value/100,At.draw())});Z("pan").addEventListener("pointerdown",n=>{n.target.id=="uO"&&I.begin()},!0);Z("pan").addEventListener("keydown",n=>{if(n.key=="Enter")if(n.target.id=="dL"){let t=di(n.target);t>=5&&t<=2e4&&(At.typed(t/100),setTimeout(()=>Z("dL")?.focus()))}else n.target.id=="uL"?Pd():n.target.blur()});var Hh=()=>pe(I.F).rooms.find(n=>ve(n.P,...I.sel.p)&&!n.H.some(t=>ve(t,...I.sel.p)));function Rd(){let n=I.sel,t=I.F;!n||n.k=="room"||(I.edit(()=>{let e={wall:"walls",op:"ops",item:"items",stair:"stairs",block:"blocks"}[n.k];t[e]=t[e].filter(i=>i.id!=n.id),n.k=="wall"&&(t.ops=t.ops.filter(i=>i.w!=n.id)),I.sel=null}),kt?.select(null))}function Cd(){let n=Se(),t=I.sel?.k,e=I.F;!n||t=="wall"||I.edit(()=>{let i=JSON.parse(JSON.stringify(n));if(i.id=de(),t=="op"){i.id="";let s=_i(e,i,n.s+n.W+.1);if(s==null)return I.toast("На этой стене больше нет места"),!1;i.id=de(),i.s=+s.toFixed(4),e.ops.push(i)}else i.x+=.4,i.z+=.4,(t=="item"?e.items:t=="block"?e.blocks:e.stairs).push(i);I.sel={k:t,id:i.id}})}function Pd(){let n=di(Z("uL")),t=At.meas;if(!(n>=1)||!t?.b){I.toast("Впиши настоящую длину в сантиметрах");return}I.edit(()=>{let e=I.F.under,i=n/100/Wt(t.a,t.b);e.x=t.a[0]-(t.a[0]-e.x)*i,e.z=t.a[1]-(t.a[1]-e.z)*i,e.m*=i}),I.tool="under",At.reset(),At.fit(),I.panel(),I.toast("Масштаб задан. Теперь обводи стены")}Z("pan").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset,i=Se(),s=I.F,r=I.opt;if(e.a?.startsWith("t:"))return I.setTool(e.a.slice(2));if(e.a=="shut"){I.sel?I.select(null):(I.shut=!0,Z("pan").hidden=!0);return}if(e.a=="del")return Rd();if(e.a=="dup")return Cd();if(e.a=="fin"){At.finish();return}if(e.a=="split")return I.edit(()=>{let o=[(i.a[0]+i.b[0])/2,(i.a[1]+i.b[1])/2],a=Wt(i.a,i.b)/2,l={id:de(),a:o,b:i.b,t:i.t};i.b=[...o],s.walls.push(l);for(let h of s.ops)h.w==i.id&&h.s>a&&(h.w=l.id,h.s-=a);At.merge()});if(e.a=="r90")return I.edit(()=>At.turn(i,i.r+Math.PI/2));if(e.a=="fx"||e.a=="fz")return I.edit(()=>{i[e.a]?delete i[e.a]:i[e.a]=1});if(e.a=="same")return I.edit(()=>{let o=yn(s,Hh())||{};for(let a of pe(s).rooms){let l=lo(s,a);l.fl=o.fl||"oak",l.wl=o.wl||"white"}});if(e.a=="below")return I.edit(()=>{let o=I.P.floors[I.fi-1];s.walls=o.walls.map(a=>({...JSON.parse(JSON.stringify(a)),id:de()}))});if(e.a=="fdel"){t.dataset.sure?(I.edit(()=>{I.P.floors.splice(I.fi,1),I.fi=Math.max(0,I.fi-1),I.sel=null}),At.fit()):(t.dataset.sure=1,t.textContent="Точно удалить этаж?");return}if(e.a=="ufile")return Z("uF").click();if(e.a=="udel")return I.edit(()=>{delete s.under});if(e.a=="calb")return I.tool="calib",At.reset(),I.panel();if(e.a=="calx")return I.tool="under",At.reset(),I.panel();if(e.a=="cal")return Pd();if(e.k){i?I.edit(()=>{let o=Ve[e.k];return so(i,{k:e.k,W:o.W,H:Math.min(o.H,s.h-o.y-.05),y:o.y})}):(r[Ve[e.k].g]=e.k,I.panel(),fs()&&(I.shut=!0,Z("pan").hidden=!0));return}if(e.fr){i?I.edit(()=>{i.c=e.fr}):(r.c[I.tool]=e.fr,I.panel());return}if(e.v)return I.edit(()=>{i.v=+e.v});if(e.bc)return I.edit(()=>{i.c=e.bc});if(e.st){i?I.edit(()=>{i.k!=e.st&&(i.k=e.st,i.l=e.st=="u"?3:3.6)}):(r.st=e.st,I.panel());return}if(e.t){r.t=+e.t,I.panel();return}if(e.fac)return I.edit(()=>{I.P.fac=e.fac});if(e.roof)return I.edit(()=>{I.P.roof=e.roof});if(e.flr||e.wl)return I.edit(()=>{let o=lo(s,Hh());e.flr?o.fl=e.flr:o.wl=e.wl});if(e.g){r.tab=e.g,r.q="",I.panel();return}e.i&&(I.mode!="2d"&&I.setMode("2d"),I.sel=null,r.s=+e.i,r.v=0,r.r=0,I.tool="put",I.view_="goods",At.cv.style.cursor="crosshair",fs()?(I.shut=!0,Z("pan").hidden=!0):Wh(),I.toast("Коснись места на плане"),At.draw())});Z("uF").onchange=async n=>{let t=n.target.files[0];if(n.target.value="",!!t)try{I.toast("Открываю чертёж…",9e3);let e;if(t.type=="application/pdf"||/\.pdf$/i.test(t.name)){let r=new URL(window.DOM_PDF||"../assets/pdf/",document.baseURI).href,o=await import(r+"pdf.min.mjs");o.GlobalWorkerOptions.workerSrc=r+"pdf.worker.min.mjs";let a=await o.getDocument({data:await t.arrayBuffer()}).promise,l=1;if(a.numPages>1&&(l=parseInt(prompt(`В файле страниц: ${a.numPages}. Какую взять?`,"1")),!(l>=1&&l<=a.numPages))){I.toast("Такой страницы нет");return}let h=await a.getPage(l),c=h.getViewport({scale:1}),f=Math.min(4,3e3/Math.max(c.width,c.height)),u=h.getViewport({scale:f});e=document.createElement("canvas"),e.width=u.width,e.height=u.height,await h.render({canvasContext:e.getContext("2d"),viewport:u}).promise}else{let r=await createImageBitmap(t),o=Math.min(1,3e3/Math.max(r.width,r.height));e=document.createElement("canvas"),e.width=r.width*o,e.height=r.height*o;let a=e.getContext("2d");a.fillStyle="#fff",a.fillRect(0,0,e.width,e.height),a.drawImage(r,0,0,e.width,e.height)}let i=await new Promise(r=>e.toBlob(r,"image/webp",.9)),s=de();await mo(s,i),I.edit(()=>{let r=12/Math.max(e.width,e.height);I.F.under={id:s,x:0,z:0,m:r,w:e.width,h:e.height,o:.5}}),I.view_="under",I.tool="calib",At.reset(),At.v.x=I.F.under.w*I.F.under.m/2,At.v.z=I.F.under.h*I.F.under.m/2,At.v.k=Math.min(At.w/13,At.h/(I.F.under.h*I.F.under.m+1)),At.draw(),I.rail(),I.panel(),I.toast("Теперь отметь два конца известного размера",5e3)}catch(e){I.toast("Не удалось открыть: "+e.message,7e3)}};function dy(){let n=Z("gl"),t=null,e=new Map,i=(c,f)=>{let u=kt.R.domElement.getBoundingClientRect(),d=f.p.constructor,m=kt.ortho||kt.cam,_=E=>{let S=E.clone().project(m);return[(S.x+1)/2*u.width,(1-S.y)/2*u.height]},g=_(f.p),p=_(f.p.clone().add(f.n)),b=p[0]-g[0],x=p[1]-g[1],y=b*b+x*x;return y<4?0:((c.clientX-f.x)*b+(c.clientY-f.y)*x)/y};n.addEventListener("pointerdown",c=>{if(e.set(c.pointerId,[c.clientX,c.clientY]),document.activeElement?.blur?.(),I.mode=="walk"){try{n.setPointerCapture(c.pointerId)}catch{}return}if(e.size>1){t?.k&&I.revert(),t=null;return}let f=kt.pick(c.clientX,c.clientY);t={x:c.clientX,y:c.clientY,h:f};let u=f&&f.f==I.fi&&I.sel&&f.k==I.sel.k&&f.id==I.sel.id;if(u&&f.k=="item"){let d=Se();t.k="move",t.o=d,t.Y=f.p.y,t.dx=d.x-f.p.x,t.dz=d.z-f.p.z}if(u&&f.k=="block"&&(t.k="pull",t.o=Se(),t.q={...t.o},t.p=f.p,t.n=f.n),t.k){kt.orb.enabled=!1,I.begin(),c.stopImmediatePropagation();try{n.setPointerCapture(c.pointerId)}catch{}}},!0),n.addEventListener("pointermove",c=>{let f=e.get(c.pointerId);if(f){if(I.mode=="walk"){let u=c.pointerType=="touch"?.0055:.004,d=kt.W;d.yaw+=(c.clientX-f[0])*u,d.pit=Math.max(-1.4,Math.min(1.4,d.pit+(c.clientY-f[1])*u)),e.set(c.pointerId,[c.clientX,c.clientY]),kt.dirty=!0;return}if(t&&(Math.hypot(c.clientX-t.x,c.clientY-t.y)>6&&(t.mv=!0),!(!t.mv||!t.k)))if(t.k=="move"){let u=kt.onPlane(c.clientX,c.clientY,t.Y);if(u){t.o.x=u.x+t.dx,t.o.z=u.z+t.dz,At.settle(t.o,c.altKey);let d=kt.items.get(t.o.id);d.position.set(t.o.x,ms(I.P,I.fi)+t.o.y,t.o.z),d.rotation.y=t.o.r,kt.R.shadowMap.needsUpdate=!0,kt.select(t.o.id)}}else{let u=Math.round(i(c,t)*20)/20,d=t.o,m=t.q,_=Math.cos(m.r),g=Math.sin(m.r),p=t.n;if(Object.assign(d,m),Math.abs(p.y)>.5)p.y>0?d.h=Math.max(.05,m.h+u):(d.y=Math.max(0,m.y-u),d.h=Math.max(.05,m.h+m.y-d.y));else{let b=p.x*_-p.z*g,x=Math.abs(b)>.7?"w":"d",y=Math.max(.05,m[x]+u),E=(y-m[x])/2;d[x]=y,d.x=m.x+p.x*E,d.z=m.z+p.z*E}for(let b of["x","z","w","d","h","y"])d[b]=+d[b].toFixed(4);I.build();for(let[b,x]of[["bW","w"],["bD","d"],["bH","h"],["bY","y"]])Z(b)&&(Z(b).value=String(we(d[x])).replace(".",","))}}});let s=c=>{e.delete(c.pointerId);let f=t;if(t=null,!(I.mode=="walk"||!f)&&(kt.orb.enabled=!kt.ortho,f.k&&(I.end(),I.panel()),!f.mv)){let u=f.h;if(!u||/^(slab|fac|roof|ceil)$/.test(u.k)){I.select(null);return}u.f!=null&&u.f!=I.fi&&(I.fi=u.f,I.head());let d=pe(I.F).rooms;u.k=="floor"?I.select({k:"room",p:d[u.room]?.c}):u.k=="wall"?I.select(u.room>=0?{k:"room",p:d[u.room]?.c}:{k:"wall",id:u.w}):I.select({k:u.k,id:u.id})}};n.addEventListener("pointerup",s),n.addEventListener("pointercancel",c=>{e.delete(c.pointerId),t?.k&&I.revert(),t=null,kt.orb.enabled=I.mode=="3d"&&!kt.ortho}),n.addEventListener("wheel",c=>{kt.ortho&&(c.preventDefault(),kt.H*=Math.exp(c.deltaY*.001),kt.ortho.top=kt.H,kt.ortho.bottom=-kt.H,kt.size())},{passive:!1});let r=Z("joy"),o=r.firstElementChild,a=null,l=c=>{let f=r.getBoundingClientRect(),u=f.width/2,d=(c.clientX-f.x-u)/u,m=(c.clientY-f.y-u)/u,_=Math.hypot(d,m);_>1&&(d/=_,m/=_),kt.J={x:d,y:m},o.style.transform=`translate(${d*u*.6}px,${m*u*.6}px)`},h=c=>{c.pointerId==a&&(a=null,kt.J={x:0,y:0},o.style.transform="")};r.onpointerdown=c=>{a=c.pointerId,r.setPointerCapture(a),l(c)},r.onpointermove=c=>c.pointerId==a&&l(c),r.onpointerup=r.onpointercancel=h}Z("sideV").onchange=n=>{n.target.value?kt.side(n.target.value):kt.persp(),n.target.value||kt.frameAll()};Z("all").onclick=()=>{I.all=!I.all,Z("all").setAttribute("aria-pressed",!!I.all),I.build()};Z("cut").onchange=()=>{let n=Z("cut").value;Z("cutV").hidden=!n,kt.cut(n||null,Z("cutV").value/100)};Z("cutV").oninput=()=>kt.cut(Z("cut").value,Z("cutV").value/100);Z("shot").onclick=async()=>{let n=await kt.shot();xs(n,Qa("png"))};Z("wlk").onclick=()=>I.setMode("3d");var Qa=n=>(I.P.name.replace(/[\\/:*?"<>|]/g," ").trim()||"proekt")+"."+n;Z("rail").innerHTML=cy.map(([n,t])=>`<button data-t="${n}">${ay(ly[n])}<span>${t}</span></button>`).join("");Z("rail").onclick=n=>{let t=n.target.closest("button");if(t){let e=(I.view_||I.tool)==t.dataset.t&&I.shut;I.setTool(t.dataset.t),t.scrollIntoView({inline:"nearest",block:"nearest"})}};Z("modes").onclick=n=>{let t=n.target.closest("button")?.dataset.m;t&&t!=I.mode&&I.setMode(t)};Z("plan").addEventListener("pointerdown",()=>{fs()&&I.tool!="select"&&!Z("pan").hidden&&!Z("pan").classList.contains("mini")&&(I.shut=!0,Z("pan").hidden=!0),At.used=!0},!0);Z("undo").onclick=()=>I.step(-1);Z("redo").onclick=()=>I.step(1);Z("fl").onchange=n=>{let t=n.target.value;t=="+"?(I.edit(()=>{let e=fr(I.P.floors.length+1+" этаж",I.F.h);I.P.floors.push(e)}),I.fi=I.P.floors.length-1,I.toast("Этаж добавлен. Пунктиром видно стены этажа ниже",4500)):I.fi=+t,I.sel=null,At.reset(),I.head(),I.savedNow(),I.mode!="2d"&&(I.build(),I.mode=="walk"&&I.setMode("walk")),I.shut=!1,I.panel(),At.draw()};Z("fit").onclick=()=>I.mode=="2d"?At.fit():kt.frameAll();Z("zi").onclick=()=>At.zoom(1.3);Z("zo").onclick=()=>At.zoom(1/1.3);Z("back").onclick=async()=>{await I.save(),ja()};Z("pn").onclick=()=>{let n=prompt("Название проекта",I.P.name)?.trim();n&&I.edit(()=>{I.P.name=n.slice(0,60)})};Z("save").onclick=async()=>{xs(await go(I.P),Qa("dom3d")),I.toast("Файл проекта скачан: его можно открыть на другом устройстве",5e3)};var Xh=()=>{let n=I.P,t=io(n),e=Ja(n,t),i="";Z("mS").innerHTML=`<b>${zh(e.s)} сум</b><span>по строкам с ценой${e.no?`. Без цены: ${e.no}, они в сумму не вошли`:""}</span>`,Z("mB").innerHTML=t.map(s=>{let r=no(n,s),o=l=>{let h=lr(n,s.k,l);return`<td><input inputmode="decimal" data-p="${Ye(s.k)}:${l}" value="${h==null?"":zh(h)}" placeholder="цена" aria-label="${l?"Работа":"Материал"}: ${Ye(s.t)}"></td>`};return(s.g==i?"":`<tr class="g"><th colspan="5">${Ye(i=s.g)}</th></tr>`)+`<tr><th>${Ye(s.t)}${s.note?`<small>${s.note}</small>`:""}</th><td class="r">${s.u=="шт"?s.q:s.q.toLocaleString("ru-RU",{maximumFractionDigits:1,minimumFractionDigits:1})} ${s.u}</td>${o(0)}${o(1)}<td class="r">${r==null?"":zh(r)}</td></tr>`}).join("")||"<tr><td>Пока нечего считать: нарисуй комнату</td></tr>",Z("mR").value=n.est.res};Z("est").onclick=()=>{Z("toast").hidden=!0,Xh(),Z("money").hidden=!1};Z("mX").onclick=()=>Z("money").hidden=!0;Z("mC").onclick=()=>xs(new Blob([Sd(I.P)],{type:"text/csv;charset=utf-8"}),Qa("csv"));Z("mB").addEventListener("change",n=>{let t=n.target.dataset.p;if(!t)return;let e=di(n.target),i=Z("mBox").scrollTop;I.edit(()=>{e==null||e<0?delete I.P.est.p[t]:I.P.est.p[t]=e}),Xh(),Z("mBox").scrollTop=i});Z("mR").onchange=n=>{let t=di(n.target);t>=0&&t<=100&&I.edit(()=>{I.P.est.res=t}),Xh()};addEventListener("keydown",n=>{if(!I.P||n.target.matches?.("input,select,textarea"))return;let t=n.ctrlKey||n.metaKey;if(I.mode=="walk"){if(n.code=="Escape")return I.setMode("3d");kt.keys.add(n.code),/^Arrow|Space/.test(n.code)&&n.preventDefault();return}if(t&&n.code=="KeyZ")n.preventDefault(),I.step(n.shiftKey?1:-1);else if(t&&n.code=="KeyY")n.preventDefault(),I.step(1);else if(t&&n.code=="KeyD")n.preventDefault(),Cd();else if(t&&n.code=="KeyS")n.preventDefault(),I.save();else{if(t)return;if(n.code=="Delete"||n.code=="Backspace")Rd();else if(n.code=="Escape")Z("money").hidden?At.finish()||(I.tool!="select"?I.setTool("select"):I.select(null)):Z("money").hidden=!0;else if(At.draft&&I.tool=="wall"&&/^[0-9]$/.test(n.key)){I.shut=!1,I.panel();let e=Z("dL");e&&(e.focus(),e.value=n.key,n.preventDefault())}else if(n.code=="KeyR"&&I.sel&&/item|stair|block/.test(I.sel.k))I.edit(()=>At.turn(Se(),Se().r+Math.PI/2));else{let e={KeyV:"select",KeyL:"wall",KeyK:"room",KeyT:"meas"}[n.code];e&&I.setTool(e)}}});addEventListener("keyup",n=>kt?.keys.delete(n.code));addEventListener("blur",()=>kt?.keys.clear());addEventListener("resize",()=>{At.size(),I.mode!="2d"&&kt?.size()});addEventListener("pagehide",()=>I.P&&I.save());document.addEventListener("visibilitychange",()=>{document.hidden&&I.P&&I.save()});async function ja(){I.P=null,clearTimeout(I.st),kt?.stop(),document.body.dataset.page="home",Z("home").hidden=!1,Z("ed").hidden=!0,Z("money").hidden=!0,history.replaceState(null,"",location.pathname+location.search);let n=[];try{n=await fo()}catch(t){Z("hE").textContent="Браузер не даёт хранить проекты: "+t.message+". Скачивай их файлом."}Z("hL").innerHTML='<button class="card new" id="new"><i>+</i><b>Создать новый проект</b><small>Дом, квартира, офис, склад</small></button>'+n.map(t=>`<article class="card" data-id="${Ye(t.id)}"><button class="go"><span class="im">${t.img?`<img src="${Ye(t.img)}" alt="">`:""}</span><b>${Ye(t.name)}</b><small>${Cn[t.kind]?.t||"Проект"}, изменён ${new Date(t.at).toLocaleDateString("ru-RU")}</small></button><div class="ca"><button data-h="copy">Копия</button><button data-h="file">Скачать</button><button data-h="del" class="bad">Удалить</button></div></article>`).join("")+`<a class="card demo" href="${Ye(oy)}"><span class="im"><img src="${Ye(window.DOM_HOUSE_IMG||"../og.jpg")}" alt=""></span><b>Дом Рустама</b><small>Готовый пример: можно пройтись</small></a>`,Z("new").onclick=()=>{Z("mk").hidden=!1,Z("mkN").value="",Id("house"),Z("mkN").focus()}}Z("hL").addEventListener("click",async n=>{let t=n.target.closest("article");if(!t)return;let e=t.dataset.id,i=n.target.closest("[data-h]");try{if(n.target.closest(".go"))return Ka(await mr(e));if(i?.dataset.h=="copy"&&(await ll(e),ja()),i?.dataset.h=="file"){let s=await mr(e);I.P=s,xs(await go(s),Qa("dom3d")),I.P=null}i?.dataset.h=="del"&&(i.dataset.sure?(await al(e),ja()):(i.dataset.sure=1,i.textContent="Точно удалить?",setTimeout(()=>{i.isConnected&&(delete i.dataset.sure,i.textContent="Удалить")},4e3)))}catch(s){I.toast(s.message,6e3)}});Z("hO").onclick=()=>Z("hF").click();Z("hF").onchange=async n=>{let t=n.target.files[0];if(n.target.value="",t)try{Ka(await cl(t))}catch(e){I.toast(e.message,6e3)}};var Gh="house",Id=n=>{Gh=n;for(let e of Z("mkK").children)e.setAttribute("aria-pressed",e.dataset.k==n);let t=Cn[n];Z("mkW").value=String(t.w).replace(".",","),Z("mkD").value=String(t.d).replace(".",","),Z("mkH").value=String(t.h).replace(".",",")};Z("mkK").innerHTML=Object.entries(Cn).map(([n,t])=>`<button type="button" data-k="${n}">${t.t}</button>`).join("");Z("mkK").onclick=n=>{let t=n.target.dataset.k;t&&Id(t)};Z("mkX").onclick=()=>Z("mk").hidden=!0;for(let n of document.querySelectorAll("[name=from]"))n.onchange=()=>Z("mkS").hidden=document.querySelector("[name=from]:checked").value!="box";Z("mkF").onsubmit=n=>{n.preventDefault();let t=Cn[Gh],e=document.querySelector("[name=from]:checked").value,i=di(Z("mkW")),s=di(Z("mkD")),r=di(Z("mkH"));if(!(r>=1.8&&r<=30))return I.toast("Высота этажа: от 1,8 до 30 м");if(e=="box"&&!(i>=1&&s>=1&&i<=500&&s<=500))return I.toast("Размеры коробки: от 1 до 500 м");let o=iu(Z("mkN").value.trim()||"Новый проект",Gh);o.floors[0].h=r,o.roof=t.roof,e=="box"&&su(o.floors[0],i,s,t.out),Z("mk").hidden=!0,Ka(o,e)};function Ka(n,t){if(!n){I.toast("Проект не открылся");return}Object.assign(I,{P:n,fi:0,sel:null,hist:[],redo:[],was:null,all:!1,seen3:!1,shut:!1}),I.opt.t=n.floors[0].walls.length?Cn[n.kind].inn:Cn[n.kind].out,Z("all").setAttribute("aria-pressed",!1),document.body.dataset.page="ed",Z("home").hidden=!0,Z("ed").hidden=!1,history.replaceState(null,"","#p="+n.id),I.mode="2d",I.setMode("2d"),I.setTool(t=="draw"?"under":n.floors[0].walls.length?"select":"wall"),fs()&&I.tool=="select"&&(I.shut=!0,Z("pan").hidden=!0),At.size(),At.fit(),I.save()}(async()=>{let n=/^#p=([\w-]{1,40})$/.exec(location.hash);if(n)try{let t=await mr(n[1]);if(t){Ka(t),window.__ready=1;return}}catch(t){console.warn("Проект не открылся: "+t.message)}await ja(),window.__ready=1})();window.DOM_SW&&isSecureContext&&"serviceWorker"in navigator&&(async()=>{try{let n=await navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}),t=()=>{n.waiting&&navigator.serviceWorker.controller&&(Z("upd").hidden=!1)};t(),n.addEventListener("updatefound",()=>{n.installing?.addEventListener("statechange",t)});let e=!1;navigator.serviceWorker.addEventListener("controllerchange",()=>e&&location.reload()),Z("upd").onclick=async()=>{I.P&&await I.save(),e=!0,n.waiting?.postMessage("go")}}catch(n){console.info("Без интернета работать не будет: "+n.message)}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
