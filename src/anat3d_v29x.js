// Vista 3D del cuerpo (three.js, cargado bajo demanda desde ./three/three.module.min.js).
// Los órganos y el esqueleto son geometría generada por código: no se usan modelos de terceros.
// Si three.js no carga, la vista 2D sigue funcionando.
const V29X={THREE:null,loading:false,box:null,btn:null,renderer:null,scene:null,cam:null,G:null,organs:{},drag:null,rot:0,running:false,pitch:0.08};
function v29xVal(){return (typeof P!=='undefined'&&P&&P.s)?P.s.salud:50;}
async function v29xLoad(){
  if(V29X.THREE)return V29X.THREE;
  V29X.THREE=await import('./three/three.module.min.js');
  return V29X.THREE;
}
function v29xBone(T,a,b,r,mat){
  const d=new T.Vector3().subVectors(b,a);const len=d.length();
  const m=new T.Mesh(new T.CylinderGeometry(r,r,len,10),mat);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());
  return m;
}
function v29xOrgan(T,G,name,geo,hex,pos,sc){
  const mat=new T.MeshStandardMaterial({color:hex,roughness:0.5,metalness:0});
  const m=new T.Mesh(geo,mat);
  m.position.set(pos[0],pos[1],pos[2]);
  m.scale.set(sc[0],sc[1],sc[2]);
  G.add(m);
  V29X.organs[name]={m,base:new T.Color(hex),s:sc.slice()};
  return m;
}
function v29xBuild(T){
  const S=new T.Scene();
  const cam=new T.PerspectiveCamera(32,1,0.1,50);
  cam.position.set(0,0.35,5.3);cam.lookAt(0,0.2,0);
  S.add(new T.AmbientLight(0xffffff,0.55));
  const dl=new T.DirectionalLight(0xffffff,1.1);dl.position.set(2,3,4);S.add(dl);
  S.add(new T.HemisphereLight(0xdde8ff,0x202030,0.4));
  const G=new T.Group();S.add(G);
  V29X.organs={};
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const boneM=new T.MeshStandardMaterial({color:0xd9d2b8,roughness:0.85,metalness:0});
  const SK=new T.Group();G.add(SK);V29X.SK=SK;
  // Esqueleto: cráneo, columna, clavículas, pelvis, costillas y extremidades
  const skull=new T.Mesh(new T.SphereGeometry(0.13,24,18),boneM);skull.scale.set(0.9,1.1,1);skull.position.set(0,1.5,0);SK.add(skull);
  SK.add(v29xBone(T,V(0,1.36,0),V(0,1.22,0),0.035,boneM));
  SK.add(v29xBone(T,V(0,1.22,0),V(0,-0.2,0),0.03,boneM));
  SK.add(v29xBone(T,V(-0.28,1.2,0.02),V(0.28,1.2,0.02),0.02,boneM));
  const pelvis=new T.Mesh(new T.SphereGeometry(0.2,20,14),boneM);pelvis.scale.set(1.1,0.6,0.6);pelvis.position.set(0,0.02,0);SK.add(pelvis);
  for(let k=0;k<6;k++){
    const ring=new T.Mesh(new T.TorusGeometry(0.2-k*0.004,0.011,6,40),boneM);
    ring.rotation.x=Math.PI/2;ring.scale.set(1,1,0.72);ring.position.set(0,1.02-k*0.1,0);SK.add(ring);
  }
  for(const sx of [-1,1]){
    SK.add(v29xBone(T,V(sx*0.2,1.2,0),V(sx*0.42,0.8,0),0.035,boneM));
    SK.add(v29xBone(T,V(sx*0.42,0.8,0),V(sx*0.52,0.45,0),0.03,boneM));
    SK.add(v29xBone(T,V(sx*0.1,0,0),V(sx*0.12,-0.7,0),0.05,boneM));
    SK.add(v29xBone(T,V(sx*0.12,-0.7,0),V(sx*0.12,-1.3,0),0.04,boneM));
  }
  // Órganos (posiciones derivadas de la vista 2D: X=(x-120)/100, Y=(150-y)/100)
  const sph=(r,w,h)=>new T.SphereGeometry(r,w,h);
  // Posiciones y tamaños aproximados de un adulto de 1.75 m (1 m = 1.71 unidades; el esqueleto mide 3.0).
  // La escala de una esfera de radio 0.5 es 2 × radio. Colores de tejido sano; el tinte de salud se aplica encima.
  v29xOrgan(T,G,'brain',sph(0.5,24,18),0xe3b8c0,[0,1.47,-0.01],[0.22,0.18,0.2]);
  v29xOrgan(T,G,'thyroid',sph(0.5,16,10),0x8c3b2e,[0,1.13,0.05],[0.09,0.04,0.04]);
  v29xOrgan(T,G,'lungL',sph(0.5,24,20),0xc76b76,[-0.15,0.95,0],[0.13,0.26,0.11]);
  v29xOrgan(T,G,'lungR',sph(0.5,24,20),0xc76b76,[0.15,0.95,0],[0.13,0.26,0.11]);
  v29xOrgan(T,G,'heart',sph(0.5,28,22),0xa8232c,[0.05,0.79,0.04],[0.2,0.2,0.16]);
  v29xOrgan(T,G,'stomach',sph(0.5,24,18),0xd9a79f,[0.14,0.45,0.05],[0.34,0.16,0.14]);
  v29xOrgan(T,G,'liver',sph(0.5,24,18),0x6b2e22,[-0.17,0.54,0.02],[0.42,0.26,0.24]);
  v29xOrgan(T,G,'spleen',sph(0.5,16,14),0x6e2b3f,[0.25,0.52,-0.06],[0.19,0.1,0.07]);
  v29xOrgan(T,G,'pancreas',sph(0.5,20,12),0xe3c79a,[0.02,0.36,-0.02],[0.26,0.07,0.06]);
  v29xOrgan(T,G,'kidL',sph(0.5,18,14),0x7a2b1d,[-0.086,0.36,-0.06],[0.07,0.18,0.1]);
  v29xOrgan(T,G,'kidR',sph(0.5,18,14),0x7a2b1d,[0.086,0.36,-0.06],[0.07,0.18,0.1]);
  v29xOrgan(T,G,'adrL',sph(0.5,12,8),0xd9b44a,[-0.075,0.46,-0.05],[0.05,0.07,0.03]);
  v29xOrgan(T,G,'adrR',sph(0.5,12,8),0xd9b44a,[0.075,0.46,-0.05],[0.05,0.07,0.03]);
  v29xOrgan(T,G,'bladder',sph(0.5,16,12),0xe6dca0,[0,-0.07,0.02],[0.12,0.1,0.1]);
  // Intestino delgado y colon: asas en zigzag dentro del abdomen inferior
  const pts=[];for(let i=0;i<=36;i++){const t=i/36;pts.push(V(0.18*Math.sin(t*Math.PI*3),0.2+0.06*Math.cos(t*Math.PI*5),0.06));}
  const gut=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),160,0.035,8,false),new T.MeshStandardMaterial({color:0xe9b3ab,roughness:0.5}));
  G.add(gut);V29X.organs.gut={m:gut,base:new T.Color(0xe9b3ab),s:[1,1,1]};
  V29X.S=S;V29X.cam=cam;V29X.G=G;
  return {S,cam,G};
}
function v29xColorize(T){
  const hc=new T.Color(v29aHealthCol(v29xVal()));
  for(const k in V29X.organs){const o=V29X.organs[k];o.m.traverse(c=>{if(c.isMesh&&c.material)c.material.color.copy(o.base).lerp(hc,0.18);});}
}
// Carga un GLB embebido en base64 (three/<name>_b64.js) con GLTFLoader y decodificador meshopt.
async function v29xParseB64(T,varName,file){
  const L=await import('./three/GLTFLoader.js');
  const md=await import('./three/meshopt_decoder.module.js');
  const loader=new L.GLTFLoader();loader.setMeshoptDecoder(md.MeshoptDecoder);
  if(!window[varName]){await new Promise((res,rej)=>{const sc=document.createElement('script');sc.src=file;sc.onload=res;sc.onerror=rej;document.head.appendChild(sc);});}
  const bin=Uint8Array.from(atob(window[varName]),c=>c.charCodeAt(0));
  return new Promise((res,rej)=>loader.parse(bin.buffer,'',res,rej));
}
// Normaliza un modelo a una altura objetivo y lo centra en 'at'.
function v29xFit(T,gltf,h,at){
  const box=new T.Box3().setFromObject(gltf.scene);
  const size=box.getSize(new T.Vector3());const center=box.getCenter(new T.Vector3());
  const k=h/Math.max(size.x,size.y,size.z);
  const grp=new T.Group();grp.add(gltf.scene);
  grp.scale.setScalar(k);
  grp.position.set(at[0],at[1],at[2]).sub(center.multiplyScalar(k));
  return {grp,k};
}
// Corazón real (NIH 3D, dominio público). Si falla, queda el corazón generado.
async function v29xLoadHeart(T){
  const gltf=await v29xParseB64(T,'V29X_HEART_B64','./three/heart_b64.js');
  const {grp,k}=v29xFit(T,gltf,0.21,[0.05,0.79,0.04]);
  const old=V29X.organs.heart;
  if(old&&old.m.parent)old.m.parent.remove(old.m);
  V29X.G.add(grp);
  V29X.organs.heart={m:grp,base:new T.Color(0xa8232c),s:[k,k,k]};
}
// Esqueleto real (NIH 3D 3DPX-016838, CC BY 4.0). Reemplaza los huesos generados por código.
async function v29xLoadSkel(T){
  const gltf=await v29xParseB64(T,'V29X_SKEL_B64','./three/skeleton_b64.js');
  const {grp}=v29xFit(T,gltf,3.0,[0,0.15,0]);
  grp.traverse(c=>{if(c.isMesh&&c.material){c.material=c.material.clone();c.material.color.set(0xd9d2b8);}});
  if(V29X.SK&&V29X.SK.parent)V29X.SK.parent.remove(V29X.SK);
  V29X.G.add(grp);
}
// Pulmón real (NIH 3D 3DPX-021008, Visible Human, CC BY 4.0): se usa un lado y su reflejo para el otro.
async function v29xLoadLungs(T){
  const gltf=await v29xParseB64(T,'V29X_LUNGS_B64','./three/lungs_b64.js');
  const {grp,k}=v29xFit(T,gltf,0.44,[-0.09,0.8,0]);
  for(const n of ['lungL','lungR']){const o=V29X.organs[n];if(o&&o.m.parent)o.m.parent.remove(o.m);delete V29X.organs[n];}
  const right=grp.clone();right.position.x=0.12;right.scale.x=-k;
  V29X.G.add(grp);V29X.G.add(right);
  V29X.organs.lungL={m:grp,base:new T.Color(0xc76b76),s:[k,k,k]};
  V29X.organs.lungR={m:right,base:new T.Color(0xc76b76),s:[-k,k,k]};
}
function v29xFrame(t){
  const T=V29X.THREE,val=v29xVal();
  const hb=(typeof P!=='undefined'&&P&&P.s)?{est:P.s.est??50,resp:P.s.resp??val}:{est:50,resp:val};
  if(!V29X.drag)V29X.rot+=0.004;
  V29X.G.rotation.y=V29X.rot;
  // Latido del corazón y respiración de los pulmones
  const hb2=V29X.organs.heart;
  const bpm=62+(100-val)*0.4+(100-hb.est)*0.2;const ph=(t/60000*bpm)%1;const p=Math.max(0,1-ph*4);
  const hs=hb2.s;hb2.m.scale.set(hs[0]*(1+0.08*p),hs[1]*(1+0.08*p),hs[2]*(1+0.08*p));
  const rate=14+(100-hb.resp)*0.12;const phr=(t/60000*rate)%1;const br=0.5-0.5*Math.cos(2*Math.PI*phr);
  for(const k of ['lungL','lungR']){const o=V29X.organs[k];if(!o)continue;o.m.scale.set(o.s[0]*(1+0.04*br),o.s[1]*(1+0.05*br),o.s[2]*(1+0.04*br));}
  v29xColorize(T);
  V29X.renderer.render(V29X.S,V29X.cam);
}
function v29xLoop(t){
  if(!V29X.running)return;
  const box=V29X.box;
  if(!box||!document.body.contains(box)){V29X.running=false;return;}
  const w=box.clientWidth||300;
  if(V29X.renderer.domElement.width!==Math.round(w*V29X.renderer.getPixelRatio())){V29X.renderer.setSize(w,340,false);V29X.cam.aspect=w/340;V29X.cam.updateProjectionMatrix();}
  v29xFrame(t);
  requestAnimationFrame(v29xLoop);
}
async function v29xShow(){
  const cv=document.getElementById('v29aCanvas');if(!cv)return;
  const b=V29X.btn;
  if(V29X.box){V29X.box.style.display='block';cv.style.display='none';V29X.running=true;requestAnimationFrame(v29xLoop);if(b)b.textContent='Vista 2D';return;}
  if(V29X.loading)return;
  V29X.loading=true;if(b)b.textContent='Cargando 3D…';
  try{
    const T=await v29xLoad();
    const box=document.createElement('div');box.style.cssText='width:100%;height:340px;position:relative;touch-action:none;';
    cv.parentNode.insertBefore(box,cv.nextSibling);
    const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2));r.setSize(box.clientWidth||300,340,false);
    box.appendChild(r.domElement);
    V29X.box=box;V29X.renderer=r;v29xBuild(T);
    r.domElement.style.width='100%';r.domElement.style.height='340px';
    V29X.cam.aspect=(box.clientWidth||300)/340;V29X.cam.updateProjectionMatrix();
    box.addEventListener('pointerdown',e=>{V29X.drag={x:e.clientX};});
    window.addEventListener('pointermove',e=>{if(V29X.drag){V29X.rot+=(e.clientX-V29X.drag.x)*0.01;V29X.drag.x=e.clientX;}});
    window.addEventListener('pointerup',()=>{V29X.drag=null;});
    v29xLoadHeart(T).catch(()=>{});
    v29xLoadSkel(T).catch(()=>{});
    v29xLoadLungs(T).catch(()=>{});
    cv.style.display='none';V29X.running=true;requestAnimationFrame(v29xLoop);
    if(b)b.textContent='Vista 2D';
  }catch(err){
    if(b)b.textContent='Vista 3D no disponible';
    V29X.loadError=String(err&&err.message||err);
  }finally{V29X.loading=false;}
}
function v29xHide(){
  const cv=document.getElementById('v29aCanvas');
  if(V29X.box)V29X.box.style.display='none';
  if(cv)cv.style.display='';
  V29X.running=false;
  if(V29X.btn)V29X.btn.textContent='Vista 3D';
}
function v29xAddBtn(){
  const cv=document.getElementById('v29aCanvas');
  if(!cv||V29X.btn)return;
  const b=document.createElement('button');
  b.textContent='Vista 3D';b.style.cssText='margin:6px 0;padding:6px 12px;border-radius:12px;border:1px solid #3a4a5c;background:#1b2636;color:#e6edf6;font-size:13px;';
  b.onclick=()=>{if(V29X.box&&V29X.box.style.display!=='none')v29xHide();else v29xShow();};
  cv.parentNode.insertBefore(b,cv);
  V29X.btn=b;
}
// Se engancha a la inserción de la vista 2D (asignación, sin redeclarar)
const _v29xIns=v29aInsert;
v29aInsert=function(b){_v29xIns(b);v29xAddBtn();};
