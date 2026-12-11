// Cisim Atölyesi VR · İhsan Tahiroğlu'nun "Cisim Atölyesi 3D" çalışmasının çekirdeği (çokyüzlüler, açınım ağaçları,
// katlama matrisleri, ölçüler) aynı yazarın izniyle VR duvarına ve masasına uyarlandı.
import * as THREE from "three";
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
let PI_MODE = 3; export const setPi = v => { PI_MODE = v; };
const PIV = () => (PI_MODE === 3 ? 3 : 3.14), PIS = () => (PI_MODE === 3 ? "3" : "3,14");
const nf = x => { const r = Math.round(x * 100) / 100; return String(r).replace(".", ","); };
export const C = { taban: 0x0D9488, ust: 0x2DD4BF, yan: [0xF9735B, 0xF59E0B, 0x8B5CF6, 0x3B82F6, 0xEC4899, 0x22C55E, 0xEAB308, 0x06B6D4], ink: 0x1E293B, cut: [0xE11D48, 0x2563EB, 0x16A34A, 0xD97706, 0x9333EA, 0x0891B2, 0xDB2777, 0x65A30D, 0x7C3AED, 0xEA580C, 0x0D9488, 0x4338CA] };
const hex=c=>'#'+c.toString(16).padStart(6,'0');

/* ============ ÇOKYÜZLÜLER ============ */
const rect=(a,b)=>[[-a/2,-b/2],[a/2,-b/2],[a/2,b/2],[-a/2,b/2]];
const regPoly=(n,s)=>{const R=s/(2*Math.sin(Math.PI/n));return Array.from({length:n},(_,i)=>{const t=Math.PI/2+Math.PI/n+2*Math.PI*i/n;return [R*Math.cos(t),R*Math.sin(t)]})};
const rightTri=(a,b)=>{const cx=a/3,cz=b/3;return [[0-cx,0-cz],[a-cx,0-cz],[0-cx,b-cz]]};
const LET='ABCDEFGHIJKLMNOPRSTUVYZ';
function newell(P){const n=V3(0,0,0);for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];n.x+=(a.y-b.y)*(a.z+b.z);n.y+=(a.z-b.z)*(a.x+b.x);n.z+=(a.x-b.x)*(a.y+b.y)}return n}
function finishPoly(V,F,fname,vname,meta){const c=V.reduce((s,v)=>s.add(v),V3(0,0,0)).multiplyScalar(1/V.length);
 F=F.map(f=>{const P=f.map(i=>V[i]),n=newell(P),fc=P.reduce((s,v)=>s.add(v.clone()),V3(0,0,0)).multiplyScalar(1/P.length);return n.dot(fc.sub(c))<0?[...f].reverse():f});
 return {kind:'poly',V,F,fname,vname,center:c,meta}}
function prismPoly(pts,h,meta){const n=pts.length,V=[];pts.forEach(([x,z])=>V.push(V3(x,0,z)));pts.forEach(([x,z])=>V.push(V3(x,h,z)));
 const F=[[...Array(n).keys()],[...Array(n).keys()].map(i=>n+i)],fname=['Alt taban','Üst taban'];for(let i=0;i<n;i++){const j=(i+1)%n;F.push([i,j,n+j,n+i]);fname.push('Yan yüz '+(i+1))}
 const vname=[...Array(2*n).keys()].map(i=>LET[i]);return finishPoly(V,F,fname,vname,Object.assign({type:'prism',n,h},meta))}
function pyrPoly(pts,h,meta){const n=pts.length,V=pts.map(([x,z])=>V3(x,0,z));V.push(V3(0,h,0));
 const F=[[...Array(n).keys()]],fname=['Taban'];for(let i=0;i<n;i++)F.push([i,(i+1)%n,n]),fname.push('Yan yüz '+(i+1));
 const vname=[...Array(n).keys()].map(i=>LET[i]).concat(['T']);return finishPoly(V,F,fname,vname,Object.assign({type:'pyr',n,h},meta))}
