// src/data/mallaCurricular.js

import nazario from '/src/assets/profesores/nazario.jpg'

export const mallaCurricular = [
  {
    ciclo: 1,
    nombre: "Ciclo I",
    cursos: [
      { 
        id: 1, 
        nombre: "Matemáticas Discreta", 
        creditos: 5, 
        profesor: "Nazario Ofelia Asuncion", 
        imagen: nazario,
        formulaId: "MateDiscreta"  
      },
      { 
        id: 2, 
        nombre: "Geometría Analítica", 
        creditos: 4, 
        profesor: "Dr. Pérez",
        formulaId: "formula-simple-4"  
      },
      { 
        id: 3, 
        nombre: "Filosofía", 
        creditos: 3, 
        profesor: "Lic. Gómez",
        formulaId: "formula-ponderado" 
      },
      /*{ 
        id: 4, 
        nombre: "Ciudadanía Intercultural", 
        creditos: 2, 
        profesor: "Ing. Torres",
        formulaId: "formula-examenes"  // 👈 Asigna la fórmula
      },*/
      { 
        id: 5, 
        nombre: "Introducción a Sistemas de Información", 
        creditos: 2, 
        profesor: "Lic. Gómez",
        formulaId: "formula-trabajo-examenes"  // 👈 Asigna la fórmula
      },
      { 
        id: 6, 
        nombre: "Lenguaje", 
        creditos: 2, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-4"  
      },
      { 
        id: 7, 
        nombre: "Métodos de Estudio", 
        creditos: 2, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-2"  
      }/*,
      { 
        id: 8, 
        nombre: "Actividades I", 
        creditos: 1, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-2"  
      },
      { 
        id: 9, 
        nombre: "Inglés I", 
        creditos: 1, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-4"  
      }*/
    ]
  },
  {
    ciclo: 2,
    nombre: "Ciclo II",
    cursos: [
      { 
        id: 10, 
        nombre: "Álgebra Lineal", 
        creditos: 5, 
        profesor: "Dr. Pérez",
        formulaId: "formula-pe-pf" 
      },
      { 
        id: 11, 
        nombre: "Cálculo I", 
        creditos: 5, 
        profesor: "Dr. Castro",
        formulaId: "formula-pe-pf"  
      },
      { 
        id: 12, 
        nombre: "Introducción a la Programación", 
        creditos: 5, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-7p-final"
      },
      { 
        id: 13, 
        nombre: "Fundamentos de Diseño Web", 
        creditos: 3, 
        profesor: "Ing. Torres",
        formulaId: "formula-5p-final"
      },
      { 
        id: 14, 
        nombre: "Introducción a la Economía", 
        creditos: 3, 
        profesor: "Dra. López",
        formulaId: "formula-trabajo-examenes"  
      }/*,
      { 
        id: 15, 
        nombre: "Actividades II", 
        creditos: 1, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-2"  
      },
      { 
        id: 16, 
        nombre: "Inglés II", 
        creditos: 1, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-4" 
      }*/
    ]
  },
  {
    ciclo: 3,
    nombre: "Ciclo III",
    cursos: [
      { 
        id: 17, 
        nombre: "Algoritmos y Estructura de Datos I", 
        creditos: 5, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-5p-final"  // 👈 Asigna la fórmula
      },
      { 
        id: 18, 
        nombre: "Física I", 
        creditos: 5, 
        profesor: "Dr. Castro",
        formulaId: "formula-3p-2e"  // 👈 Asigna la fórmula
      },
      { 
        id: 19, 
        nombre: "Tecnología de Información I", 
        creditos: 5, 
        profesor: "Ing. Torres",
        formulaId: "formula-5p-final"  // 👈 Asigna la fórmula
      },
      { 
        id: 20, 
        nombre: "Estadística y Probabilidades I", 
        creditos: 4, 
        profesor: "Dra. López",
        formulaId: "formula-3p-2e"  // 👈 Asigna la fórmula
      },
      { 
        id: 21, 
        nombre: "Sistemas de Información", 
        creditos: 3, 
        profesor: "Dr. Mendoza",
        formulaId: "formula-trabajo-examenes"  // 👈 Asigna la fórmula
      }
    ]
  },
  {
    ciclo: 4,
    nombre: "Ciclo IV",
    cursos: [
      { 
        id: 22, 
        nombre: "Algoritmos y Estructura de Datos II", 
        creditos: 5, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-5p-final"
      },
      { 
        id: 23, 
        nombre: "Física II", 
        creditos: 5, 
        profesor: "Dr. Castro",
        formulaId: "formula-3p-2e"
      },
      { 
        id: 24, 
        nombre: "Estadística y Probabilidades II", 
        creditos: 4, 
        profesor: "Dra. López",
        formulaId: "formula-3p-2e"
      },
      { 
        id: 25, 
        nombre: "Microeconomía", 
        creditos: 4, 
        profesor: "Dr. Mendoza",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 26, 
        nombre: "Tecnología de Información II", 
        creditos: 4, 
        profesor: "Ing. Torres",
        formulaId: "formula-5p-final"
      }
    ]
  },
  {
    ciclo: 5,
    nombre: "Ciclo V",
    cursos: [
      { 
        id: 27, 
        nombre: "Gestión de Procesos", 
        creditos: 5, 
        profesor: "Ing. López",
        formulaId: "formula-5p-final"
      },
      { 
        id: 28, 
        nombre: "Teoría y Diseño de Bases de Datos", 
        creditos: 5, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-3p-2e"
      },
      { 
        id: 29, 
        nombre: "Contabilidad General", 
        creditos: 4, 
        profesor: "CPC. Martínez",
        formulaId: "formula-simple-4"
      },
      { 
        id: 30, 
        nombre: "Ingeniería Administrativa", 
        creditos: 4, 
        profesor: "Ing. Sánchez",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 31, 
        nombre: "Sistemas Operativos y Plataformas", 
        creditos: 4, 
        profesor: "Ing. Torres",
        formulaId: "formula-5p-final"
      }
    ]
  },
  {
    ciclo: 6,
    nombre: "Ciclo VI",
    cursos: [
      { 
        id: 32, 
        nombre: "Ingeniería de Software I", 
        creditos: 5, 
        profesor: "Ing. López",
        formulaId: "formula-5p-final"
      },
      { 
        id: 33, 
        nombre: "Programación I", 
        creditos: 5, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-5p-final"
      },
      { 
        id: 34, 
        nombre: "Ingeniería de Costos", 
        creditos: 4, 
        profesor: "Ing. Sánchez",
        formulaId: "formula-simple-4"
      },
      { 
        id: 35, 
        nombre: "Investigación Operativa I", 
        creditos: 4, 
        profesor: "Dr. Mendoza",
        formulaId: "formula-3p-2e"
      },
      { 
        id: 36, 
        nombre: "Teoría General de Sistemas", 
        creditos: 4, 
        profesor: "Ing. Torres",
        formulaId: "formula-trabajo-examenes"
      }
    ]
  },
  {
    ciclo: 7,
    nombre: "Ciclo VII",
    cursos: [
      { 
        id: 37, 
        nombre: "Ingeniería de Software II", 
        creditos: 5, 
        profesor: "Ing. López",
        formulaId: "formula-5p-final"
      },
      { 
        id: 38, 
        nombre: "Gestión Financiera", 
        creditos: 4, 
        profesor: "CPC. Martínez",
        formulaId: "formula-simple-4"
      },
      { 
        id: 39, 
        nombre: "Inteligencia Artificial", 
        creditos: 4, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-3p-2e"
      },
      { 
        id: 40, 
        nombre: "Arquitectura de Software", 
        creditos: 2, 
        profesor: "Ing. Torres",
        formulaId: "formula-trabajo-examenes"
      }/*,
      { 
        id: 41, 
        nombre: "Discapacidad e Inclusión", 
        creditos: 1, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-2"
      }*/
    ]
  },
  {
    ciclo: 8,
    nombre: "Ciclo VIII",
    cursos: [
      { 
        id: 42, 
        nombre: "Taller de Proyectos", 
        creditos: 5, 
        profesor: "Ing. López",
        formulaId: "formula-proyecto-avances"
      },
      { 
        id: 43, 
        nombre: "Arquitectura Empresarial", 
        creditos: 4, 
        profesor: "Ing. Sánchez",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 44, 
        nombre: "Diseño e Implementación de Sistemas", 
        creditos: 4, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-3p-2e"
      },
      { 
        id: 45, 
        nombre: "Formulación y Evaluación de Proyectos", 
        creditos: 4, 
        profesor: "Dr. Mendoza",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 46, 
        nombre: "Gestión de Recursos TI", 
        creditos: 4, 
        profesor: "Ing. Torres",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 47, 
        nombre: "Investigación en Sistemas", 
        creditos: 2, 
        profesor: "Dra. López",
        formulaId: "formula-investigacion"
      }
    ]
  },
  {
    ciclo: 9,
    nombre: "Ciclo IX",
    cursos: [
      { 
        id: 48, 
        nombre: "Inteligencia de Negocios", 
        creditos: 4, 
        profesor: "Ing. López",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 49, 
        nombre: "Planeamiento Estratégico TI", 
        creditos: 4, 
        profesor: "Ing. Sánchez",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 50, 
        nombre: "Proyecto Final", 
        creditos: 4, 
        profesor: "Ing. Ruiz",
        formulaId: "formula-sustentacion"
      },
      { 
        id: 51, 
        nombre: "Seguridad y Auditoría", 
        creditos: 4, 
        profesor: "Ing. Torres",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 52, 
        nombre: "Liderazgo y Oratoria", 
        creditos: 2, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-4"
      }
    ]
  },
  {
    ciclo: 10,
    nombre: "Ciclo X",
    cursos: [
      { 
        id: 53, 
        nombre: "Marketing Digital", 
        creditos: 4, 
        profesor: "Lic. Gómez",
        formulaId: "formula-simple-4"
      },
      { 
        id: 54, 
        nombre: "Trabajo de Investigación", 
        creditos: 4, 
        profesor: "Dra. López",
        formulaId: "formula-investigacion"
      },
      { 
        id: 55, 
        nombre: "Management Information Systems", 
        creditos: 3, 
        profesor: "Ing. Sánchez",
        formulaId: "formula-trabajo-examenes"
      },
      { 
        id: 56, 
        nombre: "Ciberseguridad", 
        creditos: 2, 
        profesor: "Ing. Torres",
        formulaId: "formula-simple-4"
      },
      { 
        id: 57, 
        nombre: "Ética y Moral", 
        creditos: 2, 
        profesor: "Dr. Mendoza",
        formulaId: "formula-simple-2"
      }
    ]
  }
]