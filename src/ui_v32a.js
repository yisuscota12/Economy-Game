/* ===== v3.2a: PROTOTIPO de Tierra 3D (girar, acercar, nombres, ciudades y tocar una provincia). Lienzo y contexto WebGL propios:
   el mapa plano no se toca y, con el globo cerrado, no corre nada. Interruptor: botón 🌍 junto al zoom. ===== */
(function(){
const R5=[1,.9986,.9954,.99,.9822,.973,.96,.9427,.9216,.8962,.8679,.835,.7986,.7597,.7186,.6732,.6213,.5722,.5322]; /* Robinson X cada 5° */
/* y del mapa (px) cada 5° de -90 a 90 (raw/latfit.json, la misma proyección con la que se dibujó) */
const YPX=[2058.25, 2033.44, 1995.33, 1947.77, 1895.74, 1840.5, 1782.66, 1722.75, 1661.17, 1598.35, 1534.69, 1470.52, 1406.14, 1341.76, 1277.38, 1213.0, 1148.62, 1084.24, 1019.86, 955.48, 891.09, 826.71, 762.33, 697.95, 633.57, 569.19, 505.02, 441.36, 378.54, 316.96, 257.05, 199.21, 143.97, 91.94, 44.39, 6.28, -18.54];
let box=null,cv,gl,u,raf=0,lon=-100,lat=22,zoom=1,spin=1,idle=0,dirty=1,fr=0,ft=0;
const FS=`precision highp float;uniform sampler2D uId,uRel,uLut,uPr;uniform vec2 uView,uRot,uLutN;uniform float uR,uSel,uZ;
const float W=${MW}.,H=${MH}.,PI=3.14159265;
vec4 row(float i){return texture2D(uPr,vec2((i+.5)/37.,.5));}
float w16(vec2 c){return floor(c.x*255.+.5)*256.+floor(c.y*255.+.5);}
vec2 toMap(float la,float lo){float t=clamp((la+90.)/5.,0.,35.999),i=floor(t),f=t-i;vec4 a=row(i),b=row(i+1.);
 float y=mix(w16(a.rg),w16(b.rg),f)/16.-256.,k=mix(w16(a.ba),w16(b.ba),f)/65535.;return vec2(W*.5*(1.+k*lo/180.),y);}
float idAt(vec2 m){if(m.x<0.||m.y<0.||m.x>=W||m.y>=H)return 0.;vec4 c=texture2D(uId,(floor(m)+.5)/vec2(W,H));return floor(c.r*255.+.5)+floor(c.g*255.+.5)*256.;}
vec3 col(float i){return texture2D(uLut,(vec2(mod(i,uLutN.x),floor(i/uLutN.x))+.5)/uLutN).rgb;}
void main(){vec2 p=(gl_FragCoord.xy-uView*.5)/uR;float r2=dot(p,p);
 if(r2>1.){float g=exp(-(sqrt(r2)-1.)*18.);gl_FragColor=vec4(mix(vec3(.02,.04,.09),vec3(.25,.55,.95),g*.8),1.);return;}
 float z=sqrt(1.-r2),a=uRot.y,cy=cos(a),sy=sin(a);
 float yy=p.y*cy+z*sy,zz=z*cy-p.y*sy;
 float la=degrees(asin(clamp(yy,-1.,1.))),lo=degrees(atan(p.x,zz))+uRot.x;lo=mod(lo+180.,360.)-180.;
 vec2 m=toMap(la,lo);vec3 rel=texture2D(uRel,clamp(m/vec2(W,H),0.,1.)).rgb;
 if(m.y<0.||m.y>=H)rel=la>0.?vec3(.82,.88,.92):vec3(.9,.93,.95);
 vec3 c=rel;float id=idAt(m);
 if(id>.5){vec3 o=col(id);c=mix(rel,o*(.5+.75*dot(rel,vec3(.3,.59,.11))),.58);
  float e=max(.75,57.3*(W/360.)/uR*.65),nb=0.,pv=0.;
  for(int k=0;k<4;k++){vec2 d=k==0?vec2(e,0.):k==1?vec2(-e,0.):k==2?vec2(0.,e):vec2(0.,-e);float n=idAt(m+d);
   if(n>.5&&n!=id){pv+=.25;if(distance(col(n),o)>.02)nb+=.25;}}
  c=mix(c,vec3(.05,.06,.08),clamp(nb*2.,0.,.8));c*=1.-clamp(pv*uZ,0.,.35);
  if(abs(id-uSel)<.5)c=mix(c,vec3(1.,.9,.3),.6);}
 c*=.45+.62*z;c+=vec3(.18,.4,.75)*pow(1.-z,3.);
 gl_FragColor=vec4(c,1.);}`;
function tex(unit,src,filter,w,h){const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
  for(const [k,v] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,filter],[gl.TEXTURE_MAG_FILTER,filter]])gl.texParameteri(gl.TEXTURE_2D,k,v);
  if(w)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,src);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);}