const faceNormal=(P,f)=>newell(f.map(i=>P.V[i])).normalize();
const faceCenter=(P,f)=>f.reduce((s,i)=>s.add(P.V[i].clone()),V3(0,0,0)).multiplyScalar(1/f.length);
function polyEdges(P){const m=new Map();P.F.forEach((f,fi)=>f.forEach((a,k)=>{const b=f[(k+1)%f.length],key=a<b?a+'-'+b:b+'-'+a;if(!m.has(key))m.set(key,{a:Math.min(a,b),b:Math.max(a,b),faces:[]});m.get(key).faces.push(fi)}));return [...m.values()]}
function faceAdj(P){const A=new Map();polyEdges(P).forEach(e=>{if(e.faces.length===2){const[i,j]=e.faces;A.set(Math.min(i,j)+'-'+Math.max(i,j),[e.a,e.b])}});return A}
export function faceDesc(P,fi){const f=P.F[fi],pts=f.map(i=>P.V[i]),n=f.length,L=pts.map((p,k)=>p.distanceTo(pts[(k+1)%n])),area=newell(pts).length()/2;
 const eq=(x,y)=>Math.abs(x-y)<1e-6;let ad;
 if(n===3){ad=eq(L[0],L[1])&&eq(L[1],L[2])?'eşkenar üçgen':(eq(L[0],L[1])||eq(L[1],L[2])||eq(L[0],L[2]))?'ikizkenar üçgen':'üçgen';
  const s=[...L].sort((a,b)=>a-b);if(Math.abs(s[0]**2+s[1]**2-s[2]**2)<1e-6)ad=ad==='ikizkenar üçgen'?'ikizkenar dik üçgen':'dik üçgen'}
 else if(n===4){const sq=eq(L[0],L[1]);ad=sq?'kare':'dikdörtgen'}else ad=({5:'beşgen',6:'altıgen',8:'sekizgen'}[n]||n+'gen');
 if(n>4&&L.every(x=>eq(x,L[0])))ad='düzgün '+ad;
 const uniq=[...new Set(L.map(x=>nf(x)))];return {ad,L,area,n,dims:n===4?`${nf(L[0])} cm × ${nf(L[1])} cm`:uniq.map(x=>x+' cm').join(', ')}}
