// Estabilidad en iPhone: el mapa dibuja a resolución 1 y no anima las nubes (cada cuadro de nubes redibuja
// todo el mapa en WebGL). El resto de efectos y el dibujo bajo demanda no cambian.
const V30C={ios:/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)};
const _v30cDpr=mapDpr;
mapDpr=function(){return V30C.ios?1:_v30cDpr();};
const _v30cCloud=cloudStart;
cloudStart=function(){if(!V30C.ios)_v30cCloud();};
// Abrir una provincia (zoom): en iPhone el salto es directo; la animación de 240 ms redibujaba el mapa unas 10 veces seguidas.
const _v30cTween=tweenVB;
tweenVB=function(x,y,w,ms){
  if(!V30C.ios)return _v30cTween(x,y,w,ms);
  if(typeof mapInrStop==='function')mapInrStop();
  if(TW){cancelAnimationFrame(TW);TW=null;}
  vb.x=x;vb.y=y;vb.w=w;setVB();drawOverlay();
};