async function setup(){
  gl=cv.getContext('webgl',{antialias:false,alpha:false});if(!gl||gl.getParameter(gl.MAX_TEXTURE_SIZE)<MW)throw new Error('sin WebGL');
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);
  if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(pr));gl.useProgram(pr);
  const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
  const a=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
  const [idImg,relImg]=await Promise.all([ID_IMG||loadImg(ID_PNG),loadImg(REL_IMG)]);
  const small=document.createElement('canvas');small.width=2048;small.height=Math.round(2048*MH/MW);small.getContext('2d').drawImage(relImg,0,0,small.width,small.height);
  tex(0,idImg,gl.NEAREST);tex(1,small,gl.LINEAR);
  const lut=new Uint8Array(LUTW*LUTH*4);for(const id in G.regions){const c=rgbOf(G.nations[(G.occ&&G.occ[id])||G.regions[id].o].color),j=RG[id].i*4;lut.set([c[0],c[1],c[2],255],j);}
  tex(2,lut,gl.NEAREST,LUTW,LUTH);
  const P5=new Uint8Array(37*4);for(let i=0;i<37;i++){const y=Math.round((YPX[i]+256)*16),k=Math.round(R5[Math.abs(i-18)]*65535);P5.set([y>>8,y&255,k>>8,k&255],i*4);}
  tex(3,P5,gl.NEAREST,37,1);
  u={};['uId','uRel','uLut','uPr','uView','uRot','uLutN','uR','uSel','uZ'].forEach(n=>u[n]=gl.getUniformLocation(pr,n));
  gl.uniform1i(u.uId,0);gl.uniform1i(u.uRel,1);gl.uniform1i(u.uLut,2);gl.uniform1i(u.uPr,3);gl.uniform2f(u.uLutN,LUTW,LUTH);}
function frame(t){raf=requestAnimationFrame(frame);if(!u)return;
  if(spin&&t-idle>2500){lon+=.12;dirty=1;}if(!dirty)return;dirty=0;
  const d=Math.min(2,devicePixelRatio||1),w=Math.round(cv.clientWidth*d),h=Math.round(cv.clientHeight*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}
  gl.viewport(0,0,w,h);gl.uniform2f(u.uView,w,h);gl.uniform2f(u.uRot,lon,lat*Math.PI/180);gl.uniform1f(u.uR,Math.min(w,h)*.44*zoom);gl.uniform1f(u.uSel,sel?RG[sel].i:-1);gl.uniform1f(u.uZ,Math.min(1,Math.max(0,zoom-1.4)));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);labels(d,w,h);
  fr++;if(t-ft>1000){box.querySelector('small').textContent=Math.round(fr*1000/(t-ft))+' fps';fr=0;ft=t;}}
/* ---- nombres: de píxel del mapa a punto de la esfera y a pantalla ---- */
let sel=null,pts3=null,lc;
const kAt=la=>{const t=Math.min(35.999,(la+90)/5),i=Math.floor(t),f=t-i,a=R5[Math.abs(i-18)],b=R5[Math.abs(i-17)];return a+(b-a)*f;};
const yAt=la=>{const t=Math.min(35.999,(la+90)/5),i=Math.floor(t);return YPX[i]+(YPX[i+1]-YPX[i])*(t-i);};
function geo(x,y){let i=0;while(i<35&&YPX[i+1]>y)i++;const la=-90+5*(i+Math.min(1,Math.max(0,(YPX[i]-y)/(YPX[i]-YPX[i+1]))));return[(x/(MW/2)-1)*180/kAt(la),la];}
function prep(){const P3=(x,y)=>{const[lo,la]=geo(x,y),c=Math.cos(la*Math.PI/180);return{lo:lo*Math.PI/180,s:Math.sin(la*Math.PI/180),c};};
  pts3={nat:natLabels().map(l=>({...P3(l.c[0],l.c[1]),t:G.nations[l.o].name.split(' (')[0].toUpperCase(),A:l.A})),
    city:(typeof CITIES!=='undefined'?CITIES:[]).map(c=>({...P3(c[0],c[1]),t:c[3],pop:c[2],cap:c[4]===2})).sort((a,b)=>b.cap-a.cap||b.pop-a.pop)};}