const DEF = { "Dik prizma": "Alt ve üst tabanları birbirine eş ve paralel çokgen, yan yüzleri tabanlara dik dikdörtgen olan cisim.", "Piramit": "Tabanı bir çokgen, yan yüzleri ortak bir tepe noktasında birleşen üçgenler olan cisim. Dik piramitte tepe noktası tabanın merkezinin tam üstündedir." };
export const SOLIDS={
 kup:{ad:'Küp',lv:7,grp:'Prizmalar',def:'Bütün yüzleri birbirine eş kare olan dikdörtgenler prizması. 6 yüz, 12 ayrıt, 8 köşe.',dims:[['a','Ayrıt (a)',1,10,4]],make:d=>prismPoly(rect(d.a,d.a),d.a,{box:[d.a,d.a,d.a]})},
 dprizma:{ad:'Dikdörtgenler prizması',lv:7,grp:'Prizmalar',def:DEF['Dik prizma']+' Tabanı dikdörtgendir; karşılıklı yüzleri eştir.',dims:[['a','En (a)',1,10,6],['b','Boy (b)',1,10,4],['c','Yükseklik (c)',1,10,3]],make:d=>prismPoly(rect(d.a,d.b),d.c,{box:[d.a,d.b,d.c]})},
 kprizma:{ad:'Kare prizma',lv:7,grp:'Prizmalar',def:'Tabanları kare olan dik prizma. Yan yüzleri birbirine eş dikdörtgenlerdir.',dims:[['a','Taban ayrıtı (a)',1,10,3],['h','Yükseklik (h)',1,10,6]],make:d=>prismPoly(rect(d.a,d.a),d.h,{box:[d.a,d.a,d.h]})},
 uprizma:{ad:'Üçgen dik prizma',lv:8,grp:'Prizmalar',def:DEF['Dik prizma']+' Burada tabanlar dik üçgendir.',dims:[['a','Dik kenar (a)',1,10,3],['b','Dik kenar (b)',1,10,4],['h','Yükseklik (h)',1,10,6]],make:d=>prismPoly(rightTri(d.a,d.b),d.h,{})},
 aprizma:{ad:'Altıgen dik prizma',lv:8,grp:'Prizmalar',def:DEF['Dik prizma']+' Tabanları düzgün altıgendir.',dims:[['a','Taban ayrıtı (a)',1,6,2],['h','Yükseklik (h)',1,10,5]],make:d=>prismPoly(regPoly(6,d.a),d.h,{})},
 dpiramit:{ad:'Dikdörtgen dik piramit',lv:8,grp:'Piramitler',def:DEF['Piramit']+' Tabanı dikdörtgendir.',dims:[['a','Taban eni (a)',1,10,6],['b','Taban boyu (b)',1,10,4],['h','Yükseklik (h)',1,10,5]],make:d=>pyrPoly(rect(d.a,d.b),d.h,{ab:[d.a,d.b]})},
 kpiramit:{ad:'Kare dik piramit',lv:8,grp:'Piramitler',def:DEF['Piramit']+' Tabanı karedir; dört yan yüzü birbirine eş ikizkenar üçgendir.',dims:[['a','Taban ayrıtı (a)',1,10,5],['h','Yükseklik (h)',1,10,6]],make:d=>pyrPoly(rect(d.a,d.a),d.h,{ab:[d.a,d.a]})},
 silindir:{ad:'Dik dairesel silindir',lv:8,grp:'Eğri yüzeyli',def:'Tabanları birbirine eş ve paralel iki daire, yanal yüzü tabanlara dik olan cisim. Köşesi yoktur.',dims:[['r','Yarıçap (r)',1,6,3],['h','Yükseklik (h)',1,10,6]],make:d=>({kind:'cyl',r:d.r,h:d.h})},
 koni:{ad:'Dik dairesel koni',lv:8,grp:'Eğri yüzeyli',def:'Tabanı daire olan, yanal yüzü tepe noktasında birleşen cisim. Tepe noktasını taban çemberine birleştiren doğru parçalarına ana doğru denir.',dims:[['r','Yarıçap (r)',1,6,3],['h','Yükseklik (h)',1,10,6]],make:d=>({kind:'cone',r:d.r,h:d.h})},
 kure:{ad:'Küre',lv:9,grp:'Eğri yüzeyli',def:'Uzayda bir noktaya (merkez) eşit uzaklıktaki noktaların oluşturduğu yüzey.',dims:[['r','Yarıçap (r)',1,6,4]],make:d=>({kind:'sphere',r:d.r})}};
