/* ----- v2.6v: estilo pixel «B2» (prueba elegida por el dueño): el mapa se dibuja a un tercio de resolución,
   sin filtrar, y se oscurecen los bordes de luminancia (contorno). Solo WebGL. Interruptor en Ajustes (P6), CFG.pixB2 (1 por defecto). ----- */
if(CFG.pixB2==null)CFG.pixB2=1;
const PXB2={prog:null,loc:null,uSrc:null,uTx:null,uOut:null,uThr:null,uDk:null,uSat:null,fb:null,tex:null,w:0,h:0,fail:false,k:3,thr:.40,dk:.65,sat:1.25};
const PXB2_VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
/* Contorno como en la prueba: laplaciano de luminancia sobre la rejilla de baja resolución, umbral ≈55/255; saturación 1,2 */
const PXB2_FS=`precision mediump float;uniform sampler2D uSrc;uniform vec2 uTx;uniform vec2 uOut;uniform float uThr;uniform float uDk;uniform float uSat;
float lum(vec3 c){return dot(c,vec3(.299,.587,.114));}
void main(){vec2 uv=gl_FragCoord.xy/uOut;vec3 c=texture2D(uSrc,uv).rgb;float L=lum(c);
 float s=lum(texture2D(uSrc,uv+vec2(-uTx.x,-uTx.y)).rgb)+lum(texture2D(uSrc,uv+vec2(0.,-uTx.y)).rgb)+lum(texture2D(uSrc,uv+vec2(uTx.x,-uTx.y)).rgb)
   +lum(texture2D(uSrc,uv+vec2(-uTx.x,0.)).rgb)+lum(texture2D(uSrc,uv+vec2(uTx.x,0.)).rgb)
   +lum(texture2D(uSrc,uv+vec2(-uTx.x,uTx.y)).rgb)+lum(texture2D(uSrc,uv+vec2(0.,uTx.y)).rgb)+lum(texture2D(uSrc,uv+vec2(uTx.x,uTx.y)).rgb);
 float e=abs(8.*L-s);c=mix(vec3(L),c,uSat);if(e>uThr)c*=uDk;gl_FragColor=vec4(c,1.);}`;

function pixB2Init(){
  try{
    const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;};
    const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,PXB2_VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,PXB2_FS));gl.linkProgram(pr);
    if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error('pxb2');
    PXB2.prog=pr;PXB2.loc=gl.getAttribLocation(pr,'p');PXB2.uSrc=gl.getUniformLocation(pr,'uSrc');PXB2.uTx=gl.getUniformLocation(pr,'uTx');PXB2.uOut=gl.getUniformLocation(pr,'uOut');PXB2.uThr=gl.getUniformLocation(pr,'uThr');PXB2.uDk=gl.getUniformLocation(pr,'uDk');PXB2.uSat=gl.getUniformLocation(pr,'uSat');
    return true;
  }catch(e){PXB2.fail=true;return false;}
}
function pixB2Targets(w,h){
  if(PXB2.tex)gl.deleteTexture(PXB2.tex);if(PXB2.fb)gl.deleteFramebuffer(PXB2.fb);
  const t=gl.createTexture();gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,t);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);
  const ok=gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE;gl.bindFramebuffer(gl.FRAMEBUFFER,null);
  if(!ok){PXB2.fail=true;return;}
  PXB2.fb=fb;PXB2.tex=t;PXB2.w=w;PXB2.h=h;
}
/* Llamado al inicio de drawGL: devuelve el destino (o null si el efecto está apagado o no se puede usar) */
function pixB2Begin(cv){
  if(CFG.pixB2===0||PXB2.fail||!gl||!GLX.prog)return null;
  if(!PXB2.prog&&!pixB2Init())return null;
  const w=Math.max(1,Math.floor(cv.width/PXB2.k)),h=Math.max(1,Math.floor(cv.height/PXB2.k));
  if(!PXB2.fb||PXB2.w!==w||PXB2.h!==h)pixB2Targets(w,h);
  if(PXB2.fail)return null;
  gl.bindFramebuffer(gl.FRAMEBUFFER,PXB2.fb);
  return PXB2;
}
/* Llamado al final de drawGL: pasa el framebuffer de baja resolución a pantalla con el contorno */
function pixB2End(pb,cv){
  gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);
  gl.useProgram(pb.prog);gl.bindBuffer(gl.ARRAY_BUFFER,GLX.qbuf);gl.enableVertexAttribArray(pb.loc);gl.vertexAttribPointer(pb.loc,2,gl.FLOAT,false,0,0);
  gl.activeTexture(gl.TEXTURE5);gl.bindTexture(gl.TEXTURE_2D,pb.tex);
  gl.uniform1i(pb.uSrc,5);gl.uniform2f(pb.uTx,1/pb.w,1/pb.h);gl.uniform2f(pb.uOut,cv.width,cv.height);gl.uniform1f(pb.uThr,pb.thr);gl.uniform1f(pb.uDk,pb.dk);gl.uniform1f(pb.uSat,pb.sat);
  gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  gl.useProgram(GLX.prog);
}
/* Interruptor en Ajustes (mismo patrón que el tinte de v2.6t) */
{const _ssV=showSettings;showSettings=function(){_ssV();const b=$('sheetIn');if(!b)return;const x=document.createElement('button');x.className='item';
  x.innerHTML=`<span><div class="t">Estilo pixel: ${CFG.pixB2?'activo':'apagado'}</div><div class="s">Mapa a baja resolución con contorno oscuro en los bordes. Apagado, el mapa es el de siempre.</div></span>`;
  x.onclick=()=>{CFG.pixB2=CFG.pixB2?0:1;saveCfg();if(typeof refreshMap==='function')refreshMap();showSettings();};
  const h3=b.querySelector('h3');if(h3)h3.after(x);};}
