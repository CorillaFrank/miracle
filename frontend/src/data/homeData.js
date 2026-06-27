// data/homeData.js

export const homeData = {
  hero: {
    titulo: '🚀 Ingeniería de Computación y Sistemas',
    subtitulo: 'Formando profesionales líderes en tecnología desde 1990',
    descripcion: 'Plan de estudios actualizado, docentes calificados y laboratorios de vanguardia para tu formación profesional.',
    stats: {
      estudiantes: 2500,
      docentes: 120,
      egresados: 1800,
      años: 34
    }
  },
  malla: {
    titulo: '📚 Plan de Estudios',
    ciclos: [
      {
        id: 1,
        nombre: 'Ciclo I',
        cursos: [
          { nombre: 'Matemáticas Discreta', creditos: 5, profesor: 'Nazario Ofelia Asuncion' },
          { nombre: 'Lenguaje', creditos: 2, profesor: 'Lic. Gómez' },
          { nombre: 'Álgebra Lineal', creditos: 5, profesor: 'Dr. Pérez' },
          { nombre: 'Introducción a la Economía', creditos: 3, profesor: 'Dra. López' }
        ]
      },
      {
        id: 2,
        nombre: 'Ciclo II',
        cursos: [
          { nombre: 'Cálculo I', creditos: 5, profesor: 'Dr. Castro' },
          { nombre: 'Cálculo II', creditos: 5, profesor: 'Dr. Castro' },
          { nombre: 'Filosofía', creditos: 3, profesor: 'Lic. Gómez' },
          { nombre: 'Introducción a la Programación', creditos: 5, profesor: 'Ing. Ruiz' },
          { nombre: 'Fundamentos de Diseño Web', creditos: 3, profesor: 'Ing. Ruiz' }
        ]
      },
      {
        id: 3,
        nombre: 'Ciclo III',
        cursos: [
          { nombre: 'Algoritmos y Estructura de Datos I', creditos: 5, profesor: 'Ing. Ruiz' },
          { nombre: 'Tecnología de Información I', creditos: 5, profesor: 'Ing. Torres' },
          { nombre: 'Estadística y Probabilidades I', creditos: 4, profesor: 'Dra. López' }
        ]
      }
    ]
  }
}