export const SORDER=['kup','dprizma','kprizma','uprizma','aprizma','dpiramit','kpiramit','silindir','koni','kure'];
export function measures(k,d){const p=PIV(),ps=PIS(),R=[];const add=(lv,ad,form,sub,val,unit)=>R.push({lv,ad,form,sub,val,unit});
 if(['kup','dprizma','kprizma'].includes(k)){const a=d.a,b=k==='kup'?d.a:k==='kprizma'?d.a:d.b,c=k==='kup'?d.a:k==='kprizma'?d.h:d.c;
  add(7,'Taban alanı','a × b',`${a} × ${b}`,a*b,'cm²');
  if(k==='kup'){add(7,'Yüzey alanı','6 × a × a',`6 × ${a} × ${a}`,6*a*a,'cm²');add(7,'Hacim','a × a × a',`${a} × ${a} × ${a}`,a**3,'cm³')}
  else{add(7,'Yüzey alanı','2 × (a·b + a·c + b·c)',`2 × (${a}·${b} + ${a}·${c} + ${b}·${c})`,2*(a*b+a*c+b*c),'cm²');add(7,'Hacim','taban alanı × yükseklik',`${a*b} × ${c}`,a*b*c,'cm³')}
  add(7,'Hacim (litre)','1 dm³ = 1 L = 1000 cm³',`${a*b*c} cm³ ÷ 1000`,a*b*c/1000,'L');
  add(9,'Yüzey köşegeni (a×b yüzü)','√(a² + b²)',`√(${a*a} + ${b*b})`,Math.hypot(a,b),'cm');
  add(9,'Cisim köşegeni','√(a² + b² + c²)',`√(${a*a} + ${b*b} + ${c*c})`,Math.hypot(a,b,c),'cm')}
 else if(k==='uprizma'){const{a,b,h}=d,hy=Math.hypot(a,b),B=a*b/2;add(8,'Taban alanı (dik üçgen)','a × b ÷ 2',`${a} × ${b} ÷ 2`,B,'cm²');add(8,'Hacim','taban alanı × yükseklik',`${nf(B)} × ${h}`,B*h,'cm³');
  add(9,'Hipotenüs','√(a² + b²)',`√(${a*a} + ${b*b})`,hy,'cm');add(9,'Yüzey alanı','2 × taban + (a + b + hipotenüs) × h',`2 × ${nf(B)} + (${a} + ${b} + ${nf(hy)}) × ${h}`,2*B+(a+b+hy)*h,'cm²')}
 else if(k==='aprizma'){const{a,h}=d,B=6*Math.sqrt(3)/4*a*a;add(9,'Taban alanı (düzgün altıgen)','6 × (√3 ÷ 4) × a²',`6 × 0,433 × ${a*a}`,B,'cm²');add(8,'Yanal alan','6 × a × h',`6 × ${a} × ${h}`,6*a*h,'cm²');add(9,'Hacim','taban alanı × yükseklik',`${nf(B)} × ${h}`,B*h,'cm³')}
 else if(k==='dpiramit'||k==='kpiramit'){const a=d.a,b=k==='kpiramit'?d.a:d.b,h=d.h,ha=Math.hypot(h,b/2),hb=Math.hypot(h,a/2),ya=Math.hypot(h,a/2,b/2);
  add(8,'Taban alanı','a × b',`${a} × ${b}`,a*b,'cm²');add(9,'Yan ayrıt uzunluğu','√(h² + (a/2)² + (b/2)²)',`√(${h*h} + ${nf(a*a/4)} + ${nf(b*b/4)})`,ya,'cm');
  add(9,'Yan yüz yüksekliği (a kenarlı yüz)','√(h² + (b/2)²)',`√(${h*h} + ${nf(b*b/4)})`,ha,'cm');if(k==='dpiramit')add(9,'Yan yüz yüksekliği (b kenarlı yüz)','√(h² + (a/2)²)',`√(${h*h} + ${nf(a*a/4)})`,hb,'cm');
  add(9,'Yüzey alanı','a·b + a·hₐ + b·h_b',`${a*b} + ${a}·${nf(ha)} + ${b}·${nf(hb)}`,a*b+a*ha+b*hb,'cm²');add(9,'Hacim','taban alanı × h ÷ 3',`${a*b} × ${h} ÷ 3`,a*b*h/3,'cm³')}
 else if(k==='silindir'){const{r,h}=d;add(8,'Taban alanı','π × r²',`${ps} × ${r*r}`,p*r*r,'cm²');add(8,'Taban çevresi','2 × π × r',`2 × ${ps} × ${r}`,2*p*r,'cm');add(8,'Yanal alan','2 × π × r × h',`2 × ${ps} × ${r} × ${h}`,2*p*r*h,'cm²');
  add(8,'Yüzey alanı','2·π·r² + 2·π·r·h',`2·${ps}·${r*r} + 2·${ps}·${r}·${h}`,2*p*r*r+2*p*r*h,'cm²');add(8,'Hacim','taban alanı × yükseklik',`${ps} × ${r*r} × ${h}`,p*r*r*h,'cm³')}
 else if(k==='koni'){const{r,h}=d,L=Math.hypot(r,h);add(8,'Taban alanı','π × r²',`${ps} × ${r*r}`,p*r*r,'cm²');add(9,'Ana doğru (l)','√(r² + h²)',`√(${r*r} + ${h*h})`,L,'cm');add(9,'Yanal alan','π × r × l',`${ps} × ${r} × ${nf(L)}`,p*r*L,'cm²');
  add(9,'Yüzey alanı','π·r² + π·r·l',`${ps}·${r*r} + ${ps}·${r}·${nf(L)}`,p*r*r+p*r*L,'cm²');add(9,'Hacim','π × r² × h ÷ 3',`${ps} × ${r*r} × ${h} ÷ 3`,p*r*r*h/3,'cm³')}
 else if(k==='kure'){const{r}=d;add(9,'Çap','2 × r',`2 × ${r}`,2*r,'cm');add(9,'Yüzey alanı','4 × π × r²',`4 × ${ps} × ${r*r}`,4*p*r*r,'cm²');add(9,'Hacim','4 ÷ 3 × π × r³',`4 ÷ 3 × ${ps} × ${r**3}`,4/3*p*r**3,'cm³')}
 return R}
