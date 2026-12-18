// Constantes que build.js inserta al ensamblar imperio.html.
// Solo sirven al verificador de tipos: no se incluyen en el HTML.
declare const MAP: any;
declare const ID_PNG: string;
declare const REL_IMG: string;
declare const COAST_PNG: string;
declare const BORDERS_B64: string;
declare const BORDERS_LO_B64: string;
declare const ROADS_B64: string;
declare const CITIES: any;
// Tabla opcional de migración (se usa solo si existe: el código comprueba typeof).
declare var SPLIT: any;

// Propiedades que el juego usa sobre elementos devueltos por querySelector y similares.
// Son válidas en Element (GlobalEventHandlers y HTMLOrSVGElement); solo se declaran tipos.
interface Element {
  onclick: any;
  dataset: DOMStringMap;
  style: CSSStyleDeclaration;
}

// Estado global que el juego crea en window (sin valor inicial en el HTML).
interface Window {
  V28U_H: any;
  V28U_BZR: any;
  V28U_BZI: any;
  webkitAudioContext: any;
  cpxURL: any;
  cpxInfo: any;
}

// Propiedad no estándar de Chrome (memoria del dispositivo, en GB).
interface Navigator {
  deviceMemory?: number;
}

// Propiedad no estándar de Chrome que el juego lee para medir memoria.
interface Performance {
  memory?: { usedJSHeapSize: number; jsHeapSizeLimit: number; totalJSHeapSize: number };
}

// Campos que el propio juego guarda en elementos del DOM (anotaciones, no del navegador).
interface HTMLElement {
  _k: any;
  _h: any;
  _on: any;
  _adv: any;
  _t: any;
}

// Datos que build.js inserta en imperio.html (ver build.js: FLAGS, TERR, CITY_RG, WORLD, FLAG_PNG).
declare const FLAGS: any;
declare const TERR: any;
declare const CITY_RG: any;
declare const WORLD: any;
declare const FLAG_PNG: string;

// Bibliotecas cargadas desde CDN en el HTML.
declare const gsap: any;
declare const lottie: any;

// Ganchos y variables que se crean al cargar los módulos (asignación a nombre global).
declare var dayHook: ((step: number) => void) | undefined;
declare var monthHook: ((r: any) => void) | undefined;
declare var resizeMap: (() => void) | undefined;
declare var V28E_ON: boolean | undefined;

// Marcas que el juego guarda en funciones (anotaciones de temporizador y de sombreado, no del navegador).
interface Function {
  _shk?: any;
  _t?: any;
  m?: any;
}
