/* DB-Wiki — script.js (versión simple: solo lógica del quiz) */

const quizData = [
  {
    correct: 'b',
    question: '¿Cuál es la principal ventaja de una base de datos relacional sobre un archivo de texto plano?',
    options: {
      a: 'Ocupa menos espacio en disco',
      b: 'Permite consultas complejas, control de concurrencia y seguridad granular',
      c: 'Es más fácil de leer con un editor de texto',
      d: 'No requiere software especializado'
    }
  },
  {
    correct: 'b',
    question: '¿Qué es una Clave Primaria (PK)?',
    options: {
      a: 'El primer campo de cualquier tabla',
      b: 'Un campo que identifica de forma única e irrepetible cada registro',
      c: 'Un campo que puede repetirse para agrupar registros',
      d: 'La contraseña para acceder a la base de datos'
    }
  },
  {
    correct: 'c',
    question: 'Un estudiante puede inscribirse en muchos cursos, y un curso puede tener muchos estudiantes. ¿Qué relación es esta?',
    options: {
      a: 'Uno a Uno (1:1)',
      b: 'Uno a Muchos (1:M)',
      c: 'Muchos a Muchos (M:N)',
      d: 'No es una relación válida'
    }
  },
  {
    correct: 'c',
    question: '¿Qué subconjunto de SQL incluye los comandos CREATE, ALTER y DROP?',
    options: { a: 'DML', b: 'DCL', c: 'DDL', d: 'TCL' }
  },
  {
    correct: 'c',
    question: '¿Qué ocurre si ejecutas DELETE FROM Estudiantes; sin una cláusula WHERE?',
    options: {
      a: 'Solo elimina el primer registro',
      b: 'Elimina la estructura de la tabla pero no los datos',
      c: 'Elimina todos los registros de forma irreversible',
      d: 'Genera un error porque WHERE es obligatorio'
    }
  },
  {
    correct: 'c',
    question: '¿Cuál es el propósito de una Clave Foránea (FK)?',
    options: {
      a: 'Encriptar los datos sensibles de la tabla',
      b: 'Identificar de forma única cada registro de su propia tabla',
      c: 'Establecer el vínculo entre dos tablas y garantizar la integridad referencial',
      d: 'Acelerar las consultas de búsqueda'
    }
  }
];

document.getElementById('submitQuiz').addEventListener('click', function () {
  const name = document.getElementById('studentName').value.trim() || 'Estudiante';
  let score = 0;
  const breakdownEl = document.getElementById('resultBreakdown');
  breakdownEl.innerHTML = '';

  quizData.forEach(function (q, i) {
    const chosen = document.querySelector('input[name="q' + (i + 1) + '"]:checked');
    const chosenVal = chosen ? chosen.value : null;
    const isCorrect = chosenVal === q.correct;
    if (isCorrect) score++;

    const chosenText = chosenVal ? q.options[chosenVal] : '(sin respuesta)';
    const correctText = q.options[q.correct];

    const row = document.createElement('div');
    row.className = 'result-row ' + (isCorrect ? 'correct' : 'incorrect');
    row.innerHTML = (isCorrect ? '✔ ' : '✘ ') + 'P' + (i + 1) + ': ' + q.question + '<br>' +
      (isCorrect
        ? 'Tu respuesta: <span class="answer-correct">' + chosenText + '</span>'
        : 'Tu respuesta: <span class="answer-wrong">' + chosenText + '</span> — Correcta: <span class="answer-correct">' + correctText + '</span>');
    breakdownEl.appendChild(row);
  });

  let greeting, msg;
  if (score === 6) {
    greeting = '¡Perfecto, ' + name + '!';
    msg = 'Dominas los fundamentos de bases de datos.';
  } else if (score >= 4) {
    greeting = '¡Bien hecho, ' + name + '!';
    msg = 'Tienes una buena base. Repasa lo que fallaste.';
  } else if (score >= 2) {
    greeting = 'Sigue estudiando, ' + name + '.';
    msg = 'Hay conceptos que necesitan refuerzo.';
  } else {
    greeting = 'No te rindas, ' + name + '.';
    msg = 'Vuelve a repasar la sección de Fundamentos.';
  }

  document.getElementById('resultGreeting').textContent = greeting;
  document.getElementById('resultScore').textContent = 'Puntuación: ' + score + ' / 6 — ' + msg;

  document.getElementById('quizForm').classList.add('hidden');
  document.getElementById('quizResult').classList.remove('hidden');
});

document.getElementById('retryQuiz').addEventListener('click', function () {
  document.querySelectorAll('input[type="radio"]').forEach(function (r) { r.checked = false; });
  document.getElementById('studentName').value = '';
  document.getElementById('quizResult').classList.add('hidden');
  document.getElementById('quizForm').classList.remove('hidden');
});