export function counts(k,S){if(S.kind==='poly'){const E=polyEdges(S).length;return {kose:S.V.length,ayrit:E,yuz:S.F.length}}return null}
export function rod(a,b,r,mat){const d=b.clone().sub(a),L=d.length();const g=new THREE.CylinderGeometry(r,r,L,10);const m=new THREE.Mesh(g,mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(V3(0,1,0),d.normalize());return m}
function dashed(a,b,r,mat,n){const g=new THREE.Group(),d=b.clone().sub(a);n=n||Math.max(4,Math.round(d.length()/(r*9)));for(let i=0;i<n;i++){const p=a.clone().add(d.clone().multiplyScalar(i/n)),q=a.clone().add(d.clone().multiplyScalar((i+.55)/n));g.add(rod(p,q,r,mat))}return g}
export function fanGeo(pts){const pos=[];for(let i=1;i<pts.length-1;i++)[pts[0],pts[i],pts[i+1]].forEach(p=>pos.push(p.x,p.y,p.z));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();return g}
const ring=(c,r,axisUp,tube,mat)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(r,tube,8,96),mat);t.position.copy(c);if(axisUp)t.rotation.x=Math.PI/2;return t};
export function faceColor(S,fi){if(S.meta.type==='prism')return fi===0?C.taban:fi===1?C.ust:C.yan[(fi-2)%C.yan.length];return fi===0?C.taban:C.yan[(fi-1)%C.yan.length]}
export function netPlan(P,treeEdges,root=0){const A=faceAdj(P),adj=new Map();treeEdges.forEach(([i,j])=>{(adj.get(i)||adj.set(i,[]).get(i)).push(j);(adj.get(j)||adj.set(j,[]).get(j)).push(i)});
 const order=[root],parent={[root]:-1},hinge={};for(let q=0;q<order.length;q++){const p=order[q];for(const c of adj.get(p)||[]){if(c in parent)continue;parent[c]=p;order.push(c);
  const sh=A.get(Math.min(p,c)+'-'+Math.max(p,c));if(!sh)throw new Error('komşu değil '+p+'-'+c);const p0=P.V[sh[0]].clone(),u=P.V[sh[1]].clone().sub(p0).normalize(),nP=faceNormal(P,P.F[p]),nC=faceNormal(P,P.F[c]);
  hinge[c]={p0,u,phi:Math.atan2(new THREE.Vector3().crossVectors(nC,nP).dot(u),nC.dot(nP))}}}
 return {order,parent,hinge,root}}
export function netMatrices(plan,t){const M={};M[plan.root]=new THREE.Matrix4();const T1=new THREE.Matrix4(),R1=new THREE.Matrix4(),T2=new THREE.Matrix4();
 for(const c of plan.order){if(c===plan.root)continue;const h=plan.hinge[c];T1.makeTranslation(h.p0.x,h.p0.y,h.p0.z);R1.makeRotationAxis(h.u,h.phi*(1-t));T2.makeTranslation(-h.p0.x,-h.p0.y,-h.p0.z);M[c]=M[plan.parent[c]].clone().multiply(T1).multiply(R1).multiply(T2)}return M}
