// src/data/formulas/formula-2.js

export const formula31 = {
  id: 31,
  nombre: 'Sistemas Operativos y Plataformas',
  descripcion: 'Promedio simple de 4 notas',
  
  // Configuración de la interfaz
  campos: [
    { id: 'p1', label: 'P1', labelLarga: 'Práctica 1', min: 0, max: 20, default: 10 },
    { id: 'p2', label: 'P2', labelLarga: 'Práctica 2', min: 0, max: 20, default: 13 },
    { id: 'p3', label: 'P3', labelLarga: 'Práctica 3', min: 0, max: 20, default: 16 },
    { id: 'p4', label: 'P4', labelLarga: 'Práctica 4', min: 0, max: 20, default: 17 },  
    { id: 'ep', label: 'EP', labelLarga: 'Examen Parcial', min: 0, max: 20, default: 10 },
    { id: 'ef', label: 'EF', labelLarga: 'Examen Final', min: 0, max: 20, default: 0 }
  ],

  // Resultados intermedios (readonly)
  resultados: [
    { id: 'pe', label: 'PE', labelLarga: 'Promedio Evaluaciones' }
  ],

  //PF = (3*PE+EP+EF) /5
  //PE = (P1+P2+EX+PC) /4

  formulas: {
    pe: '(p1 + p2 + p3 + p4) / 4',
    pf: '(3*pe + ep + ef) / 5'
  },

  // Umbral de aprobación
  umbralAprobacion: 10.5,

  gifs: {
    aprobado: '/src/components/CalculadoraCyberpunk/gifs/13.gif',
    desaprobado: '/src/components/CalculadoraCyberpunk/gifs/12.gif'
  },

  mensajes: {
    aprobado: {
      titulo: '⛩️¡FELICITACIONES!⛩️',
      subtitulo: '★ Excelente trabajo! ★'
    },
    desaprobado: {
      titulo: '⛩️A SEGUIR ESTUDIANDO⛩️',
      subtitulo: 'La próxima será mejor'
    }
  }
}