function labels(d,w,h){if(!pts3)return;if(lc.width!==w||lc.height!==h){lc.width=w;lc.height=h;}const x=lc.getContext('2d');x.clearRect(0,0,w,h);
  const R=Math.min(w,h)*.44*zoom,a=lat*Math.PI/180,cy=Math.cos(a),sy=Math.sin(a),l0=lon*Math.PI/180,boxes=[];
  const proj=p=>{const dl=p.lo-l0,X=p.c*Math.sin(dl),zz=p.c*Math.cos(dl),Y=p.s*cy-zz*sy,Z=p.s*sy+zz*cy;return Z<.2?null:[w/2+X*R,h/2-Y*R];};
  const put=(q,t,f,color,dx)=>{x.font=(dx?'600 ':'800 ')+f+'px -apple-system,system-ui,sans-serif';const tw=x.measureText(t).width,bx=dx?q[0]+dx:q[0]-tw/2,by=q[1]-f/2;
    if(bx>w||bx+tw<0||by>h||by+f<0||boxes.some(b=>bx<b[2]&&b[0]<bx+tw&&by<b[3]&&b[1]<by+f))return false;boxes.push([bx,by,bx+tw,by+f]);
    x.lineWidth=f*.28;x.strokeStyle='rgba(6,10,20,.85)';x.lineJoin='round';x.textBaseline='top';x.strokeText(t,bx,by);x.fillStyle=color;x.fillText(t,bx,by);return true;};
  let n=0;for(const p of pts3.nat){if(Math.sqrt(p.A)*zoom<(zoom>2?14:30))continue;const q=proj(p);if(q&&put(q,p.t,(zoom>1.8?13:11)*d,'#fff')&&++n>=40)break;}
  if(zoom<1.3)return;const min=zoom>6?0:zoom>5?3.5e4:zoom>4?1.2e5:zoom>3?3e5:zoom>2.2?1e6:4e6;n=0;
  for(const p of pts3.city){if(!p.cap&&p.pop<min)continue;const q=proj(p);if(!q||q[0]<0||q[0]>w||q[1]<0||q[1]>h||!put(q,p.t,9.5*d,p.cap?'#ffe27a':'#dbe6ff',5*d))continue;
    x.fillStyle=p.cap?'#ffd23f':'#fff';x.beginPath();x.arc(q[0],q[1],2.2*d,0,7);x.fill();if(++n>=(zoom>4?80:45))break;}}
/* ---- tocar una provincia ---- */
function pick(cx,cy0){const b=cv.getBoundingClientRect(),R=Math.min(b.width,b.height)*.44*zoom,px=(cx-b.left-b.width/2)/R,py=(b.height/2-(cy0-b.top))/R,r2=px*px+py*py;
  let rid=null;if(r2<1){const z=Math.sqrt(1-r2),a=lat*Math.PI/180,yy=py*Math.cos(a)+z*Math.sin(a),zz=z*Math.cos(a)-py*Math.sin(a);
    const la=Math.asin(Math.max(-1,Math.min(1,yy)))*180/Math.PI;let lo=Math.atan2(px,zz)*180/Math.PI+lon;lo=((lo+180)%360+360)%360-180;
    const mx=Math.floor(MW/2*(1+kAt(la)*lo/180)),my=Math.floor(yAt(la));decodeIds();if(IDS&&mx>=0&&my>=0&&mx<MW&&my<MH){const k=IDS[my*MW+mx];if(k)rid=IDX2RID[k]||null;}}
  show(rid);}
function show(rid){sel=rid;dirty=1;const c=box.querySelector('.v32card');c.hidden=!rid;if(!rid)return;const r=G.regions[rid],o=G.nations[r.o];
  c.querySelector('b').textContent=RG[rid].nm;c.querySelector('span').textContent=o.name.split(' (')[0]+' · '+(r.pop>=1e6?(r.pop/1e6).toFixed(1)+' M':Math.round(r.pop/1e3)+' mil')+' hab.';}
