/* ===== v2.8ad: panel de cuerpo del personaje (solo vista) =====
   Nueve sistemas derivados de P.s.salud, la edad y la felicidad. No cambian la partida.
   Fácil: tres barras (Cuerpo, Mente, Energía). Medio y Realista: los nueve sistemas. */
/** @type {any[][]} */ const V28AD_SYS=[
  ['circulatorio','Circulatorio','🫀',0],['respiratorio','Respiratorio','🫁',3],['nervioso','Nervioso','🧠',-2],
  ['muscular','Muscular','💪',4],['esqueletico','Esquelético','🦴',6],['renal','Renal','🩸',-1],
  ['digestivo','Digestivo','🍽️',2],['inmune','Inmune','🛡️',-3],['endocrino','Endocrino','⚖️',-1]];
function v28adSystems(p){
  const base=clamp(p.s.salud||0,0,100),age=p.age||0,fel=p.s.felicidad||50;
  const ageLoss=Math.max(0,age-40)*0.5;
  const out={};
  for(const [k,,,off] of V28AD_SYS){
    let v=base+off;
    if(k==='muscular'||k==='esqueletico')v-=ageLoss;
    if(k==='nervioso')v+=(fel-50)*0.1;
    out[k]=Math.round(clamp(v,0,100));
  }
  return out;
}
function v28adBar(label,icon,val){
  const col=val>=60?'#f2b233':val>=30?'#e08a2e':'#d9534f';
  return `<div style="display:flex;align-items:center;gap:8px;margin:7px 0"><span style="width:20px">${icon}</span>`
    +`<span style="width:96px;font-size:13px">${label}</span>`
    +`<div style="flex:1;height:8px;background:rgba(255,255,255,.12);border-radius:4px;overflow:hidden"><div style="width:${val}%;height:100%;background:${col}"></div></div>`
    +`<span style="width:42px;text-align:right;font-size:13px">${val}%</span></div>`;
}
function v28adEcg(){
  return `<canvas id="v28adEcg" width="560" height="60" style="width:100%;height:60px;margin-top:6px;border-radius:8px;background:rgba(0,0,0,.25)"></canvas>`;
}
function v28adStartEcg(){
  const c=/** @type {HTMLCanvasElement} */(document.getElementById('v28adEcg'));if(!c)return;const g=c.getContext('2d');let x=0,t=0;
  const beat=(ph)=>{const m=ph%1;if(m<0.08)return 0;if(m<0.14)return -0.8*Math.sin((m-0.08)/0.06*Math.PI);if(m<0.2)return 0.15;return 0;};
  function frame(){
    if(!document.getElementById('v28adEcg'))return;
    const W=c.width,H=c.height,mid=H/2;
    g.fillStyle='rgba(0,0,0,0)';g.clearRect(x,0,8,H);
    g.strokeStyle='#7fd8ff';g.lineWidth=2;g.beginPath();
    const y=mid-beat(t/60)*(H*0.38);
    if(x===0)g.moveTo(x,y);else g.lineTo(x,y);
    g.stroke();
    x=(x+2)%W;t+=1;
    requestAnimationFrame(frame);
  }
  frame();
}
function v28adHTML(){
  const p=P,lv=lvlOf();const s=v28adSystems(p);
  const rec=clamp(Math.round(p.s.salud||0),0,100);
  let bars;
  if(lv==='f'){
    const cuerpo=Math.round((s.circulatorio+s.respiratorio+s.muscular+s.esqueletico)/4);
    const mente=s.nervioso;const energia=Math.round((s.digestivo+s.endocrino)/2);
    bars=v28adBar('Cuerpo','🧍',cuerpo)+v28adBar('Mente','🧠',mente)+v28adBar('Energía','⚡',energia);
  }else{
    bars=V28AD_SYS.map(([k,label,icon])=>v28adBar(label,icon,s[k])).join('');
  }
  return `<h3>Tu cuerpo</h3>`
    +`<div class="hint">Recuperación: <b>${rec} %</b>. Sin tratamientos activos.</div>`
    +`<div style="margin-top:8px">${bars}</div>`
    +v28adEcg()
    +`<div class="hint" style="margin-top:8px">${lv==='f'?'En Fácil se ven tres barras. En Medio y Realista, los nueve sistemas.':'Cada sistema sale de tu salud, tu edad y tu felicidad. Por ahora solo muestra tu estado.'}</div>`;
}
function showBody(){openSheet(v28adHTML(),()=>v28adStartEcg());}
{const _v28adRL=renderLog;renderLog=function(p){const r=_v28adRL(p);try{
  const lg=$('log');if(!lg||document.getElementById('v28adBtn'))return r;
  const b=document.createElement('button');b.id='v28adBtn';b.className='item';
  b.innerHTML='<span><div class="t">🫀 Cuerpo</div><div class="s">Tu salud por sistemas</div></span>';
  b.onclick=showBody;lg.parentElement.insertBefore(b,lg);
  }catch(err){}return r;};}
