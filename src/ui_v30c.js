// Estabilidad en iPhone: el mapa dibuja a resolución 1 y no anima las nubes (cada cuadro de nubes redibuja
// todo el mapa en WebGL). El resto de efectos y el dibujo bajo demanda no cambian.
const V30C={ios:/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1)};
const _v30cDpr=mapDpr;
mapDpr=function(){return V30C.ios?1:_v30cDpr();};
const _v30cCloud=cloudStart;
cloudStart=function(){if(!V30C.ios)_v30cCloud();};