let BOXNETS=null;
export function boxNets(){if(BOXNETS)return BOXNETS;const P=prismPoly(rect(1,1),1,{}),E=[...faceAdj(P).keys()].map(k=>k.split('-').map(Number)),m=E.length,cls=new Map();
 const sym=[(x,y)=>[x,y],(x,y)=>[-x,y],(x,y)=>[x,-y],(x,y)=>[-x,-y],(x,y)=>[y,x],(x,y)=>[-y,x],(x,y)=>[y,-x],(x,y)=>[-y,-x]];
 for(let mask=0;mask<(1<<m);mask++){let pc=0;for(let i=0;i<m;i++)if(mask>>i&1)pc++;if(pc!==5)continue;const tr=E.filter((_,i)=>mask>>i&1);
  const pa=[0,1,2,3,4,5];const f=x=>pa[x]===x?x:(pa[x]=f(pa[x]));let ok=true;for(const[a,b]of tr){const ra=f(a),rb=f(b);if(ra===rb){ok=false;break}pa[ra]=rb}if(!ok)continue;
  const plan=netPlan(P,tr,0),M=netMatrices(plan,0),cells=P.F.map((fc,fi)=>{const c=faceCenter(P,fc).applyMatrix4(M[fi]);return [Math.round(c.x),Math.round(c.z)]});
  let best=null;for(const s of sym){const pts=cells.map(([x,y])=>s(x,y)),mx=Math.min(...pts.map(p=>p[0])),my=Math.min(...pts.map(p=>p[1]));const key=pts.map(([x,y])=>(x-mx)+','+(y-my)).sort().join(';');if(!best||key<best)best=key}
  if(!cls.has(best))cls.set(best,{tree:tr,cells})}
 BOXNETS=[...cls.entries()].sort((a,b)=>a[0]<b[0]?-1:1).map(([key,v],i)=>({ad:'Açınım '+(i+1),tree:v.tree,cells:v.cells}));return BOXNETS}
export function prismTrees(n){const S=i=>2+i,chain=[];for(let i=0;i<n-1;i++)chain.push([S(i),S(i+1)]);
 return [{ad:'Şerit',tree:[[0,S(0)],[1,S(0)],...chain]},{ad:'Çiçek',tree:[...Array(n).keys()].map(i=>[0,S(i)]).concat([[1,S(0)]])},{ad:'Zikzak',tree:[[0,S(0)],...chain,[1,S(Math.floor(n/2))]]}]}
export function pyrTrees(n){const T=i=>1+i,chain=[];for(let i=0;i<n-1;i++)chain.push([T(i),T(i+1)]);const mix=[];for(let i=0;i<n;i+=2){mix.push([0,T(i)]);if(i+1<n)mix.push([T(i),T(i+1)])}
 return [{ad:'Yıldız',tree:[...Array(n).keys()].map(i=>[0,T(i)])},{ad:'Zincir',tree:[[0,T(0)],...chain]},{ad:'Karma',tree:mix}]}

