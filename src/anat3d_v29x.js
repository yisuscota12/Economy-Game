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
  // Esqueleto: cráneo, columna, clavículas, pelvis, costillas y extremidades
  const skull=new T.Mesh(new T.SphereGeometry(0.13,24,18),boneM);skull.scale.set(0.9,1.1,1);skull.position.set(0,1.5,0);G.add(skull);
  G.add(v29xBone(T,V(0,1.36,0),V(0,1.22,0),0.035,boneM));
  G.add(v29xBone(T,V(0,1.22,0),V(0,-0.2,0),0.03,boneM));
  G.add(v29xBone(T,V(-0.28,1.2,0.02),V(0.28,1.2,0.02),0.02,boneM));
  const pelvis=new T.Mesh(new T.SphereGeometry(0.2,20,14),boneM);pelvis.scale.set(1.1,0.6,0.6);pelvis.position.set(0,0.02,0);G.add(pelvis);
  for(let k=0;k<6;k++){
    const ring=new T.Mesh(new T.TorusGeometry(0.2-k*0.004,0.011,6,40),boneM);
    ring.rotation.x=Math.PI/2;ring.scale.set(1,1,0.72);ring.position.set(0,1.02-k*0.1,0);G.add(ring);
  }
  for(const sx of [-1,1]){
    G.add(v29xBone(T,V(sx*0.2,1.2,0),V(sx*0.42,0.8,0),0.035,boneM));
    G.add(v29xBone(T,V(sx*0.42,0.8,0),V(sx*0.52,0.45,0),0.03,boneM));
    G.add(v29xBone(T,V(sx*0.1,0,0),V(sx*0.12,-0.7,0),0.05,boneM));
    G.add(v29xBone(T,V(sx*0.12,-0.7,0),V(sx*0.12,-1.3,0),0.04,boneM));
  }
  // Órganos (posiciones derivadas de la vista 2D: X=(x-120)/100, Y=(150-y)/100)
  const sph=(r,w,h)=>new T.SphereGeometry(r,w,h);
  v29xOrgan(T,G,'brain',sph(0.5,24,18),0xc98aa0,[0,1.44,0],[0.2,0.14,0.18]);
  v29xOrgan(T,G,'thyroid',sph(0.5,16,10),0xd9825a,[0,0.94,0.1],[0.13,0.04,0.04]);
  v29xOrgan(T,G,'lungL',sph(0.5,24,20),0xc76b76,[-0.22,0.34,0],[0.17,0.3,0.12]);
  v29xOrgan(T,G,'lungR',sph(0.5,24,20),0xc76b76,[0.22,0.34,0],[0.17,0.3,0.12]);
  v29xOrgan(T,G,'heart',sph(0.5,28,22),0xa8232c,[0.06,0.22,0.05],[0.16,0.18,0.13]);
  v29xOrgan(T,G,'stomach',sph(0.5,24,18),0xd99a8a,[-0.1,-0.16,0.05],[0.12,0.1,0.09]);
  v29xOrgan(T,G,'liver',sph(0.5,24,18),0x8a4a32,[-0.26,-0.08,0.03],[0.22,0.1,0.12]);
  v29xOrgan(T,G,'spleen',sph(0.5,16,14),0x8f4f80,[0.28,-0.08,0],[0.07,0.1,0.06]);
  v29xOrgan(T,G,'kidL',sph(0.5,18,14),0x8a2e22,[-0.19,0.16,-0.04],[0.08,0.15,0.05]);
  v29xOrgan(T,G,'kidR',sph(0.5,18,14),0x8a2e22,[0.14,0.14,-0.04],[0.08,0.15,0.05]);
  // Intestino: tubo en asas
  const pts=[];for(let i=0;i<=12;i++){const th=i/12*Math.PI*3;pts.push(V(0.13*Math.cos(th)*(1-i/26),-0.36+0.03*Math.sin(th*2),0.05+0.02*Math.sin(th)));}
  const gut=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),90,0.03,8,false),new T.MeshStandardMaterial({color:0xe88aa0,roughness:0.5}));
  G.add(gut);V29X.organs.gut={m:gut,base:new T.Color(0xe88aa0),s:[1,1,1]};
  V29X.S=S;V29X.cam=cam;V29X.G=G;
  return {S,cam,G};
}
function v29xColorize(T){
  const hc=new T.Color(v29aHealthCol(v29xVal()));
  for(const k in V29X.organs){const o=V29X.organs[k];o.m.traverse(c=>{if(c.isMesh&&c.material)c.material.color.copy(o.base).lerp(hc,0.6);});}
}
// Corazón real (NIH 3D, dominio público; ver assets en three/heart.glb). Si falla, queda el corazón generado.
async function v29xLoadHeart(T){
  const L=await import('./three/GLTFLoader.js');
  const md=await import('./three/meshopt_decoder.module.js');
  const loader=new L.GLTFLoader();loader.setMeshoptDecoder(md.MeshoptDecoder);
  // El modelo va en un .js (base64) porque el artefacto no admite .glb como archivo adjunto.
  if(!window.V29X_HEART_B64){await new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='./three/heart_b64.js';sc.onload=res;sc.onerror=rej;document.head.appendChild(sc);});}
  const bin=Uint8Array.from(atob(window.V29X_HEART_B64),c=>c.charCodeAt(0));
  const gltf=await new Promise((res,rej)=>loader.parse(bin.buffer,'',res,rej));
  const box=new T.Box3().setFromObject(gltf.scene);
  const size=box.getSize(new T.Vector3());const center=box.getCenter(new T.Vector3());
  const k=0.34/Math.max(size.x,size.y,size.z);
  const grp=new T.Group();grp.add(gltf.scene);
  grp.scale.setScalar(k);
  grp.position.set(0.06,0.22,0.05).sub(center.multiplyScalar(k));
  const old=V29X.organs.heart;
  if(old&&old.m.parent)old.m.parent.remove(old.m);
  V29X.G.add(grp);
  V29X.organs.heart={m:grp,base:new T.Color(0xa8232c),s:[k,k,k]};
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
  for(const k of ['lungL','lungR']){const o=V29X.organs[k];o.m.scale.set(o.s[0]*(1+0.04*br),o.s[1]*(1+0.05*br),o.s[2]*(1+0.04*br));}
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