function toFlat(){const la=lat,lo=((lon+180)%360+360)%360-180,x=MW/2*(1+kAt(la)*lo/180),y=yAt(la),tall=wrap().clientHeight/Math.max(1,wrap().clientWidth);
  close();try{vb.w=520;vb.h=520*tall;vb.x=x-vb.w/2;vb.y=y-vb.h/2;setVB();refreshMap();}catch(e){console.warn('v32 globo',e);}}
function toMapView(){const id=sel;close();if(!id)return;G.sel=id;try{centerOn(id,1100,0);vb.x+=vb.w*.26;setVB();/* la ficha tapa la derecha */renderSel();refreshMap();}catch(e){console.warn('v31 globo',e);}}
function close(){sel=null;pts3=null;cancelAnimationFrame(raf);raf=0;u=null;if(gl){const x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext();gl=null;}if(box){box.remove();box=null;}}
async function open(){if(box){close();return;}
  box=document.createElement('div');box.className='v32globe';box.innerHTML='<canvas></canvas><canvas class="v32lab"></canvas><button type="button" class="v32x" aria-label="Cerrar el globo">✕ Mapa plano</button><small>…</small><div class="v32card" hidden><div><b></b><span></span></div><button type="button">Ver en el mapa ›</button></div>';
  document.body.appendChild(box);cv=box.querySelector('canvas');lc=box.querySelector('.v32lab');box.querySelector('.v32x').onclick=close;box.querySelector('.v32card button').onclick=toMapView;
  const pts=new Map();let span=0,down=null;
  const dist=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y);};
  cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});down=pts.size===1?{x:e.clientX,y:e.clientY,m:0}:null;if(pts.size===2)span=dist();idle=performance.now();};
  cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;idle=performance.now();if(down){down.m=Math.max(down.m,Math.hypot(e.clientX-down.x,e.clientY-down.y));if(down.m<8)return;}dirty=1;
    if(pts.size===2){const s=dist();if(span){if(zoom>=8&&s>span*1.04){toFlat();return;}zoom=Math.min(8,Math.max(.7,zoom*s/span));}span=s;return;}
    const k=57.3/(Math.min(cv.clientWidth,cv.clientHeight)*.44*zoom);lon-=dx*k;lat=Math.min(85,Math.max(-85,lat+dy*k));spin=0;};
  cv.onpointerup=cv.onpointercancel=e=>{const tap=e.type==='pointerup'&&down&&down.m<8;down=null;pts.delete(e.pointerId);span=0;idle=performance.now();if(tap&&u){spin=0;pick(e.clientX,e.clientY);}};
  cv.onwheel=e=>{e.preventDefault();if(zoom>=8&&e.deltaY<0){toFlat();return;}zoom=Math.min(8,Math.max(.7,zoom*(e.deltaY<0?1.1:.9)));dirty=1;};
  spin=1;idle=0;dirty=1;fr=0;ft=performance.now();
  try{await setup();prep();if(box)raf=requestAnimationFrame(frame);}catch(e){console.warn('v31 globo',e);close();alert('El globo no pudo abrirse en este dispositivo.');}}
const st=document.createElement('style');st.textContent='.v32globe{position:fixed;inset:0;z-index:9000;background:#050a17}.v32globe canvas{width:100%;height:100%;display:block;touch-action:none}.v32globe .v32lab{position:absolute;inset:0;pointer-events:none}.v32card{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;gap:12px;align-items:center;background:#fff;color:#1d2440;border-radius:16px;padding:8px 10px 8px 14px;white-space:nowrap;font-size:13px}.v32card[hidden]{display:none}.v32card b{display:block;font-size:15px}.v32card button{border:0;border-radius:999px;padding:9px 14px;font-weight:800;background:#1763c6;color:#fff}.v32globe .v32x{position:absolute;right:calc(10px + env(safe-area-inset-right));top:10px;border:0;border-radius:999px;padding:8px 14px;font-weight:800;background:#ffd23f;color:#1d2440}.v32globe small{position:absolute;left:calc(10px + env(safe-area-inset-left));bottom:8px;color:#9fb4d8;font-size:11px}';
document.head.appendChild(st);
const z=document.querySelector('.zoom');if(z){const b=document.createElement('button');b.id='zGlobe';b.type='button';b.textContent='🌍';b.setAttribute('aria-label','Globo 3D');b.onclick=open;z.appendChild(b);}
})();