// Eğri yüzeyli cisimlerin açınımı (silindir, koni) — kaynak: Cisim Atölyesi 3D
export function buildCurvedNet(S,outer,NET,MAT){const r=S.r,h=S.h,frame=new THREE.Group(),align=new THREE.Group();frame.rotation.x=-Math.PI/2;align.add(frame);outer.add(align);const pk=[];
 const em=new THREE.MeshStandardMaterial({color:C.ink});
 if(S.kind==='cyl'){const W=2*Math.PI*r,seg=96,geo=new THREE.PlaneGeometry(W,h,seg,1);const base=geo.attributes.position.array.slice();const side=new THREE.Mesh(geo,MAT(C.yan[0],{opacity:.93}));side.userData={type:'part',p:'yan'};frame.add(side);pk.push(side);
  const lid=(y0,sgn,col,p)=>{const piv=new THREE.Group();piv.position.set(0,y0,0);frame.add(piv);const m=new THREE.Mesh(new THREE.CircleGeometry(r,72),MAT(col,{opacity:.93}));m.position.set(0,sgn*r,0);m.userData={type:'part',p};piv.add(m);pk.push(m);const rg=new THREE.Mesh(new THREE.TorusGeometry(r,Math.max(.02,r*.012),6,72),em);rg.position.copy(m.position);piv.add(rg);return piv};
  const lb=lid(0,-1,C.taban,'alt'),lt=lid(h,1,C.ust,'ust');const Q1=new THREE.Quaternion().setFromUnitVectors(V3(0,0,-1),V3(0,1,0)),I=new THREE.Quaternion();
  NET.obj.update=t=>{const a=geo.attributes.position;for(let i=0;i<a.count;i++){const s=base[i*3],y=base[i*3+1]+h/2;if(t<.001)a.setXYZ(i,s,y,0);else{const R=r/t,an=s/R;a.setXYZ(i,R*Math.sin(an),y,R*(1-Math.cos(an)))}}a.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();
   lb.rotation.x=-Math.PI/2*t;lt.rotation.x=Math.PI/2*t;align.quaternion.copy(I).slerp(Q1,Math.max(0,(t-.55)/.45))}}
 else{const L=Math.hypot(r,h),Phi=2*Math.PI*r/L,sr=48,sa=96,geo=new THREE.BufferGeometry(),pos=new Float32Array((sr+1)*(sa+1)*3),idx=[];
  for(let i=0;i<sr;i++)for(let j=0;j<sa;j++){const a=i*(sa+1)+j,b=a+1,c=a+sa+1,d=c+1;idx.push(a,c,b,b,c,d)}geo.setIndex(idx);geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const side=new THREE.Mesh(geo,MAT(C.yan[1],{opacity:.93}));side.userData={type:'part',p:'yan'};frame.add(side);pk.push(side);
  const A=V3(L,0,0),piv=new THREE.Group();piv.position.copy(A);frame.add(piv);const lidm=new THREE.Mesh(new THREE.CircleGeometry(r,72),MAT(C.taban,{opacity:.93}));lidm.position.set(r,0,0);lidm.userData={type:'part',p:'alt'};piv.add(lidm);pk.push(lidm);
  const rg=new THREE.Mesh(new THREE.TorusGeometry(r,Math.max(.02,r*.012),6,72),em);rg.position.set(r,0,0);piv.add(rg);
  const g=V3(1,0,0),n=V3(0,0,1),sa1=r/L,ca1=Math.sqrt(1-sa1*sa1),beta=Math.atan2(-ca1,-sa1);
  const a1=g.clone().multiplyScalar(ca1).add(n.clone().multiplyScalar(sa1)),a1w=a1.clone().applyAxisAngle(V3(1,0,0),-Math.PI/2),Q1=new THREE.Quaternion().setFromUnitVectors(a1w.normalize(),V3(0,-1,0)),I=new THREE.Quaternion();
  NET.obj.update=t=>{const k=1+t*(L/r-1),sa=1/k,ca=Math.sqrt(Math.max(0,1-sa*sa)),ax=g.clone().multiplyScalar(ca).add(n.clone().multiplyScalar(sa)),bx=g.clone().sub(ax.clone().multiplyScalar(ca)).multiplyScalar(1/sa),cx=new THREE.Vector3().crossVectors(ax,bx);
   let q=0;for(let i=0;i<=sr;i++){const rho=L*i/sr;for(let j=0;j<=sa_;j++){const ph=-Phi/2+Phi*j/sa_,ps=ph*k,v=ax.clone().multiplyScalar(ca).add(bx.clone().multiplyScalar(sa*Math.cos(ps))).add(cx.clone().multiplyScalar(sa*Math.sin(ps))).multiplyScalar(rho);pos[q++]=v.x;pos[q++]=v.y;pos[q++]=v.z}}
   geo.attributes.position.needsUpdate=true;geo.computeVertexNormals();geo.computeBoundingBox();geo.computeBoundingSphere();piv.rotation.y=beta*t;align.quaternion.copy(I).slerp(Q1,Math.max(0,(t-.55)/.45))};const sa_=sa}
 NET.obj.pickables=pk;NET.obj.R=Math.max(r,h)}
