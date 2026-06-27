// src/data/formulas/index.js

// Importar todas las fórmulas
import { formula1 } from "./formula-1";
import { formula2 } from "./formula-2";
import { formula3 } from "./formula-3";
import { formula5 } from "./formula-5";
import { formula6 } from "./formula-6";
import { formula7 } from "./formula-7";
//import { formula8 } from './formula-8'
//import { formula9 } from './formula-9'
import { formula10 } from "./formula-10";
import { formula11 } from "./formula-11";
import { formula12 } from "./formula-12";
import { formula13 } from "./formula-13";
import { formula14 } from "./formula-14";
import { formula15 } from "./formula-15";
import { formula16 } from "./formula-16";
import { formula17 } from "./formula-17";
import { formula18 } from "./formula-18";
import { formula19 } from "./formula-19";
import { formula20 } from "./formula-20";
import { formula21 } from "./formula-21";
import { formula22 } from "./formula-22";
import { formula23 } from "./formula-23";
import { formula24 } from "./formula-24";
import { formula25 } from "./formula-25";
import { formula26 } from "./formula-26";
import { formula27 } from "./formula-27";
import { formula28 } from "./formula-28";
import { formula29 } from "./formula-29";
import { formula30 } from "./formula-30";
import { formula31 } from "./formula-31";
import { formula32 } from "./formula-32";
import { formula33 } from "./formula-33";
import { formula34 } from "./formula-34";
import { formula35 } from "./formula-35";
import { formula36 } from "./formula-36";
import { formula37 } from "./formula-37";
import { formula38 } from "./formula-38";
import { formula39 } from "./formula-39";
import { formula40 } from "./formula-40";
//import { formula41 } from "./formula-41";
import { formula42 } from "./formula-42";
import { formula43 } from "./formula-43";
import { formula44 } from "./formula-44";
import { formula45 } from "./formula-45";
import { formula46 } from "./formula-46";
import { formula47 } from "./formula-47";
import { formula48 } from "./formula-48";
import { formula49 } from "./formula-49";
import { formula50 } from "./formula-50";
import { formula51 } from "./formula-51";
import { formula52 } from "./formula-52";
import { formula53 } from "./formula-53";
import { formula54 } from "./formula-54";
import { formula55 } from "./formula-55";
import { formula56 } from "./formula-56";
import { formula57 } from "./formula-57";

// ... importar más según necesidad

// REGISTRO: cada curso ID tiene su fórmula
export const formulasRegistry = {
  1: formula1,
  2: formula2,
  3: formula3,
  5: formula5,
  6: formula6,
  7: formula7,
  //8: formula8,
  //9: formula9,
  10: formula10,
  11: formula11,
  12: formula12,
  13: formula13,
  14: formula14,
  15: formula15,
  16: formula16,
  17: formula17,
  18: formula18,
  19: formula19,
  20: formula20,
  21: formula21,
  22: formula22,
  23: formula23,
  24: formula24,
  25: formula25,
  26: formula26,
  27: formula27,
  28: formula28,
  29: formula29,
  30: formula30,
  31: formula31,
  32: formula32,
  33: formula33,
  34: formula34,
  35: formula35,
  36: formula36,
  37: formula37,
  38: formula38,
  39: formula39,
  40: formula40,
  //41: formula41,
  42: formula42,
  43: formula43,
  44: formula44,
  45: formula45,
  46: formula46,
  47: formula47,
  48: formula48,
  49: formula49,
  50: formula50,
  51: formula51,
  52: formula52,
  53: formula53,
  54: formula54,
  55: formula55,
  56: formula56,
  57: formula57,
};
export const getFormula = (cursoId) => {
  return formulasRegistry[cursoId] || null;
};
